# Scent Atlas video engine

Short-form videos (Reels / TikTok / Shorts, 1080×1920, 30 fps) made in code with [Remotion](https://www.remotion.dev)
(React), using the app's own design tokens, logo, fonts and real data. Nothing on screen is typed by hand: numbers
come from the catalog, bottles and notes from the catalog's images, and UI from captures of the running app.

> Remotion is free for individuals and companies with up to 3 people. Larger teams need a company licence.

**The playbook (rules, workflow, script structure, series, visual kit, lessons):** `.claude/skills/scent-atlas-video/SKILL.md`.
Read it before making a video and close the loop after (section 2, step 10). Ideas: `video/ideas/`.

## Layout

```
video/
  src/engine/          the reusable kit
    theme.ts           tokens mirrored from web/src/index.css (sand / ember / data colours, safe area)
    fonts.ts motion.ts Geist + Geist Mono + Instrument Serif; easing, springs, enter/exit helpers
    story.tsx          Story = beats joined by transitions + music bed + per-beat voiceover; <Sfx>
    components/        brand (animated logo), canvas (light/dark/brand + grain), text (Kinetic, Counter),
                       perfume (BottleTile, NoteBubble, ScoreRing, Rank, TagChip, Bar), chrome (Watermark,
                       ProgressRail, Source, Phone, Callout, Captions), screenrec (ScreenRec / RecWindow:
                       app recordings played as clips, scrolls at real speed, touch indicators)
    spoken.ts          numbers for the narrator (words(), about()): never raw digit groups in voiceover lines
    components/        studio look (2026-11-29 on): studio (Stage, Bottle, useDrop, Particles, blur transition),
                       lines (kinetic captions), globe (LightGlobe), map (CountryMap), showcase (PhoneMock,
                       Turntable, MiniStacks, Droplets, Flow, Treaty, FlipDate, CommentBox, FollowButton, Gauge, GiftBox, PriceTag,
                       RankBars, IntensityCurve, Donut),
                       props (Plinth, Laurel, Queue, Reel, Pane, Note, KintsugiBowl, Guitar, Bust, Helix, Vial, Molecule), objects (AccordTubes, FillGrid, Blotter,
                       FocusRing), sugar3d, glass3d (NoteTiers3D: the note pyramid in three glass tiers; Fizz3D: a soda glass), series (SeriesCard: the series opener), photo (FullBleed, ImageReel:
                       full-screen photos with Ken Burns moves, for photo-led videos); see the skill, section 5
  src/stories/<id>/    index.tsx (the beats), script.ts (voiceover lines)
  src/stories/twins/   the most-copied series template (twinsBeats + shared captions); each twins-<id>/ is a config.
                       Options: favs (the favourites podium), framed peaks (FramedReel), originAfter, optional yearly/twist
                       (studio peaks take `wall` = one house's real twins dropping in, e.g. Invictus's 11 from Zara;
                       `bottles` take `leave`; favs picks take a price `tag`; `favs.rest` puts the other twins as tiny bottles at the top
                       middle of the podium; the CTA shows the podium's #1).
                       Twins come from research: twins-<id>/twins.json (scripts/twins_curate.py), not the dupe table
                       (a twin's optional `house` merges two brand names of one house in the house count); the hook
                       wall (TwinWall) balances its rows: up to 8 in one row, else even rows of at most 7.
                       `favs.rest` takes `h` and `gap` (19 tiny bottles fit at h 58, gap 12); a peak's pills that share a spot
                       hand over (the earlier one fades as the next appears). A podium twin's ratings pill hides
                       under 25 votes; a country pin within ~10 degrees of home hangs its label below (`GPin.below`).
  src/stories/frag/    the Fragrance Story template (fragBeats, 2026-12-13): for a perfume with fewer than 5 twins. Beats
                       name (plinth + dust) -> peaks (the shared twins peak kit) -> notes (tiers of note photos) -> twins (its
                       few twins on plinths) -> payoff -> app -> cta; `loop` keeps an open-loop card (a photo + a teaser
                       question) beside the bottle from its cue to the payoff. Pilot: frag-heures-dabsence.
  src/stories/nose/kit.tsx  the Behind the Nose kit (Flan layout): reelBeat (clips/stills in a safe-zone FramedReel, cue-cut,
                       pills, stamp, dust), seriesBeat, montageBeat (catchphrase hits in their own voice), profileBeat
                       (a cropped profile-stats capture with rings), tasteBeat (yes/no note chips), shelfBeat (their
                       bottles), appBeat (smells-like), ctaBeat; each creator episode is a short list of these beats
  src/stories/althair-hooks/  trial-reel intros: five hook + super hook pairs spliced onto twins-althair from `origin`;
                       althair-hook-<a..e>/ hold only script.ts (voice: original clips copied, `--only hook,super`)
  src/stories/twins/hooks.tsx  trial-reel kit for most-copied episodes: trialVariants(cfg) -> four intros (a shell game,
                       b copier, c guess the notes, d find the original) + the episode from its third beat; one config
                       per episode in <p>-hooks/index.tsx (swyi, imagination, profumo, myslf, erba, million, tobacco, dhi),
                       variants <p>-hook-<a..d>/script.ts; cuecheck.py / beat_frames.mts accept <p>-hook-<k>
  src/covers/          post covers (thumbnails): Cover.tsx (the kit), index.ts (COVERS: one per post), faces.json
                       (creator cutouts); render with scripts/covers.mjs, faces with scripts/cover_faces.py
  src/data/            story data JSON (generated, committed so the composition builds)
  scripts/
    fetch_assets.py    builds src/data/<story>.json + downloads bottle/note images (catalog DB + app API)
    record_app.cjs     scripted screen recording of the app -> public/rec/<flow>/ frames + taps
    capture_screens.cjs full-page phone captures for the Phone component -> public/screens/
    capture_like.cjs   a perfume page + its smells-like page as phone captures (capture_velixir.cjs: accounts, walls)
    covers.mjs         renders post covers -> out/covers/<id>.jpg (bundles once; --sheet for contact sheets)
    cover_faces.py     cuts creator faces for covers (sticker outline) -> public/img/covers/ (src/covers/faces.json)
    sfx.py             synthesises the free kit (tick, ticks, ...) + the music bed -> public/sfx/ (not committed)
    sfx_library.mts    the ElevenLabs sound library -> public/sfx-library/ (committed; never generate a sound twice)
    studio.py          publishes posts/<id>.json + its video, cover and trial reels to the Studio (studio/); notes, results
    voiceover.mts      ElevenLabs narration, one clip per beat -> public/vo/<story>/ (committed, + durations)
    render.mjs         renders MP4 (one frame at a time, audio mastered to -14 LUFS, then QA) or still frames;
                       deletes its ~1 GB /tmp bundle on exit
    twins_curate.py    research file (twins + verdict + evidence) -> src/stories/<id>/twins.json, matched to the
                       catalogue (--db), maker images for twins outside it; fetch_assets.py --story <id> then reads it
    beat_frames.mts    prints each beat's start/length and still frames at given fractions (0.2,0.5,0.85) for --stills
    cuecheck.py        checks every cue word lands on its word in the voice manifest
    phonemes.py        prints the IPA the voice actually said per line (accent check; needs torch + transformers)
    idea_thumbs.py     the Idea Bucket's tiny visuals (studio.py ideas-push)
    qa.py              blink / format / loudness checks on a render (runs after every render)
    motion_check.py    per-frame motion of a region: checks that recorded scrolls play smoothly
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

## Sound

- **Library first.** `npx tsx scripts/sfx_library.mts list` shows every generated effect (id, length, tags, prompt).
  Use one with `<Sfx at={frame} src="<id>" />`. Only when nothing fits:
  `npx tsx scripts/sfx_library.mts add <id> "<prompt>" --seconds 1 --tags a,b`. It refuses duplicate ids and prompts
  that look like an existing sound, normalises the new file to -1 dBFS peak, and rejects near-silent results.
- **Synth kit** (`tick`, `ticks`, `hit`, `whoosh`, `pop`, `rise`, `shimmer`) and the music bed are free to regenerate.
- **Voice**: one narrator for every video ("Brian", ElevenLabs `nPczCjzI2devNBz1zQrb`, set in `voiceover.mts`).
  Lines live in `src/stories/<id>/script.ts`. Spell names for the ear ("five-forty"). Re-render one line with
  `--only <beat>`. With `--vo`, each beat stretches to fit its line, and effects duck to 70%.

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

### 2026-12-07
- `scripts/voiceover.mts`: a story can skip the house pronunciations with `voice = { …, pron: false }` (or a list of
  words). The "Male" IPA entry is gone: eleven_v4 read its slashes aloud.
- `src/stories/nose/kit.tsx`: `tasteBeat` takes `intro` (framed shots that hold the stage until the first chip).
- `src/stories/scenttakes`: v2, person-first; `media-v2.json` lists the v2 clips, the excluded (revealing) media and the
  two derived clips (her audio over her room: `stk-v2-addict-a/b`, made with ffmpeg from `stk-v2-addiction-vo.m4a`).
