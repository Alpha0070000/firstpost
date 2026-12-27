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

<!-- M0 deploy entries appended below -->
