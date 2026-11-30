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

## 0b. Owner's standing rules (2026-11-30): read these first, they override anything below

1. **Never religious or mythological framing.** Don't talk about gods, deities or myths, and never build a concept
   on them, even when a brand's perfumes carry such names. Talk about the perfumes themselves. Where a product's
   name is a deity or myth name, call it "their bestseller", "this one"; don't say or caption the name.
2. **Positive about every brand.** No "is it hype?", "is it honest?", "is it a scam?" framing and no insinuation. It
   is an open market and the brands are doing great work. Brand features tell the story, the rise, the fascinating
   fact. Don't talk about how a perfume is reviewed (good or bad) unless the owner asks.
3. **No text-only scenes.** Every beat is a visual: maps (`IndonesiaMap`/`Globe3D`), flows, diagrams, objects,
   3D, real clips. The kinetic line sits on top of a visual, never alone.
4. **Real products, never generic drawings.** Stacks, grids and isotypes use the brand's actual bottle cutouts
   (shrunk), not bottles drawn in code.
5. **Bridges, not filler.** Never "okay, one more". Each section must hand over to the next with a real narrative
   bridge, a line that makes the next part feel inevitable ("But the queue didn't stay in Jakarta."). It is a
   story, not a list of facts.
6. **The signature in every video:** at least one moment in our own colours that says "this is us": ember dust,
   ember particles, a 3D object in the brand palette.
7. **No source lines at the bottom of scenes. Never.** The only on-screen attribution is the creator's handle on
   third-party clips (`@handle · TikTok`). Sources live in script.ts comments and the posting notes.
8. **Social proof as media.** Use real clips or images where they help, e.g. a 2-3s stack of iPhone mockups playing
   TikTok creators showing the brand, each credited with its handle.
9. **Always end on the app and a real call to action.**
   - Show a feature people want, in the real app, tied to the video's topic: the display wall / shelf ("put your
     Velixir collection on your wall"), friends ("see which ones your friends own"), sign-up, smells-like, layering.
   - Then the ask: "Comment VELIXIR and we'll send you the link", plus a follow.
10. **Every new video must look markedly better than the last.** Raise the bar each time: new set pieces, richer 3D,
    real media. Nothing simple.

## 1. Pick the format before the topic

- Use the Content Format Radar method (`video/CONTENT_RADAR.md`). Each video is one cell: a content style (what it does)
  × a visual style (what you see). Prefer cells we haven't used yet and cells that are open in the niche.
