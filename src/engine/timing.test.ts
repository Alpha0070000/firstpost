import { describe, expect, it } from 'vitest'
import { computeTimings, countCjk, countWords, estimateSeconds, formatSeconds, readMinutes, readingUnits } from './timing'
import type { PackLine } from './types'

const words = (n: number) => Array.from({ length: n }, (_, i) => `w${i + 1}`).join(' ')

describe('counting', () => {
  it('counts English words including contractions', () => {
    expect(countWords("Hello world, it's a test.")).toBe(5)
  })

  it('counts CJK characters only', () => {
    expect(countCjk('第一条视频 looks fine 123')).toBe(5)
  })
})

describe('estimateSeconds', () => {
  it('returns 0 for empty text', () => {
    expect(estimateSeconds('   ', 'en')).toBe(0)
    expect(estimateSeconds('', 'zh')).toBe(0)
  })

  it('uses 2.3 words per second for English', () => {
    expect(estimateSeconds(words(23), 'en')).toBe(10)
    expect(estimateSeconds(words(7), 'en')).toBe(3)
  })

  it('uses 4.5 characters per second for Chinese', () => {
    expect(estimateSeconds('字'.repeat(45), 'zh')).toBe(10)
    expect(estimateSeconds('第一条视频看着发跳？看这里。', 'zh')).toBe(2.5)
  })

  it('rounds to the nearest half second with a 1s floor', () => {
    expect(estimateSeconds('一二三四五六七八', 'zh')).toBe(2)
    expect(estimateSeconds('Hi', 'en')).toBe(1)
  })

  it('formats seconds per locale', () => {
    expect(formatSeconds(3, 'en')).toBe('3.0s')
    expect(formatSeconds(3, 'zh')).toBe('3.0 秒')
  })
})

describe('article length', () => {
  it('counts characters for zh and words for en', () => {
    expect(readingUnits('新管理者第一周 5 件事', 'zh')).toBe(10)
    expect(readingUnits('Your first week as a new manager', 'en')).toBe(7)
    expect(readMinutes(0, 'en')).toBe(0)
    expect(readMinutes(400, 'zh')).toBe(1)
    expect(readMinutes(220, 'en')).toBe(1)
  })
})

describe('computeTimings', () => {
  it('accumulates start and end and marks 15-second boundaries', () => {
    const line = (id: string): PackLine => ({ id, role: 'point', text: words(15) })
    const timing = computeTimings([line('a'), line('b'), line('c')], 'en')
    expect(timing.total).toBe(19.5)
    expect(timing.lines[0]).toMatchObject({ start: 0, end: 6.5, crossesFifteen: false })
    expect(timing.lines[1]).toMatchObject({ start: 6.5, end: 13, crossesFifteen: false })
    expect(timing.lines[2]).toMatchObject({ start: 13, end: 19.5, crossesFifteen: true })
  })

  it('treats empty lines as zero-length without crossing a boundary', () => {
    const timing = computeTimings([{ id: 'a', role: 'hook', text: '' }], 'en')
    expect(timing.total).toBe(0)
    expect(timing.lines[0].crossesFifteen).toBe(false)
  })
})
