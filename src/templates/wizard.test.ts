import { describe, expect, it } from 'vitest'
import type { Answers } from '../engine/types'
import { QUESTIONS, defaultAnswers, recommend, scoreAnswers } from './wizard'

const editing: Answers = { time: 'medium', face: 'face', tools: 'editor', format: 'short', goal: 'service', streak: 'yes', refs: 'yes' }
const wechat: Answers = { time: 'short', face: 'none', tools: 'writing', format: 'article', goal: 'trust', streak: 'yes', refs: 'yes' }
const comic: Answers = { time: 'long', face: 'none', tools: 'ai', format: 'comic', goal: 'portfolio', streak: 'yes', refs: 'yes' }
const persona: Answers = { time: 'medium', face: 'none', tools: 'ai', format: 'short', goal: 'affiliate', streak: 'yes', refs: 'notyet' }
const local: Answers = { time: 'medium', face: 'face', tools: 'phone', format: 'promo', goal: 'customers', streak: 'yes', refs: 'yes' }

describe('wizard questions', () => {
  it('covers the seven scored questions with unique option values', () => {
    expect(QUESTIONS).toHaveLength(7)
    expect(QUESTIONS.map((q) => q.id)).toEqual(['time', 'face', 'tools', 'format', 'goal', 'streak', 'refs'])
    for (const question of QUESTIONS) {
      const values = question.options.map((o) => o.value)
      expect(new Set(values).size).toBe(values.length)
      expect(question.prompt.en.length).toBeGreaterThan(5)
      expect(question.prompt.zh.length).toBeGreaterThan(3)
    }
  })

  it('default answers produce a valid recommendation', () => {
    const rec = recommend(defaultAnswers(), 'en')
    expect(rec.reasons.length).toBeGreaterThanOrEqual(2)
    expect(rec.primary).not.toBe(rec.backup)
  })
})

describe('recommend', () => {
  it('recommends editing explainers with WeChat articles as backup', () => {
    const rec = recommend(editing, 'en')
    expect(rec.primary).toBe('editing')
    expect(rec.backup).toBe('wechat')
    expect(rec.scores.editing).toBeGreaterThan(rec.scores.comic)
    expect(rec.reasons.some((r) => /on camera/i.test(r))).toBe(true)
  })

  it('recommends WeChat articles with AI comic shorts as backup', () => {
    const rec = recommend(wechat, 'en')
    expect(rec.primary).toBe('wechat')
    expect(rec.backup).toBe('comic')
    expect(rec.reasons.some((r) => /20–30 minutes/i.test(r))).toBe(true)
  })

  it('recommends AI comic shorts with virtual persona picks as backup', () => {
    const rec = recommend(comic, 'en')
    expect(rec.primary).toBe('comic')
    expect(rec.backup).toBe('persona')
  })

  it('recommends virtual persona picks with AI comic shorts as backup', () => {
    const rec = recommend(persona, 'en')
    expect(rec.primary).toBe('persona')
    expect(rec.backup).toBe('comic')
    expect(rec.scores.persona).toBeGreaterThan(rec.scores.editing)
  })

  it('recommends local business promo with editing explainers as backup', () => {
    const rec = recommend(local, 'en')
    expect(rec.primary).toBe('local')
    expect(rec.backup).toBe('editing')
    expect(rec.reasons.some((r) => /local shop/i.test(r))).toBe(true)
  })

  it('local business reasons are localized in Chinese', () => {
    const rec = recommend(local, 'zh')
    expect(rec.primary).toBe('local')
    expect(rec.reasons.every((r) => /[\u4e00-\u9fff]/.test(r))).toBe(true)
  })

  it('returns localized reasons', () => {
    const rec = recommend(editing, 'zh')
    expect(rec.reasons.length).toBeGreaterThanOrEqual(2)
    expect(rec.reasons.every((r) => /[\u4e00-\u9fff]/.test(r))).toBe(true)
  })

  it('is deterministic and never negative', () => {
    const a = scoreAnswers(wechat)
    const b = scoreAnswers(wechat)
    expect(a).toEqual(b)
    expect(Object.values(a).every((v) => v >= 0)).toBe(true)
  })
})