- Done so far: Story × motion graphics (#1 middle-east), Myth vs truth × screen recording (#2 dupe-myth),
  Experiment × split screen (#3 three-notes), Brand feature × 3D + dust (#4 bujairami),
  Hot take with receipts × studio 3D (#5 sugar-era), Brand investigation × studio + engine receipts (#6 velixir).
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

## 2b. Pacing and tone (from the competitor study, 2026-11-29)

The owner studied seven top videos from a faceless explainer account (90-140k views each). The full study is in
`video/research/explainer-style-study.md`. The rules we took from it:

- **Skeleton:**
  - hook with a named bottle and a claim that the thing people believe is incomplete
  - one stat
  - a short "So…?" pivot by ~10s
  - 4-7 beats, each with one number or one named thing
  - a reframe line
  - the product as proof, ~70% of the way in
  - a judgment question at the end ("is that fair, or just business?")
- **Comments come from the topic, not the prompt.** "Answer in the comments" did nothing for them. A topic the
  community is already arguing about, with a side taken, did.
- **Voice: a curious storyteller with something to reveal (owner).** Never hyped, never a sales voice in the product
  part.
  - Tags like [curious], [measured], [thoughtful], [intrigued].
  - Slow down on the claim and the surprising fact; say the questions lightly and quickly.
- **Pace:**
  - Something new on screen every 0.5-1s, never more than ~2s still.
  - A new caption card every ~3s; the scene changes on a topic change, not every sentence.
  - Pauses of 0.2-0.5s: the blur-out carries the beat, not silence.
- **Kinetic lines** (`components/lines.tsx`): the spoken phrase builds on screen.
  - A small lead-in, then the stressed words in big caps that snap from blurred to sharp.
  - A marker highlight wipes in behind them. Its colour means something: the accord's own colour when the word
    is an accord, ember-soft for the twist, sand for numbers.
  - The card leaves with blur + drift when the next one starts.

## 2c. The 9-part retention structure (owner test, 2026-11-30, #6 velixir)

1. Hook: the feeling that stops them
2. Super hook: earn the right to teach ("we ran the whole brand through our engine")
3. Open loop: commit them to the end. On screen it is three glass panes; the third stays locked until the second rehook.
4. Body 1
5. Rehook ("Okay. But are they actually close?")
6. Body 2
7. Rehook ("Okay, one more.")
8. Body 3: the part nobody talks about (the honest twist)
9. Payoff / CTA: close the loop, better than promised, with a judgment question

It works for brand stories when the super hook is our own data (the engine as the judge). It runs longer, about 80s.
Measure it against the ~60s skeleton in section 2b before making it the default.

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
- **Sources:** no on-screen source lines (owner, 2026-11-30, rule 0b.7). Keep sources in script.ts comments and the posting notes.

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

## 3d. Studio look (owner, 2026-11-29, second batch)

- **Never a dark background.** Every scene is light.
  - `Stage` (`components/studio.tsx`) is a seamless studio sweep in cool / warm / neutral light, cross-fadeable or
    split.
  - `Canvas tone="dark"` and `DustField` on dark are retired.
- **The bottle is a real object, not a component.** No tiles, cards or frames around a bottle.
  - Cut the photos out: `scripts/cutout.py <ids>` writes `public/img/cut/<id>.png` (rembg) plus `src/data/cuts.json`
    (sizes).
  - Stand them on the floor with `<Bottle>`: contact shadow, floor reflection, depth-of-field blur, tint masked to
    the bottle's shape.
  - Drop them in with `useDrop` (a spring with a squash) and put the glass sound on the landing.
  - Panels (accord lists, etc.) stand *next to* the bottle, never around it.
- **Sophisticated motion, nothing simple.**
  - 3D for the big metaphors (`components/sugar3d.tsx`): sugar cubes with real shadows, caramel flips, stacks.
  - Physical objects for data (`components/objects.tsx`):
    - `AccordTubes`: glass tubes that pour and re-sort
    - `FillGrid`: flacons filling with liquid
    - `Blotter`: the paper strip, sprayed and stained
    - `FocusRing`: the app's ember ring, drawn on
  - Floating matter (`Particles`: sugar, vanilla seeds, sea mist).
  - The house dissolve between scenes is `enter: 'blur'` (a focus pull). `dust` is for the signature moments.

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

- **2026-11-30. Owner feedback on Velixir v1 led to the standing rules in section 0b, and v2 was rebuilt on them.**
  - v1 talked about gods and reviews, asked "is it hype?", used generic code-drawn bottles, ran a text-only rehook,
    used source lines and had no app CTA. All of that is now banned.
  - v2 arc: Manhattan traded for Run (1667) -> nutmeg -> 90% of the world's patchouli -> bottles signed elsewhere ->
    two brothers in Jakarta -> launch day -> 200k bottles / 172 stores -> creators worldwide -> the route reversed ->
    display wall + friends in the app -> "Comment the word Velixir".
  - New engine pieces:
    - `LightGlobe` (globe.tsx): an ivory lit globe with ember routes, a wake and labels. Use it instead of the
      dark `Globe3D`.
    - `CountryMap` (map.tsx): Natural Earth country, islands drawn on, pins, and an ember swarm that settles into a
      counted grid.
    - `showcase.tsx`: `PhoneMock` (light titanium, clip or app screen), `Turntable` (real bottles on a ring),
      `MiniStacks` (real shrunk bottles), `Droplets`, `Flow`, `Treaty` (ember wax seal), `FlipDate`, `CommentBox`,
      `FollowButton`.
  - App captures: `scripts/capture_velixir.cjs` (local server, scratch users DB) for the display wall, friends and a
    friend's wall.
    - The friends leaderboard and podiums show product names. When names must stay off screen, use the walls, or
      crop real UI pieces (`public/screens/vx-ui-*.png`) and float them beside the phone.
    - The friend API needs `Content-Type: application/json` and a body.
  - **Voice and brand names:**
    - eleven_v4 read "Velixir" best with no pronunciation hint. IPA and respellings made it worse.
    - Asher's British accent drops the final r ("ve-LIK-sa").
    - "Velixir now…" was heard as "Valencia now", so rephrase around a name that keeps getting misread.
    - "Got a Velixir" was heard as "God of Elixir". Read every line back with Whisper and re-take until it's clean
      (`/tmp` retake loop: render, transcribe, check).
  - Wikimedia rate-limits downloads (429). fimgs note photos at `o.<id>.jpg` are large and work for spices.

- **2026-11-30. #6 "Velixir: is the hype real?"**
  - The owner approved #5 and every studio-look update; they are now the house look.
  - Research first. Two research agents covered brand facts and community sentiment. The brand was Indonesian, not
    what we assumed.
  - Say brand and retailer numbers as claims ("they say"). Reddit and Fragrantica block fetching: quotes from search
    snippets must be checked on the page before posting.
  - The engine as the judge: for every "inspired by" pairing the brand prints, where the original ranks in the copy's
    "smells like" list (`fetch_assets.py --story velixir`). This gives honest receipts, including the misses.
  - **`useCue` matches word starts:** `'The'` also matches "Their". Cue on a distinctive word ('exact'), or use `nth`.
  - New props (`components/props.tsx`): `Plinth`, `Laurel`, `Queue`, `Reel`, `Pane`, `Note`.
  - The first queue drawing read as grey blobs. Fewer, larger figures with clothing colours, heads and legs read as
    people.
  - Asher reads "Velixir" non-rhotic ("ve-LIK-sa"), like British "elixir". The owner should listen.
  - **The blur dissolve dipped to grey** for a few frames (in #5 too): both scenes were half transparent over the
    composition's black. Fixed: the outgoing scene stays opaque, the incoming one fades in over it, and `Story` paints
    a sand backdrop.
  - Drops from high up crossed the captions. Drop from about 340px and fade the bottle in over the first frames.

- **2026-11-29. #5 "The sugar era" (perfume turned into dessert): first video in the studio look.**
  - Built on the competitor study (section 2b) and the owner's new rules (section 3d).
  - New engine pieces: `Stage`, `Bottle`, `useDrop`, `Particles`, `AccordTag`, `blur` transition, `Lines`,
    `SugarGrid` / `SugarStacks` / `SugarMacro`, `AccordTubes`, `FillGrid`, `Blotter`, `FocusRing`.
  - rembg's isnet model clipped a corner of the 1 Million Elixir (gold on white). A white flood-fill from the corners
    fixed it. Check every cutout on a contact sheet before using it.
  - fimgs `o.<id>.jpg` is the larger photo (up to ~1600px); the 375x500 one is too small for a hero bottle.
  - Write "Le Male" as IPA `/mal/`, otherwise "male".
  - A "Name? Vanilla." pattern was heard back as "elixirs?"; a colon ("Elixir: vanilla") reads cleaner.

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
