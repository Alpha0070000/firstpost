import type { Locale, Pack, Project, TrackId } from './types'
import { TRACK_ORDER } from './types'
import { sanitizeImportedProject } from './project'

export const SHARE_SLUG_RE = /^[A-Za-z0-9_-]{16,64}$/
const SLUG_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'
const SLUG_LENGTH = 22

/**
 * A read-only snapshot of just the plan and the first content pack.
 * Deliberately excludes shelf items, reviews, runway and answers.
 */
export interface ShareSnapshot {
  v: 1
  trackId: TrackId
  locale: Locale
  positioning: string
  topicNote: string
  checks: Record<string, boolean>
  pack: Pack
}

function sanitizeChecks(raw: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {}
  if (typeof raw === 'object' && raw !== null && !Array.isArray(raw)) {
    for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
      if (/^d[1-7]s\d{1,2}$/.test(key) && value === true) out[key] = true
    }
  }
  return out
}

function cleanPack(pack: Pack): Pack {
  return {
    anchor: pack.anchor.map((f) => ({ label: f.label, value: f.value })),
    topic: { ...pack.topic },
    backups: pack.backups.map((b) => ({ ...b })),
    titles: [...pack.titles],
    lines: pack.lines.map((line) => ({ ...line })),
    cover: { ...pack.cover },
    checklist: pack.checklist.map((item) => ({ id: item.id, text: item.text, done: item.done })),
  }
}

export function buildShareSnapshot(project: Project, locale: Locale): ShareSnapshot {
  return {
    v: 1,
    trackId: project.trackId,
    locale,
    positioning: project.positioning,
    topicNote: project.topicNote,
    checks: sanitizeChecks(project.checks),
    pack: cleanPack(project.pack),
  }
}

/** Validates a snapshot read back from the backend. Returns null for anything malformed. */
export function sanitizeShareSnapshot(raw: unknown): ShareSnapshot | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null
  const obj = raw as Record<string, unknown>
  const trackId = obj.trackId
  if (typeof trackId !== 'string' || !TRACK_ORDER.includes(trackId as TrackId)) return null
  const locale: Locale = obj.locale === 'zh' ? 'zh' : 'en'
  const cleaned = sanitizeImportedProject({ trackId, positioning: obj.positioning, topicNote: obj.topicNote, checks: obj.checks, pack: obj.pack }, locale)
  if (!cleaned) return null
  return {
    v: 1,
    trackId: cleaned.trackId,
    locale,
    positioning: cleaned.positioning,
    topicNote: cleaned.topicNote,
    checks: sanitizeChecks(cleaned.checks),
    pack: cleaned.pack,
  }
}

export function isValidShareSlug(slug: string): boolean {
  return SHARE_SLUG_RE.test(slug)
}

/** 22 characters from a 64-symbol alphabet ≈ 132 bits of entropy. */
export function generateShareSlug(): string {
  const bytes = new Uint8Array(SLUG_LENGTH)
  globalThis.crypto.getRandomValues(bytes)
  let out = ''
  for (const byte of bytes) out += SLUG_ALPHABET[byte % SLUG_ALPHABET.length]
  return out
}
