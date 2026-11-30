# Scent Atlas content engine: state, decisions and next steps

Last updated 2026-11-29. Keep this file current: it is how a new session learns what exists. The detailed video
rules and the lessons log live in `.claude/skills/scent-atlas-video/SKILL.md` (load that skill before touching a
video).

## 1. What exists

| Piece | Where | Status |
| --- | --- | --- |
| Video engine (Remotion + React + three.js) | `video/` (README there) | working |
| Video rules, owner decisions, lessons log | `.claude/skills/scent-atlas-video/SKILL.md` | living document |
| Format strategy (Content Format Radar method) | `video/CONTENT_RADAR.md` | first pass, no real view data yet |
| Stories (one folder per video) | `video/src/stories/<id>/` (`script.ts` = voice lines, `index.tsx` = scenes, `media.json` = third-party clips/images) | see section 3 |
| Sound-effects library (ElevenLabs, generated once, reused) | `video/public/sfx-library/` + `scripts/sfx_library.mts` | 9 sounds |
| Voiceover clips (paid, committed) | `video/public/vo/<story>[@take]/` | |
| New-release discovery (research agents, owner approval) | `app/discovery.py`, `app/discovery_engine.py`, `app/discovery_api.py`, admin UI | runs every 3 days (section 4) |

Not committed (re-created by scripts): bottle/note images, app recordings and screenshots, social clips, synth
sounds, renders (`video/out/`). Final MP4s were sent to the owner in chat.

## 2. Owner decisions (do not re-litigate)

- **Order of work:** script → voiceover → video built on the voice (animations land on spoken words via `useCue`).
- **Direction:** like "The Middle Eastern takeover" (story-led, data reveals, bottles as heroes), but much more
  visual: no static charts; 3D and animated metaphors; **ember dust** as the signature (dust titles that morph
  between sections, dust words/numbers, dust logo). Recognisable as Scent Atlas without the logo.
- **Voice:** ElevenLabs `eleven_v4`, narrator **Asher** (`UaYTS0wayjmO9KD1LR4R`), a delivery tag on every line,
  pronunciations as IPA (`video/pronunciations.json`), numbers as words, years as words.
