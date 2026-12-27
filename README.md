# FirstPost

**Your saved tutorials are not a plan. This is Day 1.**

FirstPost is a workbench for new creators who have saved dozens of “how to start”
tutorials and still haven’t posted. It turns the saved pile into one concrete step
for today, a 7-day launch plan, and a first content pack you can actually shoot,
write, or publish.

> Entry for **AWS Amplify Your Ideas** hackathon — category `#commercial-potential`.
> Status: **M1** — the core loop is live on the preview URL: pick a lane → 7-day
> plan → first content pack → finished example projects. No login, no server, no AI
> API. Everything runs in your browser.

## What works today (M1)

- **Pick a lane** — seven plain-language questions plus an optional topic note.
  A transparent scoring table recommends one of four tracks, a backup track, the
  reasons, the real trade-offs and a minimal tool stack.
  - Editing explainers (deep) · WeChat articles (deep) · AI comic shorts (light) ·
    Virtual persona picks (light)
- **7-day plan** — one 30–60 minute task a day with “done when” checks, three
  gates, a **Today** card that points at your next step, and check-off progress
  saved in your browser.
- **First content pack** — every field editable and auto-saved:
  - consistency anchor (video) / reader & voice anchor (article)
  - topic card (1 main + 2 backups)
  - three title angles (direct / curiosity gap / contrast)
  - a **line-by-line script with a voice-first timing budget**: Chinese at
    ~4.5 characters per second, English at ~2.3 words per second, a hook warning
    over 3 seconds, and 15-second boundary markers — or, for articles, a
    7-part outline with live length counts
  - shot list fields (shot size, what’s on screen, on-screen words) per line
  - cover copy and a publish checklist
  - copy any block, copy the whole pack as Markdown, or download it as `.md`
- **Finished example projects** for all four tracks, in English and 中文 —
  loaded with one click, editable, and resettable. They are synthetic samples
  written for this project; no real person’s data is used.
- **Bilingual UI** — English-first with a full 中文 switch, including all templates.
- **Project backup** — export/import a project as JSON from the plan page.

### Deliberately not here yet

Saved-shelf triage, the copy linter, the post-publish review page, the agent
handoff export and the 10-post runway are planned for the next iteration. There
is no account system, no automatic publishing, no platform scraping, no income
promises and no large-language-model calls.

## Stack

Vite 8 · React 19 · TypeScript 7 (strict) · hand-written CSS design tokens ·
Vitest · oxlint · GitHub Actions CI. No runtime dependencies beyond React.
The generation lives in `src/engine/` (pure functions), the methodology text in
`src/templates/` and `src/i18n/`, the sample projects in `src/examples/`.

## Development

```bash
npm install
npm run dev        # local dev server
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # vitest run (38 tests)
npm run build      # type-check + production build
```

## Built with the AWS Amplify skill

See [`BUILD_LOG.md`](./BUILD_LOG.md) for the command-by-command record and
[`docs/evidence/`](./docs/evidence/) for captured CLI output.

## Privacy

Everything you type stays in this browser under the localStorage key
`firstpost:v1`. No cookies, no analytics, no third-party requests. Use
“Export project (JSON)” on the plan page to keep a copy.

## License

[MIT](./LICENSE)
