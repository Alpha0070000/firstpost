import { describe, expect, it } from 'vitest'
import type { ReviewEntry, ReviewMetrics } from './types'
import { diagnose, diagnoseAll, makeReviewEntry, median, reviewSummary } from './review'
import { buildExampleProject } from '../examples'

function entry(metrics: Partial<ReviewMetrics>, id = 'r1'): ReviewEntry {
  return {
    id,
    createdAt: '2026-12-24T10:00:00.000Z',
    label: id,
    metrics: { views: 200, likes: 8, saves: 4, comments: 2, follows: 2, completion: 35, ...metrics },
    nextVariable: 'takeaway',
  }
}

describe('median', () => {
  it('handles odd, even and empty lists', () => {
    expect(median([])).toBe(0)
    expect(median([300])).toBe(300)
    expect(median([180, 320, 140])).toBe(180)
    expect(median([100, 200])).toBe(150)
    expect(median([50, 10, 100, 20])).toBe(35)
  })
})

describe('diagnose', () => {
  it('small sample: under 30 views changes nothing yet', () => {
    const d = diagnose(entry({ views: 20 }), [])
    expect(d.key).toBe('small-sample')
    expect(d.suggestedVariable).toBe('none')
  })

  it('hook: low completion points at the first three seconds', () => {
    const d = diagnose(entry({ views: 400, completion: 18 }), [])
    expect(d.key).toBe('hook')
    expect(d.suggestedVariable).toBe('hook')
  })

  it('packaging: views well below the user’s own median points at title or cover', () => {
    const d = diagnose(entry({ views: 100, completion: 32 }, 'r2'), [entry({ views: 320, completion: 32 }, 'r1')])
    expect(d.baseline).toBe(320)
    expect(d.viewsDeltaPct).toBe(-69)
    expect(d.key).toBe('packaging')
    expect(d.suggestedVariable).toBe('packaging')
  })

  it('value: watched but not saved or liked', () => {
    const d = diagnose(entry({ views: 200, likes: 2, saves: 1, comments: 0, follows: 0 }), [])
    expect(d.key).toBe('value')
    expect(d.suggestedVariable).toBe('takeaway')
  })

  it('reference: saves clearly outnumber likes', () => {
    const d = diagnose(entry({ views: 300, likes: 10, saves: 20 }), [])
    expect(d.key).toBe('reference')
    expect(d.suggestedVariable).toBe('series')
  })

  it('identity: liked but not followed', () => {
    const d = diagnose(entry({ views: 300, likes: 15, saves: 5, comments: 0, follows: 1 }), [])
    expect(d.key).toBe('identity')
    expect(d.suggestedVariable).toBe('cta')
  })

  it('questions: comments are asking things', () => {
    const d = diagnose(entry({ views: 200, likes: 8, saves: 4, comments: 10, follows: 3 }), [])
    expect(d.key).toBe('questions')
    expect(d.suggestedVariable).toBe('topic')
  })

  it('footfall: views came but no redemptions or visits (local business)', () => {
    const d = diagnose(entry({ views: 600, likes: 25, saves: 10, comments: 3, follows: 5, completion: 36, redemptions: 0, visits: 0 }), [])
    expect(d.key).toBe('footfall')
    expect(d.suggestedVariable).toBe('hook')
  })

  it('local business with redemptions is not flagged as footfall', () => {
    const d = diagnose(entry({ views: 600, likes: 25, saves: 10, comments: 3, follows: 5, completion: 36, redemptions: 4, visits: 0 }), [])
    expect(d.key).not.toBe('footfall')
  })

  it('footfall never fires for lanes without redemption or visit metrics', () => {
    const d = diagnose(entry({ views: 600, likes: 25, saves: 10, comments: 3, follows: 5, completion: 36 }), [])
    expect(d.key).not.toBe('footfall')
  })

  it('steady: solid signal with nothing to fix', () => {
    const d = diagnose(entry({ views: 300, likes: 12, saves: 6, comments: 1, follows: 5 }), [])
    expect(d.key).toBe('steady')
    expect(d.suggestedVariable).toBe('takeaway')
  })

  it('ignores zero-view history when computing the baseline', () => {
    const d = diagnose(entry({ views: 200 }, 'r3'), [entry({ views: 0 }, 'r1'), entry({ views: 100 }, 'r2')])
    expect(d.baseline).toBe(100)
  })
})

describe('diagnoseAll on example projects', () => {
  const cases: { track: 'editing' | 'wechat' | 'comic' | 'persona' | 'local'; keys: string[]; variables: string[] }[] = [
    { track: 'editing', keys: ['reference', 'identity', 'hook'], variables: ['series', 'cta', 'hook'] },
    { track: 'wechat', keys: ['reference', 'questions'], variables: ['series', 'topic'] },
    { track: 'comic', keys: ['steady', 'hook'], variables: ['takeaway', 'hook'] },
    { track: 'persona', keys: ['steady', 'hook'], variables: ['takeaway', 'hook'] },
    { track: 'local', keys: ['steady', 'footfall'], variables: ['takeaway', 'hook'] },
  ]
  for (const c of cases) {
    for (const locale of ['en', 'zh'] as const) {
      it(`${c.track} (${locale}) example diagnoses as seeded`, () => {
        const project = buildExampleProject(c.track, locale)
        const all = diagnoseAll(project.reviews)
        expect(all.map((a) => a.diagnosis.key)).toEqual(c.keys)
        expect(all.map((a) => a.entry.nextVariable)).toEqual(c.variables)
        expect(all.map((a) => a.diagnosis.suggestedVariable)).toEqual(c.variables)
      })
    }
  }
})

describe('reviewSummary and makeReviewEntry', () => {
  it('summarises the editing example', () => {
    const project = buildExampleProject('editing', 'en')
    const summary = reviewSummary(project.reviews)
    expect(summary.count).toBe(3)
    expect(summary.medianViews).toBe(180)
    expect(summary.medianEngagementPct).toBe(11.7)
    expect(summary.totalFollowers).toBe(3)
  })

  it('handles an empty history', () => {
    expect(reviewSummary([])).toEqual({ count: 0, medianViews: 0, medianEngagementPct: null, totalFollowers: 0 })
  })

  it('creates an entry with a fallback label and the chosen variable', () => {
    const created = makeReviewEntry('  ', { views: 10, likes: 0, saves: 0, comments: 0, follows: 0, completion: null }, 'hook')
    expect(created.label).toBe('Post')
    expect(created.nextVariable).toBe('hook')
    expect(created.id).toMatch(/^r/)
  })
})
