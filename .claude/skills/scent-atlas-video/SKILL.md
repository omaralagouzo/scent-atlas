---
name: scent-atlas-video
description: Make or edit a Scent Atlas short-form video (Instagram Reel / TikTok / YouTube Short) with the code video engine in video/ - the owner's standing rules, the step-by-step workflow (research, script, voice, assets, scenes, render, QA, delivery, closing the loop), how we write scripts and series episodes, the studio visual kit, voice, sound, media and the lessons log. Use whenever asked to create, change, re-render or review a Scent Atlas video, pick the next idea, plan a series episode, add a voiceover or sound effect, or update the video rules.
---

# Scent Atlas videos: the playbook

The engine lives in `video/` (Remotion + React + three.js); `video/README.md` documents the code. This file is the
**playbook**. Read sections 1-3 before touching a video, and finish every video with section 2, step 10 (close the
loop). The idea bank and the series live in `video/ideas/` (`SERIES.md`, `ideas.json`, `SCHEDULE.md`).

## 1. The owner's standing rules (they override everything else)

**Content**

1. **Positive about every brand, creator and perfume.** It is an open market; people are doing great work.
   - Never "is it hype?", "is it honest?", "is it a scam?" and no insinuation.
   - Don't talk about how a perfume is reviewed, good or bad, unless the owner asks.
   - Tell the story, the rise, the fascinating fact.
   - A cheeky, "diabolical" hook that judges one exact choice is allowed when the concept calls for it (owner,
     2026-12-01: "If your signature scent is Sauvage… everyone in the room knows. Except you."). Roast the wearer's
     habit (over-spraying, wearing it daily), never the perfume, and land the video positive.
2. **Never religious or mythological framing.**
   - No gods, deities or myths, and no concept built on them, even when products carry such names.
   - Where a product's name is a deity or myth name, call it "their bestseller", "this one". Don't say or caption the name.
   - **Exception (owner, 2026-12-16): Velixir's twins are said and shown by their product name** (Asteria, Ether…), as
     a name only: never say, caption or suggest that the name belongs to a god or a myth.
   - Religious words inside a product's name ("Sacred Smoke") are still never said or shown: use the rest of the name
     and mask the word on the label.
3. **Facts are true or attributed.**
   - Every number comes from our catalogue/API (`scripts/fetch_assets.py`) or a researched source.
   - A brand's or retailer's own figure is said as a claim ("they say").
   - Sources live in `script.ts` comments and the posting notes, never on screen.
4. **A story, not a list.** Every section hands over to the next with a real narrative bridge ("But the queue didn't
   stay in Jakarta."). Never "okay, one more".

**Look**

5. **Light only.** Never a dark background; every scene is a light studio `Stage`.
6. **No text-only scenes.** Every beat is a visual (maps, globes, flows, objects, 3D, real clips, real app). The
   kinetic line sits on top of a visual.
7. **Real products.**
   - Bottles are cut-out photos standing as objects on the floor, never in tiles or cards.
   - Stacks and grids use real shrunk bottles, never bottles drawn in code.
8. **Our signature every time:** at least one moment in our colours that says "this is us": ember dust, ember
   particles, an ember route on the light globe, a 3D object in the brand palette.
9. **No source lines at the bottom of scenes. Ever.** The only on-screen attribution is a creator's handle on their
   clip (`@handle · TikTok`).
10. **Every video looks markedly better than the last:** a new set piece, richer 3D, real media. Nothing simple.

**Shape and sound**

11. **The hook is about fragrance, in the first words and the first frame** (owner, 2026-11-30).
    - Open on a perfume, a bottle, a note or a fragrance fact: the thing the fragrance community stops for.
    - Never open on geography, history or a date that isn't fragrance yet. Velixir opened on "In 1667, the Dutch gave
      up Manhattan…" and under-performed; the sugar-era video opened on Invictus, put the bottle in everyone's face,
      then let the story progress, and did much better.
    - History, maps and people come in later, as peaks, once the viewer is already holding a perfume.
    - **A creator episode opens on the creator, not on a product** (owner, 2026-12-02): frame 0 is their own clip
      doing what they're known for (Jeremy Fragrance's techno dancing), and their name is said in the first line.
      The person is the fragrance hook there; their perfume comes later as a peak. Office for Men was the wrong
      opener for Jeremy's episode: not popular enough, and the episode is about a person.
12. **The modern story arc: start at 70, stack peaks** (owner, 2026-11-30; section 3).
    - The first 5 seconds feel like we dropped in halfway through a story that already started.
    - Within the next 5-10 seconds, spike to 90: a contrast, a contrarian take, a shocking stat, one hit of dopamine.
    - Let it breathe for 20-30 seconds at most, then the next peak. Peak, release, peak, release, to the end.
    - The climax is not in the middle: small peaks stacked one after another, rehooking for as long as we can.
