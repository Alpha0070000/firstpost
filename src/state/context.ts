import { createContext, useContext } from 'react'
import type { Dispatch } from 'react'
import type { Locale, Project, TrackId } from '../engine/types'
import type { Ui } from '../i18n/ui'

export type Scope = 'mine' | 'example'

export interface StoreState {
  schemaVersion: 1
  lang: Locale
  active: Scope
  exampleTrack: TrackId
  mine: Project | null
  /** Example projects keyed `${lang}:${trackId}`, persisted so edits survive reloads. */
  examples: Record<string, Project>
}

export type StoreAction =
  | { type: 'SET_LANG'; lang: Locale }
  | { type: 'SET_ACTIVE'; active: Scope }
  | { type: 'SET_EXAMPLE_TRACK'; trackId: TrackId }
  | { type: 'CREATE_MINE'; project: Project }
  | { type: 'SET_MINE'; project: Project }
  | { type: 'DELETE_MINE' }
  | { type: 'SET_EXAMPLE'; key: string; project: Project }
  | { type: 'RESET_EXAMPLE'; key: string; project: Project }
  | { type: 'ENSURE_EXAMPLE'; key: string; project: Project }

export interface StoreValue {
  state: StoreState
  dispatch: Dispatch<StoreAction>
  lang: Locale
  ui: Ui
  scope: Scope
  project: Project | null
  /** Mutate a deep copy of the active project and save it. */
  apply: (mapper: (draft: Project) => void) => void
  storageOk: boolean
}

export const StoreContext = createContext<StoreValue | null>(null)

export function useStore(): StoreValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('StoreProvider is missing')
  return value
}

/**
 * Bump when the shipped example content changes: a new key makes stale
 * example copies saved in localStorage fall out of use instead of hiding
 * the new seed data.
 */
export const EXAMPLE_REVISION = 'r2'

export function exampleKey(lang: Locale, track: TrackId): string {
  return `${lang}:${track}:${EXAMPLE_REVISION}`
}
