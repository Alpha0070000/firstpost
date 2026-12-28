# BUILD_LOG — FirstPost

A running record of how this app was built and deployed with the **aws-amplify** skill
(AWS Amplify Gen 3), kept as evidence for *AWS Amplify Your Ideas*.

- Skill: `aws-amplify` — installed via `aws agent-toolkit add-skill --region us-east-1`
  (see `docs/evidence/agent-toolkit-list-installed-skills.txt`); the v4 copy in the
  agent's shared skill pool (`~/.agents/skills/aws-amplify`, sourced from
  `awslabs/agent-plugins`) was the one consulted while building.
- CLI: `aws-cli/2.44.8` (`aws amplifygen3`), region `ap-southeast-2`.
- App: `firstpost` (new app; the earlier test app `hello-amplify-gate` is not reused).
- Env: Windows 11, Node v24.15.0, npm 11.12.1.

## M0 — Kickoff (2026-12-28, UTC+8)

Goal: proposal approved; evidence hardened; project scaffolded; empty shell on `preview`.

| Time (UTC+8) | Step | Skill reference / command | Result |
|---|---|---|---|
| 12-27 22:13 | Check credentials | `aws sts get-caller-identity` | OK — account `601974231748`, role `AccountFullAccessRole` (login credentials; no access keys created) |
| 12-27 22:14 | Back up existing skill, lock file and junction listing | `cp -a ~/.agents/skills/aws-amplify` → `~/.agents/skill-backups/aws-amplify-20261227/` | 100 files, 1.1 MB; `SKILL.md` sha256 unchanged after the next step |
| 12-27 22:14 | Official Agent Toolkit install | `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1` | Existing `~/.agents/skills/aws-amplify` **skipped** (not installed by the CLI — untouched, junctions intact). Installed `aws-amplify` v3 to Cursor (`~/.cursor/skills`) and OpenClaw (`~/.openclaw/skills`). See `docs/evidence/agent-toolkit-add-skill.txt` |
| 12-27 22:14 | Record install | `aws agent-toolkit list-installed-skills --region us-east-1`; `get-skill-metadata --skill-name aws-amplify --region us-east-1` | Lists Cursor + OpenClaw installs; metadata `skillVersion: v3`. See `docs/evidence/agent-toolkit-list-installed-skills.txt` |
| 12-27 22:14 | Scaffold | `npm create vite@latest firstpost -- --template react-ts --no-interactive --no-immediate --no-devtools` (create-vite 9.4.2) | Vite 8.4.6 + React 19.3.1 + TypeScript 7.1.2; `npm install` (29 packages); `npm run build` OK |
| 12-27 22:15 | Shell page | `index.html`, `src/App.tsx`, `src/App.css`, `src/index.css`, `public/favicon.svg` | Branded placeholder: story line + 3-step preview ("M0 · shell deployed") |
| 12-27 22:16 | Repo + license | MIT `LICENSE`; `.gitignore` extended with `.amplify/`, `.secrets/`, `amplify.local.json`, `.env*` | Public repo `Alpha0070000/firstpost` |

| 12-27 22:16 | Create Amplify app | `aws amplifygen3 create --name firstpost` (`getting-started.md`) | App `firstpost` created (envs `preview` + `production`); `amplify.jsonc` written with Vite deploy block (`npm ci` / `npm run build` / `dist`); added top-level `"spa_fallback": "/index.html"` (`core-routes.md`). `hello-amplify-gate` untouched. See `docs/evidence/amplify-create.txt` |
| 12-27 22:16 | Deploy to preview | `aws amplifygen3 deploy` (`deployment-deploy.md`: default target is `preview`) | **DeploymentID `a2w6gt0dsh`** — Built in 3.8s, Deployed in 1.7s, succeeded in 8.2s. **Visit: https://preview-toob--firstpost.amplify.app** · Monitor: `https://ap-southeast-2.console.aws.amazon.com/amplifygen3/apps/firstpost/deployments/preview/a2w6gt0dsh`. See `docs/evidence/amplify-deploy-preview-m0.txt` |
| 12-27 22:17 | Verify preview | `curl` (200, 733 bytes, title "FirstPost — Your saved tutorials are not a plan"); `/plan` deep link 200 (`spa_fallback` works); JS asset `/assets/index-ssdiApL-.js` 200; ego-browser snapshot + screenshot; `app get` / `env get` | Firewall `Secured by default`; Rollout `Instant`; Permissions `Scoped`; Git branches `None` (no auto-deploy); production not deployed. Screenshot: `docs/screenshots/m0-preview-desktop.png`; state: `docs/evidence/amplify-app-get-m0.txt` |
| 12-27 22:18 | Push M0 | `git push origin main` | Public repo `Alpha0070000/firstpost`, MIT license, commit `a7e8307` |

