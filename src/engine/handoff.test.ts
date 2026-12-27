import { describe, expect, it } from 'vitest'
import { buildHandoff, buildHandoffBrief, buildStoryboardJson, handoffFilenameBase } from './handoff'
import { buildExampleProject } from '../examples'

describe('buildHandoffBrief', () => {
  it('builds an English brief for a video pack with rules, script and checklist', () => {
    const project = buildExampleProject('editing', 'en')
    const brief = buildHandoffBrief(project, 'en')
    expect(brief).toContain('# Agent brief — Editing explainers')
    expect(brief).toContain('## Rules for you')
    expect(brief).toContain('Do not publish, post or message anyone for me')
    expect(brief).toContain(project.positioning)
    expect(brief).toContain('Hide jump cuts with one 0.3-second zoom')
    expect(brief).toContain('## Script & shot list')
    expect(brief).toContain('Total: 47.0s')
    expect(brief).toContain('Shot: Close-up — Talking head, zoomed in, mid-gesture; captions on')
    expect(brief).toContain('## My publish checklist')
    expect(brief).toContain('- [x]')
    expect(brief).toContain('- [ ]')
  })

  it('builds a Chinese brief for an article outline', () => {
    const project = buildExampleProject('wechat', 'zh')
    const brief = buildHandoffBrief(project, 'zh')
    expect(brief).toContain('# 给 Agent 的简报 — 公众号')
    expect(brief).toContain('## 给你的规则')
    expect(brief).toContain('## 大纲与草稿')
    expect(brief).toContain('当上管理者后的第一周：先做这三件事，再谈改变')
    expect(brief).toContain('开头：那个周一')
    expect(brief).not.toContain('undefined')
  })

  it('never leaves template placeholders unresolved in the framing text', () => {
    for (const track of ['editing', 'wechat', 'comic', 'persona'] as const) {
      for (const locale of ['en', 'zh'] as const) {
        const brief = buildHandoffBrief(buildExampleProject(track, locale), locale)
        expect(brief).not.toContain('{')
        expect(brief.length).toBeGreaterThan(400)
      }
    }
  })
})

describe('buildStoryboardJson', () => {
  it('exports machine-readable timed lines for a video track', () => {
    const project = buildExampleProject('editing', 'en')
    const parsed = JSON.parse(buildStoryboardJson(project, 'en')) as {
      schema: string
      track: string
      timing: { totalSeconds: number; unit: string; targetSeconds: number[] }
      lines: { index: number; role: string; text: string; estimatedSeconds: number; startsAtSeconds: number; shot: { size: string; onScreen: string; onScreenWords: string } }[]
      checklist: unknown[]
    }
    expect(parsed.schema).toBe('firstpost.handoff.v1')
    expect(parsed.track).toBe('editing')
    expect(parsed.timing.unit).toBe('seconds')
    expect(parsed.timing.totalSeconds).toBe(47)
    expect(parsed.timing.targetSeconds).toEqual([45, 60])
    expect(parsed.lines).toHaveLength(7)
    expect(parsed.lines[0]).toMatchObject({ index: 1, role: 'hook', estimatedSeconds: 3, startsAtSeconds: 0 })
    expect(parsed.lines[0].shot.size).toBe('Close-up')
    expect(parsed.checklist).toHaveLength(6)
  })

  it('exports sections and reading length for the article track', () => {
    const project = buildExampleProject('wechat', 'en')
    const parsed = JSON.parse(buildStoryboardJson(project, 'en')) as {
      timing?: unknown
      reading: { unit: string; totalUnits: number; estimatedMinutes: number; targetUnits: number[] }
      sections: { index: number; heading: string; draft: string; units: number; role: string }[]
    }
    expect(parsed.timing).toBeUndefined()
    expect(parsed.reading.unit).toBe('words')
    expect(parsed.reading.totalUnits).toBeGreaterThanOrEqual(250)
    expect(parsed.sections).toHaveLength(7)
    expect(parsed.sections[0].heading).toBe('Opening: the moment')
    expect(parsed.sections[0].draft.length).toBeGreaterThan(20)
  })
})

describe('buildHandoff and filename', () => {
  it('returns a consistent bundle with a safe filename base', () => {
    const project = buildExampleProject('persona', 'en')
    const bundle = buildHandoff(project, 'en')
    expect(bundle.filenameBase).toBe('firstpost-persona-i-m-nova-an-ai-presenter-handoff')
    expect(bundle.brief).toBe(buildHandoffBrief(project, 'en'))
    expect(bundle.json).toBe(buildStoryboardJson(project, 'en'))
    expect(handoffFilenameBase(buildExampleProject('wechat', 'zh'))).toBe('firstpost-wechat-handoff')
  })
})
