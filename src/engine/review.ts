import type { ReviewEntry, ReviewMetrics, VariableKey } from './types'

export type DiagnosisKey =
  | 'small-sample'
  | 'hook'
  | 'footfall'
  | 'packaging'
  | 'value'
  | 'reference'
  | 'identity'
  | 'questions'
  | 'steady'

export const DIAGNOSIS_KEYS: DiagnosisKey[] = ['small-sample', 'hook', 'footfall', 'packaging', 'value', 'reference', 'identity', 'questions', 'steady']
export const VARIABLE_KEYS: VariableKey[] = ['hook', 'packaging', 'topic', 'takeaway', 'cta', 'series', 'length', 'none']

/** Minimum views before a rule-based read of the numbers is meaningful. */
export const MIN_VIEWS_TO_JUDGE = 30

export interface Diagnosis {
  key: DiagnosisKey
  suggestedVariable: VariableKey
  /** Median views of earlier posts, or null when there are none. */
  baseline: number | null
  /** Percent difference from the baseline, or null. */
  viewsDeltaPct: number | null
  /** (likes + saves) / views, or null when views is 0. */
  engagementRate: number | null
  /** saves / likes, or null when likes is 0. */
  saveLikeRatio: number | null
}

export function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export function engagementRate(metrics: ReviewMetrics): number | null {
  if (metrics.views <= 0) return null
  return (metrics.likes + metrics.saves) / metrics.views
}

/**
 * Rule-based reading of one post's numbers against the user's own earlier posts.
 * These are directional heuristics, not platform-official verdicts.
 */
export function diagnose(entry: ReviewEntry, historyBefore: ReviewEntry[]): Diagnosis {
  const m = entry.metrics
  const views = Math.max(0, m.views)
  const earlierViews = historyBefore.map((e) => e.metrics.views).filter((v) => v > 0)
  const baseline = earlierViews.length > 0 ? median(earlierViews) : null
  const viewsDeltaPct = baseline && baseline > 0 ? Math.round(((views - baseline) / baseline) * 100) : null
  const engagement = views > 0 ? (m.likes + m.saves) / views : null
  const saveLikeRatio = m.likes > 0 ? m.saves / m.likes : null

  let key: DiagnosisKey = 'steady'
  let suggestedVariable: VariableKey = 'takeaway'

  if (views < MIN_VIEWS_TO_JUDGE) {
    key = 'small-sample'
    suggestedVariable = 'none'
  } else if (m.completion !== null && m.completion < 25) {
    key = 'hook'
    suggestedVariable = 'hook'
  } else if ((m.redemptions != null || m.visits != null) && (m.redemptions ?? 0) + (m.visits ?? 0) === 0) {
    key = 'footfall'
    suggestedVariable = 'hook'
  } else if (baseline !== null && baseline >= MIN_VIEWS_TO_JUDGE && views < baseline * 0.6) {
    key = 'packaging'
    suggestedVariable = 'packaging'
  } else if (engagement !== null && engagement < 0.03) {
    key = 'value'
    suggestedVariable = 'takeaway'
  } else if (m.saves >= 3 && m.saves > m.likes * 1.2) {
    key = 'reference'
    suggestedVariable = 'series'
  } else if (engagement !== null && engagement >= 0.03 && m.likes / views >= 0.03 && m.follows / views < 0.01) {
    key = 'identity'
    suggestedVariable = 'cta'
  } else if (m.comments >= 3 && m.comments / views >= 0.04) {
    key = 'questions'
    suggestedVariable = 'topic'
  }

  return { key, suggestedVariable, baseline, viewsDeltaPct, engagementRate: engagement, saveLikeRatio }
}

export interface ReviewWithDiagnosis {
  entry: ReviewEntry
  diagnosis: Diagnosis
  index: number
}

/** Diagnoses every entry against the entries that came before it (chronological order). */
export function diagnoseAll(entries: ReviewEntry[]): ReviewWithDiagnosis[] {
  return entries.map((entry, index) => ({ entry, diagnosis: diagnose(entry, entries.slice(0, index)), index }))
}

export interface ReviewSummary {
  count: number
  medianViews: number
  medianEngagementPct: number | null
  totalFollowers: number
}

export function reviewSummary(entries: ReviewEntry[]): ReviewSummary {
  const views = entries.map((e) => e.metrics.views)
  const rates = entries.map((e) => engagementRate(e.metrics)).filter((r): r is number => r !== null)
  return {
    count: entries.length,
    medianViews: views.length ? median(views) : 0,
    medianEngagementPct: rates.length ? Math.round(median(rates) * 1000) / 10 : null,
    totalFollowers: entries.reduce((sum, e) => sum + e.metrics.follows, 0),
  }
}

export function makeReviewEntry(label: string, metrics: ReviewMetrics, nextVariable: VariableKey): ReviewEntry {
  return {
    id: `r${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`,
    createdAt: new Date().toISOString(),
    label: label.trim() || 'Post',
    metrics,
    nextVariable,
  }
}