13. **Always end on the app and a real call to action.**
    - A feature people want, shown in the real app and tied to the topic: the display wall/shelf, friends,
      smells-like, layering, the pyramid builder, notes.
    - **The comment prompt fits the concept** (owner, 2026-12-01). "Comment the word X and we'll send you the link"
      is one option, not the default. Others: "comment your favourite", "comment which one you own", "comment the
      best-performing fragrance you have", "comment your signature scent", "comment the twin you think smells
      closest". Then "And follow for the next one."
    - **The comment ask comes only at the very end** (owner, 2026-12-02). The Aventus video did really well but
      had a huge drop-off at its first mid-video "comment…": people thought the video was over. So no "comment",
      "follow" or `CommentBox` before the final CTA. A mid-video question is fine only as part of the story,
      answered or turned on the spot by the next line ("Original, or twin? Most people pick the twin. And here's
      why…"), never as a pause that sounds like a sign-off.
    - **The comment ask is the last thing in the video** (owner, 2026-12-03): viewers leave at "comment…" because it
      sounds like the end, so the video ends there. No end card, payoff or logo beat after the CTA (the corner logo
      is the branding), and keep the whole video short (45-55 s): cut any beat that isn't a peak.
    - **A ranked countdown first says what it ranks** (owner, 2026-12-14: some videos jumped straight into "number
      three, number two, number one"). Before "Number three", one short line names the measure, and the podium follows
      it: "So which twins do people reach for most?" (most ratings / views), "which get closest on the notes?",
      "the best smelling, by the reviews", "the most popular". Say it in the voice, and caption it if there's room. A
      per-item reason ("with a video near two million views") doesn't replace it. Every video, every series.
    - **The countdown is the measure once, then the ranks only** (owner, 2026-12-16: "wtf is this views shit… that
      section should only mention what people are going for most by either rating or popularity… just mention it
      once… and then mention each fragrance and it's ranking. That's it"). Exactly: "So which twins do people reach
      for most? Number three: X. Number two: Y. And number one: Z." No views, prices, rating counts or asides in the
      voice, and no repeat of the measure on a rank ("the closest", "the most reached for"). Captions: one lead card
      with the measure and a "Number one: Z" card. No stats on screen either (owner, 2026-12-20): the podium shows
      name and house only (the template's ratings pills are off; `favs.stats: true` brings them back).
    - **A Velixir twin is named in the countdown and shown unblurred** (owner, 2026-12-16: "still doesn't say the name
      of the velixir bottle"): "Velixir's Persephone", never "Velixir's own version" (rule 2's exception).
    - **A twins podium is a top 3, never a top 4** (owner, 2026-12-16). When the owner names the twins, their order is
      the podium (first named = number one) and the measure is "So which twins get closest to the original?". With fewer
      than three real dupes on the market, don't call it a top 3: say so ("these are the only two dupes on the market").
    - **A twins episode counts every twin from the big dupe houses** (owner, 2026-12-16): confirmed and likely twins
      both count; a twin with no usable photo is counted and named in the posting notes but kept off every wall.
14. **Order of work: script → voiceover → video.** The video is built on the voice; reveals land on their words.
15. **Voice:** ElevenLabs `eleven_v4`, narrator **Asher** (`UaYTS0wayjmO9KD1LR4R`), curious, never hyped.
    **Content pace, not storytelling** (owner, 2026-12-02: the musk video was "way too slow… it needs to say content
    and not storytelling"): every line is generated fast with a `fast-paced` delivery tag next to its emotion
    (`[intrigued, fast-paced]`), never `storytelling` or `measured`, and no "..." pauses; then `tempo: 1.25`.
    Emotion stays. Scenes are fitted to their line (beat `dur` 30 = "as long as the voice"), no padding.
16. **No background music.** Sound effects only, landing on the frame where their motion lands.
17. **Numbers in Geist with tabular figures, never Geist Mono** (the slashed zero was rejected).

**People**

18. **Modest, brand-safe images of people** (owner, 2026-12-07: a ScentTakes clip with a bare shoulder was "not
   aligned with our brand guidelines"). Every frame of every clip and photo of a person is checked: shoulders
   covered, no low necklines, nothing see-through, no swimwear or gym-shirtless shots. Look at clips at 2 fps before
   using them, not one frame; when a video has one such frame, skip the whole video.

**Audience and voice** (owner, 2026-12-08)

19. **The audience is mostly men, about 20 to 30.** Pick men's fragrances that are on top now (web research on what
    young men wear, not catalogue rating counts), not women's perfumes and not old classics past their peak.
20. **We are an opinionated creator, not a funnel for the app** ("as if we are a content creator, not just a page that
    creates content for the sake of funneling people into the app"). The app is supplementary. Formats like a tier
    list say our own taste and reasons; a low place says who it is for, never mockery (rule 1 still holds).
21. **Borrow a viral format, never copy it to the T:** add our own twist so it becomes our format (a blunt "stop
    wearing this to the gym" bouncer instead of the usual "bad idea at the office" list).
22. **Big-house episodes may tell the brand's controversies, factually** (owner, 2026-12-08, the House series: the
    line-up, the background, the affiliations and the controversies, Creed included). Say what is documented, neutrally
    and attributed (rule 3), never as a judgement of the perfumes, and still land positive (rule 1). Pick houses that
    are not likely partners for us.

## 2. The workflow, step by step

0. **Pick the idea, and read the Studio first.**
   - `cd video && python3 scripts/studio.py notes`: the owner's open notes on posted/ready videos (a change to a
     video, a hook that's too slow). Act on them, re-publish, then `studio.py resolve <id> "what changed"`.
   - `python3 scripts/studio.py results`: the numbers the owner logged per video and per trial hook (views, average
     watch, skip rate). Write hooks like the ones that held people; the Studio crowns each test's winner.
   - `python3 scripts/studio.py ideas`: **the Idea Bucket** (the owner's name for the idea catalogue, the Studio's
     Ideas tab). The owner's picks ("Make it next"), their own ideas and their notes on ideas come first.
   - Take the owner's brief, else their next pick in the bucket, else the next `backlog` idea in
     `video/ideas/ideas.json` that the schedule needs (`SCHEDULE.md`).
   - Set its status in `ideas.json` to `making` and run `python3 scripts/studio.py ideas-push`, so the bucket shows
     it in progress (and `rendered`/`posted` + push again at step 10).
   - For a series episode, read its series in `SERIES.md`: the promise line, the opener, the episode template.
1. **Research** (for brands, people, history and science).
   - Send two research agents in parallel: (a) facts and story with sources, (b) media and social (clips, creators,
     press).
   - Verify anything surprising.
   - Brand/creator figures are claims ("they say"). Reddit and Fragrantica block fetching; snippet quotes must be
     checked on the page before use.
   - Look for the *fascinating* angle, the one people would retell (Manhattan traded for a nutmeg island).
2. **Data.**
   - Add a builder to `scripts/fetch_assets.py` (`STORIES`) for every catalogue number.
   - Run the app locally when the engine is the judge (`similar`, rankings).
3. **Script** (section 3). Write `src/stories/<id>/script.ts`:
   - one voice line per beat
   - sources in the header comment
   - ~170-190 words → ~65-75s at 1.2x
4. **Voice.**
   - Record: `NODE_USE_ENV_PROXY=1 npx tsx scripts/voiceover.mts <id>`.
   - **Read every line back with Whisper** (faster-whisper `medium.en` on the mp3s). Re-take any line where a name,
     number or word comes out wrong.
   - Rephrase around words the voice keeps blending (section 7).
5. **Assets.**
   - Bottles: fimgs `o.<fragrantica_id>.jpg`, then `scripts/cutout.py <ids>` (BiRefNet, one process per image).
     Check every new cut-out beside its source photo on a coloured background (blue shows holes): missing caps,
     white or clear bodies cut away, glare holes, props or backdrop panels left on. A plain white backdrop can be
     flood-filled instead; a bottle the photo hides (a flower over its corner) is cropped flat or mirrored.
   - Note photos: fimgs `sastojci/o.<id>.jpg`.
   - Clips: `src/stories/<id>/media.json`, then `scripts/fetch_media.py <id>`.
   - App captures: a `scripts/capture_*.cjs` against a local server with a scratch users DB
     (`DATABASE_URL=sqlite:////tmp/...`).
6. **Scenes** (section 5).
   - Write `src/stories/<id>/index.tsx` and register it in `src/Root.tsx`.
   - Land reveals with `useCue`. Every scene is visual and keeps the safe area.
7. **Stills pass.**
   - `node scripts/render.mjs <id> --vo --stills a,b,c` at ~75% into every beat, plus early frames of scenes that
     build.
   - Tile them and look: overflowing captions, objects crossing captions, empty frames, names on screen.
8. **Render + QA** (section 10): full render, QA, a 1-fps contact sheet of the whole video, and a darkest-frame
   check.
9. **Deliver: chat AND the Studio, every time** (owner, 2026-12-07).
   - **Cover:** add the post to `src/covers/index.ts` and render it (`node scripts/covers.mjs <id> --sheet`; section
     5, Covers). A designed thumbnail, never a frame from the video, readable in the 3:4 grid crop.
   - **Package:** write `video/posts/<id>.json` (`posts/README.md`): title, series + episode, version, video and
     cover paths, hook, caption (the script as prose plus the CTA, ready to paste), tags (handles checked on the
     brand's own site), comment prompt, notes, and `trials` when there are trial reels. **No hashtags** (owner,
     2026-12-05: "they don't matter"). Trial reels share the main caption.
   - **Captions never get us restricted** (owner, 2026-12-19, after TikTok kept Mojave Ghost Absolu and Vibrato off
     the For You feed while The Most Wanted ran: "never create a caption that gets us restricted like this again. Just
     remove that from the caption itself. But we can keep it in the video"). The caption is not the script word for
     word. In every caption:
     - **No closeness-to-the-original wording:** never "closest to the original", "the closest", "smells just like",
       "the best dupe", "1:1". Rank twins neutrally ("Here are the top three twins. Number three: … And number one: …")
       or by popularity when that's the measure ("which twins do people reach for most?").
     - **No prices of twins and no twin-vs-original price comparisons** ("about $45, against $325", "$28, not $350").
       A price of the original alone (a limited edition, a launch price) is fine.
     - **No counterfeit words in our own voice:** "dupe", "clone", "knockoff", "replica", "fake". Say "twin". A
       creator's own quote with "dupe" stays out of the caption too.
     - The video itself may keep its voice lines (the owner's call); only the caption changes.
   - **Publish:** `python3 scripts/studio.py publish <id>`. The Studio (the owner's private posting site,
     https://scent-atlas-studio.onrender.com, `studio/`) shows it on the board with its video, cover, caption, tags
     and trial reels; the owner saves the files from there and marks each one posted. A new version of a post keeps
     its posted states and archives the old file. Re-running only uploads what changed.
   - **Chat:** send the MP4 (SendUserFile) and the caption in a code block, as before, plus the Studio link.
10. **Close the loop.** Mandatory, the same session, before saying "done":
    - **Lessons:** add an entry to the log (section 12): what changed, what broke, owner feedback in their words.
    - **Rules:** an owner correction becomes a rule in section 1, and contradicting lines elsewhere get fixed.
    - **Idea bank:** in `video/ideas/ideas.json`, set the idea's `status` (scripted / voiced / rendered / posted) and
      `story` (folder id); add any follow-up ideas the episode suggested (in `build_ideas.py`, re-run it); then
      `python3 scripts/studio.py ideas-push` so the Idea Bucket in the Studio matches.
    - **Series:** in `SERIES.md`, bump the episode counter and note the episode.
    - **Content engine:** update the videos table in `docs/CONTENT_ENGINE.md`.
    - **README:** list new engine pieces in `video/README.md` and section 5 here.
    - **Commit and push** (code, data, voice clips, new library sounds; never renders or keys).
    - **Owner feedback after delivery** means the same loop again: log it, promote it to a rule, re-render, re-send.

**Trial reels (owner, 2026-12-07): on request, every post can get five.** The owner posts the main video on the
feed and the trial reels (shown to non-followers) at the same time, then compares retention. Each trial reel is the
same video with a **different hook and super hook**; everything from the third beat on is unchanged.
- **Build:** `src/stories/<id>-hooks/index.tsx` holds the new intros (two beats each: `hook`, `super`) and exports
  `hookVariants = {a: [...intro, ...rest], ...}` where `rest = beats.slice(beats.findIndex(b => b.id === '<third beat>'))`;
  each `src/stories/<id>-hook-<x>/script.ts` = the new `hook` + `super` lines + the original's other lines. Register
  them in `Root.tsx` like `althair-hook-*`. The template is `stories/althair-hooks` (2026-12-05).
- **Most-copied episodes: the shared kit** (`src/stories/twins/hooks.tsx`, 2026-12-08; owner: "for every one of those
  videos I need four trial reels"). `trialVariants(cfg)` builds four intros from the episode's data: **a** shell game
  and **b** the copier (both won on Althaïr, results A ✓ B ✓ C · D · E ✓; their hook clips are reused word for word),
  **c** guess it from the notes (a grey silhouette, its notes pop in as photo bubbles, the twins crowd it; the super is
  the episode's own reveal clip), **d** find the original (every twin + the original in one wall, an ember ring hunts
  and locks on it). One config per episode (`src/stories/<p>-hooks/index.tsx`, `// beat: <k>.hook` markers so
  `cuecheck.py <p>-hook-<k>` and `beat_frames.mts <p>-hook-<k>` work on variants). Same four formats on every episode,
  so the results compare format against format.
- **Voice:** copy the original's voice clips into each variant's folder and record only the new lines
  (`voiceover.mts <id>-hook-<x> --only hook,super`). The super hook must hand over to the original third line.
- **Different angles, not different wordings:** a contrarian take, a shocking catalogue number, a question the
  viewer answers in their head, the viewer's own shelf, a game ("one of these is the original"). Fragrance in the
  first words and on screen at frame 0 (rule 11).
- **Package:** list them in the post's `trials` (label A-E, `hook`, `super_hook`, `idea`: the angle in a few
  words), publish the post again. The Studio shows them under the main video, with a posted switch each, and the
  owner's numbers decide the winner; the next hooks learn from `studio.py results`.

## 3. How we write the script

**The house structure: the modern story arc** (owner, 2026-11-30; rules 11-12). It replaces the older
hook -> super hook -> body 1-3 -> payoff build (competitor study, `video/research/explainer-style-study.md`), whose
bridges and payoff callbacks it keeps. The story does not start at zero: it starts at 70 out of 100.

| # | Part | Time | Job | Notes |
|---|---|---|---|---|
| 1 | **Drop-in hook** | 0-5s | start at 70, mid-story | fragrance in the first words and on screen from frame 0 (rule 11). "One of the most copied perfumes on earth… was only meant to exist in 250 bottles." Never the series name. |
| 2 | **Peak 1** | 5-15s | spike to 90 | a contrast, a contrarian take, a shocking stat ("Three thousand euros each." / "The cap is cracked. On purpose.") |
| 3 | **Release** | short | breathe, set the next peak | a bridge with a real narrative turn ("Then TikTok found it."); series episodes say their promise line here, over `SeriesCard` |
| 4 | **Peak 2 … N** | every ~10-20s | rehook | one idea, one number or one named thing per peak, each with one strong visual; the part people don't know goes here too, kept positive |
| 5 | **Releases between peaks** | | make the next peak inevitable | "But the unboxing didn't stay in Malaysia." Never "okay, one more" |
| 6 | **Payoff** | | the last peak: a callback to the hook | "…it went back into crystal: 54 bottles a year" / "Nobody's nobody." |
| 7 | **App beat** | | a real feature tied to the topic | display wall, friends, smells-like, the pyramid builder, layering… |
| 8 | **CTA** | | a topic comment prompt + follow | "Comment your signature scent. And follow for the next one." (rule 13: the prompt fits the concept; the "comment X for the link" form is one option) |

**No mid-video comment prompts** (rule 13, owner 2026-12-02: the mid-video "comment…" in the Aventus video caused a
huge drop-off, people thought it was over). Keep every line between hook and CTA sounding mid-story; questions are
answered or turned by the very next line.

**Countdowns say what they rank** (rule 13): the podium line opens with the measure ("So which twins do people reach for
most? Number three: X. Number two: Y. And number one: Z."), never a bare "Number three", and nothing else on the ranks:
no views, prices or asides.

Check a script against the arc before recording: list its peaks with their times (from ~2.7 words a second at 1.2x).
No stretch longer than ~20s without a new number, contrast or reveal; no peak saved for the middle.

**Rules of the pen**

- **Length and pace:**
  - ~170-190 words; voice lines of ~6s or less; a new caption card every ~3s; something new on screen every 0.5-1s.
  - Slow on facts, light and quick on questions.
- **Delivery tags** on every line: [curious], [intrigued], [measured], [thoughtful], [warm, storytelling],
  [friendly]. Never [excited] hype.
- **Write for the ear:**
  - Years and numbers of 1,000+ in words (`spoken.ts`; `voiceover.mts` refuses digit groups).
  - No "…" after a year.
  - Spell names for the ear.
- **Discussion videos** (trends, debates) end on a judgment question the audience already argues about.
- **Brand and people features** end positive, with a pinned comment like "Which one is on your shelf?".
- **Captions** (`Lines` cards) follow the voice phrase by phrase. They may shorten it, never contradict it.

## 4. Series

`video/ideas/SERIES.md` defines every series:
- name
- promise line (said at the bridge, never first)
- opener visual
- episode template
- episode list

Every episode of a series:
- **opens like any video** (hook → super hook) and says the series line at step 3 over `SeriesCard`
  (`components/series.tsx`): ember dust forming the series name and an "Episode N" pill, ~1.5s, the same every time
- reuses the series' recurring set piece, so it feels like a show
- ends with "Follow for episode N+1" folded into the CTA

**Behind the Nose (creator episodes)** (owner, 2026-12-02; structure rewritten 2026-12-07):
- **Who they are, not how big they are** (owner, 2026-12-07: ScentTakes v1 was "so focused on her numbers and
  follower count… I don't care about that"). Research the person deeply: background, how they started, what they
  love, their expeditions in the fragrance world (trips, houses, perfumers they met, things they made). **What they
  love comes early** (by ~15 s), their journey fills the middle, and the numbers are a small cherry on top at the
  end: one line, one profile card, no counters as the hook.
- **Hooks and super hooks are where these episodes get boring:** never open on a view count. Open on the person
  doing their thing plus the most retellable thing about them (a contrast, a first, an obsession: "she owns 300
  perfumes and still can't live without one"), and make the super hook a question about them, not about their reach.
  Draft 3-5 hook pairs and pick the strongest before recording.
- **Visual aids on every story beat**, not only text and bottles: a still or clip of the thing being said, laid over
  the stage or full screen (the boy band's single cover and a clip of the band, an Abercrombie storefront on the globe
  stop, their earliest review at their youngest, the award night). Find media before writing the scene.
- **Catchphrase montage:** cut 0.4-0.8 s of them saying it, several times in a row ("power, power, power…"), then
  say it became a meme.
- **Show their page:** the top of their TikTok profile with the follower and like counts, once, near the end (the
  cherry on top).
- **Cover who they are as a nose**, not just what they released: background, how they blew up, and their taste:
  favourite fragrances (other people's), dupes yes or no, designer vs niche, their catchphrases and rating style.
- Their own perfume and its numbers come late, as a peak, ending on "go check what it smells like" (the app).
- **Personal facts come from the creator** (Andrés, 2026-12-09: "Sevilla, not Valencia"): where they live, their
  age, their background come from their own bio, videos or interviews. If only a third-party page says it, leave it out.
- **The person first, the numbers last** (owner, 2026-12-09, on Top Frag v1: "we don't mention their names … talk more
  about the guys themselves and less about the views"):
  - **Say their names.** Before writing "names not public", search their own Q&A, "meet us", collab and event videos
    (Whisper the Q&A, read their on-screen captions, cards and name tags). Use their own spelling on screen.
  - **Their taste comes in the first third**, right after the series card: first loves, the one for life, their #1s.
  - **Their running jokes and the perfumes they can't stand** are what their community knows them for (Top Frag:
    Secretions Magnifique, the Red Door saga). Use them in their own words and as the joke it is, never as our verdict
    on the perfume (rule 1 still holds for us).
  - At most one or two numbers (the format's peak, a bet won); cut follower, like and monthly-view counts.

## 5. The studio visual kit

**Stage and objects** (`components/studio.tsx`)
- `Stage`: the seamless light sweep in cool / warm / neutral light, cross-faded or split.
- `Bottle`: a cut-out object with contact shadow, reflection, depth blur and a masked tint. Drop it in with `useDrop`
  from ~340px, fade it in over the first frames, and put the glass sound on the landing.
- `Particles`: sugar / vanilla seeds / mist / notes (ember music notes rising).
- `Bottle` `tint` + `tintBlend="multiply"` stains clear glass (a clear crystal flacon turning red).
- Brand objects that aren't bottles (a foam case, a box) are cut out like bottles (`cutout.py`) and stand on the floor
  as objects with `useDrop`.
- `AccordTag`: a small accord label.

**Text and transitions**
- `Lines` (`lines.tsx`): kinetic captions.
  - **Captions emphasise, they don't transcribe** (owner, 2026-12-04: the apps already auto-caption the voice). A
    card holds only the words worth stressing: a name, a number, the twist ("AMWAJ", "1.2M", "a day job?"), 1-5
    words, landing on their word. Many lines get no card at all.
  - A small lead-in, then big caps that snap into focus, and a marker highlight wipes in behind them.
  - The highlight colour means something: the accord's own colour (app palette) for accords, ember-soft for the
    twist, sand for numbers.
- Transitions:
  - `enter: 'blur'` is the house dissolve: the outgoing scene stays opaque and the incoming one fades in over it.
  - `dust` is for the end card or one signature moment.

**Maps, places and 3D**
- `LightGlobe` (`globe.tsx`): an ivory, lit 3D globe with ember routes that draw themselves with a wake, pins and
  labels. Use it for places and journeys. (`Globe3D` in `three.tsx` is the old dark one; don't use it.)
- `CountryMap` (`map.tsx`): any country from Natural Earth, drawn island by island, with pins and an ember swarm
  that settles into a counted grid.
- `sugar3d.tsx`: `SugarGrid` / `SugarStacks` / `SugarMacro` (3D cubes with real shadows; the pattern for any 3D
  isotype).

**Objects for data** (`objects.tsx`)
- `AccordTubes` (glass tubes that pour and re-sort), `FillGrid` (flacons filling), `Blotter` (paper strip, spray,
  stain, 10s ring), `FocusRing`.

**Show pieces** (`showcase.tsx`)
- `PhoneMock`: light titanium; plays a clip or scrolls an app screen.
- `Turntable`: real bottles on a turning marble ring.
- `MiniStacks`: towers of real mini bottles.
- `Droplets`: oil droplets filling ("9 in 10").
- `Flow`: particles along a curve.
- `Treaty`: parchment with an ember wax seal.
- `FlipDate`: a desk calendar flip.
- `CommentBox` and `FollowButton`: the CTA.
- `Gauge`: a furnace dial that counts up and turns ember-to-red ("540 °C").
- `GiftBox`: a white box with a red ribbon whose lid lifts off (lift a `Bottle` out of it).
- `PriceTag`: a hanging paper tag ("€3,000").
- `twinsBeats` peaks (`stories/twins/template.tsx`) take `wall: { ids, when, cols, h, top }`: a wall of real twins (one
  house's) dropping in on a word, replacing the hero bottle.
- `RankBars`: a short ranking as growing bars; `hidden` rows stay frosted (a mystery for the comments) until `revealAt`
  (the answer sharpens in), `hot` = ours.
- `IntensityCurve`: how strong a smell feels over time (a flat "everyone else" line, a fading "you" line, re-spray
  `resets`); `Donut`: a share ring that fills ("38% of sales").

**Set pieces** (`props.tsx`)
- `Plinth` (marble, engraved), `Laurel`, `Queue` (people at a door), `Reel` (a slot reel of real names landing on
  one), `Pane` (frosted plaque), `Note` (paper quote).
- `KintsugiBowl` (a cream bowl whose cracks are mended in gold, drawn on), `Guitar` (a sunburst electric guitar).
- `Bust` (a simple person, head and shoulders, for a room of people), `Helix` (a DNA helix with a highlighted gene).
- `Vial` (a perfumer's sample vial with a numbered tag; `pick` lifts the chosen one), `Molecule` (a skeletal formula
  drawn bond by bond, ending in an aldehyde group).

**Photos** (`components/photo.tsx`, `chrome.tsx`), for photo-led videos (owner, 2026-12-02)
- `FullBleed`: one photo covering the frame with a slow Ken Burns move (`focus`, `zoom`), a light warm grade;
  `contain` letterboxes a drawing or print over a blurred copy of itself.
- `ImageReel`: a list of shots (`src`, `at`, `focus`, `zoom`, `contain`) cross-fading on cue words.
- `Lines plate`: a frosted card behind each caption so it reads on any photo. `Watermark chip`: the logo on a pill.

**Drawn animation** (`doodle.tsx`, owner 2026-12-05: "cartoon frame by frame animations, almost drawn")
- `Doodle`: shapes from primitives (line, poly, circle, ellipse, rect, arc) in a 200 box whose lines *boil* (re-jittered
  12 times a second) and draw themselves on; flat fills slightly off the line. `ICONS`: office, party, plane (crossed
  out), date, cold, sun, daily, cocktail, tea, fire, heart, crown, sparkle, gym.
- `OccasionCard`: a doodle + "best for / whatever you do / in his words" + a stamped label ("never at the gym").
- `CartoonGuy`: a real person's head cutout (rembg PNG) on a drawn, boiling body with poses (idle, wave, point,
  shrug, thumbs, present) switched frame by frame; `talkHeads` + `talk` windows flap a closed / open mouth pair on
  their quotes. `SpeechBubble`: a drawn bubble.
- `Lineup` (`lineup.tsx`): a brand's line on a two-tier glass shelf; `blur` for a mystery, `focus` for one bottle.

**Behind the Nose kit** (`stories/nose/kit.tsx`, 2026-12-06): every creator episode is a list of kit beats.
- `reelBeat` (their clips and stills in a `FramedReel` card, cut on cue words; `pills` sit at y 1410, above the clip
  credit; `stamp`, `dust`, `note`), `seriesBeat`, `montageBeat` (cold open and catchphrase hits in their own voice,
  the word stamped; words over 18 characters shrink to 96 px), `profileBeat` (a cropped stats strip of their profile,
  `srcW` = its pixel width, rings on the counts), `tasteBeat` (note chips with yes / no), `shelfBeat` (their bottles
  as cutouts), `appBeat` (smells-like in the phone), `ctaBeat` (the ask, the last beat).

**Glass 3D** (`glass3d.tsx`, 2026-12-24)
- `NoteTiers3D`: the note pyramid as a turning glass pyramid in three tiers (top, heart, base) in their accord colours,
  each sliding in on its word, two note photos per tier ringed in the tier colour; the empty pyramid is drawn in fine
  lines from frame 0. Use it whenever the voice names the layers: show all three, never two.
- `Fizz3D`: a soda tumbler with ice, a citrus wheel, mint and carbonation that never stops ("Sprite in a bottle").
- In twins episodes: `PeakCfg.scene` / `origin.scene` take a component in place of the hero bottle; `favs.lineup` lays
  the picks on equal plinths with no numbers (an "in no particular order" list).

**Signature** (`dust.tsx`, `dusttext.tsx`)
- `DustBurst` when something lands, `DustLogo` on the end card, `DustWords` for a key word.
- Ember only, never glowing, 2-3 moments a video.

**Covers** (`src/covers/`, owner 2026-12-07: "super engaging covers that are thumbnail-like… separate from the frames
in the video"). Every post gets a designed cover, never a frame of the video:
- `Cover.tsx` is the kit (a 1080x1920 still). Instagram crops covers to 3:4 (y 240-1680) on the grid and in Explore, so
  everything that sells the click sits in y 260-1660 and reads at ~120 px wide: a 2-3 line headline (the twist word on
  an ember block), ONE hero (a creator as a sticker cutout, a real bottle on the stage, the original vs its top twin),
  at most one extra (a badge "9.7M", a speech bubble with their catchphrase, a neon "#1", the real twins as a blurred
  crowd behind), the series tag, ember dust.
- The headline is a curiosity hook that matches the video's own hook, not its title ("He tests cologne on leg day").
  Same rules as the video: positive, no myth names, numbers from the catalogue or the script.
- Add a cover: an entry in `src/covers/index.ts` (`COVERS[<post id>]`; series episodes reuse their series helper, e.g.
  `twins(data, ep)`); a creator's face: an expressive frame of their clip (or a YouTube thumbnail) in
  `src/covers/faces.json` (crop above captions and overlays; `u2net_human_seg` for people, `isnet-general-use` when they
  hold a bottle), then `python3 scripts/cover_faces.py <key>`.
- Render: `node scripts/covers.mjs <id> [--sheet]` -> `out/covers/<id>.jpg` (`--sheet` also writes `_sheet.jpg` and
  `_grid.jpg`, the 3:4 crops). Look at the grid sheet: faces not cut by the 3:4 crop, no text touching the edges.

**Rules for using the kit**
- **Dupe walls show the real dupes** (owner, 2026-12-03): when a scene stacks a perfume's twins, every bottle is a
  different real twin, cut out, never the same few bottles repeated; repeat only when there are more slots than twins.
- **A twin is what the community calls a twin, not what shares notes** (owner, 2026-12-08: "make sure these are
  actual twins rather than just ones that have similar notes"; "some twins don't have similar notes but they are
  actually twins"; Khamrah Qahwa "isn't a twin" of SWY Intensely). Every most-copied episode researches its twins:
  TikTok / YouTube reviewers, dupe guides, Fragrantica "reminds me of" votes, retailer and maker "inspired by"
  listings, including houses outside the catalogue. The research file (`twins[]` with a verdict confirmed / likely /
  reject and its evidence) goes through `scripts/twins_curate.py` into `src/stories/<id>/twins.json`; the catalogue's
  dupe table is a starting list, never the answer. Never keep a twin for its notes alone; never drop one for them.
- **Layout:**
  - **Visuals don't fill the frame top to bottom** (owner, 2026-12-04: it fights the Reels / TikTok layout, whose
    caption, buttons and progress bar cover the bottom and right). Photos and clips go in a rounded card in the safe
    middle (`FramedReel`, `SAFE_BOX` x 130-930, y 600-1540) on the studio stage, with breathing room around it.
    `FullBleed` / `ImageReel` full screen only for one short signature moment, if at all.
  - Keep what matters inside y 250-1520, x 72-1008.
  - Captions sit at the top (~y 300-560), the visual in the middle, and nothing crosses a caption.
  - Big caption words at 84-170px depending on length. **Text never leaves the frame** (owner, 2026-12-01):
    `Lines` fits every big phrase to 900 px with the measured widths of the caption face (`fitSize`,
    `src/data/caps-widths.json` from `scripts/measure_caps.cjs`), so a card's `size` is a maximum, not a promise.
    Any other big text drawn in a scene (counters, stamps, pills) must fit inside x 72-1008 the same way; check
    the stills for it.
- **App on screen:**
  - Show the real app in `PhoneMock` (scrolling screen captures).
  - Real UI pieces can be cropped from captures and float beside the phone.
  - Avoid screens that print names we must not say.
- **New pieces:** add them to the engine (not the story) when they could serve another video, and list them here.

## 6. Data and honesty

- Run app searches the way a user would, with the original's real note layers. Never tune a query for a nicer result.
- On-screen claims over a recording use the number the app shows.
- Bottle and note photos, app screenshots, clips and renders are not committed; scripts re-fetch and re-make them.
- The owner confirmed general web images of bottles are fine to use.

## 7. Voice

- **Model:**
  - `eleven_v4` with delivery tags; CAPS stress a word, but never CAPS a brand name.
  - `voice = { model: 'eleven_v4', tempo: 1.25 }` in `script.ts`, and `fast-paced` in every line's tag (rule 15).
  - v4 ignores the API's `speed` setting (tested 2026-12-02: 7.16 s vs 7.31 s at speed 1.2). Pace comes from the
    delivery tag (`fast-paced` cut a line from 7.2 s to 5.9 s) and from tempo; the musk re-take spoke 89.6 s → 70.8 s.
  - The key is the `ELEVENLABS_API_KEY` environment variable here (the script reads it; a proxy-injected secret
    also works with a placeholder).
  - Run node with `NODE_USE_ENV_PROXY=1`.
- **Names:**
  - Try the plain spelling first. Add `video/pronunciations.json` (`ipa` for v4) only if the plain read is wrong,
    and check by reading back with Whisper.
  - Asher is British and drops the final r ("Velixir" sounds like "ve-LIK-sa"), which is fine.
  - Rephrase when a name blends with the next word ("Velixir now" → "Valencia now").
  - Re-take when a line can be misheard badly ("Got a Velixir" → "God of Elixir").
- **Lines:**
  - One clip per beat in `public/vo/<id>/` (committed, paid once). Re-record one line with `--only <beat>`.
  - **Trial reels: record only `--only hook,super`**, then copy the episode's other clips and their manifest entries
    (the rest of a trial is word for word the episode). A full run re-buys every line (2026-12-12: it emptied the quota).
  - After every take: Whisper read-back, then `python3 scripts/cuecheck.py <story>` (every cue lands on its word).
  - Years before "…" get clipped; a year needs ~0.6s.
- **Names to watch:** Khamrah, Lattafa, Kilian, Armaf, Afnan, Kurkdjian, Club de Nuit, Bujairami (IPA in the file).
- **Oud is "ood"** (owner, 2026-12-18: "pronounced oud, as in like AWD, instead of oud, as in like OOD. Please fix it").
  Asher says it right mid-sentence, but "over oud." at the end of a sentence came out "out" / "ide", and a sentence
  starting "Oud for Greatness" came out "awd", on every retake. Spell the voice text "ood" there ("over ood.",
  "Ood for Greatness"), keep "Oud" in the captions, and move any cue on that word to "ood". Check every oud line with
  `scripts/phonemes.py`: it must read `uː d`, never `aʊ d` / `aɪ d` / `aʊ t`. Whisper can't hear the difference.
- **Brand names pull the next word into French** (owner, 2026-12-09: "when we say Louis Vuitton, the Imagination is said
  in a French accent … it should just be Louis Vuitton Imagination, and Byredo Animalique"). After "Louis Vuitton" a
  plain take can say i-ma-zhi-na-SYON. Imagination, Byredo (bye-RAY-doh) and Animalique now have IPA entries.
  **Check accents with `python3 scripts/phonemes.py <story> [beats]`** (the IPA the voice actually said; Whisper spells
  the word the same either way): English Imagination = `ɪ m æ dʒ ɪ n eɪ ʃ ə n`. Record 3-4 takes and keep the one
  whose names come out right (Emaad = `ɪ m ɑː d`).
  - **Brand names in plain English, no French accent** (owner, 2026-12-07): "Jean Paul Gaultier Le Male Elixir", Elixir
    in English. The `/mal/` IPA entry was removed: mid-sentence, v4 read the markup aloud ("Le slash mal slash
    Elixir"). Whisper every name-bearing line *without* `initial_prompt` first: a prompt hides spoken markup.
  - A story can skip the house entries: `voice = { …, pron: false }` (or a list of words to skip).
  - Kurkdjian: the plain spelling reads "koor-jahn" (close to the French); two IPA tries were worse. Whisper only
    hears it with `initial_prompt`. "So Francis" blended into "Sir Francis": put a word before the name.
  - Asher is non-rhotic: "flaw" is heard as "floor" (use "imperfection").
  - Spell a brand by letters as "N, B, D, Y." (commas): it reads each letter.

## 8. Sound

- **Library first:** `npx tsx scripts/sfx_library.mts list`. Generate a new effect only when nothing fits, and never
  the same one twice.
- The synth kit (`tick`, `ticks`, `pop`, `shimmer`, `whoosh`…) is free: `python3 scripts/sfx.py`.
- Sounds land with their motion (`useLand`), not where it starts. With `--vo`, effects duck to 70%.
- **Counting, ticking and filling sounds last exactly as long as their animation** (owner, 2026-12-01): pass `dur`
  (frames) to `<Sfx>` for `counter-run`, `ticks` and any sound tied to a counter, a grid filling or a bar growing. The
  sound starts with the motion, ends with a short fade when the count lands, and loops if the motion is longer than
  the clip. Never let a 1.5 s counter sound run under a 0.7 s count.
- **House set:** glass set-down on bottle landings, stamp-thud on seals and stamps, whoosh-air on route draws,
  perfume-spray and sparkle-chime on the end card.
- **Never stretch the finished mix** (rubberband ruined the voice). The pace comes from the voice tempo.

## 9. Media: clips, photos, app captures

- **Clips:**
  - Listed in `media.json` (URL, start, dur, credit) and cut by `fetch_media.py` (yt-dlp): muted, 2-4s.
  - Show them in `PhoneMock` (or `ClipCard`), always credited with the handle.
  - Pick segments without overlays that break our rules (deity names, negative claims).
- **Photos:**
  - Wikimedia rate-limits (429). fimgs note photos (`o.<id>.jpg`) are large and work.
  - Credit CC photos in the caption, not on screen.
  - **Use the best image for the line, whatever its source** (owner, 2026-12-02: non-commercial storytelling, "use
    the best images you can possibly get every single time"): brand product shots, press photos and stock are all
    fine. The image must read instantly as what the voice says ("fabric softener" = a softener bottle, not a woman
    hanging laundry). Still note the source and credit where we can.
  - Full-screen photos: portrait or large originals (≥1600 px on the long side); small or landscape files go in
    `contain` mode. Store them in `public/img/<story>/` (never committed) with a credits file beside them.
- **App captures:**
  - Local server: `CATALOG_DB=… IMAGE_MODE=remote COOKIE_SECURE=0 DATABASE_URL=sqlite:////tmp/users-scratch.db
    python3 -m uvicorn app.server:app --port 8765`.
  - Demo accounts via the API: the friend request needs `Content-Type: application/json` and a body.
  - Full-page phone captures at 430 css px, 2.5x (`capture_velixir.cjs` is the template; `capture_like.cjs <prefix>
    <id>` shoots a perfume page and its smells-like page, no account needed).
  - A brand not in the catalogue yet: put its real notes in the pyramid builder
    (`#/pyramid?top=…&middle=…&base=…`) and show what smells closest.
  - Wait for every bottle image before shooting.
- **Screen recordings:** `record_app.cjs` (scrolls at real speed; never pan or zoom while it scrolls; hold the result
  ≥1.5s).

## 10. Render + QA

1. `node scripts/render.mjs <id> --vo --out out/<id>-vN.mp4`.
   - It renders one frame at a time (never raise `--concurrency` for a final), masters audio to -14 LUFS and runs
     `qa.py`.
   - React hooks must never sit inside a conditional (React #310 kills the render mid-way).
2. **QA flags.** Look at every flagged frame:
   ```bash
   ffmpeg -i out/<id>.mp4 -vf "select='between(n\,A\,B)',scale=216:384,tile=6x1" -frames:v 1 strip.jpg
   ```
   - Keyword snaps, reels, counters and flips are expected motion; anything else is a bug.
3. **Contact sheet:** look at the whole video at 1 fps.
   - every scene visual
   - captions inside the frame
   - no names we must not show
   - bridges reading as a story
4. **Text at the edges:** `qa.py` fails a render whose caption text touches the outer 40 px (text running off screen).
5. **Darkest frame:** check the brightness of the darkest frame. A transition dipping below ~180 mean luma means a
   grey flash.
6. **Words on screen:** read every caption against the voice (numbers, names).

## 11. Parked ideas (owner agreed, not built yet)

- **Sonic signature:** a 2-second audio mark (spray + chime motif) at the start and end of every video.
- **Telegram review loop and posting package delivery** (`docs/CONTENT_ENGINE.md`, workstream 1).
- **Performance loop:** weekly views, 3s hold, watch %, saves, shares and follows feeding the idea bank.
- **New-release videos** from approved discovery candidates: status, notes, what it may smell like, its twin.

## 12. Lessons log (newest first; add an entry every video)

- **2026-12-24. Epic Woman v2, Symphony v4, L'Immensité v5, City of Stars v5, Sedley visuals (owner's notes).**
  - Epic Woman: the video said "Epic" throughout; the owner caught that it is Epic Woman's bottle and video. Re-research
    moved the Silk Road framing to the pair (Moodie Davitt 2009: Epic Woman = Turandot, Epic Man = the Silk Road journey)
    and named "Epic 56 Woman". A one-word name for a gendered pair is a mistake: say the full product name.
  - Closeness countdowns in the owner's order (Symphony: Reflection Elixir, Psycho, Melody; L'Immensité: Next Level,
    Jean Lowe Immortal, Immense). Adding a twin changes the count everywhere (hook, reveal, caption).
  - City of Stars: "no ranking, in no particular order" = a lineup of equal plinths (`favs.lineup`), no numbers, no winner.
  - Podium names now wrap inside their plinth ("Jean Lowe Immortal" ran past its block).
  - Bottle cut-outs from small tight-cropped photos look cut off (Mykonos Reflection): re-cut from a large shop photo
    (Shopify `products/<handle>.json` lists full-size images) with a white flood fill.
  - Sedley: the owner wants constant motion and 3D, and every note layer the voice names on screen. Built `NoteTiers3D`
    and `Fizz3D`. three.js lessons: a 4-segment cylinder with smooth normals plus clearcoat reflects black at the
    silhouette (use `toNonIndexed()` + flat shading); shadows of floating pieces read as dark blocks on the floor (use
    a CSS contact shadow under the base); never leave the stage empty before a 3D piece arrives (draw its outline).
  - Sedley v3: 24 researched twins (18 shown: 5 without a clean photo, and one whose label shows a Buddha figure, are
    counted, not shown). Whisper heard "Fragrance World's Sedley" as "Fragrance World, sadly": name a twin that shares the
    original's name as "the Fragrance World twin called Sedley". BiRefNet (~14 GB) can't run beside four renders: use
    `cutout.py --fast` for coloured bottles or a white flood fill, and check every cut on a dark and a light background.
    A stretch where a 3D piece waits for its cue needs something on stage (a tinted glass outline, the perfumers' names).
  - Blonde Amber v4 (owner, 2026-12-25): "no ranking, the 4 best ones, in no particular order, with an approximate price"
    = `favs.lineup` with `tag: 'about $35'` per pick (prices from US shop listings, on screen only; never in the caption).
  - Trial reels for the 28 posted most-copied episodes are done (112 reels, all in the Studio, 2026-12-24). The
    auto-publisher (scratchpad `tautopub.sh`) now lets through the copier beam (format b) and the shell-game swap (format a).
  - Trial reels: the QA's "text at the frame edge" flags full-screen photos and clips (dark detail at the edge), and the
    copier format's scan beam reads as a blink; check by eye, then publish. A cut-out that lost its cap (Ramz Silver)
    shows up big in the shell game: check the A-format bottles on a contact sheet.
  - Captions: six more unposted captions still had "So which twins get closest?" or view-count asides; captions are now
    synced to the voice countdown, neutral.


- **2026-12-20. Drunk Lovers v3 (owner: "it isn't complete").** The fimgs photo of BTSO Drunk Lovers crops the bottle
  (the cap's edge and the base run off the image), so no cut-out could be whole. Source a full-bottle photo first: the
  brand's own Shopify image (`borntostandout.com/cdn/shop/files/100-DRUNK_LOVERS.jpg?width=2000`, whole bottle on red),
  cropped to the bottle, then BiRefNet. A white bottle shot on a coloured set comes out tinted: everything outside the
  label band was set to its own luminance (neutral white), keeping only the saturated label letters. New podium by "reach
  for most" (Mahd Al Dhahab Extrait, Mahd Al Dhahab, Wing Man). Check the cut-out's source photo is whole before cutting.

- **2026-12-20. Le Male Le Parfum v3 (owner).** A new podium the owner ranked by YouTube clone comparison reviews
  (1 John Gustav, 2 Glacier Le Noir, 3 Ajmal Vibe). The measure line says it once ("So which twins win the YouTube
  comparison reviews?"), the caption carries the same line with no closeness wording or prices, and the ratings pills
  came off the podium: "no rating counts" covers what's on screen, not just the voice.

- **2026-12-19. Caption restriction pass (owner).** TikTok kept two posted twins videos off For You (Mojave Ghost
  Absolu, Vibrato); The Most Wanted ran. Their stored captions differed in one way: the two restricted ones ranked
  "closest to the original… the closest" (Vibrato adding "$45, against $325"), The Most Wanted ranked "reach for most".
  A pattern, not proof, but the owner made it a rule (step 9). 26 unposted Studio captions were rewritten (ranking
  wording, twin prices, "dupe"/"clone"); posted ones were left as posted. Also found: the round-3 countdown voice change
  never reached the captions, which still carried the old asides. A voice-line change must be mirrored in the
  caption.

- **2026-12-18. Oud pronunciation pass (owner).** A phoneme check of every "oud" in the 73 unposted videos' voice lines
  (39 lines, 17 videos: Whisper word times + wav2vec2 phonemes on each word) found three wrong: Cal Cologne (hate:
  "awd"), Halfeti (origin: "over ide") and Les Sables Roses (origin: "over out"). A plain retake repeated each mistake;
  the "ood" spelling fixed all three. Re-rendered as new Studio versions.

- **2026-12-18. Behind the Nose #8-11: Scents with Sean, Cal Cologne, Neeb, TJ Talks Scents (four at once).**
  - Owner's brief: the person-first structure of Top Frag v3 / Jaysmellys v3, no view, follower or like counts (covers
    and captions too), no ages, unconfirmed facts out and listed. Four research agents mined each creator's own TikToks
    (subtitles, Whisper word timings, frames): `video/research/<id>.md` holds facts with ids and timestamps, loves and
    hates, the journey, catchphrases with cut points, media and cover frames, and the "unconfirmed, left out" list.
  - Third-party bios were wrong or unconfirmable: Cal's "England at 8, US at 15" (in none of 1,121 subtitled videos),
    Fragrantica's "Shop Aromatix 2023" (his own video: March 2025), TJ's site "November 2022" (his first TikTok is
    31 Oct 2022). The creator's own words win, and a third-party-only fact is not said.
  - More of their own voice: each episode has 4-6 `montageBeat`s of them saying it ("I swing a hammer for a living",
    "Halfeti toothpaste", "They are me!", "she still loves me"), so narration stays short and the person carries it. Cut
    every voice clip on Whisper word timings from the downloaded file, not the research's estimate: half the windows
    were 0.3-1 s off (cut-off words, a lead-in "known as", "They are." without "me").
  - Montage stamps longer than ~22 characters wrap to three lines and run into the card: keep the stamped quote to the
    key words ("THE BYREDO BANDIT.", "FULL TIME.", "…OR DON'T.").
  - `tasteBeat` holds four chips (a fifth lands on top of the third); `shelfBeat` labels for three bottles must be short
    (no "House · Name"). Two pills in one reel need different `top`s.
  - Voice: a line starting "Then," came out "Then, then" three times on eleven-v4 (Neeb, TJ); start with another word.
    "the cologne guy?" at the end of a line was heard as "clone guy" (a real risk for a creator who rejects clones):
    "the cologne guy at work?" reads clearly.
  - Cover bubbles over a face: put the bubble on the left (`tail: 'right'`, y ~860) and the hero at x 640.
  - `build_ideas.py` is behind `ideas.json` (82 ideas were added straight into the JSON): re-running it dropped them.
    Patch `ideas.json` / `SERIES.md` directly, or bring the builder up to date first. Never commit a rebuilt
    `ideas.json` without diffing its count.
  - ElevenLabs credits can't be read with this key (no `user_read`); a 1-character TTS probe that succeeds means there is
    a balance. All four episodes recorded (about 4,800 characters, 4 re-takes).
  - The 1-fps sheets caught what the clip contact sheet at 0.4 s couldn't: a wedding photo (his wife, guests) inset in
    the top of Sean's "married in YSL Y" clip (cropped with `focus: '50% 100%'`, zoom 1.3), strangers on a Dubai street
    later in Cal's yacht clip (swapped for his own clips), and TJ's first frame carrying his burned-in "WORST MANCERA
    FRAGRANCE" caption (fine in the hate beat, never as the opener). Check each clip across its whole window, and read
    burned-in captions on the clips that open a video.
  - The kit's `shelfBeat` labels didn't wrap (three long names ran together): they now wrap (`whiteSpace: 'normal'`,
    balanced, padded).

- **2026-12-16. Countdown clean-up across every unposted twins video (41 videos).**
  - Owner on California Dream: the Velixir twin wasn't named and the countdown carried views and asides they never
    approved. Rule 13 now fixes the countdown's exact shape (measure once, then the ranks only), and Velixir twins are
    named (Persephone, Poseidon, Selene, Harmonia; Aphrodite, Concordia and Himeros renamed in the data for the walls).
  - Done as one batch script over 39 twins stories (`favs:` line, caption cards, pick cues) plus two Fragrance Story
    twins lines; re-voiced with `--only favs`, cuecheck 0 fallbacks everywhere, then re-rendered in three detached lanes
    with auto-publish on clean QA.
  - Whisper read-back with a list of names as `initial_prompt` dropped "Number two" and invented a repeat: on a
    countdown line, read back with an empty prompt and check the words-per-second rate (2.3-3.0 is a clean take).
  - The seven Velixir cut-outs that had their label blurred were re-cut from the source photos, so the name shows.
  - Posted videos (Virgin Island Water, The Most Wanted, Layton, Météore) were left alone; Météore still says
    "Velixir's own version" and needs the owner's call.

- **2026-12-16. Bottle cut-out audit (owner: "some of the bottles, if not sometimes the main bottle even, is fucked up
  … the cap maybe sometimes is removed, like Veloce by Riiffs").**
  - Audited all 712 cut-outs used by the 72 unposted videos: source photo beside cut-out on blue, an automatic diff
    (flood-filled bottle vs cut-out, enclosed holes), then close-ups. 64 were damaged by the isnet background
    remover: white or clear bodies cut away (Haydan, Caribbean, Bade'e Al Oud, Ishq Al Shuyukh: only the label or
    emblem left), clear or silver caps removed (Veloce's crystals, Alpha Leggera, Alexandria, Dossier, HK), glare
    holes (Blanche Absolu's own label, the clear bases of the Yom & Layl bottles), backdrop panels and shadows kept
    (ALT, Chez Pierre), props kept (Sahil, Aromara).
  - BiRefNet (`birefnet-general`) fixes nearly all of them; it peaks near 14 GB, so one image per process (the lite
    model is worse). `scripts/cutout.py` now uses it, fills enclosed holes and drops blobs under 15% of the bottle.
    The rest needed hand fixes: crop the photo to the bottle (notes panels, scenery), flood-fill a plain white
    backdrop, trim a backdrop panel to the cap's width, cut a bottle flat where a prop hides its base.
  - Keep the old cut-out when it was right: BiRefNet sometimes keeps the box next to the bottle (Karus, The Fire).
  - A wall bottle at 62 px hides small damage but not a missing cap or body; the audit found those on podiums too.
  - Re-rendered 32 videos and covers as new Studio versions; posted videos were left alone.
  - Renders that outlive the 2-hour background limit run detached (`setsid nohup`), with a log watched instead.

- **2026-12-16. The owner's top-3 batch: Most Copied #54-69, City of Stars v2, Layton v2 (18 videos).**
  - Owner: top 3 only ("never a top 4"), in the owner's order; every big dupe house in; the five originals the owner
    didn't rank got their top 3 from a web and TikTok search for the best-known dupes, said as "So which twins do people
    reach for most?" (clone-video views plus catalogue ratings). Both now rules (13).
  - The owner's names can carry the wrong house: research found Modhesh Noble is Zimaya's and Nitro Elixir Dumont's (not
    Rayhaan's / Bujairami's), and Oud Madness is Fragrance World's. Say the real house and tell the owner.
  - Built as a pipeline from one spec per episode (scratchpad helpers, worth porting to `scripts/` if the format
    stays): `merge_all` (confirmed + likely, keep the research verdict), `mc_prep` (curate, local photos, data,
    cutouts), `fixdata` (re-add photo-less twins as `hidden`, normalise countries, recount), `gen_ep` (script.ts +
    index.tsx + registration from the spec; hook, reveal and countdown lines built from the data), `mkpost` (the post
    with the full twin list and its [likely] / [counted, not shown] flags).
  - House counts: match houses on a normalised name (drop "Perfumes", "Fragrances", "Parfums", "Paris", "The",
    "Brand", "Premium"): "Dua Fragrances" and "The Dua Brand", "Al Haramain" and "Al Haramain Perfumes" are one house.
    The loose match once counted City of Dua twice.
  - Two podium twins from one house (Lattafa #1 and #3, Fragrance World #2 and #3): give each pick its cue with `nth`
    in the order the voice says them, and the "Number one:" card too.
  - Data countries arrive as prose ("Belgium (verify)", "UAE, not verified"): drop anything uncertain, then fill from a
    house-country map for the big dupe houses.
  - A white bottle on white (Drunk Lovers) defeats rembg: chroma-key the brand's coloured-background shot instead, then
    desaturate the spill. Check every hero against the version in the title (Blanche Absolu v1 showed the 2009 Blanche).
  - Messy research photos (a notes card next to the bottle, fruit props, a generic house bottle with another name on
    it) go to `hidden`: counted, not shown.
  - Whisper: "Mojave Ghost Absolu, by Byredo" swallowed the "by"; "Byredo's Mojave Ghost Absolu" read right with a
    name prompt. Neither phrasing is safe for Byredo: read the line back every time.
  - A redo of an old-format episode (Layton, 2026-12-05) is rebuilt on the current template from a spec; its old
    voice clips are deleted so the manifest holds only the new beats. Clips work in generated peaks (`C('…')` + credit).

- **2026-12-15. Most Copied #49 v2: Bal d'Afrique with every twin (owner).**
  - Owner: put the Absolu twins we'd set aside (Too Damn Good, Karus Gold, Belgravia) on the podium and include every twin
    found (EDP confirmed + likely, all the Absolu's). Keep flanker twins and likely twins in the research file with their
    line and verdict, so a redo can include them without new research.
  - When the owner names the podium, the measure must still be true: by ratings two EDP twins beat all three, so the
    countdown says what it really ranks ("the Absolu… has twins of its own. So which of those do people reach for most?").
  - Twins without a usable photo stay in the counts and the caption but off every wall (`HIDDEN` filter in the story and
    in `covers/index.ts`); add photo-less ones to the data's `twin_list` by hand, since `twins_curate` drops them.
  - A prop overlapping a bottle (Wicked Good's loose cap) can be removed by mirroring the clean half of a symmetric bottle
    below the label.
  - Decision v3 (owner, the same day): an owner-ranked podium ("closest to the original") is said as a closeness ranking
    ("So which twins get closest to the original?") and noted in the post as the owner's ranking, not a measured score.
    A twin the owner adds is still checked (Iven Peace: two retailers sell it as a Decision alternative, same notes).
  - Decision v4: "likely" twins from research are worth one more look at the makers' own shops (Shopify `products.json` /
    `/products/<handle>.json`): Yom & Layl and Banadir both call theirs a Decision dupe outright. A twin whose name holds a
    religious word is said and shown by the rest of its name, with its label masked on the cutout.
  - "Byredo's" blended twice in a new line ("Barredos"); "Bal d'Afrique, by Byredo" read right (Whisper hears it with a
    name prompt). (2026-12-16: the reverse happened on Mojave Ghost Absolu; check every Byredo line.)

- **2026-12-14. Most Copied #51-53: Halfeti, Naxos, Blonde Amber (three research agents in parallel, one per perfume).**
  - All three passed 5+ confirmed twins; Halfeti's catalogue had only 3 links, research found 8 (makers' own "inspired by"
    pages). Count after research, never from the catalogue alone.
  - A confirmed twin with no bottle photo (Nuancielo Mead: a label tile) stays in the counts but comes off every wall:
    pass the template a `twin_list` without it (`{ ...data, twin_list: … }`) and do the same in `covers/index.ts`.
  - `mc_prep` keeps a research id (`x-…`) when the name doesn't match the catalogue ("Emir (Paris Corner)" vs "PARIS
    CORNER"): look the twin up and use its catalogue id, or the podium shows no rating count.
  - Countries from research arrive as prose ("France/Slovenia", "Arabia saudi", "USA (label: …)"): normalise them in
    both twins.json and the data file, and drop an uncertain one (the reveal then names houses only).
  - The render bundles every registered story: register a story only once its `index.tsx` exists, or every render fails.
  - Lead-in and big words in one card must land in voice order ("Granted by" came after "Queen Victoria"): cue the lead on
    an earlier word.

- **2026-12-14. Most Copied #50: Bois Impérial (owner's request: Assaf Attacks among the twins), and the countdown rule.**
  - Owner: some videos jumped into "number three, two, one" without saying what was ranked; now rule 13 (the measure first).
    Audit at the time: #32-#49 counted down with no measure (#14 ADG Profumo borderline: "which twins keep it alive?");
    the owner decides later on re-renders.
  - The podium must follow the measure it names: research proposed Bois Blanc at #2, but by ratings Hersh Lahab (270)
    beats it (110), so the order changed. Check the podium against the stated measure before recording.
  - A twin the owner names is verified like any other: Attacks was in the catalogue (high, community votes) and research
    confirmed it (retailers, same note list, dupe guides); the maker never says "inspired by", so the video doesn't claim it.
  - Catalogue links with no evidence (Zodiac Apex Power, the app's own #1 match) stay out of the twin count; the app beat
    still shows the app as it is.
  - A true peak over 0 dBTP after render: re-master the audio only (`loudnorm TP=-1.5`, video copied), then re-run `qa.py`.

- **2026-12-14. The Amouage + Byredo run: Fragrance Story #29-32 (Sunshine, Honour, Memoir, Epic) and Most Copied #42-49
  (Guidance, Outlands, Reflection Man, Interlude Man, Decision, Jubilation XXV, Mojave Ghost, Bal d'Afrique).**
  - The split rule from the request: 5+ *confirmed* twins makes a Most Copied episode, fewer a Fragrance Story. Count
    after research, not before: Jubilation XXV moved to Most Copied when research confirmed 6. Tell the requester when a
    title changes format.
  - Most Copied prep for research-only twins (not in the catalogue): a confirmed-only copy of the research, then
    `twins_curate`, copy local twin photos to `public/img/p/x-*.jpg`, `fetch_assets --story twins-<slug>`
    (`TWIN_EPISODES` entry first), then `cutout.py`. Drop a twin whose only photo shows the wrong bottle (an Absolu,
    another line) rather than show a wrong product.
  - Twins episodes need their app crops too: `public/screens/<prefix>-ui-like.png` = the like capture cropped at the
    first card row (y = (top − 14) × 2.5, 880 px tall); `scrollTo` = top − 250.
  - Religious words hide on labels, not only in names: CA Perfume's Jubilation twin carries a church word, so its label
    text is masked on the cutout, its name is shown as its number, and it stays off the podium (rule 2).
  - Peak photos must show *this* perfume: Amouage's newer Reflection Man photo has gold-tinted juice that doesn't match
    the clear hero bottle (use the classic bottle on the stage colour), and a Decision press shot paired it with another
    Amouage bottle (swapped for the juniper tree). Look for second products in every press still.
  - A pill under a framed photo stays for the whole beat: when the shot changes, hand over to a second pill at the
    new cue ("Australian sandalwood" -> "French oak barrels"), or the label contradicts the photo.
  - Cover headlines must not spoil the loop's answer (Honour's opera): keep the answer for the video.
  - Whisper hears French perfumer names loosely ("Lucas, you're Zach" for Sieuzac) and drops "Number three:" from
    podium lines; re-read with `wh.py` without a prompt before re-taking. Non-rhotic "Barley" reads "Bali": fine.
  - A Fragrance Story render queue (`rq.sh`) adds the `frag-` prefix itself: pass bare slugs, or the render fails on
    `frag-frag-…`. Twins renders go straight to `render.mjs`, two lanes started 75 s apart.

- **2026-12-14. Fragrance Story: the LV run of 24 (episodes #5-#28, the `frag` template, Studio only).**
  - Owner on the four pilots: "They're great"; then all 24 remaining LV perfumes, each under a minute (~55 s or less).
    A video runs the voice total (app line included) plus ~4-5 s, so keep a story's voice at ~50 s or less; cut a line
    that repeats the hook (Étoile Filante's "first revelation" repeated "first smelled at eleven" and went).
  - Batch habits that worked: one shared app line (`app.mp3` copied from `frag-contre-moi`, seeded into each manifest
    before recording the rest), Whisper on every line, `cuecheck`, then a render queue two at a time. Read the render
    log's time against the last edit: a "still broken" render was an old file from before the fix.
  - Every peak needs something on stage from frame 0: a studio peak whose bottles drop on their words left an empty
    stage; stand the first bottle `{ at: 0 }`.
  - Two big caption lines in one card collided on long phrases: one big phrase per card, a small lead-in.
  - Film stills can carry burned-in captions ("…ITON" of "LOUIS VUITTON" at the crop edge): crop the source and move the
    focus; check every still at its crop on the 1-fps sheet.
  - Transparent product PNGs imported onto black: lay them on the stage colour (250,247,242) before saving as JPG.
    Twin photos with props (a box, fruit, wood chips, a tube) need a crop of the source before `cutout.py`, or
    keep-largest-blob after it.
  - A twin whose name is a deity name (Velixir's twins of Ink Mark and Cœur Battant) is said only as "Velixir's version"
    and its bottle is not on stage (rule 2); the row shows the others plus a "+ one more" pill.
  - Cover kicker pattern: a lead-in line + a twist headline with the hook's question ("Louis Vuitton took over the
    Louvre" / "and turned it *into what?*").
  - Covers renders (`covers.mjs`) leave a webpack bundle in `/tmp` each run; with renders in parallel the disk filled
    once (EPIPE). Clear `/tmp/remotion-webpack-bundle-*` only when `pgrep -f scripts/render.mjs` finds nothing: clearing
    it mid-render killed Cœur Battant (404 on its own voice clip) and cost a re-render.
  - Dark, low-contrast stills (black ink sticks, luma ~160) read murky and YouTube thumbnails carry player arrows at the
    edge: prefer the brand's own bright shot for the line (Ink Mark's purple ink swirl).
  - A clip with a hot true peak (-0.2 dBTP) is re-mastered audio-only (`loudnorm TP=-1.5`, video copied).

- **2026-12-14. Fragrance Story #2-4: Myriad, Cactus Garden, Dans la Peau** (the format pilot wasn't enough to judge, so three
  more in its style and length, Studio only, the other 24 held).
  - Pick a review set for contrast: the costliest story with real brand video (Myriad: LV's own TikToks), a
    mystery-ingredient loop for a perfume the brand no longer sells (Cactus Garden: no cactus in it, the heart is maté),
    and a process story with the fewest twins (Dans la Peau: real LV leather soaked in alcohol, 2 twins).
  - One config per episode on `fragBeats` (~140 lines), about 59-60 s each against the pilot's 62 s: the format
    reuses well. The app line is the same for every episode: copy its mp3 and manifest entry instead of paying for it
    again.
  - A process story told in the perfumer's own interview words ("it was a disaster") makes the strongest loop:
    every peak is a step of the attempt, and the payoff is the method.
  - Read each framed shot on the 1-fps sheet: a slowed 1.9 s clip followed by a still cut from the same clip reads
    as one frozen shot for 6 s (Myriad's black-gold beat). Add a different shot (the trunk) on the next cue word.
  - `HL.green` added to the caption highlights (green bottles and notes).

- **2026-12-13/14. The Louis Vuitton line: LV Lovers, Pacific Chill, Afternoon Swim, Attrape-Rêves, L'Immensité, Symphony,
  City of Stars, Météore, Stellar Times, Moon Tale, Rain Tea, Spell On You, eLVes, Rose des Vents, On The Beach,
  California Dream, Les Sables Roses (Most Copied #25-41) and the Fragrance Story pilot (Heures d'Absence).**
  - Owner brief: every LV fragrance (except Imagination and Ombre Nomade) gets a video. 5+ counted twins = Most Copied;
    fewer = a new fragrance-focused format, **one pilot first, published, then stop for approval** before making the rest.
    The census (`video/research/lv-line.md`) counts a twin only for a named spray house with an "inspired by" page or
    2+ independent sources; numbered impression shops and numbered name-copies (Lorinna "Pacific Chill 131") are left
    out. Every Most Copied episode still gets its own deep research pass; it moved counts a lot (LV Lovers 5 → 8,
    Pacific Chill 22, Afternoon Swim 17 → 21).
  - Fragrance Story (`src/stories/frag/template.tsx`, `fragBeats`): the name first, a hook line, an open-loop card (a
    photo + a teaser question) that stays beside the bottle until the payoff, then the history, notes, its few twins,
    the app. The loop card sits beside the bottle (x 735), never over it; a plinth names the house, not a year that
    contradicts the bottle on it.
  - Velixir twins carry deity names (rule 2): call one "Velixir" or "Velixir's version", blur the printed name on the
    cut-out, and give each twin its own image id (two Velixir twins once collided on `x-velixir-velixir`).
  - Cues match case-insensitively: in "Twenty two twins, from twenty one houses" the houses cue is `twenty` with `nth: 2`
    (`nth: 1` hit "Twenty"). Read cuecheck's mapping, not only its FALLBACK count.
  - Clip windows: a framed shot must last until the next shot's cue, or the card shows whatever the clip ends on
    (Pacific Chill's juice window ran into the next cut, a person). Check the last frames of every clip
    (`-sseof -0.4`), slow short clean windows with `media.json` `"stretch": seconds` (fetch_media: setpts +
    minterpolate blend), and crop a split-screen source to one half with `focus` + `zoom`.
  - Engine: pills that share a spot hand over (the earlier one fades as the next appears); `favs.rest` takes `h` and
    `gap` (19 tiny bottles fit at h 58, gap 12). French names: IPA in `pronunciations.json` ("Heures" /œʁ/, "d'Absence")
    fixed "Herd absence".
  - App captures print other perfumes' names: read every card the phone shows. Attrape-Rêves' page had two deity-named
    cards (blurred on the capture, css boxes); the floating UI crop moved to a lower row of two real twins.
  - Myth words hide on twins' labels too: Velixir's Concordia (a Roman goddess) is blurred, Parfums Vintage's "Aegis" is
    cropped off. Look at every cut-out's printed text, not only the product name in the data.
  - Engine: the ratings pill under a podium twin hides below 25 votes ("1 ratings" read as a flop); globe pins within
    ~10 degrees of home hang their label below the pin (`GPin.below`: "UK 1" sat on "Louis Vuitton" in Paris);
    `twins_curate.py` matches a research `catalogue_name` given as "Name | Brand" (two of Symphony's top 3 were dropped
    for "no photo" because the whole label was searched).
  - Cues: `useCue` ignores apostrophes and accents ("L'Immensité" is cued `Limmens`), and a number word can hit a year
    first ("twenty twenty three, … just three" needs `three` with `nth: 2`). When the brand has no TikTok of the perfume,
    use its own sister-perfume film in windows with no label (Symphony's metal shots are from the Myriad film), say so in
    media.json, and carry the facts on stills (the press render, campaign shots).
  - No usable LV clip (Météore, Stellar Times): build the set piece from real bottles instead. "Bottle number six of the
    men's line" dropped the five 2018 bottles one by one, then Météore bigger with a "No. 6" label (peak `bottles`);
    "people went looking for twins" drops every real twin as a wall (peak `wall`, cued a few frames before the word).
  - Whisper is not the judge of a French name on its own: it heard "Météore" as "Meteors" until given an
    `initial_prompt`; the IPA entry plus a prompted read-back settled it. `cuecheck` does not fold accents like `useCue`
    does: cue a plain neighbour word ("Vuitton") rather than the accented name.
  - Note photos over a framed card can come straight from the press (a blood-orange slice from LV's own City of Stars
    still) when our `notes/` photo reads wrong for the line ("blood orange" ≠ a plain orange).
  - Cut-outs with a box behind the bottle (French Avenue Lumière Elle, a retailer watermark on the box): crop to the
    rows above the box edge (find it from the alpha profile), then update `cuts.json`.
  - #34-41 (one series, one template, so the voice was the cost): the app and CTA lines are word-for-word the same in
    every episode, so their mp3s and manifest entries are copied from the last episode and only the new beats are
    recorded (`voiceover.mts --only hook,reveal,…`): about 650-800 characters an episode.
  - A myth word in a twin's name or brand ("Mythique", "Ethereal Myth", Mythic Essence, a sea god's name on Dua's second
    California Dream twin) becomes "<Brand>'s version" with the printed label blurred and the twin kept off the podium;
    a second twin from the same house with such a name is simply left out. Twins whose only name is the original's
    ("Les Sables Roses EDP") become "<Original> impression".
  - Landscape stills in a framed card: a lineup or packshot on white is letterboxed (`contain: true, fill: '#fff'`) and
    then zoomed gently on the part the voice names (Rose des Vents in the 2016 lineup, the box in the California Dream
    packshot); a photo with a central subject (the dune) can cover-crop with `focus` on the bottle.
  - Voice: "three fifty" was heard as $3.50; say "three hundred and fifty" (or "nearly four hundred"). Big captions hold
    until the next phrase: when a card's lead cue lands under a second after the last big word, move it to the next
    big word's cue ("TEA STORM." held 0.6 s until the lead moved to `bottle`).
  - Research shots with props (fruit, spices, flowers, a box, the original beside the twin) need a crop to the bottle
    and `keepbig`; when rembg keeps only the cap of a clear bottle (divain), or flowers overlap the glass (OPUX), or the
    file is a logo (Arum Noir), leave the twin out and lower the count, never show a broken cut-out.
  - Engine: the podium's row of other twins (`favs.rest`) now shrinks its `h` to fit x 100-980; Les Sables Roses' 27
    twins (some wide) ran off both edges at h 62 and QA flagged 392 frames of "text at the edge" (their labels).

- **2026-12-13. Behind the Nose #6 Jaysmellys, v3 (owner: the person, not his numbers; like Top Frag v2).**
  - Personal facts came from his own videos, not press: his Q&A (why he started: "bored in life… my normal nine to
    five"; first fragrance Cool Water, first worn-all-the-time Versace Eros; houses Roja, Goldfield & Banks, Initio), his
    birthday vlog ("31 years old", April 2025) and his Instagram bio on screen ("London"). His own Q&A voice plays as a
    `montageBeat` in place of narration. Unconfirmed items (job today, first job in a two-voice Q&A) are left out and
    listed in the research file.
  - TikTok via yt-dlp: `-f bestaudio` returns the **music track**, not the speech; download a video format and extract
    its audio. Q&As answer over captions and sound, so Whisper them and read the question cards on frames.
  - ElevenLabs balance: the session key lacks `user_read` (the subscription endpoint returns 401); a 2-character
    text-to-speech request answers "You have N credits remaining" when the quota is out. At 0 the brief said stop after
    script and storyboard: the voice-ready config, media and a storyboard file (`research/jaysmellys-v3.md`) wait for credits.
  - `voiceover.mts` deletes manifest entries whose beat is not in the script; an unused take (`signature.mp3`) lost its
    timings that way. Reusing it needed Whisper word timestamps written back into the manifest.
  - Recorded the same day after the owner moved ElevenLabs from Starter to Creator: the session key belongs to that
    account. v3 runs 76.8 s (person-first episodes run long, like Top Frag v2); the cover dropped its "9.7M views" badge
    for "Meet Jaysmellys". QA blinks were his own clips' text glitches (expected).
  - Same day, **Ombre Nomade v2** (owner): a new twin (French Avenue's Les Extraits Absolus Shadow, 2026) put first on
    the podium even with no ratings; curated twins now carry `house`, so two names from one house (FA Paris's The
    Shadow = French Avenue) count once. `TwinWall` balances its rows (8 bottles in one row, not 7 + a lone 1). A count
    change ripples into the trial reels: a trial reusing the episode's line takes the new clip, a trial with its own
    line ("two of its eight twins") is re-recorded, and its table shows the new #2 and #3.
  - Trials C and D (Ombre Nomade, Victory Elixir) later that day: seed a trial's `public/vo/<trial>/` from the episode's
    clips (minus hook/reveal; C's super IS the episode's reveal clip), then `--only hook` for C, `--only hook,super` for
    D: four reels cost six short lines. Register new letters in `Root.tsx` (its filter listed only a and b). The D
    "find the original" grid (`findGrid`) left 9 bottles as 4 + 4 + 1; it now picks a column count with no lone bottle
    (3 x 3).

- **2026-12-12. Most-copied x5, viewer requests (Absolu Aventus, Sedley, Allure Homme Sport, Ombre Nomade, Victory Elixir).**
  - All five had enough researched twins for the format (7-12); Ombre Nomade's catalogue lists none, so all seven come from
    research. Twins dropped for a reason, said in the post notes: a myth-name twin (rule 2), a twin whose only photo is a
    different bottle or hides it behind the box, "likely"s with one weak source, twins older than the original.
  - Every peak got real media in the safe card (`framed`): the brand's own TikToks (Creed, Parfums de Marly, Chanel), an
    unboxing close-up, the brand's packshot and campaign still; bottle-to-bottle peaks for the timeline beats (2023 -> 2025
    matte black, Jacques -> Olivier Polge's Superleggera).
  - **Trial reels cost only their two new lines.** `voiceover.mts <p>-hook-<k>` records every line of the script, and a
    trial's script is the episode's lines plus its intro, so each trial re-bought the whole episode: 15 trials used up the
    ElevenLabs quota (40,000 credits) and four trials have no voice yet. Record a trial with `--only hook,super`, then copy
    the episode's other clips and manifest entries into `public/vo/<p>-hook-<k>/`. The a/b hook lines are the same on
    every episode: copy them from any earlier trial. A super that is word for word the episode's reveal reuses its clip.
  - A missing clip can get word timings from Whisper (`word_timestamps=True`) mapped onto the script's words, when the
    words match one to one.
  - Template: the reveal pill says "1 country" (singular) when the twins all come from one country.

- **2026-12-12. ADG Profumo v3 (owner fixes): Suqraat's cap, the rest of the twins on the podium.**
  - rembg dropped Lattafa Suqraat's silver cap and neck (and Jazzab Silver's): a pale metal cap on a white photo reads as
    background. Re-cut with the white flood-fill. **Check every bottle's cap and neck on a source-vs-cutout contact sheet before
    a render**, and prefer the flood-fill for any photo on white (rembg only for photos on colour or scenes).
  - Product photos that include the box, notes (fruit) or a second vial: crop to the bottle, or mask it by hand; if the bottle
    is hidden behind props in every photo, leave that twin out (Summit Elixir) rather than show half a bottle.
  - The podium can show the rest of the twins: `favs.rest` (tiny real bottles in a row at the top middle, between the caption
    and the #1 bottle; the drops are shortened so nothing crosses the row). Under the plinths would sit below the safe area.

- **2026-12-09. Andrés Croxatto v2: the creator corrected his city.**
  - Andrés DM'd the owner: he lives in Sevilla, not Valencia. He offered to share the video once it was fixed.
  - v1 had "Valencia" from one secondary source. A creator's home city, age or family facts come from their own
    bio, videos or interviews. If only one third-party page says it, leave it out or say only the country.
  - A creator correction is a fast fix: change the voice line (`--only <beat>`), the caption card, the post caption
    and the docs; re-render, publish to the Studio as the next version, and note the correction in the post notes.
  - A good result: a creator who asks for a fix wants to share the video. Turn it around the same day.

- **2026-12-09. Owner fixes: Top Frag v3 (pronunciation) and Dior Homme Intense v2 (the cap).**
  - "Imagination" after "Louis Vuitton" came out French; Byredo read "by Raider". Fixed with IPA entries and a take
    picked by phonemes (`scripts/phonemes.py`, new) -> section 7.
  - The DHI cutout had lost its cap: rembg dropped the dark, see-through rectangular block. The app's own photo
    (fimgs `375x500.<id>.jpg`) was fine. Re-cut from that photo with the white flood-fill, and re-rendered the episode,
    its cover and its four trial reels. **On every contact sheet, check that each hero bottle has its cap**; dark or
    clear caps on a white photo get the flood-fill cut, not rembg.
- **2026-12-09. Behind the Nose #4 Top Frag, v2 (owner's notes).**
  - Owner: their favourites came "very late", the names were missing ("one of them is called Saoud, I think"), too much
    about views; add the perfume they hate (Secretions Magnifique) and "a running joke about something related to Red
    Door". -> section 4 rule "the person first, the numbers last".
  - v1 said the names weren't public; they were in their own Q&A ("My name is Saoud, his name's Imad", with captions
    "Saood" / "Emaad") and on a card a brand made them at the Khadlaj launch. Q&A videos carry the personal material:
    names, how they started, first loves, one-for-life, the questions fans repeat (the jokes).
  - The Red Door joke, sourced: fans ask "why do you hate Red Door", "day 2 of asking for the red door review" -> "I
    want to see day 1000"; a sketch with @fragrancekyle threatening to leak "their biggest gatekept secret, Red Door".
    The Secretions one: "absolutely disgusting" in their review, and a fan asking daily if they'd buy 100 ml.
  - New order: cold open -> hook -> series card with their names -> who they are -> first loves -> one for life ->
    the perfume they can't stand -> Red Door (2 beats) -> Frag Off -> battle cries -> Rayhaan -> app -> CTA. 73 s, over
    the 45-55 s guide because the owner asked for more about them; the profile/stat beat and the inspired-scent beat went.
  - Q&A clips show the fan's question as a comment card low in the frame: crop the card with `focus ['50% 42%', ...]`
    so the question stays in view. Red Door's clear cap and Babycat needed the white flood-fill cutout (rembg clipped
    the cap, left dark edges).

- **2026-12-08. Trial reels for the eight batch-3 episodes (32 reels, four formats).**
  - Owner: "for every one of those videos I need four trial reels… where we experiment with different hooks and
    different openings, like we did for the PDM Altair video".
  - Built once as a kit (`twins/hooks.tsx`), not 8 bespoke files. Two formats that won on Althaïr (the shell game,
    the copier) plus two new games (guess from the notes, find the original in the wall); the Althaïr losers (the
    first-three-years race, the viewer's shelf) were dropped. The ranking (E, also a winner) needs a ranking measured
    the same way for every perfume; the curated twin counts are not comparable across episodes, so it waits for one.
  - Reuse cuts cost and keeps the test clean: a and b reuse the Althaïr hook clips, c reuses the reveal clip. That
    leaves 40 new lines for 32 reels, all read back with Whisper ("sea notes" reads as "C-notes" but sounds right).
  - The shell game keeps the podium's #1 off the table (it uses #2 and #3), so the episode's payoff stays a surprise.
  - Engine: `cuecheck.py` and `beat_frames.mts` resolve `<p>-hook-<k>` to the episode's hooks config.

- **2026-12-08. Most-copied, batch 3: SWY Intensely, Imagination, ADG Profumo, MYSLF, Erba Pura, 1 Million, Tobacco
  Vanille, Dior Homme Intense (eight at once, episodes 12-19).**
  - Owner: twins are the community's twins, not note matches (now a kit rule): one research agent per perfume, each
    twin with evidence and a verdict, curated with `scripts/twins_curate.py` (`--db`; a `-use.json` copy sets
    `verdict: reject` on the ones we cut). Myth-busted on the way: Khamrah Qahwa is not a SWY Intensely twin; flankers'
    twins (MYSLF L'Absolu ~ Nitro Elixir), other perfumes' clones (Exquisite Privé ~ Gentleman Réserve Privée) and
    duplicate catalogue listings (two Zara Uomo rows on one id) are cut. A twin with no usable photo is cut too (Armaf
    Futura La Homme, only a box shot; the research's alternative took #3).
  - Bug found late, fixed in the template: the CTA scene showed `top_twin` (the most-rated) while the comment named the
    podium's #1 (SWYI, Imagination, Profumo, MYSLF). The CTA bottle is now `favs` place 1. Re-rendered and republished.
  - Disk: every `render.mjs` run left a ~1 GB webpack bundle in /tmp; 45 filled the 252 GB disk mid-batch and three
    renders died. `render.mjs` now deletes its bundle on exit; if a disk fills, `/tmp/remotion-webpack-bundle-*` is safe
    to remove when no render is running.
  - Template: the origin beat shows two notes only (a third never appeared); `bottles` take `leave` (overlap leave and
    arrive so the stage is never empty); `favs` picks take a price `tag`; COUNTRY gained Australia and Saudi Arabia.
    `scripts/beat_frames.mts <id> 0.2,0.5,0.85` prints still frames for every beat.
  - Media: TikTok photo posts can't be cut (ffmpeg exit 234); brand films that are mostly shirtless are skipped (rule
    18; ADG Profumo has no clips); clips with burned-in subtitles or other products (Tom Ford's holiday clip is White
    Suede) are skipped; pick a segment frame by frame (a 2 fps tile) and split a clip into two shots on a cue when its
    clean moments are apart (Pattinson). Maker images of twins outside the catalogue often carry boxes or props: crop
    by hand and update `cuts.json` (indent 0, sorted).
  - Cues: 'So' matched "sounded", 'Al' matched "Alhambra's": cue the distinctive word ("dropped", "Haramain").
  - Voice: "pipe tobacco" was heard as "pike" twice; CAPS stress fixed it ("PIPE"). Whisper drops a line's first word
    when the clip starts hot: pad 0.5 s of silence before deciding it's missing.


- **2026-12-08. Most-copied #11: YSL Y Eau de Parfum (the new episode shape).**
  - Owner: the twins don't need more ratings than the original; drop that part, tell the original's history, then
    people's favourite twins. So the episode runs hook (14 real twins) → reveal → 1964: Y was YSL's first perfume
    (Musée YSL photo of him holding it) → 2017: "Y is Yves, Y is the question, Y is you" → 2018 EDP (Ropion, apple +
    ginger) → Lenny Kravitz, #5 most-rated men's perfume in the catalogue → the favourites podium (Yeah!, Odyssey Mega,
    Fakhar Black, under $40) → app → CTA. ~52 s.
  - Template: `favs` (a podium: three twins land on marble plinths on their names, ratings counting up, #1 centre),
    `framed` peaks (clips and photos in `FramedReel` on the stage, the safe-zone layout), `originAfter` (the origin
    beat after N history peaks), `yearly` now optional.
  - Voice: the letter "Y" alone was heard as "I" ("I ou de parfum"): the voice text says "Why", captions say Y.
    "Maison Alhambra Yeah!" read as a question: number the podium ("Number three: Maison Alhambra's Yeah!").
  - Research corrected the brief: Austin Butler fronts MYSLF, not Y (Y: the 2017 crew, Adam Levine 2018, Lenny
    Kravitz since 2020). The @yslbeauty clips carry a burned-in caption ~73% down: crop with focus `50% 0%`.
  - The catalogue's fimgs photo of Y EDP was an old shot; the cutout is now the official packshot (Ulta CDN).

- **2026-12-08. ScentTakes v3 (owner: "the last maybe 10 seconds… both voiceovers are there… overlapping").**
  - Cause: `profileBeat` always named its beat `today`. v2's script key was `cherry`, so the beat played v1's leftover
    `today.mp3` ("526 thousand followers… 7 million likes") in a 1 s beat, over the app line. The stills, QA and the
    1-fps sheet couldn't hear it; only the old file was in the folder at render time.
  - Fix: `profileBeat` takes `id`; `Root.tsx` now refuses to render when a voiced beat has no recording in the
    manifest; stale clips are deleted when a script drops a line.
  - Check every render by ear: Whisper the final mix with timestamps (the whole video, or at least the last 20 s) and
    read it against the script; overlapping lines show up as garbled or doubled text.

- **2026-12-07. Behind the Nose #5 ScentTakes v2 (owner: "remove any pictures of her where she's wearing revealing
  clothes… it's so focused on her numbers and follower count… I want these videos to do extensive research into the
  person, their background, how they started, what they love… the numbers can be a small cherry on top at the end").**
  - Rules 18 and the Behind the Nose section (person-first) came from this. v1 opened on a 3.4M-view countdown and
    spent three beats on views, followers and a giveaway; v2 opens on her in her scent room, says what she loves by
    ~20 s, then her start, her room, her trips and milestones, and the followers in one 3 s line before the app.
  - Better hooks for creator episodes: the creator's own relatable line beats a stat ("Only people who are really into
    perfume are going to understand my absolute panic right now"), then their own confession as the super hook ("I
    have a perfume addiction… Fragrantica 30 times a day"). The research agent drafts 3-5 hook pairs; none about counts.
  - Modesty check: every clip and still at 2 fps with zooms on necklines; excluded media are listed in the story's
    `media-v2.json` (`excluded`). A great line from a video we can't show can still play as audio over other footage of
    them or their space (ffmpeg mux: the room shot + her audio), never over a different person.
  - Burned-in subtitles in creator clips: crop them with `zoom` + `focus`, or trim the clip to the part whose subtitle
    matches the voice (the samples clip opened on "samples that I don't like").
  - `tasteBeat intro`: a framed clip holds the stage until the first chip lands (the v2 stills found 2 s of empty stage).

- **2026-12-07. Le Male Elixir v2 (owner: "the pronunciation is weird… pronounced with dashes in between the name").**
  - Cause: the house IPA for "Male" (`/mal/`) was inserted into the line and eleven_v4 read the slashes aloud in two
    lines ("Le slash mal slash Elixir", "lee.com slash mal slash elixir"). Whisper with a name prompt had hidden it.
  - Fix: the entry is gone, the story sets `pron: false`, and the three name lines were re-taken (the best of three
    takes kept, by Whisper). The full mix now reads "Jean Paul Gaultier Le Male Elixir". Other Le Male mentions
    (Jeremy, Ultra Male, sugar era) were checked: no spoken markup.
  - Rule: brand names in plain English, without an accent (section 7).

- **2026-12-07. The Studio: every video lands on the owner's private posting site, with a designed cover.**
  - Owner: one private link, one password set on the first visit; every post (main + trial reels) to save, caption to
    copy, "mark as posted" per video, grouped by series; covers that are "thumbnail-like" and not a frame; later,
    analytics on the same data. Built as `studio/` (FastAPI + SQLite on a Render disk) + `scripts/studio.py` +
    `video/posts/<id>.json` + `src/covers/`. Backfilled all 24 finished posts and Althaïr's five trial reels.
  - Covers that work at 120 px: one hero (a creator sticker cutout or a standing bottle), a 2-3 line headline in
    heavy Geist with the twist on an ember block, one supporting element (a number badge, a VS twin with its ratings),
    everything inside y 260-1660 (Instagram's 3:4 grid crop).
  - On a phone, saving goes through the share sheet (Save Video / straight to Instagram): the first tap downloads, the
    second opens the sheet, because iOS only opens it straight from a tap.

- **2026-12-05. Trial reels: five new intros on the Althaïr twins video** (`althair-hooks`, `althair-hook-a`…`e`).
  - Owner: Althaïr "did extremely well"; post it again as trial reels (non-followers) with five different visual hooks +
    super hooks, the rest of the video unchanged. Built as variants: two new intro beats (`hook`, `super`, a `cut`
    between them so the scene carries on) + the original beats from `origin` on (`althair.slice(...)`); each variant's
    voice folder gets the original clips copied and only `hook,super` recorded (`voiceover.mts --only`).
  - The super hook must end on the name, because the original `origin` line starts "It launched…".
  - The best new angles came from the catalogue again: twins within an original's first three years (Althaïr 23, the
    most of any perfume; Sauvage 7; BR540 2) and the most-copied release since 2021 (Althaïr 27 > Sauvage Elixir 24).
    Other angles: a shell game ("one of these is the original"), the industry line ("you've made it when everyone makes
    their own version"), the viewer's shelf ("got a vanilla from French Avenue, Lattafa or Afnan?").
  - Frame 0 of every intro shows the bottles already standing (no fade-in from an empty stage); a still at frame 0
    caught four intros opening empty.
  - Whisper hears "Althaïr" as "Al Dair" on some takes; re-take until it reads "Altaïr" (the original's take).

- **2026-12-05. The most-copied series, batch 2 (Invictus, Bleu de Chanel, Le Male Elixir, Layton, Tygar).**
  - Owner brief after the Althaïr episode did extremely well: five more hugely popular men's bottles with copies, "one
    video for each", same format. Same template (`twinsBeats`), same length (42-46 s), the comment ask last.
  - The catalogue gave each episode its own peak beyond fame: 11 of Invictus's 37 twins are Zara's (a new `wall` option
    on studio peaks drops one house's real twins); Le Male Elixir is the most-rated perfume released since 2023; Layton
    is #8 most-rated unisex; Tygar's twin Turathi Blue (~AED 65) has nearly twice its ratings (the twist beat).
  - The hook's hero bottle faded in over 5 frames, so frame 0 was an empty stage in every episode of the template: it
    now stands from frame 0 (rule 11). Check frame 0 on every stills sheet.
  - A brand clip with burned-in subtitles that say the line (Chanel's "the last shade of blue before becoming black")
    gets no caption card of ours: two copies of the same words read as clutter.
  - 16:9 film clips (Layton's) go in `contain`; they read small, so keep them to one shot per peak.

- **2026-12-06. Behind the Nose #3-#7: Noel Deyzel, Top Frag, ScentTakes, Jaysmellys, Andrés Croxatto (five at once).**
  - Owner brief: "just like we did a video for Flan". Built the Flan layout once as a kit (`stories/nose/kit.tsx`) so
    each episode is a short config of beats; five research agents ran in parallel (facts, clips, stills, profile
    captures, catalogue ids, an avoid list each), then script → voice → Whisper → cue check → stills → render.
  - Every episode opens cold on the creator's own voice (`montageBeat`: "If you're new to smelling good…", "Frag off.
    Go.", "Top 10 longest lasting…", "rizz in a bottle", "¡espectacular!"), then the narrator names them.
  - Profile captures read too small as a whole header in the card: crop to the handle + stats strip (`srcW` = its
    width) and ring the counts; keep the masked bio out of the crop.
  - A catchphrase in the middle of a clip: Whisper word timestamps, then cut a tight copy (`stk-iec-*`, listed in
    media.json with the shifted start) so the montage hit starts on the phrase.
  - Rule 2 again: Top Frag's favourite inspired scent carries a myth name on its label and in their caption, so the
    beat shows the original it is inspired by and says only "Velixir's take on California Dream".
  - Stills found: a YouTube thumbnail cover-cropped to "AGRANCES… FOR EVE" (use `contain` for every 16:9 thumbnail),
    pills sitting on the clip credit (moved to y 1410), montage words wrapping onto the card (shorter words, or 96 px).
  - Disk: every render leaves a ~0.9 GB webpack bundle in /tmp (95 of them filled the disk mid-render). Delete
    `/tmp/remotion-webpack-bundle-*` only when no render is running: deleting a live bundle kills that render
    ("Error loading image… Failed 3 times").
  - Names: ScentTakes' surname is on her award card, but an unverified link to another person of that name exists,
    so the voice never says it; Top Frag's hosts' names are not public.

- **2026-12-05. "Which Aromatix should you get?" (the whole line, cartoon Neeb).**
  - Owner brief: the whole line, where each bottle shines and its prominent notes; open on the blurred lineup ("have
    you heard the name Aromatix?"), twist to Neeb ("you might think we mean Neeb"), then "the last one will surprise
    you"; rehooks must be about fragrance, not generic ("too sweet? the next three smell like summer", "the three he'd
    wear every day"). Free format: built a drawn-animation kit (boiling doodles, occasion cards, a cartoon of Neeb with
    his real head) and a per-bottle layout: emphasis caption, a progress rail of all ten, three note photos with drawn
    arrows, the bottle sliding in, his own clip, the cartoon mouthing his quotes, an occasion card.
  - The surprise came from data: Platine Blanc is credited to Neeb as perfumer (Fragrantica, our catalogue) and is the
    highest-rated of the ten (4.36). A ratings chart of close values needs a baseline (`RankBars base`, `decimals`).
  - Occasions in the creator's own words (his TikToks, transcribed by the research agent), never invented; he rejects
    clones, so "compared to" only where he says it (Royal Taboo ~ Creed Centaurus).
  - Ten products run long (~97 s at tempo 1.3 with trimmed lines). For a line of more than ~6, keep every product
    line to one note trio + one occasion.
  - Owner on v1: the cartoon was "way too much": a creator's cartoon is a cameo for the opening only, never a recurring
    guide. Head cutouts stop at the jaw (mask the neck off), and nothing may sit on a product: notes row, bottle and
    card each get their own band (y 720-910 / 1020-1350 / 1390-1610), arrows stop short of the bottle, and a side clip
    never pushes the bottle off centre (it leaves when the clip ends).
  - Owner on v2: a "the last one will surprise you" tease must hide the last product completely: a flat grey
    silhouette with a "?" (`Lineup hidden`), also in the progress rail until its turn (blur is not enough). Don't blur
    the line in the open: keep it visible, with the name (AROMATIX) and the creator's face fixed at the top from frame 0
    and a glitching compass whose needle can't settle between the name, the face and the line until the voice decides.
    No pasted promo clip over the open (the red-bottle logo reveal was removed).
    No ticking bed under a visual glitch (owner: "that annoying sound"): the glitch stays silent, one sound only when
    the needle locks.

- **2026-12-04. Behind the Nose #2: Fragrance Flan (first video in the safe-zone layout).**
  - Owner: full top-to-bottom visuals fight the Reels / TikTok layout (dead space, the apps' caption and buttons
    cover the bottom and right), and captions shouldn't transcribe the voice (the apps auto-caption it). So clips
    and photos play in a rounded `FramedReel` card in `SAFE_BOX` on the studio stage, and each caption is 1-5 words
    of emphasis (`big('Hawas Boa', 'Hawas')`), many lines with none.
  - Research corrected the brief: "Amwaj Outlands" is Amouage Outlands, his favourite, not what made him popular (his
    formats did; his first million views came from Byredo Mojave Ghost Absolu); his Rasasi release is Hawas Boa
    (creative direction, 150,000 bottles). His day job is not stated anywhere public, so the video doesn't claim one.
  - Steer around a creator's live disputes (his with Amouage): say only what's safe (it's his favourite).
  - Mask contact details in profile captures (his management email), as with bio lines that break a rule.

- **2026-12-03. The most-copied series: five episodes on the Aventus format (Sauvage, Angels' Share, Ultra Male,
  Althaïr, Good Girl).**
  - Owner: Aventus did really well (structure + a hugely popular bottle), but viewers left at the mid-video
    "comment…". So the series is short (42-47 s), content-paced, and ends on the comment ask: no end card.
  - Built once as a template (`src/stories/twins/template.tsx`, `twinsBeats(cfg)`): each episode is a config of
    data (`fetch_assets.py` `story_twins`), voice lines, captions and cue words. Hook wall and year stacks show every
    real twin once (`MiniStacks columns` = that year's real twins); the twist beat appears when the data has a twin
    with more ratings than the original (Khamrah, 9pm, Liquid Brun).
  - Pick episodes by the data, not only fame: Stronger With You (the owner's suggestion) has only 10 twins and no
    twist, so it waits for its own angle; the five chosen have 25-37 twins each.
  - Pronunciation entries are global: the IPA for "Male" (Le Male) was read aloud as "slash" inside "Ultra Male".
    Check every name-bearing line with Whisper; spell the voice text plainly ("Ultra Mahl") when an entry leaks.
  - `scripts/cuecheck.py` reads `// beat: <id>` markers in config stories; shared helper cues (`twins/lines.ts`)
    need the same check (they hit "Lattafa" for "La", "Turner and" for "and").
  - Research corrected the briefs: Good Girl is #2 worldwide / #1 in the US (Puig), not #1 worldwide; "It's so good to
    be bad" is a tagline, not Carolina Herrera's quote; Khamrah is a cheaper cousin in the same style (the catalogue
    still lists it as a twin, which is the owner's definition).

- **2026-12-02. #12 Behind the Nose Ep 1, v4 (owner's notes) and #13 musk v3.**
  - Jeremy v4 opens on his own dance clip full screen with his name in the first words; Office for Men moved to a
    late peak. Every story beat got a visual aid (framed video stills, the store photo, the award night), a
    five-hit "POWER" montage plays his own voice (clips with `"audio": true` in media.json, `FullClip volume`), and his
    TikTok profile header shows the counts with rings on them.
  - YouTube video downloads are blocked from cloud sessions (bot check); TikTok works. For YouTube moments use the
    video's thumbnails (`i.ytimg.com/vi/<id>/maxresdefault.jpg`, `hq1-3.jpg` for other moments) as framed stills,
    and note the gap to the owner.
  - Profile captures: mask any bio text that breaks a rule (his bio's religious line) before it goes on screen.
  - A letterboxed clip needs zoom ~1.6 to fill the frame under `FullClip`.
  - Clip audio (a shouted catchphrase) can push the master over 0 dBTP: play montage clips at ~0.6, and if QA still
    flags the true peak, re-master the audio only: `ffmpeg -i in.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 -c:a aac out.mp4`.
  - Research corrected the episode: the Abercrombie store was in Hawaii (Fierce), not "America"; "he had no idea
    what he was supposed to smell like" was unsourced and is gone.

- **2026-12-02. #13 What musk really is (the first full-photo video).**
  - Owner brief: copy a reference video's idea and hook ("Most people have no idea what musk is... and no, not this
    Musk" over Elon Musk's photo) and be "a lot more visual": internet photos covering the whole screen, the logo
    in a corner. This **overrides the light-stage-only look for photo-led videos**: full-bleed photos (`FullBleed`,
    `ImageReel`, a new shot every 1-2 s cut on the words), captions on frosted plates (`Lines plate`), the logo as a
    chip (`Watermark chip`). Studio scenes still carry the data, the map and the molecule (gold balance, globe route,
    the carbon ring drawn bond by bond, the notes ranking), so the video alternates photo, stage, photo.
  - Photos: Wikimedia Commons (public domain / CC) and Pexels, plus our own note photos. Keep the licence and author
    of every file (a `credits.jsonl` / `licences.json` beside them) and paste the credit block into the caption.
    CC BY-SA needs the licence named. Portraits of real people: the joke must not imply they endorse anything.
  - Research corrected the reference's lore: Josephine's dressing room smelled 40 years later (Piesse 1862), not
    60; the 1979 protection is CITES; "more than gold" is sourced (ADW, Nepal 1972); 1 kg ≈ 40 pods of ~25 g.
  - Cue words collide with the voice's emotion tag: "[intrigued]" normalises to "intrigued", so a cue "in" or
    "In" lands on frame 4. Short cues ("it", "a", "A") hit earlier words. Check every cue with a script against the
    voice manifest before the stills: `python3 scripts/cuecheck.py <story>` (added 2026-12-02).
  - Grey, low-contrast stock photos read as murky under the warm grade; prefer bright, high-key shots.
  - Crop check: a landscape photo cover-cropped to 9:16 keeps only its centre column (a maid holding towels became
    a black shirt). Look at every photo at its crop in the 1-fps sheet, not at the original.
  - QA on photo videos: `qa.py`'s edge-text check counts dark photo detail at the frame edge (tree trunks) as text;
    it flagged 1,095 frames, all false. Captions sit on plates, so confirm on the contact sheet and move on.

- **2026-12-02. #11 Chanel No 5 and #12 Behind the Nose, Episode 1: Jeremy Fragrance.**
  - Built on the performing pattern: a hugely popular bottle + a data-backed surprise + stacked peaks, no
    mid-video comment prompt (rule 13), one topic ask at the end ("the oldest perfume on your shelf", "which creator
    should be episode two?").
  - No 5's best peaks came from the catalogue: of the 200 most-rated perfumes it is the only one born before 1984
    (63 years older than the next); aldehydes were in 3.5% of 1910s perfumes, 34% of the 1960s', 1.8% now.
  - Research killed famous "facts": Monroe's "five drops" (no primary source), "5 May 1921" (lore), "the bottle is in
    MoMA's collection" (the 1959 show exhibited the box), "one bottle every 30 seconds" (an unsourced estimate),
    aldehydes "first" in No 5 (Quelques Fleurs, 1912) and the overdose accident (legend). None is said.
  - Creator episodes: stay on the fragrance career; check recent coverage first. Jeremy Fragrance's press since late
    2023 is political and since 2025 about his wellbeing, so the episode stops at 2023 and his religious bio line is
    left out. Use only his own account's clips, no other faces, no beach / speedo clips, no fan edits.
  - Two renders started in the same second collide in the webpack bundle cache ("unsettled top-level await", exit
    13): start the second render a minute after the first.

- **2026-12-02. Performance feedback (owner).** What did really well: the Aventus video ("the structure + the
  popularity of the fragrance"), the sugar-era video (opens on Invictus, vanilla taking over), the Baccarat Rouge 540
  video. Pattern: a hugely popular bottle, a surprising data-backed story, stacked peaks. What hurt: "a huge drop off
  rate at the first 'comment…' because people think the video is over" -> rule 13 now forbids mid-video comment
  prompts (the 2026-12-01 guidance allowing them is withdrawn).

- **2026-12-01. Owner: "some of the text is practically outside the screen… fix it everywhere."**
  - Cause: big caption phrases are one nowrap line; hand-picked sizes let 62 phrases across 6 videos run wider than
    the caption box (the 1.16x snap-in pushed some off the frame).
  - Fix in the engine, not per video: `Lines` measures each big phrase (`fitSize`, glyph table from
    `scripts/measure_caps.cjs`) and shrinks it to 900 px. Nothing else in the scenes changes.
  - Re-rendered nose-blind, most-copied, NBDY and Baccarat (v3). Sugar-era and Velixir get the fix on their next
    render (their assets are not in this container).

- **2026-12-01. #9 Nose-blind (Sauvage) and #10 The most-copied perfume (Aventus).**
  - Owner, after approving #7-#8 ("These videos were great"): sound effects for numbers and counting must match the
    length of their animation "rather than just playing the whole sound bite" -> rule in section 8, `Sfx dur`
    (engine), applied to #7-#8's counters too. Comment prompts "depending on the video concept… and it doesn't have to
    be only at the very end… before hooking them back in straight away" -> rule 13. One hook "a bit diabolical,
    judging a specific choice of fragrance" -> rule 1 (roast the habit, not the perfume).
  - Both built on the modern arc with a mid-video comment prompt + instant rehook, and topic end prompts
    ("your signature scent", "the twin you think smells closest").
  - #10 answers #8's cliffhanger: the frosted #1 of the same `RankBars` sharpens into Aventus (series continuity).
  - Research corrections: the coffee-bean study is in Perceptual and Motor Skills (not Chemosensory Perception);
    "1 in 5 can't smell Ambroxan" has no source (the gene study says carriers find it less pleasant); Creed is
    L'Oréal's since March 2026 and Kering's EUR 3.5bn was reported, not disclosed.
  - Catalogue peaks again beat press: Sauvage is the most-rated men's perfume (34,238); Club de Nuit Intense Man
    has more ratings than Aventus (29,183 vs 28,444); a new Aventus twin every year since 2013.
  - Voice: "known twins" was heard as "gnome twins" (rephrased); "base, Ambroxan" blended into "base and Broxan"
    (give the name its own sentence).
  - Bottles: a name a stills pass can't load kills the render (`77861` had no cutout); keep a story's bottle list to
    ids that `cutout.py` produced. Check a substitute's twin target before using it.
  - Phone scrolls: the last stop must be ≤ page height − ~925 css px, or the phone shows black below the page.
  - Caption sizes: superseded the same day by the automatic fit (below).
  - The v1 contact sheets found empty stages again (a scene waiting 1-3 s for its first cue, a phone sliding in black
    before its clip starts). Every scene has an object on stage from its first frame (the previous hero, the bottle the
    next set piece replaces); a `PhoneMock` clip starts when the phone starts moving (`at` = its slide-in).

- **2026-11-30. #7 NBDY and #8 Baccarat Rouge 540, the first two on the modern story arc** (rules 11-12).
  - Owner feedback in their words: the Velixir video "didn't perform well because the hook at the very beginning
    wasn't fragrance-related… it was like an old date and something happened related to Indonesia… so it didn't
    capture the fragrance community. The video that started with talking about Invictus and put the perfume right
    then and there in the face of everyone, and then the story progressed, did much better." Then the arc: "It
    doesn't start at zero. It starts at 70 out of 100… peak, release, peak, release, all the way to the end."
  - Both open on the product from frame 0 (a bottle, the foam case) and stack peaks every 5-10s.
  - Research corrected the brief: the "smells like money" quote has no source ("smell rich" does); LVMH, not Estée
    Lauder, owns MFK. NBDY's Beautyworld Dubai results have no source, so presence only is said; ask the owner for
    proof before claiming more.
  - The catalogue gave the best peak: BR540 has 54 known twins, second only to Aventus (82). The answer stays off
    screen as a comment hook and becomes NUMBERS-07.
  - NBDY isn't in the catalogue yet (review queue), so the app beat used the pyramid builder on its real notes.
  - `useCue` start-matching again: 'B' matched "brand", 'On' matched "one", 'It' matched "it" and 'The' matched
    "the". Cue single letters and short words with `nth`, or on a longer word.
  - Bottle rows: NBDY cutouts are wide (aspect ~0.7); 6 in a row need h ≤ 230.
  - `cutout.py` now merges `cuts.json` instead of rewriting it (a fresh container only has the current story's PNGs).
  - QA: every blink flag (keyword snaps, FlipDate, counters, block drops) was expected motion. The 1-fps sheet found
    what QA can't: an almost empty stage while a set piece waited for its cue (`KintsugiBowl` `show`), and a
    counter sitting at "0" before it ran (fade numbers in as they start counting).

- **2026-11-30. Playbook consolidated** (this file). The series system (`SERIES.md`, `SeriesCard`) and the idea bank
  with a posting schedule were added. Close the loop after every video (section 2, step 10).
- **2026-11-30. #6 Velixir v2 approved by the owner.**
  - v1 broke what are now rules 1, 2, 4, 6, 7, 9 and 11: gods, "is it hype?", reviews, code-drawn bottles, a
    text-only rehook, source lines, no app CTA. v2 was rebuilt.
  - v2 arc: Manhattan for Run (1667) → nutmeg → 90% of the world's patchouli → bottles signed elsewhere → two brothers
    in Jakarta → launch day → 200k bottles / 172 stores → creators worldwide → the route reversed → display wall +
    friends → "Comment the word Velixir".
  - New pieces: `LightGlobe`, `CountryMap`, `showcase.tsx`, `capture_velixir.cjs`, real UI crops.
  - The friends leaderboard shows product names; walls don't.
  - Re-take loop (render → Whisper → check) fixed misheard brand names.
- **2026-11-30. Velixir v1 lessons that still apply:**
  - `useCue` matches word starts (`'The'` matches "Their"; `'in'` matches "Indonesian"). Cue on a distinctive word
    or use `nth`.
  - The blur dissolve dipped to grey until the outgoing scene was made opaque over a sand backdrop.
  - Bottles dropped from high up crossed the captions.
  - The first queue read as blobs until figures got clothes, heads and legs.
- **2026-11-29. #5 "The sugar era" approved.** It was the first video in the studio look.
  - rembg clipped a gold bottle (flood-fill fix).
  - Use fimgs `o.` photos for heroes.
  - "Name? Vanilla." was heard as "elixirs?"; use a colon.
- **2026-11-29. Competitor study** (`video/research/explainer-style-study.md`): skeleton, pacing, the
  curious-storyteller voice. Comments come from topics people argue about, not from "comment below".
- **2026-11-29. 1.2x is the house pace** (atempo on the voice; rubberband on the mix was rejected). Asher is the
  narrator. No music, for good.
- **2026-11-29. Bujairami feedback:**
  - IPA fixed a name the v3 model read inconsistently.
  - Sounds now land with their motion.
  - Static scenes were rebuilt with 3D and metaphors.
  - The slashed zero is gone (no Geist Mono).
- **2026-11-28. Voice first; `useCue`; flicker fixes:**
  - concurrency 1
  - real-speed scrolls
  - no panning during scrolls
  - `qa.py`
  - numbers through `spoken.ts`
  - -14 LUFS master
  - near-silent effects rejected
  - on-screen numbers match the app