### Approved scope and guardrails (user decision, 2026-12-27)

- Plan **C** — static-first; backend is strictly additive. **Conditional pre-approval**: the
  Amplify Gen 3 backend may be created only after the static version is live on `production`
  (planned 01-07) and only inside the 01-08 ~ 01-09 timebox; expected cost $0; **no `anon`
  writes**; if any condition is not met, do not build it. Cloud-only workflow — no Docker.
- Every `aws amplifygen3 deploy -e production` needs a change list and the user's explicit yes first.
- Scope priority: wizard → 7-day plan → first content pack → example project ship first;
  saved shelf / linter / review / agent handoff pack come after. Editing explainers and
  WeChat articles go deep; AI comic shorts and virtual persona picks stay light in v1.
- Public repo + MIT. Demo video on YouTube (public). Internal deadline 2027-01-14 15:59 UTC+8.

## M1 — Core loop (2026-12-28, UTC+8)

Goal: wizard → 7-day plan → first content pack → finished example projects, live on `preview`.
Scope priority from the user: wizard, plan, pack and example ship first; editing explainers and
WeChat articles go deep; AI comic shorts and virtual persona picks stay light. Saved shelf, copy
linter, review page, agent handoff export and the 10-post runway are deferred.

| Step | Detail | Check |
|---|---|---|
| Content & engine | `src/engine/` (wizard scoring, plan progress, voice-first timing, starter pack builder, Markdown export, project sanitising) + `src/templates/` (4 tracks × en/zh: meta, 7-day plans, starter scripts, checklists) + `src/examples/` (4 synthetic finished examples × en/zh) + `src/i18n/ui.ts` | `tsc -b` strict, `oxlint` clean |
| UI | `src/pages/` Home, Wizard, Plan, Pack, About; hash router; localStorage `firstpost:v1` with probe + memory fallback; JSON export/import; copy & download Markdown | Build OK — `dist` 353 kB JS (116 kB gzip), 18 kB CSS |
| Tests | Vitest: `timing.test.ts`, `wizard.test.ts`, `pack.test.ts`, `examples.test.ts` | **4 files, 38 tests passed** |
| CI | `.github/workflows/ci.yml` — lint, typecheck, test, build on Node 24 (no AWS credentials in CI) | Runs on push |
| Local browser QA (ego-browser, production build via `vite preview`) | Home (EN + 中文), example plan (Today = Day 3, 6 of 21 steps done), example pack (Total 47.0s, hook under 3s, 15s markers), switch example to WeChat articles (7-part outline, 164 words), full wizard run (7 answers + topic note → Editing explainers, backup WeChat articles) → “Start my Day 1” → My project plan 0 of 21; edited the hook in the pack → total updated 33.0s → 38.5s and the over-3s hook warning appeared; toggled a checklist item; after reload both the edit and the checkbox persisted; 390×844 viewport has no horizontal overflow (scrollWidth 390 = clientWidth 390) | Screenshots in `docs/screenshots/m1-*.png` |

| 12-27 22:33 | Preview deploy #1 (M1) | `aws amplifygen3 deploy` (`deployment-deploy.md`, default `preview`) | **DeploymentID `m88a3pg8cd`** — Built 4.1s, Deployed 1.7s, succeeded in 8.4s; `answers 200 after 1s`. See `docs/evidence/amplify-deploy-preview-m1.txt` |
| 12-27 22:36 | Preview deploy #2 (examples expanded) | `aws amplifygen3 deploy` after expanding the WeChat sample drafts to their length targets (EN 449 words, ZH 1,520 characters — both “in range”) | **DeploymentID `7uhdwvoxht`** (active) — Built 2.4s, Deployed 1.8s, succeeded in 6.1s; `answers 200 after 1s`. JS `/assets/index-DjVB7wq1.js`. See `docs/evidence/amplify-deploy-preview-m1b.txt` |
| 12-27 22:34–22:36 | Live verification on the preview URL | `curl` (200; title; JS asset 200); ego-browser on `https://preview-toob--firstpost.amplify.app`: home → “See a finished example” → plan (Today = Day 3, “6 of 21 steps done”) → pack (**Total 47.0s · target 45–60s**, “Hook is under 3 seconds.”, two 15s boundary markers) → switch example to Virtual persona picks / AI comic shorts / WeChat articles (EN 449 words in range; 中文 1,520 字 in range) → 中文 pack (editing example 合计 45.0 秒, hook ok) → 390×844 mobile home: scrollWidth 390 = clientWidth 390 | Screenshots `docs/screenshots/m1-preview-*.png` |
| 12-27 22:36 | CI on GitHub | `.github/workflows/ci.yml` ran on both M1 pushes: **success** (lint, typecheck, 38 tests, build; Node 24) | `gh run list`: runs 52123533249, 52123833415 |
| — | Production | **Not deployed.** `env get --env production` shows no active deployment. Awaiting the user’s review of the preview and an explicit yes for `deploy -e production` (planned at the end of M2). | — |

