# FirstPost — demo video script (AI voice-over + English subtitles)

**Hard limit:** under 3:00 (hackathon rule). **Target runtime:** 2:40–2:46.
**Format:** screen recording of the live production app (https://firstpost.amplify.app) + AI voice-over (English) + burned-in English subtitles (an `.srt` is provided at the end).
**One-line story:** “Your saved tutorials are not a plan. This is Day 1.”

## How to record

1. **Browser:** open https://firstpost.amplify.app in a fresh browser profile (or click 中文/English so the UI is **English**), dark theme (`prefers-color-scheme: dark`). Window 1600×1000 or 1920×1080, browser zoom 100%.
2. **Pre-roll (do before hitting record, so the video opens on a ready project):** run the wizard once with the answers that recommend *Editing explainers* and topic note `cutting jump cuts on my phone`; do **not** tick steps, do **not** add shelf items, do **not** log a review. That way every scene’s action is visible in real time. (If you prefer, record the wizard from scratch in Scene 2 — it takes about 12 seconds and fits the window.)
3. **Screen recorder:** 30 fps, 1080p, cursor highlighted. Type slowly enough to read. Pause 0.5–1 s after each click so the editor can hold the shot.
4. **Music:** none, or a very quiet neutral bed (no vocals). Do not use copyrighted music. The voice-over carries the video.
5. **Export:** `firstpost-demo.mp4` (H.264, 1080p, AAC), 2:40–2:45. Upload to YouTube as **Public** with the title “FirstPost — turn saved tutorials into Day 1 (AWS Amplify Your Ideas demo)” and paste the link into the submission checklist.

## AI voice-over settings

- **Voice:** warm, calm, conversational; mid-pace (~145–152 words per minute); US English. Not “announcer”, not overly excited. Female or male both work — stay consistent.
- **Pauses:** about 0.4 s between paragraphs (use punctuation or a blank line). Let the last line land slowly.
- **Pronunciation / TTS text normalization:**
  - `FirstPost` → one word: “First Post” (stress the first syllable).
  - `Gen 3` → write **“Gen Three”** in the TTS input.
  - `JSON` → “jay-son”. `.md` is not spoken. `.json` → “dot jay-son” (the narration says “storyboard JSON”, so no dot needed).
  - `firstpost dot amplify dot app` is already spelled out phonetically in the narration.
  - `done-when` → “done when”. `30–60` is written out (“thirty-to-sixty-minute”).
- **Subtitles:** burn in the lines below (sentence case, max 2 lines, bottom-centre, high contrast, no more than ~42 characters per line). The `.srt` at the end matches the cue numbers in the table. Subtitle text = voice-over text (burst length differs slightly; keep them in sync in the editor).
- **If the rules require it:** check the Builder Center rules for any required spoken/written statement that the video is made for the hackathon. Optional add-on line at the end of Scene 8: “This demo was made for the AWS Amplify Your Ideas hackathon.” (about 3 s; trim a hold elsewhere to stay under 3:00).

## Shot list

| Scene | Time | Screen (what to show / do) | Voice-over (TTS text) | Subtitles (cues) |
|---|---|---|---|---|
| **1 · Hook** | 0:00–0:12 | Home page, top of page. Slow scroll from the headline “Your saved tutorials are not a plan. This is Day 1.” to the two buttons. Cursor rests near **See a sample project**. | “I saved forty tutorials about starting a channel, and published zero posts. FirstPost is built for that gap.” | 1–3 |
| **2 · Pick a lane** | 0:12–0:34 | Click **Start my Day 1**. Answer Q1 (“45–60 minutes”), Q2 (“Yes, on camera”), let the label **“Question 3 of 7”** be visible for ~1 s, then fast-click the remaining options (editing app / short video / paid gigs / yes / yes). On the optional last step (“Last step (optional)”) type `cutting jump cuts on my phone`, click **See my lane →**. On the result page, slow-scroll through **Why this fits**, **What it will really take**, **Minimal tool stack**. Pause on **Start with Editing explainers**. *(Optional cut: instead answer phone / “Promote my own shop or service” / “More customers for my local shop” to show the fifth lane and the industry select on the last step.)* | “Seven plain-language questions match you with one of five lanes: editing explainers, long-form articles, AI comic shorts, a virtual persona, or promoting your own local shop. You see the honest trade-offs before you commit.” | 4–6 |
| **3 · 7 days + runway** | 0:34–0:56 | Click **Start with Editing explainers** → plan page. Tick the first step of Day 1 (counter `0 of 21` → `1 of 21`). Edit the positioning sentence by typing a few words. Scroll down to **10-post runway**; type a title for post 1; click **Mark published** (`0 of 10` → `1 of 10`). | “You get a seven-day plan: one thirty-to-sixty-minute task a day, with a done-when check and three gates. A ten-post runway keeps you going until ten posts are out, before you judge the format.” | 7–10 |
| **4 · Saved shelf** | 0:56–1:18 | Open **Saved shelf**. Click **Try 3 examples**, then **Sort into my week (3)** → the summary flicks from `0 saved` to `3 saved — 0 turned into actions, 3 still waiting.` Tick the first item’s checkbox → `1 turned into actions`. Scroll to the coverage bars and **“Not on your shelf yet”** chips. | “Your saved shelf turns bookmarks into actions. Paste what you saved. FirstPost sorts each item into a lane and a plan day, gives it one next action, and shows what your shelf is missing.” | 11–13 |
| **5 · First pack + copy check** | 1:18–1:48 | Open **First pack**. Slow-scroll the anchor, topic card, three titles. Stop at **Script & shot list**: point at the timer bar (`Total 33.0s …` and the hook tag “The hook is over 3 seconds — tighten line 1.”). Click the first script line and shorten it to **“Cutting jump cuts? Watch this.”** → the timer updates and the hook tag turns green; the **Copy check** block flips from **1 to check** to **All clear**. Scroll to **Cover copy** and **Publish checklist**, tick one box. | “The first content pack gives you a topic card, three titles, a script with a timing budget, a shot list, cover copy, and a publish checklist. A rule-based copy check flags template phrases, long sentences and promise words. No model writes this — the structure does.” | 14–17 |
| **6 · Agent handoff** | 1:48–2:04 | Scroll to **Hand off to your agent**. Click **Preview the brief** (the Markdown preview opens; highlight the “Rules for you” lines “Do not invent facts…” and “Do not publish…”) then point at **Copy agent brief** and **Download data (.json)**. Optional cut: show `README.md` → “Built with the AWS Amplify skill”. | “When you're ready to produce, hand a Markdown brief and storyboard JSON to your own AI agent. The brief says clearly: do not invent facts, do not publish for me.” | 18–20 |
| **7 · Review** | 2:04–2:20 | Open **Review**. Fill the form: name “Post #1 — Hide jump cuts”, views `100`, likes `6`, saves `8`, comments `1`, new followers `0`, completion `30`, click **Save & diagnose**. The card shows the diagnosis “Saves outnumber likes…” and the next variable **Next-episode tease**; the bar chart draws one bar with the median line; the history list shows entry #1. *(Local-business projects also show two extra fields — group-buy redemptions and in-store visits.)* | “After you publish, log the real numbers. FirstPost compares them with your own median, names the likely bottleneck, and asks you to change one thing next time.” | 21–23 |
| **8 · Close / end card** | 2:20–2:46 | Quick cut to **How it works** (About) for ~1.5 s — highlight “no account needed, no AI API” and the sources list — then cut to a clean end card: FirstPost logo + **firstpost.amplify.app** + “Built with the aws-amplify skill · AWS Amplify Gen 3 · Basic plan · $0/month” + “Local-first · optional sync · MIT”. Hold 2 s on black. | “No login needed. No AI API. Your work stays in your browser — sign in only if you want to sync it across devices. Built and deployed with the AWS Amplify skill on Amplify Gen 3, free tier — zero dollars a month. Start your Day One at firstpost dot amplify dot app.” | 24–28 |

**Total voice-over:** about 266 words → ≈ 1:50 at the stated pace; the remaining time is visual breathing room. Total runtime stays at 2:40–2:46, comfortably under the 3:00 limit.

## Full narration (paste into the TTS tool as eight paragraphs)

> I saved forty tutorials about starting a channel, and published zero posts. FirstPost is built for that gap.
>
> Seven plain-language questions match you with one of five lanes: editing explainers, long-form articles, AI comic shorts, a virtual persona, or promoting your own local shop. You see the honest trade-offs before you commit.
>
> You get a seven-day plan: one thirty-to-sixty-minute task a day, with a done-when check and three gates. A ten-post runway keeps you going until ten posts are out, before you judge the format.
>
> Your saved shelf turns bookmarks into actions. Paste what you saved. FirstPost sorts each item into a lane and a plan day, gives it one next action, and shows what your shelf is missing.
>
> The first content pack gives you a topic card, three titles, a script with a timing budget, a shot list, cover copy, and a publish checklist. A rule-based copy check flags template phrases, long sentences and promise words. No model writes this — the structure does.
>
> When you're ready to produce, hand a Markdown brief and storyboard JSON to your own AI agent. The brief says clearly: do not invent facts, do not publish for me.
>
> After you publish, log the real numbers. FirstPost compares them with your own median, names the likely bottleneck, and asks you to change one thing next time.
>
> No login needed. No AI API. Your work stays in your browser — sign in only if you want to sync it across devices. Built and deployed with the AWS Amplify skill on Amplify Gen Three, free tier — zero dollars a month. Start your Day One at firstpost dot amplify dot app.

## Subtitles — `.srt` (ready to burn in or upload)

```srt
1
00:00:00,300 --> 00:00:04,300
I saved forty tutorials about starting a channel,

2
00:00:04,300 --> 00:00:08,200
and published zero posts.

3
00:00:08,200 --> 00:00:11,800
FirstPost is built for that gap.

4
00:00:12,500 --> 00:00:17,000
Seven plain-language questions match you with one of five lanes:

5
00:00:17,000 --> 00:00:22,000
editing explainers, long-form articles, AI comic shorts, a virtual persona, or your local shop.

6
00:00:22,000 --> 00:00:26,000
You see the honest trade-offs before you commit.

7
00:00:34,300 --> 00:00:39,500
You get a seven-day plan: one thirty-to-sixty-minute task a day,

8
00:00:39,500 --> 00:00:43,500
with a done-when check and three gates.

9
00:00:43,500 --> 00:00:49,500
A ten-post runway keeps you going until ten posts are out,

10
00:00:49,500 --> 00:00:53,800
before you judge the format.

11
00:00:56,300 --> 00:01:00,800
Your saved shelf turns bookmarks into actions. Paste what you saved.

12
00:01:00,800 --> 00:01:05,800
FirstPost sorts each item into a lane and a plan day, gives it one next action,

13
00:01:05,800 --> 00:01:09,000
and shows what your shelf is missing.

14
00:01:18,300 --> 00:01:22,500
The first content pack gives you a topic card, three titles,

15
00:01:22,500 --> 00:01:28,000
a script with a timing budget, a shot list, cover copy, and a publish checklist.

16
00:01:28,000 --> 00:01:33,500
A rule-based copy check flags template phrases, long sentences and promise words.

17
00:01:33,500 --> 00:01:37,500
No model writes this — the structure does.

18
00:01:48,300 --> 00:01:53,000
When you're ready to produce, hand a Markdown brief and storyboard JSON

19
00:01:53,000 --> 00:01:55,000
to your own AI agent.

20
00:01:55,000 --> 00:02:01,500
The brief says clearly: do not invent facts, do not publish for me.

21
00:02:04,300 --> 00:02:08,000
After you publish, log the real numbers.

22
00:02:08,000 --> 00:02:13,000
FirstPost compares them with your own median, names the likely bottleneck,

23
00:02:13,000 --> 00:02:16,000
and asks you to change one thing next time.

24
00:02:20,500 --> 00:02:24,500
No login needed. No AI API. Your work stays in your browser —

25
00:02:24,500 --> 00:02:28,800
sign in only if you want to sync it across devices.

26
00:02:28,800 --> 00:02:34,000
Built and deployed with the AWS Amplify skill on Amplify Gen 3, free tier —

27
00:02:34,000 --> 00:02:36,000
zero dollars a month.

28
00:02:36,000 --> 00:02:41,000
Start your Day One at firstpost.amplify.app.
```

## Optional inserts (only if you swap something out — hard limit stays 3:00)

- **Playbooks + Pricing (about 10 s):** open `/#/playbooks` — the badge reads “Live from AWS Amplify backend”; click **Local business promo**, then **Restaurant & café**. Cut to `/#/pricing` — three cards (Free, Creator ¥29/$6, Local Business ¥59/$12) with the “Free while in early access” banner. Swap this in for Scene 6 (Agent handoff) if you prefer showing the backend and business model over the agent export.
- **Share link (about 8 s):** on the plan page, scroll to **Cloud sync & sharing**; show “Signed in as …”, the read-only link, and the shared view (`/#/s/…`) with its disabled checkboxes. Best swapped in for part of Scene 3.
- Whenever you add an insert, remove roughly the same number of seconds of held shots so the exported file stays under 3:00.

## Post-production checklist

- [ ] Runtime is **under 3:00** (target 2:40–2:45) — check the exported file, not the timeline.
- [ ] Voice-over is English, calm, and matches the subtitle cues; numbers are pronounced naturally.
- [ ] Subtitles are readable (min ~30 px at 1080p), inside safe margins, no typos; “FirstPost” is one word.
- [ ] No personal data on screen: use a fresh browser profile (no bookmarks bar, no other tabs, no email/avatar); the app shows only sample/synthetic data.
- [ ] The URL **firstpost.amplify.app** is readable on the end card for ~2 seconds.
- [ ] Audio is normalized (voice about −16 LUFS); no clipping.
- [ ] Uploaded to YouTube as **Public**; title, description and link pasted into `docs/SUBMISSION_CHECKLIST.md`.
- [ ] If the rules require a spoken/written statement that the video is made for the hackathon, add the optional line (see above) and re-check the runtime.
