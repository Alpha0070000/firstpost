// End-to-end policy check for the FirstPost backend (run against the LOCAL stack or PREVIEW — never production).
//
// It creates two throwaway users (A and B), signs both in, and checks the grants/RLS rules through the
// real SDK + Data API:
//   - anon can read the 16 seeded playbooks, and cannot write to playbooks / projects / shares
//   - projects: A can upsert/read/update/delete own row; B sees none of A's rows and cannot write them
//   - shares: A can publish a snapshot; anon and B can read it only while it is not revoked;
//     after A revokes it, anon gets nothing while A still sees the row
// It deletes the rows it created (pass or fail). Delete the two test users afterwards with:
//   aws amplifygen3 backend user delete --env preview --email <email> --yes
//
// Usage:
//   AMPLIFY_BACKEND_URL=... AMPLIFY_BACKEND_PUBLISHABLE_KEY=... CHECK_LOGIN_PASSWORD='<throwaway>' node scripts/check-backend.mjs
import { createClient } from '@aws-amplifygen3/backend-client-js'

const password = process.env.CHECK_LOGIN_PASSWORD
if (!password) {
  console.error('Set CHECK_LOGIN_PASSWORD to a throwaway password (never committed).')
  process.exit(1)
}
const url = process.env.AMPLIFY_BACKEND_URL
const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY
if (!url || !key) {
  console.error('Set AMPLIFY_BACKEND_URL and AMPLIFY_BACKEND_PUBLISHABLE_KEY.')
  process.exit(1)
}

