# Scent Atlas

A fragrance discovery app (FastAPI + React, see `SPEC.md`, `DEPLOY.md`, `docs/DESIGN.md`) and a short-form video
content engine built on it.

- **Content engine (videos, Telegram review loop, new-release discovery, idea bank):** read
  `docs/CONTENT_ENGINE.md` first. It holds the current state, the owner's decisions, the infrastructure (keys, Render
  cron, environment) and the next workstreams.
- **Making or editing a video:** load the `scent-atlas-video` skill (`.claude/skills/scent-atlas-video/SKILL.md`), the
  playbook: the owner's standing rules (section 1), the workflow (section 2), how scripts and series are written
  (sections 3-4), the visual kit and the lessons log. **Every video ends with section 2, step 10 (close the loop):**
  log lessons, promote owner corrections to rules, update the idea bank and docs, commit and push.
- **Delivering a video:** every finished video (and its trial reels) goes to the **Studio**, the owner's private
  posting site (`studio/`, https://scent-atlas-studio.onrender.com): write `video/posts/<id>.json`, render its cover,
  `cd video && python3 scripts/studio.py publish <id>`; also send the MP4 in chat. Start every video session with
  `python3 scripts/studio.py notes` (the owner's notes), `results` (which hooks worked) and `ideas` (the Idea Bucket).
- **The Idea Bucket** (the owner's name for the idea catalogue): every idea, the owner's and ours, lives in the Studio's
  Ideas tab, each with a tiny visual and a breakdown. When the owner says "the idea bucket", "my ideas" or "make the
  next one", read it: `cd video && python3 scripts/studio.py ideas` (the owner's picks, own ideas and notes first;
  `ideas all` for everything). The owner drops ideas in and picks ("Make it next") there; their picks come before
  the schedule. Our side of the bucket is `video/ideas/build_ideas.py` -> `ideas.json`: add ideas there, re-run it,
  then `python3 scripts/studio.py ideas-push` (statuses + thumbnails). Set an idea's status in `ideas.json`
  (`making` while you make it, `rendered`/`posted` once made) and push again so the bucket shows it.
- **What to make next:** the owner's picks in the Idea Bucket first, then `video/ideas/SCHEDULE.md` (4 posts a day) and
  `video/ideas/SERIES.md` / `ideas.json` (14 series, the idea bank).
- **Secrets:** never in the repo. ElevenLabs = network secret on the cloud environment (header `xi-api-key`; run
  node with `NODE_USE_ENV_PROXY=1`); the Studio key = network secret for the Studio host (`Authorization: Bearer`); `TELEGRAM_BOT_TOKEN` = environment variable; Render tokens live on Render.
- Commit and push work at the end of every task; containers are reclaimed.
