import type { ShelfItem, ShelfLane, TrackId } from './types'

export const SHELF_LANES: ShelfLane[] = [
  'positioning',
  'benchmarks',
  'topic',
  'script',
  'storyboard',
  'making',
  'packaging',
  'publishing',
  'review',
  'mindset',
]

/** Which plan day a kind of saving feeds into. Day numbers match every track's plan. */
export const LANE_DAY: Record<ShelfLane, number> = {
  positioning: 1,
  benchmarks: 1,
  topic: 2,
  script: 3,
  storyboard: 4,
  making: 5,
  packaging: 6,
  publishing: 6,
  review: 7,
  mindset: 1,
}

interface LaneRule {
  lane: ShelfLane
  keywords: string[]
}

/**
 * Deterministic keyword rules. The first matching lane wins, so the more
 * specific "danger" lanes (compliance) are checked before broad ones (tools).
 */
export const LANE_RULES: LaneRule[] = [
  {
    lane: 'publishing',
    keywords: ['平台规则', '规则', '违规', '限流', '合规', '审核', '违禁', '封号', '下架', '标注', 'platform rules', 'rules', 'compliance', 'limited', 'violat', 'banned', 'takedown', 'moderation', 'label'],
  },
  {
    lane: 'packaging',
    keywords: ['标题', '封面', '钩子', '开头', '前 3 秒', '前三秒', 'hook', 'title', 'cover', 'thumbnail', 'headline', 'first 3 seconds', 'first three seconds'],
  },
  {
    lane: 'storyboard',
    keywords: ['分镜', '镜头', '运镜', '景别', '拍摄', 'storyboard', 'shot list', 'shot', 'b-roll', 'broll', 'camera', 'framing'],
  },
  {
    lane: 'review',
    keywords: ['复盘', '数据', '播放量', '完播', '涨粉', '转化', '阅读量', '24 小时', '转发', 'analytics', 'review', 'metrics', 'views', 'completion', 'follower', 'funnel', '24 hours', 'saves', 'follows', 'shares'],
  },
  {
    lane: 'making',
    keywords: ['剪辑', '剪映', '配音', '字幕', '调色', '音效', '工具', '软件', '跳剪', '推镜', '角色', '一致', 'capcut', 'editing', 'editor', 'edit', 'subtitle', 'voice', 'zoom', 'jump cut', 'software', 'davinci', 'premiere', 'character', 'consistent', 'consistency', 'avatar'],
  },
  {
    lane: 'positioning',
    keywords: ['定位', '人设', '赛道', '变现', 'positioning', 'niche', 'persona', 'who you are', 'target audience'],
  },
  {
    lane: 'benchmarks',
    keywords: ['对标', '拆解', '账号分析', '竞品', 'benchmark', 'competitor', 'analyse', 'analyze', 'study accounts', 'reference account', 'break down', 'breakdown'],
  },
  {
    lane: 'script',
    keywords: ['脚本', '文案', '口播', '写作', '怎么写', '大纲', '初稿', '改稿', 'script', 'outline', 'draft', 'copywriting', 'write', 'writing'],
  },
  {
    lane: 'topic',
    keywords: ['选题', '热点', '话题', '爆款', 'topic', 'trend', 'idea', 'ideas'],
  },
  {
    lane: 'mindset',
    keywords: ['心态', '焦虑', '拖延', '坚持', '完美', 'overthink', 'anxious', 'anxiety', 'procrastinat', 'motivation', 'mindset', 'burnout', 'perfection', 'slow start'],
  },
]

/** Lanes that matter for a track's 7-day plan — used for the gap check. */
export const TRACK_LANES: Record<TrackId, ShelfLane[]> = {
  editing: ['positioning', 'benchmarks', 'topic', 'script', 'storyboard', 'making', 'packaging', 'publishing', 'review'],
  wechat: ['positioning', 'benchmarks', 'topic', 'script', 'packaging', 'publishing', 'review'],
  comic: ['positioning', 'benchmarks', 'topic', 'script', 'storyboard', 'making', 'packaging', 'publishing', 'review'],
  persona: ['positioning', 'benchmarks', 'topic', 'script', 'storyboard', 'making', 'packaging', 'publishing', 'review'],
  local: ['positioning', 'benchmarks', 'topic', 'script', 'storyboard', 'making', 'packaging', 'publishing', 'review'],
}

export function classifySaved(text: string): { lane: ShelfLane; day: number } {
  const lower = text.toLowerCase()
  for (const rule of LANE_RULES) {
    if (rule.keywords.some((keyword) => lower.includes(keyword.toLowerCase()))) {
      return { lane: rule.lane, day: LANE_DAY[rule.lane] }
    }
  }
  return { lane: 'mindset', day: LANE_DAY.mindset }
}

export interface ParsedShelfLine {
  title: string
  note: string
  url: string
}

const URL_RE = /https?:\/\/[^\s|｜]+/i

/**
 * Parses pasted text: one saved item per line. Optional parts are separated by
 * "|" (or "｜"): title | note | link. A URL anywhere on the line is pulled out.
 */
export function parseShelfInput(text: string): ParsedShelfLine[] {
  const out: ParsedShelfLine[] = []
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) continue
    let url = ''
    let rest = line
    const urlMatch = line.match(URL_RE)
    if (urlMatch) {
      url = urlMatch[0]
      rest = line.replace(urlMatch[0], ' ').trim()
    }
    const parts = rest
      .split(/[|｜]/)
      .map((part) => part.trim())
      .filter(Boolean)
    let title = parts[0] ?? ''
    const extra: string[] = []
    for (const part of parts.slice(1)) {
      if (!url && /^https?:\/\//i.test(part)) {
        url = part
      } else {
        extra.push(part)
      }
    }
    if (!title) {
      title = extra.shift() ?? url
    }
    if (!title) continue
    out.push({ title: title.slice(0, 200), note: extra.join(' · ').slice(0, 300), url })
    if (out.length >= 100) break
  }
  return out
}

export function makeShelfItems(parsed: ParsedShelfLine[], existingCount = 0): ShelfItem[] {
  const stamp = Date.now().toString(36)
  return parsed.map((line, index) => {
    const { lane, day } = classifySaved(`${line.title} ${line.note}`)
    return {
      id: `s${stamp}${existingCount + index}`,
      title: line.title,
      note: line.note,
      url: line.url,
      lane,
      day,
      done: false,
    }
  })
}

export interface ShelfStats {
  total: number
  done: number
  waiting: number
  counts: Record<ShelfLane, number>
  gaps: ShelfLane[]
}

export function shelfStats(items: ShelfItem[], trackId: TrackId): ShelfStats {
  const counts = Object.fromEntries(SHELF_LANES.map((lane) => [lane, 0])) as Record<ShelfLane, number>
  let done = 0
  for (const item of items) {
    counts[item.lane] = (counts[item.lane] ?? 0) + 1
    if (item.done) done += 1
  }
  const gaps = TRACK_LANES[trackId].filter((lane) => counts[lane] === 0)
  return { total: items.length, done, waiting: items.length - done, counts, gaps }
}

export function itemsForDay(items: ShelfItem[], day: number): ShelfItem[] {
  return items.filter((item) => item.day === day)
}
