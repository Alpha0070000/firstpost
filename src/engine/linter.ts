import type { Locale } from './types'
import { countCjk, countWords, estimateSeconds } from './timing'

export type LintKind = 'cliche' | 'long' | 'filler' | 'promise' | 'hook' | 'cta'

export interface LintNote {
  id: string
  kind: LintKind
  /** Zero-based index of the line the note points at. */
  lineIndex?: number
  excerpt?: string
  params?: Record<string, string | number>
}

export const CLICHES: Record<Locale, string[]> = {
  en: [
    "in today's fast-paced world",
    'unlock the',
    'game-changer',
    'game changer',
    "let's dive",
    'let’s dive',
    'dive in',
    'elevate your',
    'seamless',
    'revolutionary',
    'in conclusion',
    'at the end of the day',
    "it's not just",
    'secret sauce',
    'level up',
    'take it to the next level',
  ],
  zh: [
    '在这个快节奏的时代',
    '快节奏的时代',
    '让我们一起',
    '在当今社会',
    '众所周知',
    '毫无疑问',
    '随着时代的发展',
    '干货满满',
    '宝子们',
    '家人们',
    '绝绝子',
    'yyds',
    '颠覆你的认知',
    '建议收藏',
    '一定要看到最后',
  ],
}

export const PROMISE_WORDS: Record<Locale, string[]> = {
  en: ['guarantee', 'guaranteed', '100%', 'make money', 'get rich', 'overnight success', 'viral', 'never fail', 'must buy', 'risk-free'],
  zh: ['保证', '包过', '包会', '稳赚', '必爆', '必火', '月入', '躺赚', '100%', '绝对', '一定能', '零风险'],
}

export const FILLERS: Record<Locale, string[]> = {
  en: ['actually', 'basically', 'really', 'very', 'just', 'literally', 'honestly', 'simply'],
  zh: ['其实', '就是', '然后', '那个', '这个', '真的', '非常', '比较', '所以说'],
}

export const CTA_HINTS: Record<Locale, string[]> = {
  en: ['?', 'tell me', 'comment', 'follow', 'subscribe', 'try it', 'try this', 'next time'],
  zh: ['？', '?', '告诉我', '评论', '留言', '关注', '试试', '下期', '下一条'],
}

const LONG_LIMIT_ZH = 30
const LONG_LIMIT_EN = 16

export function splitSentences(text: string): string[] {
  return text
    .split(/[。！？!?.;；\n]/)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function sentenceTooLong(sentence: string, locale: Locale): { tooLong: boolean; count: number; unit: 'chars' | 'words' } {
  if (locale === 'zh') {
    const count = countCjk(sentence) + countWords(sentence)
    return { tooLong: count > LONG_LIMIT_ZH, count, unit: 'chars' }
  }
  const count = countWords(sentence) + countCjk(sentence)
  return { tooLong: count > LONG_LIMIT_EN, count, unit: 'words' }
}

function findFirst(text: string, phrases: string[]): string | null {
  const lower = text.toLowerCase()
  for (const phrase of phrases) {
    if (lower.includes(phrase.toLowerCase())) return phrase
  }
  return null
}

/**
 * Rule-based copy nudges for a script or outline. It only reports concrete,
 * checkable patterns — no score, no claim to detect "AI" with certainty.
 */
export function lintTexts(texts: string[], locale: Locale, video: boolean): LintNote[] {
  const notes: LintNote[] = []
  const clicheList = CLICHES[locale]
  const promiseList = PROMISE_WORDS[locale]
  const fillerList = FILLERS[locale]

  texts.forEach((text, lineIndex) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const n = lineIndex + 1
    const cliche = findFirst(trimmed, clicheList)
    if (cliche) notes.push({ id: `cliche-${lineIndex}`, kind: 'cliche', lineIndex, excerpt: cliche, params: { n, phrase: cliche } })
    const promise = findFirst(trimmed, promiseList)
    if (promise) notes.push({ id: `promise-${lineIndex}`, kind: 'promise', lineIndex, excerpt: promise, params: { n, phrase: promise } })
    for (const sentence of splitSentences(trimmed)) {
      const check = sentenceTooLong(sentence, locale)
      if (check.tooLong) {
        notes.push({
          id: `long-${lineIndex}`,
          kind: 'long',
          lineIndex,
          excerpt: sentence.slice(0, 40),
          params: { n, count: check.count, unit: check.unit },
        })
        break
      }
    }
    const lower = trimmed.toLowerCase()
    let fillers = 0
    for (const filler of fillerList) {
      if (locale === 'zh') {
        // Count non-overlapping occurrences.
        fillers += lower.split(filler).length - 1
      } else {
        const matches = lower.match(new RegExp(`\\b${filler}\\b`, 'g'))
        fillers += matches ? matches.length : 0
      }
    }
    if (fillers >= 3) notes.push({ id: `filler-${lineIndex}`, kind: 'filler', lineIndex, params: { n, count: fillers } })
  })

  if (video) {
    const first = texts[0]?.trim() ?? ''
    const hookSeconds = first ? estimateSeconds(first, locale) : 0
    if (first && hookSeconds > 3) {
      notes.push({ id: 'hook-0', kind: 'hook', lineIndex: 0, params: { seconds: hookSeconds } })
    }
    const lastIndex = texts.length - 1
    const last = texts[lastIndex]?.trim() ?? ''
    if (last) {
      const lower = last.toLowerCase()
      const hasAsk = CTA_HINTS[locale].some((hint) => lower.includes(hint.toLowerCase()))
      if (!hasAsk) notes.push({ id: 'cta', kind: 'cta', lineIndex: lastIndex })
    }
  }

  return notes.sort((a, b) => (a.lineIndex ?? 0) - (b.lineIndex ?? 0))
}

/** English plural helper used by the UI templates. */
export function lintUnitLabel(unit: string, locale: Locale): string {
  if (locale === 'zh') return '个字'
  return unit === 'words' ? 'words' : 'characters'
}