### M1 notes / open items

- Deferred by scope priority: saved shelf, copy linter, post-publish review page, agent handoff export, 10-post runway, share-link snapshot, `.ics` export.
- Example projects are editable and their edits persist per language+track in `localStorage` under `firstpost:v1`; “Reset example” restores the shipped copy. A visitor who loaded an older deployment keeps the older example until they reset — the M1 examples were re-verified after clearing the preview origin’s storage.
- `docs/screenshots/m1-*-local.png` come from `vite preview` on the same production bundle; `m1-preview-*.png` come from the live Amplify preview URL.

## M1.5 — Fixes + saved shelf → review → agent handoff → copy check (2026-12-28, UTC+8)

User direction: fix Day 5 duration and a Chinese-nav typo first, then add features in the
order saved shelf → review → agent handoff → copy check; M2 polish and the production
checklist come after; production still needs a change list and the user's explicit yes.

| Step | Detail | Check |
|---|---|---|
| Day 5 duration fix | Editing explainers Day 5 “Record and edit” changed from 75 to **60 minutes** (en + zh), so every plan day sits inside the advertised 30–60 minute range; the trade-off line now says “uses the full 60 minutes” / “会用满 60 分钟”. Test added: every plan day is 20–60 minutes. | `examples.test.ts` |
| Chinese nav | Checked every nav label and code point: `首页 / 选赛道 / 7 天计划 / 第一条材料包 / 方法与说明` were already correct; asked the user which label they meant (no reply yet). No nav text was changed except adding the two new routes: `收藏架` and `复盘`. | manual + snapshot |
| Saved shelf (`#/shelf`) | `src/engine/shelf.ts`: 10 lanes, deterministic bilingual keyword rules (first match wins), paste parser (`title \| note \| link`, URL pulled out anywhere, max 100 lines), one next action + plan day per item, stats (saved / turned into actions / still waiting), lane coverage bars, gap check per track. Plan's Today card lists waiting shelf items for that day. Each example ships with 5–7 seeded items. | `shelf.test.ts` (12 tests); browser QA |
| Review (`#/review`) | `src/engine/review.ts`: rule-based diagnosis tree (small-sample / hook / packaging / value / reference / identity / questions / steady), baseline = median views of earlier posts, suggested variable, summary (count, median views, median engagement). UI: log form with validation, latest diagnosis card with editable “change only one thing”, views-per-post bar chart with median reference line (single series, text-token labels, `role="img"` + aria label, hover titles; history list doubles as the table view), history with per-entry variable. Each example ships with 2–3 logged posts. | `review.test.ts` (18 tests); browser QA |
| Agent handoff | `src/engine/handoff.ts`: `buildHandoffBrief` (Markdown with rules, positioning, anchor, topic, titles, timed script + shots or outline, cover, checklist) and `buildStoryboardJson` (`firstpost.handoff.v1`). Pack page block: copy brief, download `.md`, download `.json`, `<details>` preview. Guardrails tell the agent not to invent facts, not to publish, to label AI content and keep the structure. | `handoff.test.ts` (6 tests); browser QA |
| Copy check (linter) | `src/engine/linter.ts`: template clichés (en/zh lists), promise words, over-long sentences (zh > 30 / en > 16), ≥3 filler words in a line, hook > 3 s, missing call to action (video only). Structured notes localized in the UI; live in the Pack page. | `linter.test.ts` (11 tests); both finished editing examples produce zero notes |
| Data & compatibility | `Project` gains `shelf[]` and `reviews[]`; `newMineProject` defaults both to `[]`; `sanitizeImportedProject` sanitises both, so projects saved by the M1 build still load (missing arrays become empty). | `pack.test.ts`, `examples.test.ts` |
| Totals | lint clean, `tsc -b` strict clean, build OK (JS 413 kB / 135 kB gzip, CSS 24 kB) | **8 test files, 88 tests passed** |

### Browser QA (ego-browser, local production build via `vite preview`)

