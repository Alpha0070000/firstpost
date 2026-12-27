import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useStore } from '../state/context'
import { navigate } from '../state/router'
import { buildShareSnapshot, generateShareSlug } from '../engine/share'
import {
  getCloudClient,
  getOwnShare,
  getSessionUser,
  pullCloudProject,
  pushCloudProject,
  saveShare,
  signInWithEmail,
  signOutCloud,
  signUpWithEmail,
} from '../cloud/api'
import type { AuthErrorKind, CloudClient, CloudUser, OwnShare } from '../cloud/api'
import { formatTemplate } from '../i18n/ui'
import { CopyButton } from './CopyButton'

function formatLocalTime(iso: string | null, locale: 'en' | 'zh'): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  try {
    return date.toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  } catch {
    return iso
  }
}

export function SyncShareCard() {
  const { lang, ui, state, dispatch } = useStore()
  const c = ui.cloud
  const mine = state.mine
  const mineRef = useRef(mine)
  const initialClient = useMemo(() => getCloudClient(), [])
  const clientRef = useRef<CloudClient | null>(initialClient)
  const lastPushedRef = useRef<string>('')
  const [configured] = useState(initialClient !== null)
  const [checking, setChecking] = useState(initialClient !== null)
  const [user, setUser] = useState<CloudUser | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [syncMsg, setSyncMsg] = useState<string | null>(null)
  const [syncedAt, setSyncedAt] = useState<string | null>(null)
  const [share, setShare] = useState<OwnShare | null>(null)
  const [shareMsg, setShareMsg] = useState<string | null>(null)

  const errorText = useCallback(
    (kind: AuthErrorKind | undefined): string => {
      switch (kind) {
        case 'exists':
          return c.errExists
        case 'invalid':
          return c.errInvalid
        case 'short':
          return c.errShort
        case 'invalid-email':
          return c.errInvalidEmail
        case 'offline':
          return c.offlineNote
        default:
          return c.errGeneric
      }
    },
    [c],
  )

  const afterSignIn = useCallback(
    async (client: CloudClient, signedIn: CloudUser) => {
      const local = mineRef.current
      const pulled = await pullCloudProject(client, signedIn.id, lang)
      if (pulled) {
        const localTime = local ? new Date(local.updatedAt).getTime() : 0
        const cloudTime = new Date(pulled.updatedAt).getTime()
        if (!local || cloudTime > localTime) {
          dispatch({ type: 'CREATE_MINE', project: pulled.project })
          lastPushedRef.current = pulled.project.updatedAt
          setSyncedAt(pulled.updatedAt)
          setSyncMsg(c.loadedFromCloud)
          setShare(await getOwnShare(client, signedIn.id))
          return
        }
      }
      if (local) {
        const res = await pushCloudProject(client, signedIn.id, local)
        if (res.ok) {
          lastPushedRef.current = local.updatedAt
          setSyncedAt(res.updatedAt ?? null)
          setSyncMsg(c.pushedToCloud)
        } else {
          setSyncMsg(c.offlineNote)
        }
      }
      setShare(await getOwnShare(client, signedIn.id))
    },
    [lang, dispatch, c.loadedFromCloud, c.pushedToCloud, c.offlineNote],
  )

  useEffect(() => {
    mineRef.current = mine
  }, [mine])

  useEffect(() => {
    let cancelled = false
    const client = clientRef.current
    const run = async () => {
      if (!client) return
      const signedIn = await getSessionUser(client).catch(() => null)
      if (cancelled) return
      setUser(signedIn)
      setChecking(false)
      if (signedIn) await afterSignIn(client, signedIn)
    }
    void run()
    return () => {
      cancelled = true
    }
    // Run once on mount; language changes only affect message text.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Auto-sync: debounce pushes while signed in.
  useEffect(() => {
    if (!user || !mine || !clientRef.current) return
    if (mine.updatedAt === lastPushedRef.current) return
    const client = clientRef.current
    const timer = window.setTimeout(async () => {
      const res = await pushCloudProject(client, user.id, mine)
      if (res.ok) {
        lastPushedRef.current = mine.updatedAt
        setSyncedAt(res.updatedAt ?? null)
        setSyncMsg(null)
      } else {
        setSyncMsg(c.offlineNote)
      }
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [user, mine, c.offlineNote])

  const validate = (): boolean => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAuthError(c.errInvalidEmail)
      return false
    }
    if (password.length < 8) {
      setAuthError(c.errShort)
      return false
    }
    return true
  }

  const submit = async (mode: 'signIn' | 'signUp') => {
    const client = clientRef.current
    if (!client || busy) return
    setAuthError(null)
    if (!validate()) return
    setBusy(true)
    const res = mode === 'signUp' ? await signUpWithEmail(client, email.trim(), password, name.trim()) : await signInWithEmail(client, email.trim(), password)
    if (!res.ok) {
      setAuthError(errorText(res.kind))
      setBusy(false)
      return
    }
    const signedIn = await getSessionUser(client)
    setBusy(false)
    if (!signedIn) {
      setAuthError(c.errGeneric)
      return
    }
    setPassword('')
    setUser(signedIn)
    await afterSignIn(client, signedIn)
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    void submit('signIn')
  }

  const signOut = async () => {
    const client = clientRef.current
    if (!client) return
    setBusy(true)
    await signOutCloud(client)
    lastPushedRef.current = ''
    setUser(null)
    setShare(null)
    setSyncedAt(null)
    setSyncMsg(null)
    setShareMsg(null)
    setBusy(false)
  }

  const syncNow = async () => {
    const client = clientRef.current
    if (!client || !user || !mine || busy) return
    setBusy(true)
    const res = await pushCloudProject(client, user.id, mine)
    setBusy(false)
    if (res.ok) {
      lastPushedRef.current = mine.updatedAt
      setSyncedAt(res.updatedAt ?? null)
      setSyncMsg(c.pushedToCloud)
    } else {
      setSyncMsg(c.offlineNote)
    }
  }

  const createShare = async () => {
    const client = clientRef.current
    if (!client || !user || !mine || busy) return
    setBusy(true)
    const slug = generateShareSlug()
    const res = await saveShare(client, user.id, slug, buildShareSnapshot(mine, lang), false)
    setBusy(false)
    if (res.ok) {
      setShare({ slug, revoked: false, updatedAt: new Date().toISOString() })
      setShareMsg(null)
    } else {
      setShareMsg(c.offlineNote)
    }
  }

  const updateShare = async () => {
    const client = clientRef.current
    if (!client || !user || !mine || !share || busy) return
    setBusy(true)
    const res = await saveShare(client, user.id, share.slug, buildShareSnapshot(mine, lang), false)
    setBusy(false)
    if (res.ok) {
      setShare({ ...share, updatedAt: new Date().toISOString() })
      setShareMsg(c.shareUpdated)
    } else {
      setShareMsg(c.offlineNote)
    }
  }

  const turnOffShare = async () => {
    const client = clientRef.current
    if (!client || !user || !mine || !share || busy) return
    setBusy(true)
    const res = await saveShare(client, user.id, share.slug, buildShareSnapshot(mine, lang), true)
    setBusy(false)
    if (res.ok) {
      setShare({ ...share, revoked: true, updatedAt: new Date().toISOString() })
      setShareMsg(null)
    } else {
      setShareMsg(c.offlineNote)
    }
  }

  const turnOnShare = async () => {
    const client = clientRef.current
    if (!client || !user || !mine || busy) return
    setBusy(true)
    const slug = generateShareSlug()
    const res = await saveShare(client, user.id, slug, buildShareSnapshot(mine, lang), false)
    setBusy(false)
    if (res.ok) {
      setShare({ slug, revoked: false, updatedAt: new Date().toISOString() })
      setShareMsg(null)
    } else {
      setShareMsg(c.offlineNote)
    }
  }

  const shareUrl = share && !share.revoked ? `${window.location.origin}/#/s/${share.slug}` : ''

  return (
    <section className="pack-block cloud-card" aria-labelledby="cloud-title">
      <div className="pack-block__head">
        <h2 id="cloud-title">{c.title}</h2>
        {user && <span className="tag tag--done">{formatTemplate(c.signedInAs, { email: user.email || user.id })}</span>}
      </div>
      <p className="hint">{c.sub}</p>

      {!configured && <p className="hint">{c.unavailable}</p>}
      {configured && checking && <p className="hint">{c.checking}</p>}

      {configured && !checking && !user && (
        <form className="cloud-auth" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span className="field-label">{c.email}</span>
            <input className="input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{c.password}</span>
            <input className="input" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{c.name}</span>
            <input className="input" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <div className="cloud-auth__actions">
            <button type="submit" className="btn btn--primary btn--small" disabled={busy}>
              {c.signIn}
            </button>
            <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={() => void submit('signUp')}>
              {c.signUp}
            </button>
            {busy && <span className="hint">{c.syncing}</span>}
          </div>
          {authError && (
            <p className="form-error" role="alert">
              {authError}
            </p>
          )}
          <p className="hint">{c.authHint}</p>
        </form>
      )}

      {configured && !checking && user && (
        <>
          <div className="cloud-card__row">
            <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={() => void signOut()}>
              {c.signOut}
            </button>
          </div>

          <div className="cloud-section">
            <h3>{c.syncTitle}</h3>
            <p className="hint">{c.syncDesc}</p>
            {!mine ? (
              <p className="hint">{c.syncNeedsProject}</p>
            ) : (
              <div className="cloud-sync">
                <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={() => void syncNow()}>
                  {busy ? c.syncing : c.syncNow}
                </button>
                <span className="hint">{syncedAt ? formatTemplate(c.syncedAt, { time: formatLocalTime(syncedAt, lang) }) : c.neverSynced}</span>
                <span className="hint">{c.syncAuto}</span>
                {syncMsg && (
                  <span className="notice" role="status">
                    {syncMsg}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="cloud-section">
            <h3>{c.shareTitle}</h3>
            <p className="hint">{c.shareDesc}</p>
            {!mine ? (
              <p className="hint">{c.shareNeedsProject}</p>
            ) : !share || share.revoked ? (
              <div className="cloud-share">
                {share?.revoked && <p className="hint">{c.shareOff}</p>}
                <button type="button" className="btn btn--primary btn--small" disabled={busy} onClick={() => void (share?.revoked ? turnOnShare() : createShare())}>
                  {share?.revoked ? c.shareTurnOn : c.shareCreate}
                </button>
              </div>
            ) : (
              <div className="cloud-share">
                <p className="hint">{c.shareOn}</p>
                <p className="share-url">
                  <code>{shareUrl}</code>
                </p>
                <div className="cloud-share__actions">
                  <CopyButton getText={() => shareUrl} label={c.shareCopy} className="btn btn--ghost btn--small" />
                  <a className="btn btn--ghost btn--small" href={`#/s/${share.slug}`} target="_blank" rel="noreferrer noopener">
                    {c.shareOpen} ↗
                  </a>
                  <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={() => void updateShare()}>
                    {c.shareUpdate}
                  </button>
                  <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={() => void turnOffShare()}>
                    {c.shareTurnOff}
                  </button>
                </div>
                {shareMsg && (
                  <span className="notice" role="status">
                    {shareMsg}
                  </span>
                )}
              </div>
            )}
            {shareMsg && (!share || share.revoked) && (
              <p className="notice" role="status">
                {shareMsg}
              </p>
            )}
            <p className="hint">{c.shareUpsell}</p>
          </div>
        </>
      )}

      {configured && !user && !checking && (
        <div className="cloud-card__row">
          <button type="button" className="btn btn--ghost btn--small" onClick={() => navigate('pricing')}>
            {ui.nav.pricing} →
          </button>
        </div>
      )}
    </section>
  )
}
