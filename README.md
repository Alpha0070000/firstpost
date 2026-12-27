# FirstPost

**Your saved tutorials are not a plan. This is Day 1.**

**Live app:** https://firstpost.amplify.app · **Preview:** https://preview-toob--firstpost.amplify.app · **License:** MIT
**Entry for:** AWS Amplify Your Ideas hackathon — category `#commercial-potential`

![FirstPost home page](docs/screenshots/prod-home-en.png)

FirstPost is a workbench for new creators who have saved dozens of “how to start”
tutorials and still haven’t posted. It turns the saved pile into one concrete step
for today, a 7-day launch plan, and a first content pack you can actually shoot,
write, or publish.

Everything runs in your browser. No account, no server, no AI API, no tracking —
and nothing to pay for.

## The problem it starts from

A beginner does not fail for lack of tutorials. One post says “find your niche”,
another assumes you already have one, a third explains how to edit footage you do
not have yet. Nobody tells you which step comes first, and none of them tells you
what to do *today*. The saved folder is a pile of fragments with no order.

FirstPost puts an order on it and asks for one small action at a time.

## What it does — one loop

1. **Pick a lane** — seven plain-language questions plus one optional last step
   (a topic note). A transparent scoring table recommends one of four lanes, a
   backup lane, the reasons, the real trade-offs and a minimal tool stack.
2. **Follow a 7-day plan** — one 30–60 minute task a day with “done when” checks,
   three gates, a **Today** card that points at your next step, check-off progress
   saved in your browser, and a **10-post runway**: ten rows to keep you posting
   until ten are out, before you judge the format.
3. **Saved shelf** — paste the tutorials you saved (one per line:
   `title | note | link`). Deterministic keyword rules sort each item into a lane
   and a plan day, give it one next action, count what you have actually turned
   into actions, and show which parts of your week have no saved reference yet.
   Today’s card surfaces the saved items that fit today’s step.
4. **First content pack** — every field editable and auto-saved:
   - consistency anchor (video) / reader & voice anchor (article)
   - topic card (1 main + 2 backups), three title angles, cover copy, publish checklist
   - a **line-by-line script with a voice-first timing budget**: Chinese at
     ~4.5 characters per second, English at ~2.3 words per second, a hook warning
     over 3 seconds, and 15-second boundary markers — or, for articles, a 7-part
     outline with live length counts
   - shot list fields (shot size, what’s on screen, on-screen text) per line
   - copy any block, copy the pack as Markdown (`.md`), or download it as `.md`
5. **Copy check** — rule-based nudges, not a score: template clichés, over-long
   sentences, filler words, promise-like wording, a hook over 3 seconds, and a
   missing call to action. The finished editing examples pass with no notes.
6. **Agent handoff** — export a plain-Markdown brief and a `storyboard.json`
   (video) or outline JSON (article) for your own AI agent (Claude Code, Codex,
   Muse, Antigravity…). The brief carries your positioning, anchor, timed script,
   cover copy, checklist and explicit guardrails: do not invent facts, do not
   publish for me, label AI-generated content, keep the structure.
7. **Review** — log what a published post did (views, likes, saves, comments, new
   followers, optional completion rate). A rule-based diagnosis compares it with
   the median of your own earlier posts, names the likely bottleneck, and suggests
   the single variable to change next time. A small bar chart shows views per post
   against your own median; the history list doubles as the table view.

### Four lanes

| Lane | First version | What the first pack looks like |
|---|---|---|
| Editing explainers | deep | vertical 30–60s voice-over + screen-recording script, shot list, timing budget |
| WeChat articles | deep | reader anchor, 7-part outline and draft, headings, length target |
| AI comic shorts | light | 5-beat story script, one line per shot, consistency anchor |
| Virtual persona picks | light | persona anchor, honest-drawback script, sourcing checklist |

### Synthetic sample projects

Every lane ships with a finished sample project in English and 中文, labelled in
the UI as synthetic — `Synthetic sample project — editable, no real data` — with a
seeded shelf, logged posts, a runway and one-click reset. They are written for
this project; no real person’s data is used, and no income or follower numbers
from other people appear anywhere.

## What is deliberately simple here

- **No large language model, no RAG.** The wizard, the plan, the pack, the shelf
  classifier, the copy check, the review rules and the handoff are deterministic
  functions and data with tests. Same answers in, same plan out. Quality comes
  from structure — the hook, one idea per line, a turn that earns the ending — not
  from sampling.
- **No account, no server.** Your answers, scripts and numbers live in this
  browser’s `localStorage` under the key `firstpost:v1`. Export a project as JSON
  to move it. There are no cookies, no analytics and no third-party requests.
- **Honest about limits.** FirstPost does not promise followers, income or
  virality; it does not publish for you or scrape platform data; its review
  diagnoses are directional heuristics, not platform-official verdicts; and it
  does not guarantee platform compliance — rules change, so the publish checklist
  reminds you to check the current policy of the platform you use.
- **Bilingual.** English-first with a full 中文 switch, including every template,
  plan and sample project.

## Running costs — $0.00

Static hosting on **AWS Amplify Gen 3**, Basic plan. As of December 27, 2026 the
Amplify pricing page lists these Basic ($0/month) allowances: 25 apps with two
environments each; 5 vCPU-hours and 400 GB-hours of build and hosting compute;
100 GB of data transfer and 1 million requests per month; AWS WAF and Shield
Standard included. The page states that Amplify never bills you on Basic — when an
allowance is used up, the resource pauses until the next month instead of charging.

