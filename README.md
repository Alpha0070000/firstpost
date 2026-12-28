# FirstPost

**Your saved tutorials are not a plan. This is Day 1.**

**Live app (production):** https://firstpost.amplify.app · **Preview:** https://preview-toob--firstpost.amplify.app · **License:** MIT
**Entry for:** AWS Amplify Your Ideas hackathon — category `#commercial-potential`

![FirstPost home page](docs/screenshots/prod-home-en.png)

FirstPost is a workbench for new creators — and now for local shop owners too — who have saved
dozens of “how to start” tutorials and still haven’t posted. It turns the saved pile into one
concrete step for today, a 7-day launch plan, and a first content pack you can actually shoot,
write, or publish. An optional AWS Amplify Gen 3 backend adds a cloud playbook library,
cross-device sync and read-only share links.

The core works with no account, no AI API and no tracking — and nothing to pay for.

## The problem it starts from

A beginner does not fail for lack of tutorials. One post says “find your niche”, another assumes
you already have one, a third explains how to edit footage you do not have yet. Nobody tells you
which step comes first, and none of them tells you what to do *today*. The same is true for a
noodle-shop owner who knows they “should post videos” but does not know which 30 seconds to film.
The saved folder is a pile of fragments with no order.

FirstPost puts an order on it and asks for one small action at a time.

## What it does — one loop

1. **Pick a lane** — seven plain-language questions plus one optional last step (a topic note;
   local-business owners also pick their industry). A transparent scoring table recommends one of
   **five lanes**, a backup lane, the reasons, the real trade-offs and a minimal tool stack.
2. **Follow a 7-day plan** — one 30–60 minute task a day with “done when” checks, gates, a
   **Today** card that points at your next step, check-off progress saved in your browser, and a
   **10-post runway**: ten rows to keep you posting until ten are out, before you judge the format.
3. **Saved shelf** — paste the tutorials you saved (one per line: `title | note | link`).
   Deterministic keyword rules sort each item into a lane and a plan day, give it one next action,
   count what you have actually turned into actions, and show which parts of your week have no
   saved reference yet. Today’s card surfaces the saved items that fit today’s step.
4. **First content pack** — every field editable and auto-saved:
   - consistency anchor (video) / reader & voice anchor (article) / store & offer anchor (local)
   - topic card (1 main + 2 backups), three title angles, cover copy, publish checklist
   - a **line-by-line script with a voice-first timing budget**: Chinese at ~4.5 characters per
     second, English at ~2.3 words per second, a hook warning over 3 seconds, and 15-second
     boundary markers — or, for articles, a 7-part outline with live length counts
   - shot list fields (shot size, what’s on screen, on-screen text) per line
   - copy any block, copy the pack as Markdown (`.md`), or download it as `.md`
5. **Copy check** — rule-based nudges, not a score: template clichés, over-long sentences, filler
   words, promise-like wording, a hook over 3 seconds, and a missing call to action. The finished
   editing examples pass with no notes.
6. **Agent handoff** — export a plain-Markdown brief and a `storyboard.json` (video) or outline
   JSON (article) for your own AI agent (Claude Code, Codex, Muse, Antigravity…). The brief carries
   your positioning, anchor, timed script, cover copy, checklist and explicit guardrails: do not
   invent facts, do not publish for me, label AI-generated content, keep the structure.
7. **Review** — log what a published post did (views, likes, saves, comments, new followers,
   optional completion rate; local-business videos also log group-buy redemptions and in-store
   visits). A rule-based diagnosis compares it with the median of your own earlier posts, names the
   likely bottleneck, and suggests the single variable to change next time. A small bar chart shows
   views per post against your own median; the history list doubles as the table view.

### Five lanes

| Lane | First version | What the first pack looks like |
|---|---|---|
| Editing explainers | deep | vertical 30–60s voice-over + screen-recording script, shot list, timing budget |
| WeChat articles | deep | reader anchor, 7-part outline and draft, headings, length target |
| AI comic shorts | light | 5-beat story script, one line per shot, consistency anchor |
| Virtual persona picks | light | persona anchor, honest-drawback script, sourcing checklist |
| **Local business promo** (new) | deep | storefront → signature item → real price → how to get here; 7-day plan covers the sign, the hero item, the offer, group-buy labelling and a redemption/visit review; four industry playbooks (restaurant, beauty, retail, repair) |

Local-business compliance copy is built in: no promises about foot traffic or sales, group-buy
and paid promotions must be labelled as the platform requires, prices must match the real menu,
and price/efficacy wording goes through the copy check.

