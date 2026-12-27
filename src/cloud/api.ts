import { createClient } from '@aws-amplifygen3/backend-client-js'
import type { Locale, Project } from '../engine/types'
import { sanitizeImportedProject } from '../engine/project'
import { parsePlaybookCard } from '../engine/playbooks'
import type { PlaybookCard } from '../engine/playbooks'
import { isValidShareSlug, sanitizeShareSnapshot } from '../engine/share'
import type { ShareSnapshot } from '../engine/share'

export type CloudClient = ReturnType<typeof createClient>

interface BackendEnv {
  AMPLIFY_BACKEND_URL?: string
  AMPLIFY_BACKEND_PUBLISHABLE_KEY?: string
}

/** Reads the two values Amplify Gen 3 injects into every deployment of an app with a backend. */
export function backendConfig(env: BackendEnv = import.meta.env as unknown as BackendEnv): { url: string; key: string } | null {
  const url = (env.AMPLIFY_BACKEND_URL ?? '').trim()
  const key = (env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? '').trim()
  return url && key ? { url, key } : null
}

let cachedClient: CloudClient | null = null
let cachedSignature = ''

/** One client for the page, created on first use. Returns null when no backend is configured. */
export function getCloudClient(): CloudClient | null {
  const cfg = backendConfig()
  if (!cfg) return null
  const signature = `${cfg.url}|${cfg.key}`
  if (!cachedClient || cachedSignature !== signature) {
    cachedClient = createClient(cfg.url, cfg.key)
    cachedSignature = signature
  }
  return cachedClient
}

/** Test seam: drop the memoised client. */
export function resetCloudClientForTests(): void {
  cachedClient = null
  cachedSignature = ''
}

export class CloudTimeoutError extends Error {
  constructor() {
    super('Cloud request timed out')
    this.name = 'CloudTimeoutError'
  }
}

export async function withTimeout<T>(thenable: PromiseLike<T>, ms = 9000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      Promise.resolve(thenable),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new CloudTimeoutError()), ms)
      }),
    ])
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export interface CloudUser {
  id: string
  email: string
}

export async function getSessionUser(client: CloudClient): Promise<CloudUser | null> {
  try {
    const result = (await withTimeout(client.auth.getSession())) as {
      data?: { session?: { user?: { id?: string; email?: string; name?: string } } | null }
    }
    const user = result?.data?.session?.user
    if (!user?.id) return null
    return { id: user.id, email: user.email ?? user.name ?? '' }
  } catch {
    return null
  }
}

export type AuthErrorKind = 'exists' | 'invalid' | 'short' | 'invalid-email' | 'offline' | 'generic'

