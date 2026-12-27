// Generates migrations/<timestamp>_seed_playbooks.sql from content/playbooks.json.
// Usage: node scripts/generate-playbook-seed.mjs <14-digit-utc-timestamp>
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const stamp = process.argv[2]
if (!/^\d{14}$/.test(stamp ?? '')) {
  console.error('Pass a 14-digit UTC timestamp, e.g. 20261227152700')
  process.exit(1)
}
const cards = JSON.parse(readFileSync(join(root, 'content', 'playbooks.json'), 'utf8'))
const q = (s) => `$pb$${s}$pb$`
const rows = cards
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((c) => {
    const industry = c.industry === null || c.industry === undefined ? 'null' : `'${c.industry}'`
    return `(${q(c.id)}, '${c.trackId}', '${c.locale}', ${industry}, ${c.version}, true, ${q(c.title)}, ${q(c.summary)}, ${q(JSON.stringify(c.content))}::jsonb, now())`
  })
const sql = `-- FirstPost playbook library seed (generated from content/playbooks.json by scripts/generate-playbook-seed.mjs).
-- Reference data lives in a migration so every environment (preview, production) gets the same rows.
insert into public.playbooks (id, track_id, locale, industry, version, is_active, title, summary, content, updated_at) values
${rows.join(',\n')}
on conflict (id) do nothing;
`
// Also emit the bundled fallback copy used by the frontend when the backend is unreachable.
const flat = cards
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((c) => ({
    id: c.id,
    trackId: c.trackId,
    locale: c.locale,
    industry: c.industry ?? null,
    version: c.version,
    title: c.title,
    summary: c.summary,
    platform: c.content.platform,
    whenToUse: c.content.whenToUse,
    steps: c.content.steps,
    tip: c.content.tip,
  }))
const ts = `// GENERATED FILE — do not edit by hand.
// Source: content/playbooks.json via scripts/generate-playbook-seed.mjs
// This is the built-in fallback copy of the playbook library; the live copy is served
// from the AWS Amplify backend table public.playbooks (seeded by the matching migration).
import type { PlaybookCard } from '../engine/playbooks'

export const BUNDLED_PLAYBOOKS: PlaybookCard[] = ${JSON.stringify(flat, null, 2)}
`
writeFileSync(join(root, 'src', 'content', 'playbooks.ts'), ts, 'utf8')

const dir = join(root, 'migrations')
const existing = readdirSync(dir).filter((f) => f.endsWith('.sql') && f.includes('seed_playbooks'))
const name = `${stamp}_seed_playbooks.sql`
writeFileSync(join(dir, name), sql, 'utf8')
console.log('wrote', name, `(${cards.length} rows)`, existing.length ? `(replacing ${existing.join(', ')})` : '')
if (existing.length) {
  for (const f of existing) {
    if (f !== name) {
      // keep the newest only
      try { (await import('node:fs')).unlinkSync(join(dir, f)) } catch {}
    }
  }
}
