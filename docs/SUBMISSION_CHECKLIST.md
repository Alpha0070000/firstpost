# FirstPost — AWS Amplify Your Ideas submission checklist

**Hackathon:** AWS Amplify Your Ideas (AWS Builder Center) · **Category:** `#commercial-potential`
**Hard deadline:** January 15, 2027, 11:59 PM PST = **2027-01-16 15:59 Beijing time (UTC+8)**
**Internal deadline (2 days early):** **2027-01-14 15:59 Beijing time**

## 1. Required submission items — status

| # | Requirement (from the hackathon page) | Status | Where / evidence |
|---|---|---|---|
| 1 | **Live app on AWS Amplify free tier at a public URL** that stays live through judging | ✅ Live on production with its backend — **deployment `a5gd5zcvp5`** (2026-12-28 21:36 UTC+8) | **https://firstpost.amplify.app** (Amplify Gen 3 app `firstpost`, region `ap-southeast-2`, Basic plan; backend READY on branch `production`). Preview: https://preview-toob--firstpost.amplify.app (`8nf54idawe`, backend READY on `source-upload`). Includes backend, five lanes, Playbooks, Pricing, sync and share links. |
| 2 | **GitHub repo with app code and a README** | ✅ Public, MIT | https://github.com/Alpha0070000/firstpost — `README.md` is the final judge-facing version |
| 3 | **Proof the Amplify skill was installed in the AWS Agent Toolkit and used to build the app** | ✅ Evidence captured (now including the backend) | `docs/evidence/agent-toolkit-add-skill.txt`, `docs/evidence/agent-toolkit-list-installed-skills.txt` (`aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`; `list-installed-skills --region us-east-1` lists `aws-amplify` for Cursor + OpenClaw, v3). The build session used the same skill from the shared pool (v4, `awslabs/agent-plugins`). `BUILD_LOG.md` records every milestone, the skill reference used and each deployment. README section “Built with the AWS Amplify skill”. |

**Backend evidence (preview 2026-12-27, production 2026-12-28):** `migrations/` (schema + 16-card playbook seed) applied by `aws amplifygen3 deploy` — preview `1owtip2ihl` → `8nf54idawe`; production `a5gd5zcvp5` (Migrations applied 23s, Backend READY on branch `production`, `/health` 200). `aws amplifygen3 db lint --env <env> --level error --fail-on error` → **0 findings** on both; RLS on all three tables; 9 policies; 16 playbook rows (8 EN / 8 ZH / 8 local-business); `scripts/check-backend.mjs` → **17/17** isolation checks on both environments (users A/B + anon), test users and rows deleted (users 0 / projects 0 / shares 0); anon Data API probes on production (share readable by slug, `owner_id` and `projects` denied 401 `42501`, playbooks 16 rows read-only). Evidence: `docs/evidence/amplify-deploy-production-m3.txt`, `db-lint-production-m3.txt`, `check-backend-production-m3.txt`, `docs/screenshots/prod-m3-*.png`; `BUILD_LOG.md` → “M3 (reinforcement)”.
| 4 | **Demo video, under 3 minutes, showing the app in action** | 🟡 Script ready, recording pending | Script (AI voice-over + English subtitles + `.srt`): [`docs/DEMO_VIDEO_SCRIPT.md`](./DEMO_VIDEO_SCRIPT.md). Target 2:40–2:45. **YouTube public upload — to do.** |
| 5 | **Article, 500+ words**: overview, why it matters / problem, “aha” moment, helpful tip or community resource, lessons learned, what you would do differently, running costs | 🟡 Draft ready, to paste into Builder Center | [`docs/ARTICLE.md`](./ARTICLE.md) — ~2,000 words, covers all required sections incl. running costs ($0.00) |
| 6 | **One category tag on the project in Builder Center** | ⬜ To set at submission | `#commercial-potential` |
| 7 | **Original, previously unpublished work** | ✅ | New code written for this hackathon (public repo created 2026-12-27). Open-source: React (MIT), Vite (MIT), TypeScript (Apache-2.0), Vitest (MIT), oxlint (MIT) — no other runtime code beyond React. The earlier test app `hello-amplify-gate` is separate and not part of the submission. |
| 8 | **Eligibility** (18+, builder.aws.com profile, not in an excluded country) | ✅ User verified (mainland China not on the excluded list) — re-check the Rules tab on submission day | Builder Center Rules tab |
| 9 | Optional details to re-check on submission day | ⬜ | Official rules: any required spoken/written statement in the video that it was made for the hackathon; exact Builder Center project fields; whether the article is posted as a Builder Center article or linked |