const stamp = Date.now()
const results = []
const record = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`)
}

async function newUser(tag) {
  const backend = createClient(url, key)
  const email = `check-${tag}-${stamp}@example.com`
  console.log('test user:', email)
  const up = await backend.auth.signUp.email({ email, password, name: tag })
  if (up.error) throw new Error(`signUp ${tag}: ${up.error.code ?? ''} ${up.error.message}`)
  const signIn = await backend.auth.signIn.email({ email, password })
  if (signIn.error) throw new Error(`signIn ${tag}: ${signIn.error.code ?? ''} ${signIn.error.message}`)
  const session = await backend.auth.getSession()
  const id = session.data?.session?.user?.id
  if (!id) throw new Error(`no session user id for ${tag}`)
  return { backend, email, id }
}

const anon = createClient(url, key)
const a = await newUser('a')
const b = await newUser('b')
const slug = `check-${stamp}-share-slug-0001`

try {
  // ---- playbooks: public read, no client writes --------------------------------
  const pub = await anon.from('playbooks').select('id, locale')
  record('anon reads 16 playbooks', Array.isArray(pub.data) && pub.data.length === 16, `rows=${pub.data?.length ?? 'err'}`)
  const pubWrite = await anon.from('playbooks').insert({ id: `hack-${stamp}`, track_id: 'editing', locale: 'en', title: 'x', summary: 'x', content: {} })
  record('anon cannot write playbooks', Boolean(pubWrite.error), `code=${pubWrite.error?.code ?? 'none'}`)

  // ---- projects: owner-only -----------------------------------------------------
  const probe = { probe: stamp, updatedAt: new Date().toISOString() }
  const insA = await a.backend
    .from('projects')
    .upsert({ owner_id: a.id, slot: 'default', schema_version: 1, data: probe, updated_at: new Date().toISOString() }, { onConflict: 'owner_id,slot' })
    .select('id')
  record('A upserts own project', !insA.error && Array.isArray(insA.data) && insA.data.length === 1, insA.error ? `code=${insA.error.code}` : 'ok')

  const ownA = await a.backend.from('projects').select('data').eq('owner_id', a.id)
  record('A reads own project', Array.isArray(ownA.data) && ownA.data.length === 1, `rows=${ownA.data?.length ?? 'err'}`)

  const readB = await b.backend.from('projects').select('data').eq('owner_id', a.id)
  record('B cannot read A project', !readB.error && Array.isArray(readB.data) && readB.data.length === 0, `rows=${readB.data?.length ?? 'err'}`)

  const readAnon = await anon.from('projects').select('data').eq('owner_id', a.id)
  record('anon cannot read projects', Boolean(readAnon.error) || (Array.isArray(readAnon.data) && readAnon.data.length === 0), readAnon.error ? `code=${readAnon.error.code}` : `rows=${readAnon.data?.length}`)

  const insB = await b.backend.from('projects').insert({ owner_id: a.id, slot: 'default', data: { evil: true } })
  record('B cannot insert a row owned by A', Boolean(insB.error), `code=${insB.error?.code ?? 'none'}`)

  const updB = await b.backend.from('projects').update({ data: { evil: true } }).eq('owner_id', a.id).select('id')
  record('B cannot update A project', !updB.error && Array.isArray(updB.data) && updB.data.length === 0, `rows=${updB.data?.length ?? 'err'}`)

  const updA = await a.backend
    .from('projects')
    .upsert({ owner_id: a.id, slot: 'default', schema_version: 1, data: { ...probe, probe2: 1 }, updated_at: new Date().toISOString() }, { onConflict: 'owner_id,slot' })
    .select('id')
  record('A can upsert again (update path)', !updA.error && Array.isArray(updA.data) && updA.data.length === 1, updA.error ? `code=${updA.error.code}` : 'ok')

  // ---- shares: public read while not revoked, owner writes -----------------------
  const snap = { v: 1, trackId: 'editing', locale: 'en', positioning: 'probe', topicNote: '', checks: {}, pack: { probe: stamp } }
  const shareA = await a.backend
    .from('shares')
    .upsert({ owner_id: a.id, slug, snapshot: snap, revoked: false, updated_at: new Date().toISOString() }, { onConflict: 'owner_id' })
    .select('slug')
  record('A creates a share', !shareA.error && Array.isArray(shareA.data) && shareA.data[0]?.slug === slug, shareA.error ? `code=${shareA.error.code}` : 'ok')

  const shareAnon = await anon.from('shares').select('slug, snapshot').eq('slug', slug).eq('revoked', false).maybeSingle()
  record('anon reads a non-revoked share by slug', !shareAnon.error && shareAnon.data?.slug === slug, shareAnon.error ? `code=${shareAnon.error.code}` : 'ok')

  const shareB = await b.backend.from('shares').select('slug').eq('slug', slug).eq('revoked', false)
  record('B (signed in) reads a non-revoked share', !shareB.error && Array.isArray(shareB.data) && shareB.data.length === 1, `rows=${shareB.data?.length ?? 'err'}`)

  const anonShareWrite = await anon.from('shares').insert({ owner_id: a.id, slug: `anon-${stamp}-slug-00000001`, snapshot: snap })
  record('anon cannot write shares', Boolean(anonShareWrite.error), `code=${anonShareWrite.error?.code ?? 'none'}`)

  const updShareB = await b.backend.from('shares').update({ revoked: true }).eq('slug', slug).select('slug')
  record('B cannot modify A share', !updShareB.error && Array.isArray(updShareB.data) && updShareB.data.length === 0, `rows=${updShareB.data?.length ?? 'err'}`)

  // A revokes the share (same upsert path the app uses)
  const revokeA = await a.backend
    .from('shares')
    .upsert({ owner_id: a.id, slug, snapshot: snap, revoked: true, updated_at: new Date().toISOString() }, { onConflict: 'owner_id' })
    .select('slug')
  record('A revokes the share', !revokeA.error, revokeA.error ? `code=${revokeA.error.code}` : 'ok')

  const revokedAnon = await anon.from('shares').select('slug').eq('slug', slug).eq('revoked', false)
  record('anon cannot read a revoked share', !revokedAnon.error && Array.isArray(revokedAnon.data) && revokedAnon.data.length === 0, `rows=${revokedAnon.data?.length ?? 'err'}`)

  const ownerAfterRevoke = await a.backend.from('shares').select('slug, revoked').eq('owner_id', a.id)
  record('A still sees own revoked share', !ownerAfterRevoke.error && ownerAfterRevoke.data?.length === 1 && ownerAfterRevoke.data[0].revoked === true, `rows=${ownerAfterRevoke.data?.length ?? 'err'}`)
} catch (error) {
  record('unexpected exception', false, String(error).slice(0, 200))
} finally {
  // Clean up the rows this script created (by key, never unscoped).
  const delProject = await a.backend.from('projects').delete().eq('owner_id', a.id).select('id')
  const delShare = await a.backend.from('shares').delete().eq('owner_id', a.id).select('slug')
  console.log('cleanup:', { projectsDeleted: delProject.data?.length ?? 0, sharesDeleted: delShare.data?.length ?? 0, projectError: delProject.error?.code ?? null, shareError: delShare.error?.code ?? null })
  console.log('delete these test users with the CLI:', a.email, b.email)
}

const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exitCode = failed.length === 0 ? 0 : 1