In practice: six static deployments so far (five to `preview`, one to
`production`), each building in 2–4 seconds; a bundle of about 136 kB gzipped;
no backend, no database, no custom domain, no environment variables or secrets.
Expected monthly bill: **$0.00**.

## Built with the AWS Amplify skill

This app was created and deployed through the **`aws-amplify` skill** and the
`aws amplifygen3` CLI (AWS CLI 2.44.8), region `ap-southeast-2`.

- **Skill proof:** `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`
  was run and `aws agent-toolkit list-installed-skills --region us-east-1` lists
  `aws-amplify` installed for Cursor and OpenClaw (skill v3). The existing copy of
  the same skill in the shared pool (v4, from `awslabs/agent-plugins`) was left
  untouched and is the one the Claude Code build session loaded and used. Captured
  output: [`docs/evidence/agent-toolkit-add-skill.txt`](docs/evidence/agent-toolkit-add-skill.txt)
  and [`docs/evidence/agent-toolkit-list-installed-skills.txt`](docs/evidence/agent-toolkit-list-installed-skills.txt).
- **Record:** [`BUILD_LOG.md`](BUILD_LOG.md) lists every milestone, the skill
  reference consulted, the command, the deployment ID and the URLs;
  [`docs/evidence/`](docs/evidence) holds the sanitized CLI output for the app
  creation, preview deploys (`a2w6gt0dsh` → `m88a3pg8cd` → `7uhdwvoxht` →
  `3lb82jtvq7` → `qo3srukmzb`) and the first production deploy.
- **How the skill shaped the workflow:**
  - `preview` first for every change; `aws amplifygen3 deploy -e production` only
    after the user reviewed a change list and said yes explicitly → production
    deployment `wt3xxd29ob`, live at https://firstpost.amplify.app.
  - `amplify.jsonc` carries the Vite deploy block `create` detected
    (`npm ci` / `npm run build` / `dist`) and the top-level
    `"spa_fallback": "/index.html"` the skill’s routing reference requires for a
    single-page app.
  - The managed firewall (`Secured by default`), scoped permissions, HTTPS on
    `*.amplify.app`, and isolated `preview` / `production` environments came with
    the app; no IAM, CloudFormation or buckets were hand-written.
  - No Git connection was made, so nothing deploys on a push; every deployment is
    an explicit CLI command.

## Quality

- **Tests:** 91 Vitest tests across 8 files — timing math, wizard scoring,
  starter packs and import sanitising, shelf classification and parsing, review
  diagnosis rules, copy-check rules, handoff brief/JSON, and invariants on every
  sample project and plan day (e.g. every day fits 30–60 minutes; the sample
  article’s title count matches its sections).
- **CI:** GitHub Actions on every push — `oxlint`, `tsc -b` (strict),
  `vitest run`, `vite build`, Node 24; no AWS credentials in CI.
- **Accessibility:** skip link (focuses `<main>` without touching the hash route),
  per-page titles, `<html lang>` sync, labelled controls, visible focus,
  `aria-live` copy buttons, `aria-invalid` form errors, a table-equivalent history
  for the chart, and WCAG AA contrast on every token pair in light and dark themes.
- **Browser QA:** full-flow click-through with ego-browser on preview and
  production, English and 中文, light and dark, desktop and 390 px mobile (no
  horizontal overflow).

## Repository map

```
src/
  engine/      pure logic: wizard scoring, timing, starter packs, shelf, review,
               linter, handoff, project import/sanitising — each with tests
  templates/   original methodology text: 4 lanes × en/zh (tracks, 7-day plans,
               wizard questions, pack starters)
  examples/    4 synthetic sample projects × en/zh (+ seeded shelf, reviews, runway)
  i18n/        UI strings, sources
  pages/       Home, Wizard, Plan, Shelf, Pack, Review, About
  state/       reducer store, localStorage persistence, hash router
  components/  CopyButton
  App.tsx, index.css, App.css (design tokens, light + dark)
docs/          ARTICLE.md, DEMO_VIDEO_SCRIPT.md, SUBMISSION_CHECKLIST.md,
               evidence/, screenshots/
BUILD_LOG.md   command-by-command record + deployment IDs
```

## Hackathon submission assets

- **Live URL:** https://firstpost.amplify.app
- **Article draft (English, ~2,000 words):** [`docs/ARTICLE.md`](docs/ARTICLE.md)
- **Demo video script (AI voice-over + English subtitles + `.srt`):**
  [`docs/DEMO_VIDEO_SCRIPT.md`](docs/DEMO_VIDEO_SCRIPT.md)
- **Submission checklist:** [`docs/SUBMISSION_CHECKLIST.md`](docs/SUBMISSION_CHECKLIST.md)

## Local development

```bash
npm install
npm run dev        # local dev server
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # vitest run (91 tests)
npm run build      # type-check + production build
```

## Methodology and sources

All templates, plans and copy were written from scratch for FirstPost. The ideas
behind them were distilled from public posts saved in a personal knowledge base;
the in-app **How it works** page credits the original threads with links and
states plainly that no income or follower numbers were reused. Short version:
structure beats motivation, the first seconds carry the hook, audio leads and
visuals follow, platforms are different businesses, and a publish checklist
prevents the avoidable mistakes.

## Privacy

Everything you type stays in this browser under the localStorage key
`firstpost:v1`. No cookies, no analytics, no third-party requests. Use
“Export project (JSON)” on the 7-day plan page to keep a copy.

## License

[MIT](./LICENSE)