## 2. Links to paste into Builder Center

| Field | Value |
|---|---|
| Project / app name | **FirstPost** |
| Live URL (production) | https://firstpost.amplify.app |
| Preview URL (do not submit as primary) | https://preview-toob--firstpost.amplify.app |
| GitHub repo | https://github.com/Alpha0070000/firstpost |
| Category | `#commercial-potential` |
| Demo video (YouTube, public) | _to add after upload_ |
| Article | _to add: Builder Center article link, or the published copy of `docs/ARTICLE.md`_ |
| Skill proof | repo `BUILD_LOG.md` + `docs/evidence/` (also described in README + article) |

## 3. Submission-day verification (do on 2027-01-13 / 01-14, before clicking submit)

- [ ] `curl -sI https://firstpost.amplify.app` → HTTP 200; open in a fresh browser → home loads, “Start my Day 1” and “See a sample project” work.
- [ ] Walk the loop on the production URL: sample project → plan → saved shelf → first pack → review → Playbooks (should read “Live from AWS Amplify backend” if the backend is live, otherwise the labelled built-in copy) → Pricing → How it works; create a throwaway account, check sync + share link + turn sharing off/on, then delete the test user (see below); switch 中文 and back; 390 px width has no horizontal scroll.
- [ ] After the production backend exists: `aws amplifygen3 migration list --env production` → 2 applied; `aws amplifygen3 db lint --env production --level error --fail-on error` → 0 findings; run `scripts/check-backend.mjs` against production’s `AMPLIFY_BACKEND_URL` / key (from `aws amplifygen3 deployment get --id <id> --output json`) and delete its two test users afterwards; check `app get` shows the backend READY and `Database usage` tiny.
- [ ] Repo is public; `README.md`, `docs/ARTICLE.md`, `docs/DEMO_VIDEO_SCRIPT.md`, `BUILD_LOG.md`, `docs/evidence/` are visible; no secrets, tokens or personal data in the repo or screenshots (`git grep -nIi "token\|secret\|password"` sanity check — only expected code/docs words).
- [x] `aws amplifygen3 env get --env production` shows deployment `a5gd5zcvp5` (or a newer one) with status `SUCCEEDED`; `app get` shows Backend `READY` and Firewall `Secured by default` (verified 2026-12-28).
- [ ] Video is **public on YouTube**, plays logged-out, runtime **< 3:00**, audio audible, subtitles readable.
- [ ] Article is published with ≥ 500 words and includes the running-costs paragraph; links inside it resolve.
- [ ] Builder Center project has the category tag `#commercial-potential`, live URL, repo URL, video URL, article link.
- [ ] Take a screenshot of the submitted confirmation and save it outside the repo (contains account info).
- [ ] After submitting: nothing else deploys to production unless a real bug is found; preview stays as the staging copy.

## 4. Who does what

| Action | Owner |
|---|---|
| Record screen (ego-browser/screen recorder) or assemble video from the script | Claude can drive the screen recording and prepare cuts; **voice-over generation / final edit** as agreed |
| Upload video to YouTube as **Public** | User (account) — or user confirms before any upload |
| Publish the Builder Center article and submit the project | User (logged-in Builder Center account); Claude prepares all text/links |
| Confirm category tag and final “Submit” | User |
| Any production deploy after submission day | User approval required (change list first) |

## 5. Facts for the submission (re-verify if anything changes)

