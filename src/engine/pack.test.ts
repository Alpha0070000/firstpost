import { describe, expect, it } from 'vitest'
import { buildStarterPack, hookSeconds, packToMarkdown, packTotals } from './pack'
import { newMineProject, sanitizeImportedProject } from './project'
import { TRACK_META } from '../templates/tracks'
import { buildExampleProject } from '../examples'
import type { Answers } from './types'

const answers: Answers = { time: 'medium', face: 'face', tools: 'editor', format: 'short', goal: 'service', streak: 'yes', refs: 'yes' }

describe('buildStarterPack', () => {
  it('fills the topic into an editing starter pack (en)', () => {
    const pack = buildStarterPack('editing', 'jump cuts', 'en')
    expect(pack.titles).toHaveLength(3)
    expect(pack.titles.every((t) => t.includes('jump cuts'))).toBe(true)
    expect(pack.lines).toHaveLength(6)
    expect(pack.lines[0].role).toBe('hook')
    expect(pack.lines.every((l) => l.text.length > 0)).toBe(true)
    expect(pack.anchor).toHaveLength(4)
    expect(pack.checklist).toHaveLength(6)
    expect(pack.cover.main).toContain('jump cuts')
    expect(pack.topic.title).toContain('jump cuts')
  })

  it('uses the default topic when none is given and localizes to zh', () => {
    const pack = buildStarterPack('wechat', '', 'zh')
    expect(pack.lines).toHaveLength(7)
    expect(pack.lines.every((l) => typeof l.heading === 'string' && l.heading.length > 0)).toBe(true)
    expect(pack.titles).toHaveLength(3)
    expect(pack.lines[0].shotSize).toBeUndefined()
    expect(pack.topic.title).toContain('一个你踩过坑才学会的道理')
  })

  it('shortens long topics for the cover', () => {
    const pack = buildStarterPack('editing', 'a very long topic that would never fit on a cover in a hundred years', 'en')
    expect([...pack.cover.main].length).toBeLessThanOrEqual(30)
    expect(pack.cover.main.endsWith('…')).toBe(true)
  })
})

describe('pack totals and hook', () => {
  it('keeps the editing example inside the 45–60s target with a hook under 3s', () => {
    const example = buildExampleProject('editing', 'en')
    const totals = packTotals(example, 'en')
    expect(totals.status).toBe('in')
    expect(totals.total).toBeGreaterThanOrEqual(45)
    expect(totals.total).toBeLessThanOrEqual(60)
    expect(hookSeconds(example, 'en')).toBeLessThanOrEqual(3)
  })

  it('keeps the zh editing example inside the target', () => {
    const example = buildExampleProject('editing', 'zh')
    const totals = packTotals(example, 'zh')
    expect(totals.status).toBe('in')
    expect(hookSeconds(example, 'zh')).toBeLessThanOrEqual(3)
  })

  it('keeps the WeChat examples inside their length targets', () => {
    for (const locale of ['en', 'zh'] as const) {
      const example = buildExampleProject('wechat', locale)
      const totals = packTotals(example, locale)
      expect(totals.status).toBe('in')
      expect(totals.total).toBeGreaterThan(locale === 'zh' ? 1500 : 250)
    }
  })
})

describe('packToMarkdown', () => {
  it('exports all sections', () => {
    const example = buildExampleProject('editing', 'en')
    const md = packToMarkdown(example, 'en')
    expect(md).toContain('# FirstPost — Editing explainers')
    expect(md).toContain('Hide jump cuts with one 0.3-second zoom')
    expect(md).toContain('## Consistency anchor')
    expect(md).toContain('## Topic card')
    expect(md).toContain('## Three titles')
    expect(md).toContain('## Script & shot list')
    expect(md).toContain('## Cover copy')
    expect(md).toContain('## Publish checklist')
    expect(md).toContain('- [x]')
    expect(md).toContain('- [ ]')
  })

  it('exports the article outline with headings', () => {
    const example = buildExampleProject('wechat', 'en')
    const md = packToMarkdown(example, 'en')
    expect(md).toContain('## Outline & draft')
    expect(md).toContain('Opening: the moment')
  })
})

describe('projects', () => {
  it('creates a new mine project from the wizard', () => {
    const project = newMineProject('editing', answers, '  jump cuts  ', 'en')
    expect(project.trackId).toBe('editing')
    expect(project.topicNote).toBe('jump cuts')
    expect(project.positioning).toBe(TRACK_META.editing.en.positioningStarter)
    expect(project.checks).toEqual({})
    expect(project.pack.lines).toHaveLength(6)
    expect(project.shelf).toEqual([])
    expect(project.reviews).toEqual([])
    expect(project.runway).toHaveLength(10)
    expect(project.runway.every((item) => item.status === 'planned' && item.title === '')).toBe(true)
    expect(project.isExample).toBeUndefined()
  })

  it('rejects junk on import and round-trips a real project', () => {
    expect(sanitizeImportedProject(null, 'en')).toBeNull()
    expect(sanitizeImportedProject({ trackId: 'nope' }, 'en')).toBeNull()
    expect(sanitizeImportedProject({ trackId: 'editing', pack: { lines: [] } }, 'en')).toBeNull()

    const example = buildExampleProject('editing', 'en')
    const raw = JSON.parse(JSON.stringify(example)) as Record<string, unknown>
    ;(raw.checks as Record<string, boolean>).evil = true
    const cleaned = sanitizeImportedProject(raw, 'en')
    expect(cleaned).not.toBeNull()
    expect(cleaned?.trackId).toBe('editing')
    expect(cleaned?.pack.lines).toHaveLength(example.pack.lines.length)
    expect(cleaned?.pack.titles).toEqual(example.pack.titles)
    expect(cleaned?.checks.evil).toBeUndefined()
    expect(cleaned?.isExample).toBeUndefined()
    expect(cleaned?.shelf).toHaveLength(example.shelf.length)
    expect(cleaned?.reviews).toHaveLength(example.reviews.length)
    expect(cleaned?.runway).toHaveLength(10)
    expect(cleaned?.runway.filter((item) => item.status === 'published')).toHaveLength(3)
  })

  it('fills shelf, reviews and runway with safe defaults for projects saved before they existed', () => {
    const old = JSON.parse(JSON.stringify(buildExampleProject('editing', 'en'))) as Record<string, unknown>
    delete old.shelf
    delete old.reviews
    delete old.runway
    const cleaned = sanitizeImportedProject(old, 'en')
    expect(cleaned).not.toBeNull()
    expect(cleaned?.shelf).toEqual([])
    expect(cleaned?.reviews).toEqual([])
    expect(cleaned?.runway).toHaveLength(10)
    expect(cleaned?.runway.every((item) => item.status === 'planned')).toBe(true)
  })

  it('keeps a valid runway on import and ignores invalid entries', () => {
    const example = buildExampleProject('editing', 'en')
    const raw = JSON.parse(JSON.stringify(example)) as Record<string, unknown>
    raw.runway = [
      { index: 1, title: 'My first post', status: 'published' },
      { index: 2, title: 'Second', status: 'weird' },
      { index: 99, title: 'Out of range', status: 'published' },
    ]
    const cleaned = sanitizeImportedProject(raw, 'en')
    expect(cleaned?.runway).toHaveLength(10)
    expect(cleaned?.runway[0]).toEqual({ index: 1, title: 'My first post', status: 'published' })
    expect(cleaned?.runway[1]).toEqual({ index: 2, title: 'Second', status: 'planned' })
    expect(cleaned?.runway[9]).toEqual({ index: 10, title: '', status: 'planned' })
  })
})
