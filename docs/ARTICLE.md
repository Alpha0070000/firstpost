# FirstPost: turning forty saved tutorials into Day 1

*How I built a zero-cost creator launchpad with the AWS Amplify skill — and why I left the LLM out of it.*

**Live app:** https://firstpost.amplify.app · **Repo:** https://github.com/Alpha0070000/firstpost · **Category:** `#commercial-potential`

> Draft for the AWS Amplify Your Ideas Builder Center article. Target: 500+ words; this draft is about 2,000 words. Re-verify on submission day: live URLs, pricing-page figures and deployment IDs.

---

## Forty bookmarks, zero posts

I have a folder full of posts about starting a channel: how to pick a niche, how to write a hook, how to storyboard a 45-second video, which editing trick hides a jump cut. I have read a lot of them. I have published nothing.

The obvious diagnosis is procrastination. I don't think that's it. When I sat down to actually start, the tutorials stopped helping at the same place. One talks about "finding your niche." Another assumes you already have a niche and explains how to batch-record. A third is about editing, but only after you already have footage. Every post covers one step, nobody tells you which step comes first, and none of them tells you what to do *today*.

My folder was not an action plan. It was a pile of fragments with no order.

That is the gap FirstPost is built for.

## What FirstPost does

FirstPost is a small workbench for someone who wants to start posting but hasn't. It walks through one loop:

1. **Pick a lane.** Seven plain-language questions — how much time you really have, whether you'll appear on camera, what tools you already own, what you want to make first — match you to one of four lanes: editing explainers, WeChat-style long articles, AI comic shorts, or virtual persona picks. Two lanes get a full guide; two start light. You see the reasons for the match, the trade-offs you are signing up for, and the minimum tool stack. No sign-up.
2. **Follow a 7-day plan.** One task a day, 30–60 minutes, each with a "done when" check and three gates: positioning is clear before you script; the script is timed before you open the editor; the outline is done before you write. A **10-post runway** sits under the plan: write a working title, mark each post published, and get to ten before you decide whether the format works.
3. **Turn saved items into steps.** Paste the tutorials you saved — one per line. Keyword rules sort every item into a lane and a plan day, give it one next action, count how many you have actually turned into actions, and show which parts of your week have no saved reference yet. The plan's "Today" card surfaces the saved items that fit today's step.
4. **Build the first content pack.** A consistency anchor, a topic card (one main idea, two backups), three title angles, a line-by-line script with a voice-first timing budget, a shot list, cover copy, and a publish checklist. Edit anything; the timer updates as you type. Chinese is paced at about 4.5 characters per second, English at about 2.3 words per second. The hook gets a warning if it runs past three seconds, and a marker shows each 15-second boundary where the picture should change.
5. **Run a copy check.** A rule-based linter nudges you about template phrases, over-long sentences, filler words, promise-like wording, a hook that is too long, or a close with no ask. It gives concrete notes, not a score, and it is honest about what it is.
6. **Hand off to your own agent.** FirstPost exports a plain-Markdown brief and a `storyboard.json` (or outline JSON) that you can hand to your own AI coding agent to prepare the production work. The brief carries guardrails: don't invent facts, don't publish for me, label AI-generated content, keep the structure.
7. **Review what the numbers say.** Log a published post's views, likes, saves, comments, new followers and optional completion rate. FirstPost compares it with the median of your own earlier posts, names the likely bottleneck with a rule-based reading, and suggests the single variable to change next time. A small bar chart shows views per post against your own median; the history list works as the table view.

The four sample projects — one per lane, in English and Chinese — are synthetic, clearly labelled, and reset in one click. Nothing asks you to log in.

## The aha moment: the missing piece wasn't another generator

My first instinct was to add a large language model. Ask a model to write the script, the titles, the shot list. It sounds like the obvious product.

I built the opposite, and that turned out to be the aha moment: **the hard part for a new creator is not generating text. It is knowing what to do today, and what "good" looks like.** A model will happily write you five hundred words; it will not tell you that your hook runs to five seconds, that your week has no topic research in it, or that you have saved nine editing tricks and zero posts.

Once I framed it that way, everything else followed:

- **Structure is the product.** The templates are deterministic. Same answers in, same plan out. The timing budget, the hook warning, the 15-second markers, the linter, the shelf classifier and the review rules are plain functions with tests, not sampling from a model.
- **No API means no running cost and no privacy leak.** Your answers, your scripts and your numbers stay in your browser's local storage. Nothing is sent anywhere. There is no key to leak, no quota to run out, no third party in the loop.
- **"No AI" is a feature you can explain.** The About page in the app says plainly that no content is generated by a language model, and lists the public posts whose ideas shaped the templates — in my own words, with links, and with every income or follower claim left out because none of them were verified.

An AI can tell you what to write. FirstPost tells you what to do first.

## How it's built with the AWS Amplify skill

The app is a static single-page application: Vite, React and TypeScript (strict), a hand-written CSS token system, no runtime dependencies beyond React. Every plan, template, pack and example is plain data and pure functions. It is deployed on **AWS Amplify Gen 3** in `ap-southeast-2`, and the whole deployment workflow was driven through the **`aws-amplify` skill** with the `aws amplifygen3` CLI (AWS CLI 2.44.8).

