# Scent Atlas

A fragrance discovery app (FastAPI + React, see `SPEC.md`, `DEPLOY.md`, `docs/DESIGN.md`) and a short-form video
content engine built on it.

- **Content engine (videos, Telegram review loop, new-release discovery, idea bank):** read
  `docs/CONTENT_ENGINE.md` first. It holds the current state, the owner's decisions, the infrastructure (keys, Render
  cron, environment) and the next workstreams.
- **Making or editing a video:** load the `scent-atlas-video` skill (`.claude/skills/scent-atlas-video/SKILL.md`):
  rules, checklist and the lessons log. Update its log when the owner gives feedback.
- **Secrets:** never in the repo. ElevenLabs = network secret on the cloud environment (header `xi-api-key`; run
  node with `NODE_USE_ENV_PROXY=1`); `TELEGRAM_BOT_TOKEN` = environment variable; Render tokens live on Render.
- Commit and push work at the end of every task; containers are reclaimed.