- EN nav: `Home | Pick a lane | 7-day plan | Saved shelf | First pack | Review | How it works`.
- Example editing plan: Day 5 shows **~60 min**.
- Example shelf: “You saved 7 items. 2 have become actions; 5 are still waiting.”; pasted 3 more lines → “You saved 10 items. 2 have become actions; 8 are still waiting.”; toggling a checkbox updated the count (2 → 1).
- Example review: latest card showed the Day-3 “hook” diagnosis, median 250, −44%; the chart showed 3 bars with the median line at 180. Logged a new post (250 / 30 / 5 / 1 / 6 / 45%) → notice “Logged.”, new history entry #4, diagnosis “A steady signal…”, “median 180 views · 39% above your median”, stats row 4 posts / median 215 / median engagement 12.6%.
- Pack: “Copy check” showed the clean message for the example; editing line 1 to add a cliché + “guaranteed” produced 3 notes (cliché, promise, hook over 3 s); “Hand off to your agent” rendered the brief preview starting `# Agent brief — Editing explainers`.
- 中文: nav `首页 | 选赛道 | 7 天计划 | 收藏架 | 第一条材料包 | 复盘 | 方法与说明`; 收藏架 summary “你收藏了 7 条，其中 2 条变成了行动，5 条还在等。”; 复盘 shows “你之前的内容：播放中位数 250 · 低于你的中位数 44%”.
- 390×844 mobile: review and shelf pages both have `scrollWidth 390 = clientWidth 390` (no horizontal overflow).
- Screenshots: `docs/screenshots/m2-*.png`.

| 12-27 22:49 | Preview deploy (M1.5) | `aws amplifygen3 deploy` after lint/typecheck/88 tests/build passed | **DeploymentID `3lb82jtvq7`** (active) — Built 2.0s, Deployed 2.0s, succeeded in 6.6s; `answers 200 after 2s`. JS `/assets/index-BshRpqUz.js`. See `docs/evidence/amplify-deploy-preview-m15.txt` |
| 12-27 22:50 | Live verification (preview, stored zh from M1 session) | curl 200; ego-browser on the live URL: nav `首页 / 选赛道 / 7 天计划 / 收藏架 / 第一条材料包 / 复盘 / 方法与说明`; example plan Today = 第 3 天, “已完成 6 / 21 步”, Day 5 shows **约 60 分钟**; 收藏架 “你收藏了 7 条，其中 2 条变成了行动，5 条还在等。” + gap “脚本与写作”; 复盘 shows latest diagnosis “很多人没看完就走了。选题保留，只重写前 3 秒。” and “播放中位数 250 · 低于你的中位数 44%”; pack shows 合计 45.0 秒, 文案自检 clean message, 交给你的 AI Agent block | Screenshot `docs/screenshots/m15-preview-shelf-zh.png` |
| — | Cache-key fix | Example projects are stored per `${lang}:${track}:r2` (`EXAMPLE_REVISION` in `src/state/context.ts`). Bumping it for M1.5 means visitors whose browser still held M1 example copies (no shelf/reviews) see the new seeded examples instead of empty ones — verified live with the old preview-origin storage still present. | commit “Version example cache key (r2)…” |



## M2 — Polish (2026-12-28, UTC+8)

Scope from the user: accessibility, English copy, full-flow click-through; 10-post runway if there is
room; then a production change list for approval (production is **not** deployed until the user says yes).