export function classifyAuthError(error: unknown): AuthErrorKind {
  const e = (error ?? {}) as { code?: string; status?: number }
  const code = String(e.code ?? '')
  if (code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL') return 'exists'
  if (code === 'INVALID_EMAIL_OR_PASSWORD' || code === 'INVALID_CREDENTIALS') return 'invalid'
  if (code === 'PASSWORD_TOO_SHORT') return 'short'
  if (code === 'INVALID_EMAIL' || code === 'VALIDATION_ERROR') return 'invalid-email'
  if (e.status === 0) return 'offline'
  return 'generic'
}

export interface AuthResult {
  ok: boolean
  kind?: AuthErrorKind
}

export async function signUpWithEmail(client: CloudClient, email: string, password: string, name: string): Promise<AuthResult> {
  try {
    const res = (await withTimeout(client.auth.signUp.email({ email, password, name: name || email.split('@')[0] }))) as { error?: unknown }
    if (res?.error) return { ok: false, kind: classifyAuthError(res.error) }
    return { ok: true }
  } catch {
    return { ok: false, kind: 'offline' }
  }
}

export async function signInWithEmail(client: CloudClient, email: string, password: string): Promise<AuthResult> {
  try {
    const res = (await withTimeout(client.auth.signIn.email({ email, password }))) as { error?: unknown }
    if (res?.error) return { ok: false, kind: classifyAuthError(res.error) }
    return { ok: true }
  } catch {
    return { ok: false, kind: 'offline' }
  }
}

export async function signOutCloud(client: CloudClient): Promise<void> {
  try {
    await withTimeout(client.auth.signOut())
  } catch {
    // Signing out locally is still fine if the network is down; the next session check decides.
  }
}

export interface PulledProject {
  project: Project
  updatedAt: string
}

export async function pullCloudProject(client: CloudClient, userId: string, fallbackLocale: Locale): Promise<PulledProject | null> {
  try {
    const res = (await withTimeout(
      client.from('projects').select('data, updated_at').eq('owner_id', userId).eq('slot', 'default').maybeSingle(),
    )) as { data?: { data?: unknown; updated_at?: string } | null; error?: unknown }
    if (res?.error || !res?.data) return null
    const project = sanitizeImportedProject(res.data.data, fallbackLocale)
    if (!project) return null
    return { project, updatedAt: String(res.data.updated_at ?? '') }
  } catch {
    return null
  }
}

export async function pushCloudProject(client: CloudClient, userId: string, project: Project): Promise<{ ok: boolean; updatedAt?: string }> {
  try {
    const updatedAt = new Date().toISOString()
    const res = (await withTimeout(
      client
        .from('projects')
        .upsert({ owner_id: userId, slot: 'default', schema_version: 1, data: project, updated_at: updatedAt }, { onConflict: 'owner_id,slot' })
        .select('updated_at'),
    )) as { data?: { updated_at?: string }[] | null; error?: unknown }
    if (res?.error) return { ok: false }
    return { ok: true, updatedAt: res?.data?.[0]?.updated_at ?? updatedAt }
  } catch {
    return { ok: false }
  }
}

export async function fetchCloudPlaybooks(client: CloudClient, locale: Locale): Promise<PlaybookCard[] | null> {
  try {
    const res = (await withTimeout(
      client
        .from('playbooks')
        .select('id, track_id, locale, industry, version, title, summary, content')
        .eq('is_active', true)
        .eq('locale', locale),
    )) as { data?: unknown[] | null; error?: unknown }
    if (res?.error || !Array.isArray(res?.data)) return null
    const cards = res.data.map(parsePlaybookCard).filter((card): card is PlaybookCard => card !== null)
    return cards.length > 0 ? cards : null
  } catch {
    return null
  }
}

export interface OwnShare {
  slug: string
  revoked: boolean
  updatedAt: string
}

export async function getOwnShare(client: CloudClient, userId: string): Promise<OwnShare | null> {
  try {
    const res = (await withTimeout(client.from('shares').select('slug, revoked, updated_at').eq('owner_id', userId).maybeSingle())) as {
      data?: { slug?: string; revoked?: boolean; updated_at?: string } | null
      error?: unknown
    }
    if (res?.error || !res?.data?.slug) return null
    return { slug: res.data.slug, revoked: Boolean(res.data.revoked), updatedAt: String(res.data.updated_at ?? '') }
  } catch {
    return null
  }
}

export async function saveShare(client: CloudClient, userId: string, slug: string, snapshot: ShareSnapshot, revoked: boolean): Promise<{ ok: boolean }> {
  try {
    const res = (await withTimeout(
      client
        .from('shares')
        .upsert({ owner_id: userId, slug, snapshot, revoked, updated_at: new Date().toISOString() }, { onConflict: 'owner_id' })
        .select('slug'),
    )) as { error?: unknown }
    return { ok: !res?.error }
  } catch {
    return { ok: false }
  }
}

export interface SharedPayload {
  snapshot: ShareSnapshot
  updatedAt: string
}

export async function fetchSharedSnapshot(client: CloudClient, slug: string): Promise<SharedPayload | null> {
  if (!isValidShareSlug(slug)) return null
  try {
    const res = (await withTimeout(
      client.from('shares').select('slug, snapshot, updated_at').eq('slug', slug).eq('revoked', false).maybeSingle(),
    )) as { data?: { snapshot?: unknown; updated_at?: string } | null; error?: unknown }
    if (res?.error || !res?.data) return null
    const snapshot = sanitizeShareSnapshot(res.data.snapshot)
    if (!snapshot) return null
    return { snapshot, updatedAt: String(res.data.updated_at ?? '') }
  } catch {
    return null
  }
}
