import { describe, expect, it } from 'vitest'
import { buildExampleProject } from '../examples'
import { SHARE_SLUG_RE, buildShareSnapshot, generateShareSlug, isValidShareSlug, sanitizeShareSnapshot } from './share'

describe('buildShareSnapshot', () => {
  it('keeps only plan and pack data — no shelf, reviews, runway or answers', () => {
    const project = buildExampleProject('editing', 'en')
    const snap = buildShareSnapshot(project, 'en')
    expect(snap.v).toBe(1)
    expect(snap.trackId).toBe('editing')
    expect(snap.locale).toBe('en')
    expect(snap.positioning).toBe(project.positioning)
    expect(snap.pack.titles).toEqual(project.pack.titles)
    expect(snap.pack.lines).toHaveLength(project.pack.lines.length)
    expect(Object.keys(snap.checks).length).toBeGreaterThan(0)
    const serialized = JSON.stringify(snap)
    expect(serialized).not.toContain('shelf')
    expect(serialized).not.toContain('reviews')
    expect(serialized).not.toContain('runway')
    expect(serialized).not.toContain('answers')
    expect(serialized).not.toContain('redemptions')
  })

  it('drops unknown check keys', () => {
    const project = buildExampleProject('local', 'zh')
    project.checks.evil = true
    project.checks.d9s1 = true
    const snap = buildShareSnapshot(project, 'zh')
    expect(snap.checks.evil).toBeUndefined()
    expect(snap.checks.d9s1).toBeUndefined()
  })
})

describe('sanitizeShareSnapshot', () => {
  it('round-trips a real snapshot', () => {
    for (const track of ['editing', 'wechat', 'local'] as const) {
      for (const locale of ['en', 'zh'] as const) {
        const snap = buildShareSnapshot(buildExampleProject(track, locale), locale)
        const back = sanitizeShareSnapshot(JSON.parse(JSON.stringify(snap)))
        expect(back).toEqual(snap)
      }
    }
  })

  it('rejects malformed input', () => {
    expect(sanitizeShareSnapshot(null)).toBeNull()
    expect(sanitizeShareSnapshot({ trackId: 'nope', pack: {} })).toBeNull()
    expect(sanitizeShareSnapshot({ trackId: 'editing', pack: { lines: [] } })).toBeNull()
  })
})

describe('share slugs', () => {
  it('generates 22-character URL-safe slugs that pass validation', () => {
    const slugs = new Set<string>()
    for (let i = 0; i < 200; i += 1) {
      const slug = generateShareSlug()
      expect(slug).toHaveLength(22)
      expect(SHARE_SLUG_RE.test(slug)).toBe(true)
      expect(isValidShareSlug(slug)).toBe(true)
      slugs.add(slug)
    }
    expect(slugs.size).toBe(200)
  })

  it('rejects short or unsafe slugs', () => {
    expect(isValidShareSlug('short')).toBe(false)
    expect(isValidShareSlug('has space in it 1234567890')).toBe(false)
    expect(isValidShareSlug('a/b/c/d/e/f/g/h/i/j/k/l')).toBe(false)
  })
})
