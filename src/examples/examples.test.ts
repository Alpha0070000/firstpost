import { describe, expect, it } from 'vitest'
import type { Locale } from '../engine/types'
import { TRACK_ORDER } from '../engine/types'
import { buildExampleProject } from './index'
import { PLANS } from '../templates/plans'
import { planProgress } from '../engine/plan'

const locales: Locale[] = ['en', 'zh']

describe('example projects', () => {
  for (const locale of locales) {
    for (const trackId of TRACK_ORDER) {
      it(`${locale} ${trackId}: pack is complete`, () => {
        const project = buildExampleProject(trackId, locale)
        expect(project.isExample).toBe(true)
        expect(project.trackId).toBe(trackId)
        expect(project.positioning.length).toBeGreaterThan(20)
        expect(project.pack.anchor).toHaveLength(4)
        expect(project.pack.anchor.every((f) => f.label && f.value)).toBe(true)
        expect(project.pack.topic.title.length).toBeGreaterThan(5)
        expect(project.pack.backups).toHaveLength(2)
        expect(project.pack.titles).toHaveLength(3)
        expect(project.pack.titles.every((t) => t.trim().length > 5)).toBe(true)
        expect(project.pack.lines.length).toBeGreaterThanOrEqual(5)
        expect(project.pack.lines.every((l) => l.text.trim().length > 0)).toBe(true)
        expect(project.pack.lines[0].role).toBe('hook')
        expect(project.pack.lines[project.pack.lines.length - 1].role).toBe('close')
        expect(project.pack.cover.main.length).toBeGreaterThan(3)
        expect(project.pack.checklist).toHaveLength(6)
        expect(project.shelf.length).toBeGreaterThanOrEqual(5)
        expect(project.shelf.every((item) => item.title.length > 5 && item.day >= 1 && item.day <= 7)).toBe(true)
        expect(project.reviews.length).toBeGreaterThanOrEqual(2)
        expect(project.reviews.every((review) => review.label.length > 0 && review.metrics.views >= 0)).toBe(true)
        if (trackId !== 'wechat') {
          expect(project.pack.lines.every((l) => Boolean(l.shotSize) && Boolean(l.visual))).toBe(true)
        } else {
          expect(project.pack.lines.every((l) => Boolean(l.heading))).toBe(true)
        }
      })
    }
  }

  it('example runway: 10 posts, the logged ones marked published', () => {
    const expectedPublished: Record<string, number> = { editing: 3, wechat: 2, comic: 2, persona: 2, local: 2 }
    for (const locale of locales) {
      for (const trackId of TRACK_ORDER) {
        const project = buildExampleProject(trackId, locale)
        expect(project.runway).toHaveLength(10)
        expect(project.runway.map((item) => item.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
        expect(project.runway.filter((item) => item.status === 'published')).toHaveLength(expectedPublished[trackId])
        expect(project.runway.filter((item) => item.status === 'published').every((item) => item.title.length > 0)).toBe(true)
      }
    }
  })

  it('example progress lands on Day 3 for every track', () => {
    for (const locale of locales) {
      for (const trackId of TRACK_ORDER) {
        const project = buildExampleProject(trackId, locale)
        const plan = PLANS[trackId][locale]
        expect(plan).toHaveLength(7)
        expect(plan.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7])
        const progress = planProgress(project, plan)
        expect(progress.done).toBeGreaterThan(0)
        expect(progress.currentDayIndex).toBe(2)
        expect(progress.dayDone.slice(0, 2)).toEqual([true, true])
      }
    }
  })

  it('every plan day has steps and done-when checks', () => {
    for (const locale of locales) {
      for (const trackId of TRACK_ORDER) {
        for (const day of PLANS[trackId][locale]) {
          expect(day.title.length).toBeGreaterThan(3)
          expect(day.goal.length).toBeGreaterThan(5)
          expect(day.steps.length).toBeGreaterThanOrEqual(2)
          expect(day.doneWhen.length).toBeGreaterThanOrEqual(1)
          expect(day.minutes).toBeGreaterThanOrEqual(20)
          expect(day.minutes).toBeLessThanOrEqual(60)
        }
      }
    }
  })
})
