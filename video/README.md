# Scent Atlas video engine

Short-form videos (Reels / TikTok / Shorts, 1080×1920, 30 fps) made in code with [Remotion](https://www.remotion.dev)
(React), using the app's own design tokens, logo, fonts and real data. Nothing on screen is typed by hand: numbers
come from the catalog, bottles and notes from the catalog's images, and UI from captures of the running app.

> Remotion is free for individuals and companies with up to 3 people. Larger teams need a company licence.

## Layout

```
video/
  src/engine/          the reusable kit
    theme.ts           tokens mirrored from web/src/index.css (sand / ember / data colours, safe area)
    fonts.ts motion.ts Geist + Geist Mono + Instrument Serif; easing, springs, enter/exit helpers
    story.tsx          Story = beats joined by transitions + music bed + per-beat voiceover; <Sfx>
    components/        brand (animated logo), canvas (light/dark/brand + grain), text (Kinetic, Counter),
                       perfume (BottleTile, NoteBubble, ScoreRing, Rank, TagChip, Bar), chrome (Watermark,
                       ProgressRail, Source, Phone, Callout, Captions), screenrec (app recording + taps)
  src/stories/<id>/    index.tsx (the beats), script.ts (voiceover lines)
  src/data/            story data JSON (generated, committed so the composition builds)
  scripts/
    fetch_assets.py    builds src/data/<story>.json + downloads bottle/note images (catalog DB + app API)
    record_app.cjs     scripted screen recording of the app -> public/rec/<flow>/ frames + taps
    capture_screens.cjs full-page phone captures for the Phone component -> public/screens/
    sfx.py             synthesises the sound kit + music bed -> public/sfx/
    voiceover.mts      ElevenLabs, one clip per beat -> public/vo/<story>/ (+ durations)
    render.mjs         renders MP4 or still frames
  CONTENT_RADAR.md     which formats to make next, and why
```

## Make a video

```bash
cd video && npm install
```

Run the app locally on a decompressed catalog (the asset scripts read its API):

```bash
gunzip -c ../data/deploy/catalog.db.gz > /tmp/catalog.db
```

```bash
CATALOG_DB=/tmp/catalog.db IMAGE_MODE=remote COOKIE_SECURE=0 python -m uvicorn app.server:app --port 8765
```

From `video/`, build the data and images:

```bash
python3 scripts/fetch_assets.py --story dupe-myth --db /tmp/catalog.db
```

Record the screen flows and synthesise the sounds:

```bash
node scripts/record_app.cjs dupe-check && node scripts/capture_screens.cjs
```

```bash
python3 scripts/sfx.py
```

Preview and edit live:

```bash
npm run studio
```

Render to `out/`:

```bash
node scripts/render.mjs dupe-myth
```

With a voiceover (needs an ElevenLabs key):

```bash
ELEVENLABS_API_KEY=... npx tsx scripts/voiceover.mts dupe-myth
```

```bash
node scripts/render.mjs dupe-myth --vo
```

## A new story

1. Add a data builder in `scripts/fetch_assets.py` (`STORIES`) that writes every number the video shows.
2. Create `src/stories/<id>/index.tsx`: a list of beats (`{ id, dur, Comp, enter }`). Each beat is a component that
   animates on its own local frames, so it can be stretched to fit a voiceover line without edits.
3. Add `src/stories/<id>/script.ts` (one voiceover line per beat id) and register the story in `src/Root.tsx`.

House rules (from docs/DESIGN.md):
- The bottle is the hero. It sits on the warm mat, multiplied, with no frame.
- The canvas is sand. Ember is for the logo and the one call to action. Data colours are for small marks only.
- Medals are for ranks 1-3. Scores go in Geist Mono.
- No glows. Grain goes on brand surfaces only.
- Keep content inside `SAFE` (y 250-1520): the platform UI covers the rest.
- Every stat carries a source line.
