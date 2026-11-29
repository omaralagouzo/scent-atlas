---
name: scent-atlas-video
description: Make or edit a Scent Atlas short-form video (Instagram Reel / TikTok / YouTube Short) with the code video engine in video/ - story structure, design-system rules, voiceover, sound, app recordings, rendering and the QA checklist, plus a log of mistakes not to repeat. Use whenever asked to create, change, re-render or review a Scent Atlas video, add a voiceover or sound effect, or update the video design rules.
---

# Scent Atlas videos

The engine lives in `video/` (Remotion + React). `video/README.md` documents the code. This file holds the **rules
and lessons**: read it before starting a video, and **update it** whenever we learn something, change the design
system, or the user corrects a video (add an entry to the log at the bottom).

## 0. Order of work (owner's rule, 2026-11-28)

**Script → voiceover → video.** Never build the visuals first and squeeze the voice in afterwards: it shows.
1. Write the script (`src/stories/<id>/script.ts`, one line per beat) and read it aloud for pacing.
2. Render the voice (`npx tsx scripts/voiceover.mts <id>`). It also saves **word timings**.
3. Build the beats on top of the voice.
   - Each beat takes its length from its line.
   - Land every reveal on its word with `useCue('word', fallback)` from `src/engine/story.tsx`: the counter lands on
     the number, the #1 appears on "number one", the strike-through hits on "Paris".
   - Silence is a beat too: leave about 0.3s after a punchline before the next line.
4. Preview with `--vo` from the first draft on.

**Direction:** follow video #1 ("The Middle Eastern takeover").
- Story-led.
- Big kinetic type.
- Real data reveals.
- Bottles as heroes.
- A product moment that proves the point.

## 1. Pick the format before the topic

- Use the Content Format Radar method (`video/CONTENT_RADAR.md`). Each video is one cell: a content style (what it does)
  × a visual style (what you see). Prefer cells we haven't used yet and cells that are open in the niche.
