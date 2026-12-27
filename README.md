# FirstPost

**Your saved tutorials are not a plan. This is Day 1.**

FirstPost is a workbench for new creators who have saved dozens of “how to start”
tutorials and still haven’t posted. It turns the saved pile into one concrete step
for today, a 7-day launch plan, and a first content pack you can actually shoot,
write, or publish.

> Entry for **AWS Amplify Your Ideas** hackathon — category `#commercial-potential`.
> Status: **M2** — live at **https://firstpost.amplify.app** (Amplify Gen 3 production;
> preview: https://preview-toob--firstpost.amplify.app). No login, no server, no AI API.
> Everything runs in your browser.

## What works today

- **Pick a lane** — seven plain-language questions plus an optional topic note.
  A transparent scoring table recommends one of four tracks, a backup track, the
  reasons, the real trade-offs and a minimal tool stack.
  - Editing explainers (deep) · WeChat articles (deep) · AI comic shorts (light) ·
    Virtual persona picks (light)
- **7-day plan** — one 30–60 minute task a day with “done when” checks, three
  gates, a **Today** card that points at your next step, check-off progress saved
  in your browser, and the saved items that fit today’s step.
- **10-post runway** — after the seven days, a ten-row tracker: write a working
  title, mark each post published, and keep going until ten are out before judging the format.
- **Saved shelf** — paste the tutorials you saved (one per line: `title | note | link`).
  Deterministic keyword rules sort every item into a lane and a plan day, turn it
  into one next action, count “turned into actions” vs “still waiting”, and show
  which lanes of your week have no saved reference yet.
- **First content pack** — every field editable and auto-saved:
  - consistency anchor (video) / reader & voice anchor (article)
  - topic card (1 main + 2 backups), three title angles, cover copy, publish checklist
  - a **line-by-line script with a voice-first timing budget**: Chinese at
    ~4.5 characters per second, English at ~2.3 words per second, a hook warning
    over 3 seconds, and 15-second boundary markers — or, for articles, a 7-part
    outline with live length counts
  - shot list fields (shot size, what’s on screen, on-screen words) per line
  - copy any block, copy the whole pack as Markdown, or download `.md`
- **Copy check (linter)** — rule-based nudges, not a score: template clichés,
  over-long sentences, filler words, promise-like wording, a hook over 3 seconds,
  and a missing call to action. Zero notes on the finished examples.
- **Agent handoff** — export a plain-Markdown brief and a `storyboard.json` /
  outline JSON to paste into your own AI agent (Claude Code, Codex, Muse,
  Antigravity…). The brief carries your positioning, anchor, script with timing,
  cover copy, checklist and explicit guardrails (no invented facts, no auto-publish).
- **Review** — log what a published post did (views, likes, saves, comments, new
  followers, optional completion). Rule-based diagnosis against your own earlier
  posts suggests the single variable to change next time; a small bar chart shows
  views per post with your own median line, and the history list doubles as the
  table view. Heuristics only — not platform-official verdicts.
- **Synthetic sample projects** for all four tracks, in English and 中文 — with
  seeded shelf items, two or three logged posts, complete packs, a runway, and
  one-click reset. The UI labels them as synthetic samples; no real person’s data
  is used.
- **Bilingual UI** — English-first with a full 中文 switch. Project backup as JSON.
- **Accessibility** — skip link, landmark + heading structure, labelled controls,
  visible focus, per-page titles and language attributes, `aria-live` for copy and
  form feedback, a table-equivalent history for the chart, and WCAG AA contrast on
  every token pair in both light and dark themes.

### Deliberately not here yet

Cloud sync / optional accounts (only after the static version is live on
production and the user approves the resource), share links, `.ics` export, more
track variants. No automatic publishing, no platform scraping,
no income promises and no large-language-model calls.

## Stack

Vite 8 · React 19 · TypeScript 7 (strict) · hand-written CSS design tokens ·
Vitest · oxlint · GitHub Actions CI. No runtime dependencies beyond React.
Pure logic lives in `src/engine/` (wizard scoring, timing, pack builder, shelf
classifier, review diagnosis, linter, handoff), the methodology text in
`src/templates/` and `src/i18n/`, the sample projects in `src/examples/`.

## Development

```bash
npm install
npm run dev        # local dev server
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # vitest run (91 tests)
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
