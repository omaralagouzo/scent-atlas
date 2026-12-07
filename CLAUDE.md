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
  `python3 scripts/studio.py notes` (the owner's notes) and `results` (which hooks worked).
- **What to make next:** `video/ideas/SCHEDULE.md` (4 posts a day) and `video/ideas/SERIES.md` / `ideas.json` (13
  series, the idea bank; edit `video/ideas/build_ideas.py` and re-run it to add ideas).
- **Secrets:** never in the repo. ElevenLabs = network secret on the cloud environment (header `xi-api-key`; run
  node with `NODE_USE_ENV_PROXY=1`); the Studio key = network secret for the Studio host (`Authorization: Bearer`); `TELEGRAM_BOT_TOKEN` = environment variable; Render tokens live on Render.
- Commit and push work at the end of every task; containers are reclaimed.