- **Pace:** voice sped up 1.2x with atempo (light, like a player's speed button), video built on it. Never stretch the
  finished mix (rubberband was rejected: it ruined the sound).
- **No background music.** Sound effects only, landing with their motion.
- **Numbers:** Geist with tabular figures; no Geist Mono (the slashed zero was rejected). The app still uses Geist Mono:
  a separate task was suggested to change it (the design system is being reworked in another session).
- **Clips from socials:** allowed, short (2-6 s), muted, always credited on screen. Brand's own clips first.
- **Facts:** every number from the catalog/API or a cited source; single-source claims are attributed ("they say").
- **Review flow:** each video goes to the owner on Telegram (video file + caption + hashtags + tags + comment
  prompt). Approve → owner posts manually. Feedback (Telegram reply or a Claude session on the phone) → new version
  sent back. Pozy / auto-posting: not now.
- **Bottle photos:** general web images are fine to use (owner).
- **Idea bank:** the owner brainstorms the ideas (in a dedicated session); Claude adds on top of them, does not
  invent the list alone.

## 3. Videos made

| Story | Format cell | State |
| --- | --- | --- |
| `middle-east` | Story × motion graphics | first engine version (Brian voice, older look) |
| `dupe-myth` | Myth vs truth × screen recording | first engine version |
| `three-notes` | Experiment × split screen | first engine version |
| `bujairami` | Brand feature × 3D + dust + clips | **final**: Asher take `bujairami@asher-1.2`, 68.8 s. Caption drafted in chat. Tag @bujairamiperfumes |
| `sugar-era` | Hot take with receipts × studio 3D | **approved** by the owner (v2, 2026-11-29) (Asher 1.2x, ~63 s): first video in the studio look (light stage, cut-out bottles, 3D sugar) |
| `velixir` | Brand story × studio 3D (light globe, maps, real bottles, creator clips) | v2 rendered 2026-11-30 (~75 s) on the owner's standing rules (skill 0b); v1 rejected |
| `dust-demo`, `lab` | samplers / scratch bench | not posts |

The first three are not being re-rendered; new videos use the current look.

## 4. Infrastructure

**Cloud environment (Claude sessions)** — create a dedicated one called `scent-atlas`:
- ElevenLabs key as a **network secret**: host `api.elevenlabs.io`, header `xi-api-key` (no prefix). Scripts send a
  placeholder; the proxy injects the key. Run node with `NODE_USE_ENV_PROXY=1`.
- `TELEGRAM_BOT_TOKEN` as an **environment variable** (Telegram puts the token in the URL, so it cannot be a header
  secret). Chat id: not known yet - the owner sends the bot a message, then `GET
  https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/getUpdates` shows it. Store the chat id in
  `video/pipeline.config.json` (not secret).
- Setup script (tested 2026-11-29, ~20 s):
  ```bash
  if [ -d scent-atlas ]; then
    cd scent-atlas
    pip install -q -r requirements.txt
    pip install -q yt-dlp
    if [ -d video ]; then (cd video && npm ci --no-audit --no-fund && python3 scripts/sfx.py > /dev/null); fi
  fi
  true
  ```
- Network: unrestricted is simplest. If limited, allow at least: api.elevenlabs.io, api.telegram.org,
  fimgs.net, fonts.gstatic.com, fonts.googleapis.com, www.tiktok.com (+ its CDN hosts for yt-dlp), cdn.shopify.com,
  scent-atlas-dev.onrender.com, scent-atlas.onrender.com, and package registries.

**Render (workspace "Omar", `tea-da289p4iu20c739kncn0`)**
- `scent-atlas` (prod, branch `main`), `scent-atlas-dev` (branch `dev`, where the owner approves releases;
  `srv-dbh3id59fdbs73a5klig`).
- Cron job `scent-atlas-discovery-cron` (`crn-dc5l7p4ipgvc73cpplr0`): daily 22:30 UTC (02:30 UAE), POSTs
  `https://scent-atlas-dev.onrender.com/api/admin/discovery/scheduled?min_hours=60&budget_usd=5` with
  `Authorization: Bearer $DISCOVERY_CRON_TOKEN` (+ `X-Requested-With: scent-atlas`, JSON body). The endpoint
  (`app/discovery_api.py`, on `dev`) starts a `full` run unless one is going or one started < 60 h ago → one run every
  3 days, max $5 each. Token: env var on both the dev service and the cron job (value not in the repo).
- Known issue: a deploy of `dev` while a run is going interrupts the run (run #5, 2026-11-29, may have been cut by a
  deploy at ~04:12 UAE). Ideas: skip deploys during runs, or resume interrupted runs on startup.
- `dev` needs `ANTHROPIC_API_KEY` (set) for research runs.

## 5. Next workstreams (one session each)

1. **Review loop on Telegram + new-release videos** (pipeline session): a scheduled cloud task that
   (a) watches approved/published releases on dev (`/api/catalog/additions` is the public published list) and makes
   a short casual "reviewer" video per new release: status (rumoured / officially announced / out now — from the
   candidate's source kinds and dates), notes, what it may smell like (similarity API), what it may be a twin of
   (dupe links / brand tags), comment prompt; (b) sends every finished video to Telegram with the posting package;
   (c) reads replies (approved / feedback) and re-renders. Keep state in the repo (a tracker file), push to a branch
   that persists between runs.
2. **Discovery learning loop + Instagram sources** (discovery session):
   - Close the loop. Each run should know what to look for and what to skip:
     - skip what the catalogue or the approved list already has complete
     - fill the gaps of incomplete and held items
   - Add a "held" state with a reason (notes not out, no proper photo...). Held items are re-checked by the next
     run, not rejected.
   - Record the owner's approve / hold / reject reasons and feed them into the prompts.
   - Later: suggest a decision for each item, measure agreement with the owner, and move to auto-approval once it is
     trustworthy.
   - Instagram: consume the folder the owner's local routine fills (contract below). Research each new post's
     fragrance and add it as a candidate.
3. **Next video** (creative session): the owner brings the idea and design-system changes; follow the skill.
4. **Idea bank** (brainstorm session): keep `video/ideas/ideas.json` (see section 7).

## 6. Instagram sources: contract between the owner's local routine and the cloud

The owner's computer runs a Claude desktop routine (computer use + a logged-in Instagram in Chrome). Cloud sessions
cannot read Instagram (login wall). Fallback if this breaks: Apify's Instagram scraper.

```
data/sources/instagram/
  accounts.json                 [{"handle": "chrisdaceo", "url": "https://www.instagram.com/chrisdaceo/", "why": "..."}]
  <handle>/<shortcode>/post.json
  <handle>/<shortcode>/1.jpg, 2.jpg ...   (screenshots / images of the post, in order)
```

`post.json`:

```json
{"handle": "chrisdaceo", "shortcode": "C1a2B3c", "url": "https://www.instagram.com/p/C1a2B3c/",
 "type": "image|carousel|reel", "posted_at": "2026-11-29 (as shown, e.g. '2 days ago' resolved to a date)",
 "captured_at": "2026-11-29T09:00:00+04:00", "caption": "full caption text",
 "media": ["1.jpg", "2.jpg"], "likes": null, "comments": null}
```

- A post folder that exists = already captured. The routine only adds posts that are new.
- The routine commits to the branch **`sources`** and pushes. It never pushes to `dev` or `main`, so it never
  triggers a deploy, which would interrupt research runs.
- The cloud side reads `origin/sources` and tracks which posts it has processed in its own state, not in the
  routine's folders.

### The routine's prompt (paste into a Claude desktop scheduled task on the owner's computer, daily)

> You capture new Instagram posts for Scent Atlas. Work in the local clone of the scent-atlas repository.
> 1. `git fetch origin`. Check out branch `sources`, or create it from `origin/main` if it doesn't exist. `git pull`.
> 2. Read `data/sources/instagram/accounts.json`. If it is missing, create it with
>    `[{"handle": "chrisdaceo", "url": "https://www.instagram.com/chrisdaceo/", "why": "new release news"}]`.
> 3. For each account, open its profile in Chrome (already logged in). Look at the newest 9 posts. For each post
>    whose shortcode (the part after /p/ or /reel/ in its URL) has no folder in `data/sources/instagram/<handle>/`:
>    - open the post
>    - save a screenshot of each image or slide as 1.jpg, 2.jpg ... (for a reel, one screenshot of its cover)
>    - copy the full caption
>    - write `post.json` in the format given in docs/CONTENT_ENGINE.md, section 6
> 4. Never like, follow, comment or message anyone. Read only.
> 5. Commit ("Instagram sources YYYY-MM-DD: N new posts") and `git push origin sources`. If nothing is new, don't commit.
> 6. Reply with a one-line summary: accounts checked, posts added.

## 7. Idea bank format

`video/ideas/ideas.json`: a list of

```json
{"id": "IDEA-001", "title": "...", "hook": "...", "angle": "...", "format": "content style × visual style",
 "data": "what in our catalog/API backs it", "sources": [], "status": "backlog|scripted|voiced|rendered|posted",
 "time_sensitive": null, "notes": "", "added_by": "owner|claude", "added": "YYYY-MM-DD"}
```

## 8. Session prompts (copy into a new session)

- **Pipeline:** "Read CLAUDE.md and docs/CONTENT_ENGINE.md (check out the branch named in its section 9 first). Build
  workstream 1: the Telegram review loop and the new-release videos. Start by getting the Telegram chat id (I've
  messaged the bot) and sending me a test message with the current Bujairami final. Propose the design before the
  scheduled task, then build it."
- **Discovery:** "Read CLAUDE.md and docs/CONTENT_ENGINE.md (check out the branch in section 9 first). Build workstream
  2: close the discovery learning loop (skip complete items, fill and re-check held/incomplete ones, record my reasons)
  and the Instagram sources consumer for the contract in section 6. Changes to the app go to `dev` through a PR. Check
  run #5's outcome in the dev admin data first."
- **Next video:** "Read CLAUDE.md, load the scent-atlas-video skill, read docs/CONTENT_ENGINE.md. I'll give you the idea
  and the design-system changes. Script first, then voice (Asher, v4, 1.2x), then video."
- **Idea bank:** "Read CLAUDE.md and docs/CONTENT_ENGINE.md. We're brainstorming content ideas into
  video/ideas/ideas.json. I lead; you add angles, hooks, the data in our catalog that backs each, and the best format
  cell from video/CONTENT_RADAR.md. Commit after each session."

## 9. Branch

All of this is on `claude/affectionate-hawking-4w3366` until it is merged. Sessions must check it out (or the
branch it was merged into); `main` alone does not have `video/`, the skill or this file. The discovery trigger
endpoint is already on `dev`.