### Synthetic sample projects

Every lane ships with a finished sample project in English and 中文, labelled in the UI as
synthetic — `Synthetic sample project — editable, no real data` — with a seeded shelf, logged
posts, a runway and one-click reset. The local-business sample is a small noodle shop. They are
written for this project; no real person’s data is used, and no income or follower numbers from
other people appear anywhere.

## Optional Amplify Gen 3 backend

The backend is built the same way as the frontend — with the `aws-amplify` skill and the
`aws amplifygen3` CLI. It is managed PostgreSQL 17 with email/password sign-in, row-level
security and a Data API behind one endpoint (`ap-southeast-2`). The browser talks to it only
with the publishable key; nothing is ever embedded that bypasses RLS.

| Table | Purpose | Access rules (RLS + grants) |
|---|---|---|
| `playbooks` | Playbook library: 16 original, versioned cards (8 EN + 8 ZH; 4 lanes + local business × 4 industries), seeded by migration | `anon` + `authenticated`: `SELECT` active rows only. **No client writes** |
| `projects` | Cloud sync of one project per user (`slot = 'default'`, full project JSON) | `authenticated` only, owner-only (`(select auth.uid()) = owner_id`) for select / insert / update / delete. `anon` has no grant |
| `shares` | Read-only share snapshots (plan + pack only; no shelf, reviews, runway or answers) | `SELECT` for `anon` + `authenticated` when `revoked = false` (or owner). `anon` may read only `id, slug, snapshot, revoked, updated_at` — not `owner_id`. Insert/update/delete: owner only |

- **Playbook library (`#/playbooks`)** — the page fetches the cards from `playbooks` with the
  publishable key and shows “Live from AWS Amplify backend”. If the backend is unreachable (or the
  build has no backend), it falls back to a bundled copy (generated from the same
  `content/playbooks.json`) and says so: “Built-in copy — backend unavailable”.
- **Cloud sync** — sign up / sign in from the 7-day plan page. While signed in, changes to your
  project are pushed to your own row (debounced), with an explicit “Sync now” too. On sign-in the
  newer of local and cloud wins. Signed out or offline, everything still works from
  `localStorage`.
- **Read-only share link** — signed-in users can create `#/s/<slug>` (22-character random slug)
  showing the plan and the first content pack only, read-only. Sharing stays **off** until the
  owner turns it on; turning it off keeps the old link dead; turning it on again issues a fresh
  slug. Your shelf and reviews are never included in a share snapshot.
