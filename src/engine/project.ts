import type { Answers, BackupTopic, ChecklistItem, Locale, Pack, PackLine, Project, TrackId } from './types'
import { DEFAULT_ANSWERS, TRACK_ORDER, isVideoTrack } from './types'
import { buildStarterPack } from './pack'
import { TRACK_META } from '../templates/tracks'

export function newMineProject(trackId: TrackId, answers: Answers, topicNote: string, locale: Locale): Project {
  const meta = TRACK_META[trackId][locale]
  const now = new Date().toISOString()
  return {
    id: `mine-${Date.now()}`,
    trackId,
    createdAt: now,
    updatedAt: now,
    answers,
    topicNote: topicNote.trim(),
    positioning: meta.positioningStarter,
    checks: {},
    pack: buildStarterPack(trackId, topicNote, locale),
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
    .map((line, index) => ({
      id: asString(line.id, `l${index + 1}`),
      role: (['hook', 'problem', 'context', 'point', 'turn', 'close'].includes(asString(line.role)) ? line.role : 'point') as PackLine['role'],
      text: asString(line.text),
      shotSize: video ? asString(line.shotSize) : undefined,
      visual: video ? asString(line.visual) : undefined,
      subtitle: video ? asString(line.subtitle) : undefined,
      heading: video ? undefined : asString(line.heading),
    }))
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
  return {
    id: asString(raw.id, `mine-${Date.now()}`),
    trackId: trackId as TrackId,
    createdAt: asString(raw.createdAt, now),
    updatedAt: now,
    answers,
    topicNote: asString(raw.topicNote),
    positioning: asString(raw.positioning, meta.positioningStarter),
    checks,
    pack,
  }
}

/** Applies a mapper to a project and refreshes updatedAt. */
export function withUpdate(project: Project, mapper: (draft: Project) => void): Project {
  const next: Project = JSON.parse(JSON.stringify(project)) as Project
  mapper(next)
  next.updatedAt = new Date().toISOString()
  return next
}
