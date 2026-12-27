import type { Locale, TrackId } from './types'
import { TRACK_ORDER } from './types'

export const PLAYBOOK_INDUSTRIES = ['restaurant', 'beauty', 'retail', 'repair'] as const

export interface PlaybookCard {
  id: string
  trackId: TrackId
  locale: Locale
  industry: string | null
  version: number
  title: string
  summary: string
  platform: string[]
  whenToUse: string
  steps: string[]
  tip: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function str(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function strArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

/**
 * Accepts either a flattened card or a backend row ({ id, track_id, locale, industry,
 * version, title, summary, content: { platform, whenToUse, steps, tip } }).
 */
export function parsePlaybookCard(input: unknown): PlaybookCard | null {
  if (!isRecord(input)) return null
  const id = str(input.id)
  const trackId = str(input.trackId ?? input.track_id) as TrackId
  const locale = str(input.locale) as Locale
  if (!id || !TRACK_ORDER.includes(trackId) || (locale !== 'en' && locale !== 'zh')) return null
  const versionRaw = Number(input.version)
  const version = Number.isFinite(versionRaw) && versionRaw >= 1 ? Math.floor(versionRaw) : 1
  const industryRaw = input.industry
  const industry = typeof industryRaw === 'string' && industryRaw.length > 0 ? industryRaw : null
  const title = str(input.title)
  const summary = str(input.summary)
  if (!title) return null
  const content = isRecord(input.content) ? input.content : input
  const platform = strArray(content.platform)
  const whenToUse = str(content.whenToUse)
  const steps = strArray(content.steps)
  const tip = str(content.tip)
  if (steps.length === 0) return null
  return { id, trackId, locale, industry, version, title, summary, platform, whenToUse, steps, tip }
}

export function filterPlaybooks(
  cards: PlaybookCard[],
  locale: Locale,
  trackId: TrackId | 'all',
  industry: string | 'all',
): PlaybookCard[] {
  return cards.filter((card) => {
    if (card.locale !== locale) return false
    if (trackId !== 'all' && card.trackId !== trackId) return false
    if (trackId === 'local' && industry !== 'all' && card.industry !== industry) return false
    return true
  })
}

/** Merge cloud rows over the bundled fallback: cloud wins for the same id, bundled fills gaps. */
export function mergePlaybooks(bundled: PlaybookCard[], cloud: PlaybookCard[]): PlaybookCard[] {
  const byId = new Map<string, PlaybookCard>()
  for (const card of bundled) byId.set(card.id, card)
  for (const card of cloud) byId.set(card.id, card)
  return [...byId.values()]
}
