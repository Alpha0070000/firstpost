export type Locale = 'en' | 'zh'

export type TrackId = 'editing' | 'comic' | 'wechat' | 'persona' | 'local'

export type TimeAnswer = 'short' | 'medium' | 'long'
export type FaceAnswer = 'face' | 'voice' | 'none'
export type ToolsAnswer = 'phone' | 'editor' | 'ai' | 'writing'
export type FormatAnswer = 'short' | 'promo' | 'comic' | 'article' | 'unsure'
export type GoalAnswer = 'portfolio' | 'service' | 'affiliate' | 'trust' | 'customers' | 'unsure'
export type StreakAnswer = 'yes' | 'unsure'
export type RefsAnswer = 'yes' | 'notyet'

export interface Answers {
  time: TimeAnswer
  face: FaceAnswer
  tools: ToolsAnswer
  format: FormatAnswer
  goal: GoalAnswer
  streak: StreakAnswer
  refs: RefsAnswer
}

export const DEFAULT_ANSWERS: Answers = {
  time: 'medium',
  face: 'voice',
  tools: 'editor',
  format: 'unsure',
  goal: 'unsure',
  streak: 'yes',
  refs: 'notyet',
}

export type Role = 'hook' | 'problem' | 'context' | 'point' | 'turn' | 'close'

export interface PackLine {
  id: string
  role: Role
  /** Spoken line for video tracks; section draft for the article track. */
  text: string
  /** Video tracks only. */
  shotSize?: string
  visual?: string
  subtitle?: string
  /** Article track only. */
  heading?: string
}

export interface AnchorField {
  label: string
  value: string
}

export interface TopicCard {
  title: string
  who: string
  why: string
  angle: string
}

export interface BackupTopic {
  title: string
  angle: string
}

export interface ChecklistItem {
  id: string
  text: string
  done: boolean
}

export interface Pack {
  anchor: AnchorField[]
  topic: TopicCard
  backups: BackupTopic[]
  titles: string[]
  lines: PackLine[]
  cover: { main: string; sub: string; corner: string }
  checklist: ChecklistItem[]
}

export type ShelfLane =
  | 'positioning'
  | 'benchmarks'
  | 'topic'
  | 'script'
  | 'storyboard'
  | 'making'
  | 'packaging'
  | 'publishing'
  | 'review'
  | 'mindset'

export interface ShelfItem {
  id: string
  title: string
  note: string
  url: string
  lane: ShelfLane
  /** Plan day this kind of saving belongs to (1–7). */
  day: number
  /** True once the user has actually turned it into an action. */
  done: boolean
}

export type VariableKey = 'hook' | 'packaging' | 'topic' | 'takeaway' | 'cta' | 'series' | 'length' | 'none'

export interface ReviewMetrics {
  views: number
  likes: number
  saves: number
  comments: number
  follows: number
  /** Average completion in percent (0–100) when the platform shows it, otherwise null. */
  completion: number | null
  /** Local-business lane only: group-buy vouchers redeemed. Absent/undefined for other lanes. */
  redemptions?: number | null
  /** Local-business lane only: in-store visits reported by the owner. Absent/undefined for other lanes. */
  visits?: number | null
}

export interface ReviewEntry {
  id: string
  createdAt: string
  label: string
  metrics: ReviewMetrics
  /** The single variable the user will change in the next post. */
  nextVariable: VariableKey
}

export type RunwayStatus = 'planned' | 'published'

export interface RunwayItem {
  /** 1–10 */
  index: number
  title: string
  status: RunwayStatus
}

export interface Project {
  id: string
  trackId: TrackId
  createdAt: string
  updatedAt: string
  answers: Answers
  topicNote: string
  positioning: string
  checks: Record<string, boolean>
  pack: Pack
  shelf: ShelfItem[]
  reviews: ReviewEntry[]
  /** The 10-post cold-start runway: publish ten before judging the format. */
  runway: RunwayItem[]
  /** Local-business lane only: restaurant | beauty | retail | repair. */
  industry?: string | null
  isExample?: boolean
}

export const TRACK_ORDER: TrackId[] = ['editing', 'wechat', 'comic', 'persona', 'local']

export function isVideoTrack(trackId: TrackId): boolean {
  return trackId !== 'wechat'
}