A few things the skill changed about how I worked:

- **Preview first, production on purpose.** Every change went to the `preview` environment first. The skill's rule is that a production deploy waits for the user's own explicit yes. So the agent prepared a change list, presented it, and waited. When I replied "同意 deploy -e production", it ran exactly one production deploy: `aws amplifygen3 deploy -e production` → deployment `wt3xxd29ob`, live at https://firstpost.amplify.app. That guardrail is a feature, not friction.
- **The defaults were the right ones.** Every app gets the managed firewall ("Secured by default") and HTTPS on its `amplify.app` URL; permissions are scoped; no Git connection was made, so nothing deploys on a push. Production and preview are isolated environments. I never touched IAM, CloudFormation or a bucket.
- **Small details the skill caught.** A single-page app with client-side routes needs `"spa_fallback": "/index.html"` at the top level of `amplify.jsonc` — and the skill warns that some commands rewrite that file and drop it. The Cloud build runs the `deploy.install` / `deploy.build` block `create` detected for Vite (`npm ci`, `npm run build`, `dist`), so each deploy built in a few seconds.

The evidence is in the repository: `BUILD_LOG.md` records every milestone with the command, the skill reference consulted, the deployment ID and the URLs, and `docs/evidence/` holds captured CLI output. For the Agent Toolkit proof: `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1` was run, and `aws agent-toolkit list-installed-skills --region us-east-1` lists the `aws-amplify` skill installed for Cursor and OpenClaw (skill version v3); my existing copy of the same skill in the shared skill pool — v4, from `awslabs/agent-plugins` — was left untouched and is the one my Claude Code session loaded and used throughout. GitHub Actions also runs lint, type-check, 91 unit tests and a production build on every push, with no AWS credentials in CI.

## What it costs to run: $0.00

FirstPost is inside the Amplify Basic plan, which is **$0/month**. As of December 27, 2026, the Amplify pricing page lists these Basic allowances: 25 apps with two environments each, 5 vCPU-hours and 400 GB-hours of build and hosting compute, 100 GB of data transfer and 1 million requests per month, plus AWS WAF and Shield Standard. The page states that Amplify never bills you on Basic; when an allowance is used up, the resource pauses until the next month rather than charging you.

In practice: six static deployments in total (five to preview, one to production), each building in two to four seconds; a bundle of about 136 kB gzipped; no backend, no database, no custom domain, no environment variables or secrets. The monthly bill is **$0.00** and there is nothing running that could surprise me.

That is also why the first version deliberately has no backend. The conditional second stage — optional cross-device sync on Amplify Gen 3's managed Postgres with row-level security — was pre-approved only for a fixed two-day window *after* the static version was live on production, with a $0 cost ceiling and no anonymous write access. If it does not earn its place, the static app ships as is.

## Lessons learned — and what I'd do differently

- **Version your sample data.** The example projects are editable and their edits persist per language and lane. When I added new seeded data, returning visitors still saw the old copy. Bumping a cache-key revision made stale copies fall out of use. I'd add that revision from day one.
- **Test copy with singular numbers.** "Sort 1 items into my week" and "1 have become actions" only show up when a judge tries the smallest possible input. The fix was count-agnostic phrasing, not a pluralisation library.
- **Check contrast, don't eyeball it.** A script over the design tokens found one pair below 4.5:1 (accent text on its soft background, 4.22:1). Darkening the light-mode accent fixed it; every other pair already passed.
- **Let tests hold content promises.** The first draft of the sample article was titled "a 5-point checklist" and had three points. Tests now check that every plan day fits the advertised 30–60 minutes, that the sample article's title count matches its sections, and that timing and reading minutes are computed rather than typed. I'd write those checks before the content, not after.
- **Ask a second model to review the copy.** An independent review caught a subject–verb slip, a literal translation of a Chinese idiom, and three places where the English text still carried Chinese units. I checked every suggestion against the code before taking it — and rejected the ones that did not fit.
- **Count what the interface counts.** The wizard shows seven questions and then one optional last step; the progress label now says "Question 1 of 7" and "Last step (optional)", so nothing claims a number the page doesn't show.

## A tip and a resource for AWS builders

The `aws-amplify` skill is worth installing even if you think you know the CLI. Two practical tips:

1. Install it through the Agent Toolkit and check what it found: `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`, then `aws agent-toolkit list-installed-skills --region us-east-1`. The Agent Toolkit commands currently require `us-east-1`, even when your app lives in another region — and the toolkit will leave an existing manually installed copy alone. The skill's reference files (`getting-started`, `deployment-deploy`, `core-routes`, and `what-not-to-do`) are short and answered most of my questions before I ran a command.
2. Let the skill's confirmations be confirmations. The first production deploy is a decision, not a step to rush past.

## What's next

FirstPost's commercial hypothesis is a simple freemium split: the local workbench stays free; a paid tier could add optional cloud sync, multi-project history and read-only share links; a team tier could share consistency anchors and review flows. Nothing about that is built or proven yet — it is a hypothesis, and the app says so. What is built is the first step: a new creator with forty saved tutorials can open a link, answer seven questions, and know exactly what to do today.

**Try it:** https://firstpost.amplify.app
**Code:** https://github.com/Alpha0070000/firstpost (MIT)
