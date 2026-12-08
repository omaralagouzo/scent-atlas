# Scent Atlas Studio

The owner's private posting desk: every finished video (main post + trial reels + cover) with its caption and tags,
"mark as posted" per video, results per hook, and notes for the next Claude session. A FastAPI app with an SQLite
file and the media on a Render persistent disk. The page is one HTML file + `static/app.js` (no build step).

- **Live:** `https://scent-atlas-studio.onrender.com` (Render service `scent-atlas-studio`, branch `studio`, Starter,
  disk mounted at `/var/data`). Not linked from anywhere, `noindex`, one password.
- **Password:** set on the first visit, then remembered on each device for a year. Forgotten:
  `python3 video/scripts/studio.py reset-password` from a session, and the next visit sets a new one.
- **Publishing (Claude sessions):** `cd video && python3 scripts/studio.py publish <post-id>` sends
  `video/posts/<post-id>.json` (see `video/posts/README.md`) and uploads the files it names. The key is the
  network secret for the Studio host (header `Authorization: Bearer`); the owner copies it from Settings.
- **Reading back:** `studio.py notes` (the owner's open notes: act on them), `studio.py results` (numbers per
  hook), `studio.py export` (everything, for the analytics dashboard later).
- **Idea Bucket** (the Ideas tab, `#/ideas`): every idea with a tiny visual and a breakdown. The owner drops ideas in,
  picks ("Make it next"), drops and notes; sessions read it with `studio.py ideas` and send the idea bank
  (`video/ideas/ideas.json`, built by `build_ideas.py`) plus 160 px thumbnails (`video/scripts/idea_thumbs.py`) with
  `studio.py ideas-push`. A push never overrides the owner's pick/drop or note, except that a session's `making`/made
  wins. Endpoints: `GET /api/ideas`, `POST /api/ideas` (owner adds), `POST /api/ideas/{id}` (status, note),
  `DELETE /api/ideas/{id}` (owner's own), `PUT /api/publish/ideas` and `PUT /api/publish/ideas/{id}/thumb` (token).
- **Deploy:** push to the `studio` branch (`git push origin HEAD:studio`); Render redeploys. Data on the disk survives.

Run locally:

```bash
STUDIO_DATA=/tmp/studio STUDIO_PUBLISH_TOKEN=dev uvicorn studio.server:app --port 8780
```

```bash
python3 -m pytest studio/test_studio.py -q
```