- Done so far: Story × motion graphics (#1 middle-east), Myth vs truth × screen recording (#2 dupe-myth),
  Experiment × split screen (#3 three-notes).
- The radar's rule applies to us: never invent numbers. A matrix without measured views is a hypothesis; say so.

## 2. Story structure (every video)

1. **Hook in the first 2 seconds.** Either a claim that contradicts what people believe, or a question with visible
   empty slots (a mystery #1, "?" bubbles).
2. **Re-hook every 4-6 seconds.** Each beat ends on an open loop (reveal → "and it's not a fluke" → twist).
3. **Payoff.** The reason or lesson, backed by our data.
4. **Product as proof, not as an ad.** Show the real app doing the thing (a recording, or the Phone component). Don't
   just show a feature list.
5. **One call to action.** Prefer a comment prompt ("Comment 3 notes…"); add "link in bio" as the secondary line.
6. **Length:** 35-60s with the voice. Lines of about 6s or less; longer lines stretch the beat and slow the video.

## 3. Design system in video (mirrors docs/DESIGN.md)

- Tokens live in `video/src/engine/theme.ts`, copied from `web/src/index.css`. **When the app's tokens, logo or type
  change, update theme.ts / brand.tsx / fonts.ts in the same change, and note it in the log below.**
- **The bottle is the hero.** It sits on the warm mat (`BottleTile`), photo multiplied, no frame. Never transform the
  `<Img>` itself.
- **Colour budget:**
  - Sand canvas.
  - Ink for emphasis.
  - Ember only for the logo, accent words and the single CTA.
  - Data colours (house tags, note layers, accords) for small marks only.
  - Medals for ranks 1-3 only.
  - Status colours only for verdicts (MYTH/TRUTH).
- **Type:** Geist for headings (tight tracking), Geist Mono for anything that reads as a score.
- **Mesh and grain:** `mesh-soft` at most once per video (the summary or payoff beat). Grain goes on the ember
  (brand) surface only. No glows.
- **Safe area:** keep everything that matters between y 250 and y 1520, and x 72 to 1008. The platform UI covers the rest.
- **Sources:** every stat carries a source line (`<Source>`). Say how a search was filtered (e.g. "perfumes with
  1,000+ ratings").

## 3b. Signature: recognisable without the logo

The goal is that someone who sees any of our videos with the logo hidden still knows it's Scent Atlas. Build a set of
small, consistent nuances, and use them every time:

- **Ember dust** (`src/engine/components/dust.tsx`). The logo tile's grainy orange, imagined as millions of tiny
  ember particles: squares coloured along the brand gradient with grain-like brightness jitter. Use:
  - `enter: 'dust'` as the signature transition between beats: a diagonal sweep along the gradient's direction.
  - `<DustLogo>` to assemble the mark (opening or closing).
  - `<DustBurst>` when a number or #1 lands.
  - `<DustField>` for faint drift on dark and brand scenes.
  - Keep it ember only (never other colours) and never glowing.
  - Use 2-3 dust moments per video, not every cut.
- One narrator voice ("Brian").
- The same sound family from the library: the glass set-down, the perfume spray on the end card.
- Mono numerals, the progress rail, source lines, sand canvas with ember accents.
- A new signature element needs the owner's approval. Record it here once approved.

## 3c. Visual rules (owner, 2026-11-29)

- **No static charts or "boring storytelling" scenes.** Every idea gets a moving metaphor:
  - growth: 3D columns rising (`Columns3D`)
  - "everywhere / worldwide": the dotted 3D globe with pins and arcs (`Globe3D`)
  - crowds: a queue filling dot by dot (`CrowdLine`)
  - likes or love: a heart stream (`HeartStream`)
  - comparisons or reveals: flip cards (`FlipCard`)
  - volume or price: a bottle filling up and a price tag swinging in
- **Dust text is the signature:**
  - each section's title is made of ember particles and morphs into the next section's title (`beat.title`,
    `beat.titleCue`)
  - punchlines and key numbers are spelled in dust (`DustWords`)
  - the end card assembles the logo from dust (`DustLogo`)
- **Numbers use Geist with tabular figures, never Geist Mono.** The owner rejected the slashed zero.
- **Sound effects go on the frame where the motion lands, not where it starts.** Use `useLand(at)` for motions and
  put the `<Sfx>` on `at`; motions start about 12 frames before their word.

## 4. Data and honesty

- Every number on screen or in the voice comes from `scripts/fetch_assets.py` (catalog DB + app API). Never type a
  number by hand.
- Run app searches the way a user would, with the original's real note layers, and state the filter. Never tune a
  query to get a nicer result.
- Bottle and note photos and app screenshots are not committed (`public/img`, `public/rec`, `public/screens`). The
  scripts re-fetch and re-record them.

## 5. Voiceover (ElevenLabs)

- **Model:** `eleven_v4` (set per story in script.ts: `voice = { model: 'eleven_v4' }`).
  - Every line gets a delivery tag ([excited], [warm, storytelling], [playful]...): flat delivery makes flat scenes.
  - CAPS stress a word.
  - Keep "..." for real beats only.
- **Narrator: Asher** (`UaYTS0wayjmO9KD1LR4R`, British, confident and playful). The owner chose him on 2026-11-29;
  he is the default in `voiceover.mts`.
  - Earlier videos used "Brian" (`nPczCjzI2devNBz1zQrb`).
  - Audition other voices with `--voice <id> --tag <name>`, and render a take with `--vo-tag <name>`.
- **The ElevenLabs key** is a network secret on the cloud environment (header `xi-api-key`, injected by the proxy).
  It is never in the repo. Run node with `NODE_USE_ENV_PROXY=1`.
- Lines live in `src/stories/<id>/script.ts`, one per beat, built from the data.
- **Years before "..." get clipped on v4** ("2020..." came out as half a year). Write years in words ("twenty
  twenty") and end that sentence with a full stop. Check every number in the word timings: a year needs about 0.6s.
- **Numbers of 1,000 or more must be words.** Use `about()` (e.g. "over four thousand") or `words()` from
  `src/engine/spoken.ts`. `voiceover.mts` refuses lines with digit groups. Years (2019) are fine.
- **Pronunciations** live in `video/pronunciations.json`, one entry per word:
  - `ipa`: exact sounds, used on eleven_v4. This is the reliable option; respellings drift between lines on v3.
  - `say`: respelling, used on older models. They are applied to the voice text only: on-screen text keeps
  the real spelling, and word timings map back to the real word. Audition a candidate with
  `npx tsx scripts/voiceover.mts --say "text" --out out/x.mp3` and let the owner pick. The current key can't create
  ElevenLabs pronunciation dictionaries, so we do it ourselves.
- Spell names for the ear: "Baccarat Rouge five-forty".
  - Known names to watch: Khamrah, Lattafa, Kilian, Armaf, Afnan, Kurkdjian, Club de Nuit.
  - For repeat offenders, add an ElevenLabs pronunciation dictionary (alias rules work on multilingual v2; phoneme
    rules don't). That isn't built yet.
- Re-render a single line with `--only <beat>`. Clips are committed (paid for once).
- With `--vo`, each beat stretches to fit its line, and effects duck to 70%.

## 6. Sound

- **Library first.** `npx tsx scripts/sfx_library.mts list`. Use an existing id in `<Sfx src="…">`.
- Generate a new effect only when nothing fits: `sfx_library.mts add <id> "<prompt>"`. It refuses duplicates,
  normalises the level, and rejects near-silent results. **Never generate the same sound twice.**
- The synth kit (`tick`, `ticks`, `hit`…) comes from `scripts/sfx.py` and is free.
- **House pace: the voice runs at 1.2x, the video is built on it.**
  - Speed up the voice lines only, with ffmpeg `atempo` (light, like a player's speed button): `voice.tempo: 1.2` in
    script.ts, or `scripts/retempo.py <story@take> <story@take-1.2> 1.2` for an existing take.
  - Then render on that take. Scenes follow the faster voice; keep scene minimum `dur` low so they don't hold dead
    air.
  - Never stretch the finished mix (`render.mjs --speed`, rubberband): the owner heard it ruin the voice.
  - eleven_v4 ignores the `speed` voice setting.
- **No background music.** The owner never wanted the bed. Renders have none by default; `--bed` exists only on
  request.

## 7. App recordings

- Record with `scripts/record_app.cjs <flow>` against a local server. The flows are defined in the file.
- Scrolls are marked in the manifest. `ScreenRec` / `RecWindow` play a `clip = {from, to, dur}`: scrolls at real
  speed, only typing and pauses are stretched. Sync graphics and sounds to recording events with
  `clipLocal(rec, clip, recFrame)`. Never with a fixed speed.
- **Never move (pan or zoom) the window while the recording scrolls.** Pan or zoom before or after the scroll.
- Hold the final app result on screen for 1.5s or more.
- App state for captures: the demo account `atlasdemo` exists only in the local scratch users DB. Preset filters
  through the URL hash (e.g. `#/pyramid?votes_min=1000`).

## 8. Render + QA checklist (before sending a video)

1. `node scripts/render.mjs <id> --vo --out out/<id>-final.mp4`.
   - Renders one frame at a time (**never raise `--concurrency` for a final**).
   - Masters audio to -14 LUFS.
   - Runs `scripts/qa.py`.
2. QA must say `ok`. For any reported blink, look at the frames:
   ```bash
   ffmpeg -i out/<id>.mp4 -vf "select='between(n\,A\,B)',scale=216:384,tile=6x1" -frames:v 1 strip.jpg
   ```
3. For every screen-recording scroll, run `python3 scripts/motion_check.py out/<id>.mp4 <from>-<to>`. The steps must
   rise and fall evenly.
4. Look at a contact sheet of mid-beat stills (`render.mjs <id> --vo --stills a,b,c`):
   - text fits on its lines
   - nothing overlaps the source line
   - nothing important sits outside the safe area
5. Read every voiceover line aloud as the voice would: numbers, names, abbreviations.
6. Commit code, data, voice clips and new library sounds. Don't commit renders (`out/`) or the key.

## 8b. Arsenal: ideas parked for later (owner agreed, not built yet)

- **Sonic signature:** a 2-second audio mark (perfume spray + chime motif) at the start and end of every video.
- **Pronunciation dictionary** (ElevenLabs alias rules) for brand names the voice gets wrong.
- **Burned-in word captions**, timed from the voiceover word timings, styled as part of the signature.
- **Performance loop:** weekly insights (views, 3s hold, average watch %, saves, shares, follows) feeding the idea list.
  Manual for now.
- **New-release videos:** an approved release triggers a short, casual "reviewer" video:
  - status: rumoured / officially announced / out now
  - notes
  - what it may smell like (our similarity engine)
  - what it may be a twin of
- **Posting package** sent with each video to the owner on Telegram:
  - caption, hashtags, accounts to tag
  - a comment prompt fitted to the idea ("rate it /10", "what is this a dupe of?", a poll)
- Bottle photos: the owner confirmed general web images are fine to use.

## 7b. Third-party media (social clips, brand photos)

- List every clip and image in `src/stories/<id>/media.json` (source URL, in point, length, credit).
- `scripts/fetch_media.py <id>` re-downloads and re-cuts them. Files are not committed.
- Clips are muted, 2-6s long, shown in a `ClipCard`, and always credited on screen (`@handle · TikTok`).
- Use the brand's own clips first, reviewers' clips sparingly.
- If a video's captions can tell us what a person said, read them; founder interviews are the best source for origin
  stories.

## 9. Lessons log (newest first, add an entry every time)

- **2026-11-29. The owner watched at 1.25x and found the pacing much better; 1.2x is the house pace.**
  - First attempt: stretching the finished video with rubberband. It ruined the voice and was rejected.
  - Fix: speed up the voice only, with atempo, and rebuild the video on it.
  - Dust titles must land after their scene's transition (`story.tsx` enforces it).

- **2026-11-29. Asher is the house narrator. Background music removed for good** (the owner never wanted it).

- **2026-11-29. Owner feedback on Bujairami v1:**
  - **"Bujairami" right at first, butchered later:** v3 read the respelling inconsistently. Fixed with IPA on v4.
  - **Sound effects out of sync:** sounds sat on the motion's start. They now land with the motion.
  - **Sections monotone and static:** rebuilt with 3D, metaphors and dust text (v2).
  - **Voice:** three narrators auditioned on the same script.
  - **Zeros:** slashed zeros removed (no Geist Mono).

- **2026-11-29. First voice-first video (Bujairami).**
  - eleven_v3 (`voice = { model: 'eleven_v3' }` in script.ts) directs the delivery with [tags], CAPS and "...".
    It is slower than v2: every "..." costs about 0.5-1s, so keep them for the hook and the payoff only, and use
    `tempo` (about 1.1) in script.ts.
  - Budget about 120-150 spoken words for 60s.
  - Node's fetch only goes through the cloud proxy (which injects the ElevenLabs key) with `NODE_USE_ENV_PROXY=1`.
  - A long transition would eat the pause between two lines, so `fitted()` in Root adds the next transition's length.

- **2026-11-28. Owner feedback: the videos felt fitted to the voice, not paced by it.**
  - New order: script → voice → video.
  - `voiceover.mts` now saves word timings, and `useCue()` lands animations on words.
  - Direction: more like #1.
  - Ember dust v1 added (`dust-demo` composition is the sampler).

- **2026-11-28. Flicker in all three videos.**
  - (a) Rendering 4 frames in parallel let Chrome screenshot half-painted frames, so whole cards, rings and tags
    vanished for a frame. Fix: concurrency 1, which is also faster on this machine.
  - (b) A recording played at a non-whole speed skipped frames mid-scroll, and the judder read as flicker. Fix:
    clips with real-speed scroll marks.
  - (c) The split-screen window panned down while the app scrolled up, and the two motions fought each other.
    Fix: the window stays still.
  - Added `qa.py` (blink check, runs on every render) and `motion_check.py`.
- **2026-11-28. "4,341" was misread by the voice** (also "30,398" in #1). Numbers now go through `spoken.ts`, and
  `voiceover.mts` enforces it.
- **2026-11-28. Renders came out at -23 LUFS, too quiet for social.** `render.mjs` now masters to -14 LUFS.
- **2026-11-28. An ElevenLabs effect came back near-silent** (`tap-ui`). The library now rejects near-silent results;
  use the synth `tick` for UI taps.
- **2026-11-28. A callout said "50% note match" while the app on screen said "55%".** On-screen claims over a
  recording must use the number the app shows.
