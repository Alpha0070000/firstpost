import { describe, expect, it } from 'vitest'
import { classifySaved, itemsForDay, makeShelfItems, parseShelfInput, shelfStats } from './shelf'
import { buildExampleProject } from '../examples'

describe('classifySaved', () => {
  it('classifies English titles into the expected lanes', () => {
    expect(classifySaved('How to hide jump cuts with a quick zoom').lane).toBe('making')
    expect(classifySaved('Three ways to write a hook in the first 3 seconds').lane).toBe('packaging')
    expect(classifySaved('Stop overthinking: post before you feel ready').lane).toBe('mindset')
    expect(classifySaved('How to pick a topic your viewers actually search for').lane).toBe('topic')
    expect(classifySaved('What to write in your first shot list').lane).toBe('storyboard')
    expect(classifySaved('Platform rules: why “guaranteed results” gets posts limited').lane).toBe('publishing')
    expect(classifySaved('How to read your first 24 hours of views').lane).toBe('review')
    expect(classifySaved('Finding your niche: who you write for').lane).toBe('positioning')
    expect(classifySaved('How to study accounts and break down their structure').lane).toBe('benchmarks')
  })

  it('classifies Chinese titles into the expected lanes', () => {
    expect(classifySaved('切掉口头禅后，用一个推镜藏住跳剪').lane).toBe('making')
    expect(classifySaved('钩子怎么写：前三秒留住人的三种开头').lane).toBe('packaging')
    expect(classifySaved('别等准备好了再发：第一条视频先发出去再改').lane).toBe('mindset')
    expect(classifySaved('怎么选一个观众真的会搜的选题').lane).toBe('topic')
    expect(classifySaved('第一条分镜表里该写什么').lane).toBe('storyboard')
    expect(classifySaved('平台规则：为什么写「保证有效」会被限流').lane).toBe('publishing')
    expect(classifySaved('发出去 24 小时，先看这几个数据').lane).toBe('review')
    expect(classifySaved('怎么找对标账号并拆解结构').lane).toBe('benchmarks')
  })

  it('falls back to mindset for anything unrecognised and always returns a plan day', () => {
    const result = classifySaved('a random note with no keywords')
    expect(result.lane).toBe('mindset')
    expect(result.day).toBeGreaterThanOrEqual(1)
    expect(result.day).toBeLessThanOrEqual(7)
  })
})

describe('parseShelfInput', () => {
  it('parses title | note | url lines and extracts links anywhere', () => {
    const parsed = parseShelfInput(
      ['How to write a hook | try on my next title | https://example.com/hooks', 'https://example.com/only-a-link', '  ', '用推镜藏住跳剪｜在第一条片子上试试'].join('\n'),
    )
    expect(parsed).toHaveLength(3)
    expect(parsed[0]).toEqual({ title: 'How to write a hook', note: 'try on my next title', url: 'https://example.com/hooks' })
    expect(parsed[1]).toEqual({ title: 'https://example.com/only-a-link', note: '', url: 'https://example.com/only-a-link' })
    expect(parsed[2]).toEqual({ title: '用推镜藏住跳剪', note: '在第一条片子上试试', url: '' })
  })

  it('returns nothing for empty input', () => {
    expect(parseShelfInput('   \n\n ')).toEqual([])
  })

  it('caps a single paste at 100 items', () => {
    const lines = Array.from({ length: 130 }, (_, i) => `Saved item ${i + 1}`).join('\n')
    expect(parseShelfInput(lines)).toHaveLength(100)
  })
})

describe('makeShelfItems', () => {
  it('assigns a lane, a plan day and done=false to each parsed line', () => {
    const items = makeShelfItems(parseShelfInput('How to write a hook in the first 3 seconds\nHow to pick a topic viewers search for'), 0)
    expect(items).toHaveLength(2)
    expect(items[0]).toMatchObject({ lane: 'packaging', day: 6, done: false })
    expect(items[1]).toMatchObject({ lane: 'topic', day: 2, done: false })
    expect(items[0].id).not.toBe(items[1].id)
  })
})

describe('shelfStats on example projects', () => {
  it('editing example: 7 saved, 2 turned into actions, gaps are positioning and benchmarks', () => {
    const project = buildExampleProject('editing', 'en')
    const stats = shelfStats(project.shelf, project.trackId)
    expect(stats.total).toBe(7)
    expect(stats.done).toBe(2)
    expect(stats.waiting).toBe(5)
    expect(stats.gaps).toEqual(['positioning', 'benchmarks', 'script'])
    expect(stats.counts.making).toBe(1)
    expect(stats.counts.packaging).toBe(1)
  })

  it('wechat example: only benchmarks is missing', () => {
    const project = buildExampleProject('wechat', 'zh')
    const stats = shelfStats(project.shelf, project.trackId)
    expect(stats.total).toBe(6)
    expect(stats.done).toBe(1)
    expect(stats.gaps).toEqual(['benchmarks'])
  })

  it('comic and persona examples classify every seeded item as intended', () => {
    for (const locale of ['en', 'zh'] as const) {
      const comic = buildExampleProject('comic', locale)
      const comicStats = shelfStats(comic.shelf, comic.trackId)
      expect(comicStats.gaps).toEqual(['positioning', 'benchmarks', 'storyboard', 'packaging'])
      expect(comicStats.done).toBe(2)
      const persona = buildExampleProject('persona', locale)
      const personaStats = shelfStats(persona.shelf, persona.trackId)
      expect(personaStats.gaps).toEqual(['positioning', 'benchmarks', 'storyboard', 'packaging'])
      expect(personaStats.done).toBe(2)
    }
  })

  it('every seeded example item classifies to the lane it was declared with', () => {
    for (const locale of ['en', 'zh'] as const) {
      for (const track of ['editing', 'wechat', 'comic', 'persona', 'local'] as const) {
        const project = buildExampleProject(track, locale)
        for (const item of project.shelf) {
          const guessed = classifySaved(`${item.title} ${item.note}`)
          expect(guessed.lane, `${locale} ${track}: ${item.title}`).toBe(item.lane)
          expect(item.day).toBe(guessed.day)
        }
      }
    }
  })

  it('local example: 5 saved items, 2 turned into actions, gaps are positioning, benchmarks, script and making', () => {
    for (const locale of ['en', 'zh'] as const) {
      const project = buildExampleProject('local', locale)
      const stats = shelfStats(project.shelf, project.trackId)
      expect(stats.total).toBe(5)
      expect(stats.done).toBe(2)
      expect(stats.gaps).toEqual(['positioning', 'benchmarks', 'script', 'making'])
    }
  })

  it('itemsForDay groups saved items by plan day', () => {
    const project = buildExampleProject('editing', 'en')
    expect(itemsForDay(project.shelf, 6).map((item) => item.lane)).toEqual(['packaging', 'publishing'])
    expect(itemsForDay(project.shelf, 3)).toEqual([])
  })
})