- **App:** `firstpost` · region `ap-southeast-2` · Amplify Gen 3 (`amplify.jsonc`: Vite deploy block `npm ci` / `npm run build` / `dist`, `spa_fallback: "/index.html"`, `backend.auth` `appName: "FirstPost"`, `emailAndPassword.enabled: true`; `migrations/` = 3 tables + playbook seed).
- **Environments:** `preview` → `8nf54idawe` (backend READY on branch `source-upload`); `production` → `a5gd5zcvp5` (2026-12-28 21:36 UTC+8, after explicit approval “同意 deploy -e production”; backend READY on branch `production`, 16 playbook rows). First production deploy was `wt3xxd29ob` (static, 2026-12-27 23:08 UTC+8).
- **Deployments to date:** 8 preview + 2 production.
- **Production verification (2026-12-28):** curl 200 (`/assets/index-ChQFb9TW.js`); migration list → 2 applied; `db lint --env production --level error --fail-on error` → 0 findings; RLS on 3 tables, 9 policies, 16 playbooks; `check-backend.mjs` → 17/17; anon curl probes OK; ego-browser: Home “Five lanes”/“五条赛道” + 5 track cards; wizard “Question 1 of 7” + “Last step (optional)” + industry select; local sample (Day 3, 6 of 20, 2 of 10); Playbooks “Live from AWS Amplify backend” (8 cards, local/restaurant filter → 1); Pricing ¥29/$6, ¥59/$12; sign-up → sync → share link → shared view (read-only, 0 of 20, 6 disabled checkboxes) → turn off → turn on (new slug) → sign out keeps local project; 390 px no horizontal overflow on all 8 pages; test user deleted, users 0 / projects 0 / shares 0; backend usage 0.1347 BCU-hours.
- **Security settings:** managed firewall `Secured by default`; `Scoped` permissions; no Git connection (no push/PR auto-deploys); no custom domain. No secret env vars: the only backend settings are the two public values Amplify injects (`AMPLIFY_BACKEND_URL`, `AMPLIFY_BACKEND_PUBLISHABLE_KEY`). Backend RLS + grants: `playbooks` public read-only; `projects` owner-only; `shares` public read of non-revoked snapshots with a column-level grant for `anon` (no `owner_id`), owner-only writes.
- **Cost:** $0.00 expected (Amplify Basic; pricing page figures as of 2026-12-27: 25 apps / 2 environments each, 5 vCPU-hours + 400 GB-hours compute, 100 BCU-hours + 1 GB-month storage per backend, 100 GB transfer + 1M requests per month; “Amplify never bills you on Basic”; allowances pause rather than charge). Free-plan behaviour to remember during judging: a backend unused for 7 days is paused — wake it with `aws amplifygen3 backend resume`; the static app keeps working without it. Keep-alive: open the Playbooks page or the plan page every 4–5 days.
- **Quality gates:** oxlint clean · TypeScript strict · **119 Vitest tests (11 files)** · GitHub Actions CI on every push (lint, typecheck, test, build; no AWS credentials in CI) · `db lint --level error --fail-on error` 0 findings · `scripts/check-backend.mjs` 17/17 · ego-browser QA on preview (playbooks live + fallback, local lane, sign-up → sync → share → revoke → sign-out, pricing/waitlist, 390 px).
- **Repo HEAD at checklist time:** see `git log -1` (latest code commit `eb49aba`; docs/runway/accessibility in `fbcba36`, `1e681eb`, `a9c2b3c`, plus the wizard-count fix).
- **Credentials:** `aws login` session credentials (no access keys created); if expired, the user re-runs `aws login --region ap-southeast-2` and clicks in the ego browser.

## 6. Contingency

- **Production URL problem after submission:** static assets do not pause; if a bad deploy ever ships, fix on `main`, list the change for the user, then `aws amplifygen3 deploy -e production` after approval (a production `rollback` also needs the user's explicit yes). The preview URL remains as a working mirror with the same build.
- **Judging period (from Jan 18, 2027 through the week of Feb 22, 2027):** check https://firstpost.amplify.app and `aws amplifygen3 env get --env production` every 4–5 days; the zero-spend budget alert stays on.
- **M3 backend (preview 2026-12-27, production 2026-12-28):** each environment has its own backend and its own database; production's is on branch `production`. If the production backend is paused (free plan: 7 days without use) or failing, the frontend falls back to bundled playbooks + local storage and the static experience keeps working; wake it with `aws amplifygen3 backend resume`. During judging, open the Playbooks or Plan page every 4–5 days (or resume via CLI). Rollback/deletion of the backend (`deploy --allow-destroy` deletes data) is never run without a fresh explicit approval.
- **If the video runs over 3:00:** trim holds in Scene 3 or Scene 5 first; never cut the closing URL line.
