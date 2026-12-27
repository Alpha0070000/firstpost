import { describe, expect, it } from 'vitest'
import { BUNDLED_PLAYBOOKS } from '../content/playbooks'
import { PLAYBOOK_INDUSTRIES, filterPlaybooks, mergePlaybooks, parsePlaybookCard } from './playbooks'
import { TRACK_ORDER } from './types'

describe('bundled playbook library', () => {
  it('has 16 unique cards: 8 per locale, every lane covered, four local industries', () => {
    expect(BUNDLED_PLAYBOOKS).toHaveLength(16)
    const ids = BUNDLED_PLAYBOOKS.map((card) => card.id)
    expect(new Set(ids).size).toBe(16)
    for (const locale of ['en', 'zh'] as const) {
      const cards = BUNDLED_PLAYBOOKS.filter((card) => card.locale === locale)
      expect(cards).toHaveLength(8)
      for (const track of TRACK_ORDER) {
        expect(cards.some((card) => card.trackId === track)).toBe(true)
      }
      const localIndustries = cards.filter((card) => card.trackId === 'local').map((card) => card.industry)
      expect(localIndustries.sort()).toEqual([...PLAYBOOK_INDUSTRIES].sort())
    }
  })

  it('every card has a title, steps and a tip in its own language', () => {
    for (const card of BUNDLED_PLAYBOOKS) {
      expect(card.title.length).toBeGreaterThan(4)
      expect(card.summary.length).toBeGreaterThan(10)
      expect(card.steps.length).toBeGreaterThanOrEqual(3)
      expect(card.tip.length).toBeGreaterThan(5)
      expect(card.platform.length).toBeGreaterThan(0)
      if (card.locale === 'zh') {
        expect(/[\u4e00-\u9fff]/.test(card.title)).toBe(true)
      } else {
        expect(/^[\x20-\x7e]+$/.test(card.title)).toBe(true)
      }
      if (card.trackId === 'local') expect(PLAYBOOK_INDUSTRIES).toContain(card.industry as (typeof PLAYBOOK_INDUSTRIES)[number])
      else expect(card.industry).toBeNull()
    }
  })
})

describe('parsePlaybookCard', () => {
  it('accepts a flattened card', () => {
    const card = parsePlaybookCard(BUNDLED_PLAYBOOKS[0])
    expect(card).toEqual(BUNDLED_PLAYBOOKS[0])
  })

  it('accepts a backend row with snake_case keys and a content object', () => {
    const row = {
      id: 'editing-en-v9',
      track_id: 'editing',
      locale: 'en',
      industry: null,
      version: 2,
      title: 'Cloud card',
      summary: 'From the backend',
      content: { platform: ['Douyin'], whenToUse: 'When testing', steps: ['One', 'Two', 'Three'], tip: 'A tip' },
    }
    expect(parsePlaybookCard(row)).toEqual({
      id: 'editing-en-v9',
      trackId: 'editing',
      locale: 'en',
      industry: null,
      version: 2,
      title: 'Cloud card',
      summary: 'From the backend',
      platform: ['Douyin'],
      whenToUse: 'When testing',
      steps: ['One', 'Two', 'Three'],
      tip: 'A tip',
    })
  })

  it('rejects malformed rows', () => {
    expect(parsePlaybookCard(null)).toBeNull()
    expect(parsePlaybookCard({ id: 'x', track_id: 'nope', locale: 'en', title: 't', content: { steps: ['a'] } })).toBeNull()
    expect(parsePlaybookCard({ id: 'x', track_id: 'editing', locale: 'fr', title: 't', content: { steps: ['a'] } })).toBeNull()
    expect(parsePlaybookCard({ id: 'x', track_id: 'editing', locale: 'en', title: '', content: { steps: ['a'] } })).toBeNull()
    expect(parsePlaybookCard({ id: 'x', track_id: 'editing', locale: 'en', title: 't', content: { steps: [] } })).toBeNull()
  })
})

describe('filter and merge', () => {
  it('filters by locale and lane, and by industry for the local lane', () => {
    expect(filterPlaybooks(BUNDLED_PLAYBOOKS, 'en', 'all', 'all')).toHaveLength(8)
    expect(filterPlaybooks(BUNDLED_PLAYBOOKS, 'zh', 'editing', 'all')).toHaveLength(1)
    expect(filterPlaybooks(BUNDLED_PLAYBOOKS, 'en', 'local', 'all')).toHaveLength(4)
    expect(filterPlaybooks(BUNDLED_PLAYBOOKS, 'en', 'local', 'restaurant').map((c) => c.id)).toEqual(['local-restaurant-en-v1'])
    expect(filterPlaybooks(BUNDLED_PLAYBOOKS, 'en', 'editing', 'restaurant')).toHaveLength(1)
  })

  it('lets the cloud copy win for the same id and keeps bundled cards for the rest', () => {
    const cloud = [{ ...BUNDLED_PLAYBOOKS[0], title: 'Updated in the cloud', version: 2 }]
    const merged = mergePlaybooks(BUNDLED_PLAYBOOKS, cloud)
    expect(merged).toHaveLength(16)
    const updated = merged.find((card) => card.id === BUNDLED_PLAYBOOKS[0].id)
    expect(updated?.title).toBe('Updated in the cloud')
    expect(updated?.version).toBe(2)
  })
})