| Area | What changed | Check |
|---|---|---|
| 10-post runway | `RunwayItem` on `Project` (`index` 1–10, `title`, `status`); `defaultRunway()` / `runwayPublished()` in `src/engine/plan.ts`; Plan page section with ten editable working titles and “Mark published / Published ✓” toggles + counter; examples seed the posts that match their logged reviews (editing 3, the others 2). Old saves and imports get ten planned rows. | `examples.test.ts`, `pack.test.ts`; browser QA |
| Accessibility | Skip link now moves focus to `<main tabIndex={-1}>` without touching the hash route (before, `#main` would have been parsed as a route); per-page `document.title` and `<html lang>`; contrast fix — light-mode accent `#c2451e → #b83f1b` so accent-on-accent-soft tags and the Today kicker reach 4.67:1 (all other token pairs already ≥ 4.5:1 in both themes); `aria-live="polite"` on Copy buttons; `aria-invalid` + `aria-describedby` on the review views field; `sr-only` “(opens in new tab)” on external source/shelf links; `aria-label` on the hidden JSON file input. | contrast script; DOM audit (0 unnamed controls, 0 duplicate ids, 0 nameless buttons, one `h1` per page); ego-browser skip-link + titles |
| English copy | Independent review by Gemini (gemini-4-neon) over `ui.ts`, wizard, tracks, plans, pack starters, examples. Adopted after checking each against the code: subject–verb fixes (`questions recommend` → `Answer 7 questions to get matched…`, `who want` → `who wants`, `3 seconds does` → `do`), `60 points can teach 50 points` → `You only need to be one step ahead to teach`, singular-safe count strings (`Sort into my week ({n})`, `{total} saved — {done} turned into actions, {waiting} still waiting`, chart aria), persona starter default topic `gadget` so templates stay grammatical, WeChat EN targets in words instead of `1,800 characters` / `first 20 characters`, sample article title `3-step` + reading time `2 min` (EN) / `4 分钟` (ZH) matching the actual text, Day 7 `Compare with your own first post` → `Treat this as your baseline…`, Day 5→ persona `30–60s`, comic `5–8 pictures`, `change the picture` → `change shots`, typography labels (`On-screen text`, `Headline`, `Subhead`, `Copy pack (.md)`, `Download data (.json)`), review submit `Save & diagnose`, parallel variable names, lane/track wording unified to `lanes`, depth labels `full guide` / `light starter`, sample banners say **synthetic** (`Synthetic sample project — editable, no real data:`), US spelling (`practice`, `colors`, `labeled`, `recognize`, `realized`, `color`), storage-warning text naming the actual buttons. | `lint`, 91 tests |
| Full-flow click-through | ego-browser on the local production build with a clean profile: Home → Start my Day 1 → 7 answers + topic → recommendation (Editing explainers, backup WeChat articles) → plan (Day 1, 0 of 21; tick a step → 1 of 21; positioning edit saved; runway post #1 titled + marked published → 1 of 10) → shelf (paste 4 lines → 4 saved / 0 actions; toggle → 1 action) → pack (linter “1 to check” on the starter hook; brief preview) → review (empty views → inline error; 100/6/8/1/0/30% → “Saves outnumber likes…” → suggested `series`; changed to `hook`, persisted) → About (8 source links, title “How it works · FirstPost”) → reload → 1 of 21, 1 of 10, shelf 1/4, review entry all persisted → 中文 mid-session → back to English. Example mode: all four tracks load on Shelf and Review with expected counts. | Screenshots `docs/screenshots/m2-*.png` (incl. light-mode review/shelf) |

| 12-27 23:02 | Preview deploy (M2) | `aws amplifygen3 deploy` after lint / 91 tests / strict build passed | **DeploymentID `qo3srukmzb`** (active) — Built 2.6s, Deployed 1.4s, succeeded in 6.1s; `answers 200 after 2s`. JS `/assets/index-P1U_436v.js`. See `docs/evidence/amplify-deploy-preview-m2.txt` |
| 12-27 23:03 | Live verification (preview) | curl 200; ego-browser on the live URL (stored zh → switched to English): banner “合成示例项目（可编辑，非真实数据）：” → “Synthetic sample project — editable, no real data:”; example plan shows “约 60 分钟” / “~60 min” and the **10-post runway** with **3 of 10 published** for the editing sample; pack shows “Synthetic sample:”, **Total 47.0s · target 45–60s**, **All clear** copy check, “Copy pack (.md)”, “Download data (.json)” | Screenshots `docs/screenshots/m2-preview-example-pack-en.png`, `m2-preview-runway-example.png` |
## Production — first production deploy (2026-12-27 23:08 UTC+8)

The user reviewed the M2 change list and replied **“同意 deploy -e production”**.

| Step | Command / check | Result |
|---|---|---|
| Pre-flight | `git status` clean at `1e681eb` (in sync with `origin/main`); `aws sts get-caller-identity` OK; `env get --env production` showed no deployment | ready |
| Production deploy | `aws amplifygen3 deploy -e production` (`deployment-deploy.md`; explicit user approval on record) | **DeploymentID `wt3xxd29ob`** — Files uploaded 4.9s · Built 4.2s · Deployed 2.1s · succeeded in 11s · `answers 200 after 2s` |
| | **Visit: https://firstpost.amplify.app** · Monitor: `https://ap-southeast-2.console.aws.amazon.com/amplifygen3/apps/firstpost/deployments/production/wt3xxd29ob` | See `docs/evidence/amplify-deploy-production-1.txt` |
| Read-back | `env get --env production` → URL `https://firstpost.amplify.app`, active deployment `wt3xxd29ob`, Status SUCCEEDED, Rollout Instant, Permissions Scoped, Git branches None; `app get` → Firewall Secured by default; preview still on `qo3srukmzb` | OK |
| curl | `https://firstpost.amplify.app` → HTTP 200, 733 B, title “FirstPost — Your saved tutorials are not a plan”; JS `/assets/index-P1U_436v.js` → 200, 416,238 B (same build verified on preview) | OK |
| Browser check (ego-browser, fresh profile — empty localStorage, EN default) | Home: nav `Home | Pick a lane | 7-day plan | Saved shelf | First pack | Review | How it works`, buttons “Start my Day 1” / “See a sample project”; sample project → “Synthetic sample project — editable, no real data:”, Today = Day 3, “6 of 21 steps done”, “~60 min”, runway “3 of 10 published”; Saved shelf “7 saved — 2 turned into actions, 5 still waiting.”; First pack “Synthetic sample:”, “Total 47.0s · target 45–60s”, “All clear”, “Copy pack (.md)”, “Download data (.json)”; Review “Save & diagnose”, latest diagnosis “Viewers left before the end…”, “median 180”; About title “How it works · FirstPost”, 8 source links; switched to 中文 → nav 首页 / 选赛道 / 7 天计划 / 收藏架 / 第一条材料包 / 复盘 / 方法与说明, title “FirstPost — 收藏夹不是行动计划。今天就是第 1 天。”; 390×844: home, pack, review, shelf and plan all `scrollWidth 390 = clientWidth 390` | Screenshots `docs/screenshots/prod-home-en.png`, `prod-plan-sample-en.png` |
| Cost | Static hosting on Amplify Basic only; no backend, database, env vars, secrets, custom domain or Git connection | $0.00 expected |

## M4 — Submission materials + wizard count fix (2026-12-28, UTC+8)

| Item | Result |
|---|---|
| Wizard question count unified | The wizard renders **7 questions** and then one optional last step; the progress label now reads `Question 1 of 7` … `Question 7 of 7`, and the last screen reads `Last step (optional)` (zh: `第 1 题 / 共 7 题` … `最后一步（选填）`) with the bar at 100%. Copy already said “Answer 7 plain-language questions…”; `wizard.test.ts` now asserts `QUESTIONS` has length 7. Verified in ego-browser on the local build: 7 question screens + last step → result. |
| Article draft | `docs/ARTICLE.md` — ~2,000 English words covering overview, the problem, what it does, the “aha” moment (the missing piece was not another generator), how it is built with the AWS Amplify skill, running costs ($0.00), lessons learned / what I’d do differently, a tip and resource for AWS builders, and what’s next. |
| Demo video script | `docs/DEMO_VIDEO_SCRIPT.md` — 8 scenes, 0:00–2:42, AI voice-over text (≈257 words), recording pre-roll notes, TTS pronunciation list, post-production checklist, and a 27-cue `.srt` block. |
| README final | `README.md` rewritten as the judge-facing document: live links, screenshot, the loop, four lanes, synthetic samples, design principles, $0 cost, skill proof + workflow, quality, repo map, submission assets, methodology, privacy. Relative links checked. |
| Submission checklist | `docs/SUBMISSION_CHECKLIST.md` — every required item with status, links to paste into Builder Center, submission-day verification, owner per action, facts, contingency. |
| Checks | oxlint clean · 91 tests · `tsc -b` strict + build OK (JS 416.25 kB / 136.09 kB gzip, CSS 25 kB) |

| 12-27 23:16 | Preview deploy (M4) | `aws amplifygen3 deploy` after lint / 91 tests / build | **DeploymentID `pqw73nqig7`** (active on preview) — Built 2.5s, Deployed 1.7s, succeeded in 6.2s; `answers 200 after 1s`. JS `/assets/index-CnysUKe2.js`. `docs/evidence/amplify-deploy-preview-m4.txt` |
| 12-27 23:16 | Preview verification | curl 200; ego-browser on the preview wizard → progress reads **“Question 1 of 7”** (was “of 8”). Production still serves the previous build (`wt3xxd29ob`, “of 8”) — a production deploy of this fix is listed for the user’s approval. | — |

## M3 (reinforcement) — Amplify Gen 3 backend + local-business lane + pricing (2026-12-27 23:20–23:55 UTC+8)

Order from the user: backend → fifth lane (local business) → pricing page; M4 article/video in parallel.
User pre-approved the three-part reinforcement; production still needs a change list and explicit consent.

### Backend (preview)
| Step | Command / detail | Result |
|---|---|---|
| Scaffold | `aws amplifygen3 local backend add` (`backend-add.md`) | `amplify.jsonc` gained the `backend` block (SDK packages installed: `@aws-amplifygen3/backend-client-js`, auth-js, postgrest-js, db-js). As the skill warns, the command dropped the top-level `spa_fallback` — restored it and set `backend.auth.appName` to `FirstPost` with `emailAndPassword.enabled: true`. Migrations + `.secrets/` scaffolded (both gitignored). |
| Schema | `migrations/20261227152600_create_firstpost_tables.sql` — drafted by **Codex (gpt-6.3-astra)** from a fixed spec, reviewed by Claude against the skill’s grants/RLS rules. Three tables: `playbooks` (public read-only, active rows), `projects` (owner-only cloud sync), `shares` (read-only snapshots: anon reads non-revoked rows via column-level grant without `owner_id`; owner-only writes). Codex’s catch adopted: `projects` upsert uses `onConflict: 'owner_id,slot'`. | RLS enabled on all three; 9 policies; `anon` has zero write grants |
| Seed | `migrations/20261227152700_seed_playbooks.sql` — generated from `content/playbooks.json` by `scripts/generate-playbook-seed.mjs`; 16 original playbook cards (8 EN + 8 ZH: 4 lanes + local business × restaurant/beauty/retail/repair), versioned (`v1`) | reference data applied by the migration in every environment |
| Preview deploy (creates backend) | `aws amplifygen3 deploy` | **DeploymentID `1owtip2ihl`** — “App has no backend; creating it from amplify.jsonc…”, Migrations applied in 22s (2 applied), Built 4.6s, Deployed 1.8s, succeeded in 31s; **Backend READY** on branch `source-upload`; `/health` 200; site 200. First deploy printed “Security lint NOT run (no verified psql image)” and named `aws amplifygen3 db lint --env preview`. |
| Security lint | Started Docker Desktop (installed 29.7.2, daemon was stopped) so the CLI could use the local backend image (1.2.1, sha256 760a68b2…). `aws amplifygen3 db lint --env preview --level error --fail-on error` | **0 rows, exit 0** (plpgsql_check not installed — catalog/RLS checks ran). `db query`: `relrowsecurity = t` for playbooks/projects/shares; 16 playbooks rows; 9 policies as designed. |
| Isolation test | `scripts/check-backend.mjs` (SDK, preview, two throwaway users A/B + anon, `CHECK_LOGIN_PASSWORD` from an env var, never committed) | **17/17 checks passed**: anon reads 16 playbooks and cannot write (42501); A upserts/reads/updates own project; B sees 0 of A’s rows and cannot insert (WRITE_CONFLICT) or update A’s row; anon denied on projects (42501); A creates a share → anon and B can read it while active; anon cannot write shares (42501); B cannot modify A’s share; after A revokes → anon reads 0 rows while A still sees own revoked row. Script deleted its rows; both test users deleted with `aws amplifygen3 backend user delete --env preview --email … --yes` → users 0, projects 0, shares 0, playbooks 16. |
| Frontend wiring | `vite.config.ts` inlines `AMPLIFY_BACKEND_URL` / `AMPLIFY_BACKEND_PUBLISHABLE_KEY` per `backend-page-with-login.md`; `src/cloud/api.ts` (lazy client, 9s timeout, friendly auth errors, playbook fetch, project push/pull, share save/fetch); `src/pages/Playbooks.tsx` (cloud read with bundled fallback), `src/pages/SharedView.tsx` (`#/s/<slug>` read-only plan + pack), `src/components/SyncShareCard.tsx` (sign-up / sign-in / sign-out, auto-debounced sync, explicit “Sync now”, share create / update / turn off / turn back on with a fresh slug). | `tsc -b` strict + oxlint clean; **11 test files, 119 tests passed** |
| Live QA (preview, ego-browser) | Playbooks: “Live from AWS Amplify backend”, 8 EN cards, lane + industry filters (Local business promo → 4; Restaurant & café → 1). Wizard: fifth lane recommended for a shop owner, industry select shown on the last step (Beauty & salon). Plan: cloud card → Create account → “Signed in as …”, auto-sync “Last synced …”; Create share link → URL `#/s/<slug>`; shared view shows read-only plan + pack (20 steps, 6 disabled checkboxes, title “Shared plan · FirstPost”); anon curl with only `apikey` reads the share, is denied `owner_id`/`projects` (401 `42501`); Turn off sharing → “old link no longer works”; Turn sharing back on → new slug; Sign out keeps the local project. All QA users/rows deleted afterwards (users 0 / projects 0 / shares 0). | screenshots `docs/screenshots/m3-preview-*.png` |
| Fallback QA (local build, no backend env) | `npm run build` without env vars → Playbooks shows “Built-in copy — backend unavailable” with 8 bundled cards; Plan cloud card shows “Cloud service is not configured in this build — working locally”; the rest of the app works as before. | verified in ego-browser |
| Production | **Deployed 2026-12-28** — see “Production (M3)” below. (At the time of the M3 preview work, production still ran the static `wt3xxd29ob`.) | — |

### Fifth lane — Local business promo (本地小老板)
- 7-day plan, track meta, starter packs (探店 walk-through script + shot list + cover + checklist), wizard options (`Promote my own shop or service`, `More customers for my local shop`, `Just a phone`), industry selection on the optional last step, review fields for group-buy redemptions & in-store visits, `footfall` diagnosis rule, synthetic noodle-shop example (EN/ZH) with shelf, reviews and runway.
- Compliance copy: no promises of foot-traffic or sales; group-buy/paid promotions must be labelled; prices must match the real menu; price and efficacy wording goes through the copy check.

### Pricing page + commercial story
- `#/pricing`: Free / Creator ¥29 ($6) / Local Business ¥59 ($12); early-access banner says everything in this build is free and payments are not enabled; waitlist buttons are an explicitly labelled local demo (stored under `firstpost:waitlist:v1`, nothing sent); FAQ explains the anchor (one new customer’s margin) and data handling.
- Article, README, video script and submission checklist updated to carry the commercial section (cost $0, pricing anchor, acquisition via share links + playbook library, market figures marked as assumptions).

## Production (M3) — 2026-12-28 21:36–21:50 UTC+8

User: “同意 deploy -e production。部署前先把首页 Four lanes 改成 Five lanes（现在5条赛道），改完一起上线。上线后按清单验收并回报。”

| Step | Command / detail | Result |
|---|---|---|
| Copy fix | Home `Four lanes` → **`Five lanes`** (zh `四条赛道` → `五条赛道`), wizard step copy `one of four lanes` → `one of five lanes` / `推荐 5 条赛道之一`; commit `400d35a`; lint / 119 tests / build green | pushed before deploying |
| Production deploy | `aws amplifygen3 deploy -e production` (explicit user approval) | **DeploymentID `a5gd5zcvp5`** — Uploaded 9.6s · **Migrations applied 23s (2 applied)** · Built 5.5s · Deployed 1.6s · succeeded in 32s · **Backend READY on branch `production`** · `/health` 200 after 2s · site 200 after 3s. Monitor: `https://ap-southeast-2.console.aws.amazon.com/amplifygen3/apps/firstpost/deployments/production/a5gd5zcvp5` |
| Deploy-time lint notice | First deploy ran without psql image → printed “Security lint NOT run … Run it: aws amplifygen3 db lint --env production”. Docker Desktop restarted; `aws amplifygen3 db lint --env production --level error --fail-on error` → local backend image 1.2.1 verified, **0 rows, exit 0** (`docs/evidence/db-lint-production-m3.txt`) | 0 findings |
| DB read-back | `migration list --env production` → 2 applied, 0 pending (newest `20261227152700_seed_playbooks`, deployment `a5gd5zcvp5`); `db query`: RLS `t` on playbooks/projects/shares; 9 policies; playbooks 16 (8 en / 8 zh / 8 local-business); projects 0, shares 0 | OK |
| Isolation test (production) | `AMPLIFY_BACKEND_URL` / `AMPLIFY_BACKEND_PUBLISHABLE_KEY` from `deployment get --id a5gd5zcvp5 -e production` (`firstpost.backend.amplify.app`); `node scripts/check-backend.mjs` | **17/17 passed**; script deleted its row(s); test users `check-a-1798465297164@example.com`, `check-b-1798465297164@example.com` deleted with `aws amplifygen3 backend user delete --env production --email … --yes` → users 0 / projects 0 / shares 0 / playbooks 16 |
| Anon curl probes (production) | apikey only: `GET /rest/shares?slug=eq.<slug>&revoked=eq.false` → 200, 1 row; `select=owner_id` → 401; `/rest/projects` → 401; `/rest/playbooks` → 16 rows | OK |
| Site curl | https://firstpost.amplify.app → 200, 733 B, title “FirstPost — Your saved tutorials are not a plan”; JS `/assets/index-ChQFb9TW.js` → 200 (617,897 B) | OK |
| Browser verification (ego-browser, production) | Home: **“Five lanes”** + 5 track cards + step copy “one of five lanes”; zh: “五条赛道” / “5 条赛道之一” / “本地小老板”. Wizard: **“Question 1 of 7”** → … → **“Last step (optional)”** with industry select → local-business lane recommended. Local sample: Day 3, 6 of 20 steps, 2 of 10 published, ~60 min. Playbooks: “Live from AWS Amplify backend”, 8 cards; Local business promo → 4; Restaurant & café → 1. Pricing: Free / ¥29 $6 / ¥59 $12. Created a throwaway UI account `check-ui-prod-1798465492618@example.com` → “Signed in as …”, sync “Last synced …”, created share `#/s/cOfHIw3-fnTDtaQtb0xwQz` → shared view read-only (“Shared plan · FirstPost”, 0 of 20, 6 disabled checkboxes); **Turn off sharing** → old link dead; **Turn sharing back on** → new slug `tA4AZ_0K53gt6RORNj1bbe`; **Sign out** keeps the local project. 390×844: home, plan, shelf, pack, review, playbooks, pricing, about all `scrollWidth 390 = clientWidth 390`. UI test user deleted afterwards → users 0 / projects 0 / shares 0. | Screenshots `docs/screenshots/prod-m3-home-en.png`, `prod-m3-playbooks.png`, `prod-m3-pricing.png`, `prod-m3-cloud-card.png`, `prod-m3-shared-view.png` |
| Preview sync | `aws amplifygen3 deploy` after the copy fix → **`8nf54idawe`** (Migrations 0 applied / 2 skipped; Built 2.3s; Deployed 1.5s; Backend READY; site 200). Preview and production now run the same build. | `docs/evidence/amplify-deploy-preview-m3b.txt` |
| Usage / cost | `app get` → Backend READY, `MonthlyBackendCapacityUnitHours: 0.1347` (allowance 100 BCU-hours per backend per month), `LastUsedAt 2026-12-28T21:45+08:00`; no paid add-ons; expected bill **$0.00** | within free tier |
