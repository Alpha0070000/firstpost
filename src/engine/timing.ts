import type { Locale, PackLine } from './types'

const CJK_RE = /[\u3400-\u9fff\uf900-\ufaff]/g
const WORD_RE = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g

/** Chinese characters per second for a natural voice-over. */
export const ZH_CHARS_PER_SECOND = 4.5
/** English words per second for a natural voice-over (~138 wpm). */
export const EN_WORDS_PER_SECOND = 2.3
export const ZH_CHARS_PER_MINUTE_READ = 400
export const EN_WORDS_PER_MINUTE_READ = 220

export function countCjk(text: string): number {
  return (text.match(CJK_RE) ?? []).length
}

export function countWords(text: string): number {
  return (text.match(WORD_RE) ?? []).length
}

export function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2
}

/**
 * Estimated spoken length of a line in seconds, rounded to the nearest 0.5s.
 * Chinese: characters / 4.5 per second. English: words / 2.3 per second.
 * Mixed text adds both parts.
 */
export function estimateSeconds(text: string, locale: Locale): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  const cjk = countCjk(trimmed)
  const words = countWords(trimmed)
  if (cjk === 0 && words === 0) return 0
  const seconds =
    locale === 'zh'
      ? cjk / ZH_CHARS_PER_SECOND + words / EN_WORDS_PER_SECOND
      : (cjk / ZH_CHARS_PER_SECOND) + words / EN_WORDS_PER_SECOND
  return Math.max(1, roundToHalf(seconds))
}

export function formatSeconds(seconds: number, locale: Locale): string {
  const fixed = (Math.round(seconds * 10) / 10).toFixed(1)
  return locale === 'zh' ? `${fixed} 秒` : `${fixed}s`
}

/** Counted units for article length: Chinese characters or English words. */
export function readingUnits(text: string, locale: Locale): number {
  if (locale === 'zh') return countCjk(text) + countWords(text)
  return countWords(text)
}

export function readMinutes(units: number, locale: Locale): number {
  if (units <= 0) return 0
  const perMinute = locale === 'zh' ? ZH_CHARS_PER_MINUTE_READ : EN_WORDS_PER_MINUTE_READ
  return Math.max(0.5, roundToHalf(units / perMinute))
}

export interface LineTiming {
  lineId: string
  seconds: number
  start: number
  end: number
  /** True when the line covers a 15-second boundary (a good place to change the picture). */
  crossesFifteen: boolean
}

export interface PackTiming {
  lines: LineTiming[]
  total: number
}

export function computeTimings(lines: PackLine[], locale: Locale): PackTiming {
  let cursor = 0
  const out: LineTiming[] = lines.map((line) => {
    const seconds = estimateSeconds(line.text, locale)
    const start = cursor
    const end = cursor + seconds
    cursor = end
    return {
      lineId: line.id,
      seconds,
      start,
      end,
      crossesFifteen: seconds > 0 && Math.floor(start / 15) < Math.floor(end / 15),
    }
  })
  return { lines: out, total: cursor }
}
