import type { Answers, BackupTopic, ChecklistItem, Locale, Pack, PackLine, Project, ReviewEntry, RunwayItem, ShelfItem, ShelfLane, TrackId, VariableKey } from './types'
import { DEFAULT_ANSWERS, TRACK_ORDER, isVideoTrack } from './types'
import { buildStarterPack } from './pack'
import { TRACK_META } from '../templates/tracks'
import { LANE_DAY, SHELF_LANES, classifySaved } from './shelf'
import { VARIABLE_KEYS } from './review'
import { defaultRunway } from './plan'

export function newMineProject(trackId: TrackId, answers: Answers, topicNote: string, locale: Locale, industry?: string | null): Project {
  const meta = TRACK_META[trackId][locale]
  const now = new Date().toISOString()
  return {
    id: `mine-${Date.now()}`,
    trackId,
    industry: trackId === 'local' ? (industry && ['restaurant', 'beauty', 'retail', 'repair'].includes(industry) ? industry : 'restaurant') : null,
    createdAt: now,
    updatedAt: now,
    answers,
    topicNote: topicNote.trim(),
    positioning: meta.positioningStarter,
    checks: {},
    pack: buildStarterPack(trackId, topicNote, locale),
    shelf: [],
    reviews: [],
    runway: defaultRunway(),
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

/**
 * Accepts an exported FirstPost JSON project and returns a sanitized Project,
 * or null when the input does not look like one. Unknown extra fields are dropped.
 */
export function sanitizeImportedProject(raw: unknown, fallbackLocale: Locale): Project | null {
  if (!isRecord(raw)) return null
  const trackId = raw.trackId
  if (typeof trackId !== 'string' || !TRACK_ORDER.includes(trackId as TrackId)) return null
  const packRaw = raw.pack
  if (!isRecord(packRaw)) return null
  if (!Array.isArray(packRaw.lines) || !Array.isArray(packRaw.titles) || !Array.isArray(packRaw.anchor) || !Array.isArray(packRaw.checklist)) {
    return null
  }
  const meta = TRACK_META[trackId as TrackId][fallbackLocale]
  const video = isVideoTrack(trackId as TrackId)
  const lines: PackLine[] = packRaw.lines
    .filter(isRecord)
    .map((line, index) => {
      const clean: PackLine = {
        id: asString(line.id, `l${index + 1}`),
        role: (['hook', 'problem', 'context', 'point', 'turn', 'close'].includes(asString(line.role)) ? line.role : 'point') as PackLine['role'],
        text: asString(line.text),
      }
      if (video) {
        clean.shotSize = asString(line.shotSize)
        clean.visual = asString(line.visual)
        clean.subtitle = asString(line.subtitle)
      } else if (typeof line.heading === 'string') {
        clean.heading = line.heading
      }
      return clean
    })
  if (lines.length === 0) return null
  const topicRaw = isRecord(packRaw.topic) ? packRaw.topic : {}
  const coverRaw = isRecord(packRaw.cover) ? packRaw.cover : {}
  const backups: BackupTopic[] = (Array.isArray(packRaw.backups) ? packRaw.backups : [])
    .filter(isRecord)
    .map((b) => ({ title: asString(b.title), angle: asString(b.angle) }))
  const checklist: ChecklistItem[] = packRaw.checklist.filter(isRecord).map((item, index) => ({
    id: asString(item.id, `${trackId}-c${index + 1}`),
    text: asString(item.text),
    done: Boolean(item.done),
  }))
  const anchor = packRaw.anchor.filter(isRecord).map((field) => ({ label: asString(field.label), value: asString(field.value) }))
  const pack: Pack = {
    anchor: anchor.length > 0 ? anchor : meta.anchor.map((f) => ({ ...f })),
    topic: {
      title: asString(topicRaw.title),
      who: asString(topicRaw.who),
      why: asString(topicRaw.why),
      angle: asString(topicRaw.angle),
    },
    backups,
    titles: packRaw.titles.map((title) => asString(title)).slice(0, 3),
    lines,
    cover: { main: asString(coverRaw.main), sub: asString(coverRaw.sub), corner: asString(coverRaw.corner) },
    checklist: checklist.length > 0 ? checklist : meta.checklist.map((text, index) => ({ id: `${trackId}-c${index + 1}`, text, done: false })),
  }
  const answersRaw = isRecord(raw.answers) ? raw.answers : {}
  const answers: Answers = {
    time: asString(answersRaw.time, DEFAULT_ANSWERS.time) as Answers['time'],
    face: asString(answersRaw.face, DEFAULT_ANSWERS.face) as Answers['face'],
    tools: asString(answersRaw.tools, DEFAULT_ANSWERS.tools) as Answers['tools'],
    format: asString(answersRaw.format, DEFAULT_ANSWERS.format) as Answers['format'],
    goal: asString(answersRaw.goal, DEFAULT_ANSWERS.goal) as Answers['goal'],
    streak: asString(answersRaw.streak, DEFAULT_ANSWERS.streak) as Answers['streak'],
    refs: asString(answersRaw.refs, DEFAULT_ANSWERS.refs) as Answers['refs'],
  }
  const checks: Record<string, boolean> = {}
  if (isRecord(raw.checks)) {
    for (const [key, value] of Object.entries(raw.checks)) {
      if (/^d[1-7]s\d{1,2}$/.test(key) && value === true) checks[key] = true
    }
  }
  const now = new Date().toISOString()
  const shelf: ShelfItem[] = (Array.isArray(raw.shelf) ? raw.shelf : [])
    .filter(isRecord)
    .map((item, index) => {
      const title = asString(item.title).slice(0, 200)
      const note = asString(item.note).slice(0, 300)
      const laneRaw = asString(item.lane) as ShelfLane
      const lane = SHELF_LANES.includes(laneRaw) ? laneRaw : classifySaved(`${title} ${note}`).lane
      const dayRaw = Number(item.day)
      const day = Number.isInteger(dayRaw) && dayRaw >= 1 && dayRaw <= 7 ? dayRaw : LANE_DAY[lane]
      return { id: asString(item.id, `s${index + 1}`), title, note, url: asString(item.url).slice(0, 500), lane, day, done: Boolean(item.done) }
    })
    .filter((item) => item.title.length > 0)
  const reviews: ReviewEntry[] = (Array.isArray(raw.reviews) ? raw.reviews : [])
    .filter(isRecord)
    .map((item, index) => {
      const m = isRecord(item.metrics) ? item.metrics : {}
      const num = (value: unknown) => {
        const n = Number(value)
        return Number.isFinite(n) && n >= 0 ? Math.round(n * 10) / 10 : 0
      }
      const completionRaw = m.completion
      const completion = completionRaw === null || completionRaw === undefined || completionRaw === '' ? null : Math.min(100, num(completionRaw))
      const optionalNumber = (value: unknown) => (value === null || value === undefined || value === '' ? null : num(value))
      const variableRaw = asString(item.nextVariable) as VariableKey
      return {
        id: asString(item.id, `r${index + 1}`),
        createdAt: asString(item.createdAt, now),
        label: asString(item.label, 'Post').slice(0, 120),
        metrics: {
          views: num(m.views),
          likes: num(m.likes),
          saves: num(m.saves),
          comments: num(m.comments),
          follows: num(m.follows),
          completion,
          redemptions: optionalNumber(m.redemptions),
          visits: optionalNumber(m.visits),
        },
        nextVariable: VARIABLE_KEYS.includes(variableRaw) ? variableRaw : 'takeaway',
      }
    })
  const runwayRaw = (Array.isArray(raw.runway) ? raw.runway : []).filter(isRecord)
  const runway: RunwayItem[] = defaultRunway().map((base) => {
    const found = runwayRaw.find((item) => Number(item.index) === base.index)
    if (!found) return base
    return { index: base.index, title: asString(found.title).slice(0, 120), status: found.status === 'published' ? 'published' : 'planned' }
  })
  const industryRaw = asString(raw.industry)
  const industry =
    trackId === 'local' ? (['restaurant', 'beauty', 'retail', 'repair'].includes(industryRaw) ? industryRaw : 'restaurant') : null
  return {
    id: asString(raw.id, `mine-${Date.now()}`),
    trackId: trackId as TrackId,
    industry,
    createdAt: asString(raw.createdAt, now),
    updatedAt: now,
    answers,
    topicNote: asString(raw.topicNote),
    positioning: asString(raw.positioning, meta.positioningStarter),
    checks,
    pack,
    shelf,
    reviews,
    runway,
  }
}

/** Applies a mapper to a project and refreshes updatedAt. */
export function withUpdate(project: Project, mapper: (draft: Project) => void): Project {
  const next: Project = JSON.parse(JSON.stringify(project)) as Project
  mapper(next)
  next.updatedAt = new Date().toISOString()
  return next
}
