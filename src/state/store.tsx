import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { TRACK_ORDER } from '../engine/types'
import type { Locale, Project, TrackId } from '../engine/types'
import { sanitizeImportedProject, withUpdate } from '../engine/project'
import { buildExampleProject } from '../examples'
import { UI } from '../i18n/ui'
import { StoreContext, exampleKey } from './context'
import type { StoreAction, StoreState, StoreValue } from './context'

const STORAGE_KEY = 'firstpost:v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function defaultState(): StoreState {
  return { schemaVersion: 1, lang: 'en', active: 'mine', exampleTrack: 'editing', mine: null, examples: {} }
}

function loadState(): { state: StoreState; ok: boolean } {
  const fallback = defaultState()
  try {
    const probe = 'firstpost:probe'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { state: fallback, ok: true }
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.schemaVersion !== 1) return { state: fallback, ok: true }
    const lang: Locale = parsed.lang === 'zh' ? 'zh' : 'en'
    const active = parsed.active === 'example' ? 'example' : 'mine'
    const exampleTrack: TrackId = TRACK_ORDER.includes(parsed.exampleTrack as TrackId) ? (parsed.exampleTrack as TrackId) : 'editing'
    let mine: Project | null = null
    if (parsed.mine) {
      const candidate = sanitizeImportedProject(parsed.mine, lang)
      if (candidate) mine = candidate
    }
    const examples: Record<string, Project> = {}
    if (isRecord(parsed.examples)) {
      for (const [key, value] of Object.entries(parsed.examples)) {
        const candidate = sanitizeImportedProject(value, key.startsWith('zh:') ? 'zh' : 'en')
        if (candidate) {
          candidate.isExample = true
          examples[key] = candidate
        }
      }
    }
    return { state: { schemaVersion: 1, lang, active, exampleTrack, mine, examples }, ok: true }
  } catch {
    return { state: fallback, ok: false }
  }
}

function reducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'SET_LANG':
      return { ...state, lang: action.lang }
    case 'SET_ACTIVE':
      return { ...state, active: action.active }
    case 'SET_EXAMPLE_TRACK':
      return { ...state, exampleTrack: action.trackId, active: 'example' }
    case 'CREATE_MINE':
      return { ...state, mine: action.project, active: 'mine' }
    case 'SET_MINE':
      return { ...state, mine: action.project }
    case 'DELETE_MINE':
      return { ...state, mine: null }
    case 'SET_EXAMPLE':
    case 'RESET_EXAMPLE':
      return { ...state, examples: { ...state.examples, [action.key]: action.project } }
    case 'ENSURE_EXAMPLE':
      if (state.examples[action.key]) return state
      return { ...state, examples: { ...state.examples, [action.key]: action.project } }
    default:
      return state
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(loadState)
  const [state, dispatch] = useReducer(reducer, boot.state)
  const [storageOk, setStorageOk] = useState(boot.ok)

  useEffect(() => {
    if (!storageOk) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Only fires when the browser rejects the write (quota or privacy mode).
      // oxlint-disable-next-line react/set-state-in-effect
      setStorageOk(false)
    }
  }, [state, storageOk])

  useEffect(() => {
    if (state.active !== 'example') return
    const key = exampleKey(state.lang, state.exampleTrack)
    if (!state.examples[key]) {
      dispatch({ type: 'ENSURE_EXAMPLE', key, project: buildExampleProject(state.exampleTrack, state.lang) })
    }
  }, [state.active, state.lang, state.exampleTrack, state.examples])

  const lang = state.lang
  const scope = state.active
  const key = exampleKey(lang, state.exampleTrack)
  const project = scope === 'mine' ? state.mine : (state.examples[key] ?? null)

  const apply = useCallback(
    (mapper: (draft: Project) => void) => {
      if (!project) return
      const next = withUpdate(project, mapper)
      if (scope === 'mine') {
        dispatch({ type: 'SET_MINE', project: next })
      } else {
        dispatch({ type: 'SET_EXAMPLE', key: exampleKey(lang, state.exampleTrack), project: next })
      }
    },
    [project, scope, lang, state.exampleTrack],
  )

  const value = useMemo<StoreValue>(
    () => ({ state, dispatch, lang, ui: UI[lang], scope, project, apply, storageOk }),
    [state, lang, scope, project, apply, storageOk],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