- **Operating facts (2026-12-28):** both environments run their own backend. `preview` — backend
  READY on branch `source-upload` (deployment `8nf54idawe`); `production` — backend READY on
  branch `production` (deployment `a5gd5zcvp5`, https://firstpost.amplify.app). On both:
  `aws amplifygen3 db lint --env <env> --level error --fail-on error` returned **0 findings**;
  2 migrations applied; 16 playbook rows; the A/B/anon isolation script `scripts/check-backend.mjs`
  passed **17/17** checks and its test users and rows were deleted afterwards. Production backend
  usage after the checks: about 0.13 BCU-hours for the month (allowance: 100).

## Pricing (early access)

`#/pricing` describes the planned tiers — **Free**, **Creator ¥29/month ($6)** and
**Local Business ¥59/month ($12)** — and states plainly that every feature in this build is free
and **payments are not enabled**. The waitlist buttons are a local demo (stored in this browser;
nothing is sent). The pricing anchor is the value of one new customer for a local shop, not
follower counts; all market figures in the article are labelled as assumptions.

## What is deliberately simple here

- **No large language model, no RAG.** The wizard, the plan, the pack, the shelf classifier, the
  copy check, the review rules and the handoff are deterministic functions and data with tests.
  Same answers in, same plan out. Quality comes from structure — the hook, one idea per line, a
  turn that earns the ending — not from sampling.
- **Local-first, cloud optional.** Your answers, scripts and numbers live in this browser’s
  `localStorage` under the key `firstpost:v1`. Sign-in is optional and only adds sync and sharing.
  There are no cookies, no analytics and no third-party requests.
- **Honest about limits.** FirstPost does not promise followers, income or store traffic; it does
  not publish for you or scrape platform data; its review diagnoses are directional heuristics,
  not platform-official verdicts; and it does not guarantee platform compliance — rules change,
  so the publish checklist reminds you to check the current policy of the platform you use.
- **Bilingual.** English-first with a full 中文 switch, including every template, plan and sample.

## Running costs — $0.00 expected

Static hosting **plus the backend** on the **AWS Amplify Gen 3 Basic plan** ($0/month). As of
December 27, 2026 the Amplify pricing page lists these Basic allowances: 25 apps with two
environments each, up to 2 backends and 10 branches; 5 vCPU-hours and 400 GB-hours of compute;
**100 BCU-hours and 1 GB-month of storage per backend**; 100 GB of data transfer and 1 million
requests per month; AWS WAF and Shield Standard included. The page states that Amplify never
bills you on Basic — when an allowance is used up, the resource pauses until the next month
instead of charging.

In practice: one app, one backend in preview and one in production (each holding 16 playbook
rows and nothing else after verification), about 0.13 BCU-hours of backend compute for the month
after all the checks (allowance: 100 per backend), a frontend of roughly 150 kB gzipped plus the
backend SDK. Expected monthly bill: **$0.00**. Note one free-plan behaviour: a backend unused for
7 days is paused (data kept); it can be woken with `aws amplifygen3 backend resume`, and the
static app keeps working (playbooks fall back to the bundled copy) while it is paused.

## Built with the AWS Amplify skill

This app and its backend were created and deployed through the **`aws-amplify` skill** and the
`aws amplifygen3` CLI (AWS CLI 2.44.8), region `ap-southeast-2`.

- **Skill proof:** `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`
  was run and `aws agent-toolkit list-installed-skills --region us-east-1` lists `aws-amplify`
  installed for Cursor and OpenClaw (skill v3). The existing copy of the same skill in the shared
  pool (v4, from `awslabs/agent-plugins`) was left untouched and is the one the Claude Code build
  session loaded and used. Captured output:
  [`docs/evidence/agent-toolkit-add-skill.txt`](docs/evidence/agent-toolkit-add-skill.txt) and
  [`docs/evidence/agent-toolkit-list-installed-skills.txt`](docs/evidence/agent-toolkit-list-installed-skills.txt).
- **Record:** [`BUILD_LOG.md`](BUILD_LOG.md) lists every milestone, the skill reference
  consulted, the command, the deployment ID and the URLs; [`docs/evidence/`](docs/evidence) holds
  the sanitized CLI output for app creation, preview deploys (`a2w6gt0dsh` → `m88a3pg8cd` →
  `7uhdwvoxht` → `3lb82jtvq7` → `qo3srukmzb` → `pqw73nqig7` → `1owtip2ihl` → `8nf54idawe`) and the
  production deploys `wt3xxd29ob` (static launch) → `a5gd5zcvp5` (own backend + fifth lane +
  pricing + cloud sync + share links + Five lanes).
- **How the skill shaped the workflow:**
  - `preview` first for every change; `aws amplifygen3 deploy -e production` only after the user
    reviewed a change list and said yes explicitly. Production first went live as a static app
    (`wt3xxd29ob`), then moved to `a5gd5zcvp5` — its own backend plus the fifth lane, playbook
    library, pricing page, cloud sync, share links and the 7-question wizard count.
  - `amplify.jsonc` carries the Vite deploy block, the top-level
    `"spa_fallback": "/index.html"` (the skill warns `local init` / `local backend add` drop it —
    it was restored after `local backend add`) and `backend.auth` (`appName: "FirstPost"`,
    `emailAndPassword.enabled: true`).
  - Backend pieces followed the skill’s references: the three-table schema with grants, RLS and
    owner policies (`backend-page-with-login.md`, `backend-auth-policies.md`); migrations as
    timestamped SQL files applied by `deploy`; `AMPLIFY_BACKEND_URL` / `AMPLIFY_BACKEND_PUBLISHABLE_KEY`
    inlined for Vite (`backend-page-with-login.md`); `createClient` from
    `@aws-amplifygen3/backend-client-js` with `signUp.email` / `signIn.email` / session handling
    (`backend-sdk-client.md`, `backend-sdk-auth.md`); `db lint --level error --fail-on error`;
    two-user + anon policy testing through the Data API (`backend-auth-policies.md`).
  - The schema migration was drafted by a second AI agent (Codex) from a fixed spec and reviewed
    against the skill before applying; its `onConflict: 'owner_id,slot'` catch for the composite
    unique key was adopted.
  - The managed firewall (`Secured by default`), scoped permissions, HTTPS on `*.amplify.app`,
    and isolated `preview` / `production` environments came with the app; no IAM, CloudFormation
    or buckets were hand-written. No Git connection, so nothing deploys on a push.

## Quality

- **Tests:** 119 Vitest tests across 11 files — timing math, wizard scoring (incl. the local
  lane), starter packs and import sanitising, shelf classification, review diagnosis rules (incl.
  `footfall`), copy-check rules, handoff brief/JSON, share snapshots and slugs, playbook parsing
  and merging, cloud helper logic, and invariants on every sample project and plan day.
- **CI:** GitHub Actions on every push — `oxlint`, `tsc -b` (strict), `vitest run`, `vite build`,
  Node 24; no AWS credentials in CI.
- **Backend checks:** `db lint --level error --fail-on error` → 0 findings; RLS on all three
  tables; 9 policies; `scripts/check-backend.mjs` → 17/17 isolation checks; anon Data API probes
  with only the publishable key (share readable, `owner_id` and `projects` denied with 401
  `42501`, playbooks 16 rows read-only).
- **Accessibility:** skip link (focuses `<main>` without touching the hash route), per-page
  titles, `<html lang>` sync, labelled controls, visible focus, `aria-live` copy buttons,
  `aria-invalid` form errors, a table-equivalent history for the chart, and WCAG AA contrast on
  every token pair in light and dark themes.
- **Browser QA:** ego-browser click-through on preview: Playbooks from the backend and from the
  bundled fallback, local lane via the wizard (industry select), sign-up → auto sync → share
  link → read-only shared view → turn sharing off/on → sign out, Pricing waitlist demo,
  390 px mobile without horizontal overflow on every page.

## Repository map

```
src/
  engine/      pure logic: wizard scoring, timing, starter packs, shelf, review,
               linter, handoff, share snapshots, playbooks, project import — each with tests
  templates/   original methodology text: 5 lanes × en/zh (tracks, 7-day plans,
               wizard questions, pack starters)
  examples/    5 synthetic sample projects × en/zh (+ seeded shelf, reviews, runway)
  cloud/       backend SDK wrapper (auth, sync, playbooks, shares, timeouts) + tests
  content/     generated bundled playbook copy (from content/playbooks.json)
  i18n/        UI strings, sources
  pages/       Home, Wizard, Plan (+ cloud sync & sharing card), Shelf, Pack, Review,
               Playbooks, Pricing, SharedView (#/s/<slug>), About
  state/       reducer store, localStorage persistence, hash router
  components/  CopyButton, SyncShareCard
  App.tsx, index.css, App.css (design tokens, light + dark)
content/       playbooks.json — source of truth for the 16 playbook cards
migrations/    Amplify Gen 3 backend schema + playbook seed (applied by deploy)
scripts/       generate-playbook-seed.mjs, check-backend.mjs
docs/          ARTICLE.md, DEMO_VIDEO_SCRIPT.md, SUBMISSION_CHECKLIST.md,
               evidence/, screenshots/
BUILD_LOG.md   command-by-command record + deployment IDs
```

## Hackathon submission assets

- **Live URL:** https://firstpost.amplify.app
- **Article draft (English):** [`docs/ARTICLE.md`](docs/ARTICLE.md)
- **Demo video script (AI voice-over + English subtitles + `.srt`):**
  [`docs/DEMO_VIDEO_SCRIPT.md`](docs/DEMO_VIDEO_SCRIPT.md)
- **Submission checklist:** [`docs/SUBMISSION_CHECKLIST.md`](docs/SUBMISSION_CHECKLIST.md)

## Local development

```bash
npm install
npm run dev        # local dev server
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # vitest run (119 tests)
npm run build      # type-check + production build
node scripts/generate-playbook-seed.mjs <14-digit UTC timestamp>   # regenerate seed SQL + bundled TS
```

## Methodology and sources

All templates, plans, playbook cards and copy were written from scratch for FirstPost. The ideas
behind them were distilled from public posts saved in a personal knowledge base; the in-app
**How it works** page credits the original threads with links and states plainly that no income
or follower numbers were reused. Short version: structure beats motivation, the first seconds
carry the hook, audio leads and visuals follow, platforms are different businesses, and a publish
checklist prevents the avoidable mistakes.

## Privacy

Everything you type stays in this browser under the localStorage key `firstpost:v1` unless you
choose to sign in. With an account, your project is stored only in your own row (owner-only RLS)
on the Amplify Gen 3 backend, and a share snapshot contains only your plan and first pack, only
while you have sharing switched on. No cookies, no analytics, no third-party requests. Use
“Export project (JSON)” on the 7-day plan page to keep a local copy.

## License

[MIT](./LICENSE)
