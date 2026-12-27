import { describe, expect, it } from 'vitest'
import { lintTexts, lintUnitLabel, splitSentences } from './linter'
import { buildExampleProject } from '../examples'

describe('lintTexts', () => {
  it('flags English template phrases', () => {
    const notes = lintTexts(["In today's fast-paced world, let's dive in."], 'en', false)
    expect(notes.some((n) => n.kind === 'cliche')).toBe(true)
    expect(notes.find((n) => n.kind === 'cliche')?.params?.phrase).toBe("in today's fast-paced world")
  })

  it('flags Chinese template phrases', () => {
    const notes = lintTexts(['在这个快节奏的时代，让我们一起成长。'], 'zh', false)
    expect(notes.some((n) => n.kind === 'cliche')).toBe(true)
    expect(notes.find((n) => n.kind === 'cliche')?.params?.phrase).toBe('在这个快节奏的时代')
  })

  it('flags promise-like wording', () => {
    const en = lintTexts(['This method is guaranteed to work.'], 'en', false)
    expect(en.some((n) => n.kind === 'promise')).toBe(true)
    const zh = lintTexts(['照做就能月入过万。'], 'zh', false)
    expect(zh.some((n) => n.kind === 'promise')).toBe(true)
  })

  it('flags over-long sentences with their count and unit', () => {
    const en = lintTexts(['one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen'], 'en', false)
    const longEn = en.find((n) => n.kind === 'long')
    expect(longEn?.params?.count).toBe(17)
    expect(longEn?.params?.unit).toBe('words')

    const zh = lintTexts(['这是一个特别特别长的句子用来测试字数统计功能是否能够准确地数出超过三十个汉字的情况发生'], 'zh', false)
    const longZh = zh.find((n) => n.kind === 'long')
    expect(longZh?.params?.unit).toBe('chars')
    expect(Number(longZh?.params?.count)).toBeGreaterThan(30)
  })

  it('flags three or more filler words in one line', () => {
    const notes = lintTexts(['I actually really just wanted to say this.'], 'en', false)
    const filler = notes.find((n) => n.kind === 'filler')
    expect(filler?.params?.count).toBe(3)
  })

  it('checks the hook length and the close for a call to action on video packs', () => {
    const notes = lintTexts(['one two three four five six seven eight nine ten', 'A short close with no ask.'], 'en', true)
    expect(notes.find((n) => n.kind === 'hook')?.params?.seconds).toBe(4.5)
    expect(notes.some((n) => n.kind === 'cta')).toBe(true)

    const withAsk = lintTexts(['Your first video feels jumpy. Watch this.', 'Try it on your next cut, then tell me which step stopped you.'], 'en', true)
    expect(withAsk).toEqual([])
  })

  it('does not run video-only checks on article outlines', () => {
    const notes = lintTexts(['one two three four five six seven eight nine ten', 'A short close with no ask.'], 'en', false)
    expect(notes.some((n) => n.kind === 'hook' || n.kind === 'cta')).toBe(false)
  })

  it('the finished English and Chinese editing examples pass with no notes', () => {
    for (const locale of ['en', 'zh'] as const) {
      const project = buildExampleProject('editing', locale)
      const notes = lintTexts(project.pack.lines.map((line) => line.text), locale, true)
      expect(notes).toEqual([])
    }
  })

  it('ignores empty lines', () => {
    expect(lintTexts(['', '   '], 'en', true)).toEqual([])
  })
})

describe('helpers', () => {
  it('splits sentences on both CJK and Latin punctuation', () => {
    expect(splitSentences('One. Two! 三。四？五')).toEqual(['One', 'Two', '三', '四', '五'])
  })

  it('labels units per locale', () => {
    expect(lintUnitLabel('words', 'en')).toBe('words')
    expect(lintUnitLabel('words', 'zh')).toBe('个字')
  })
})
