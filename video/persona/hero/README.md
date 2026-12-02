# The Atlas Hero: our own 3D character, animated in code

> **2026-12-02: the body is now the sculpt** (`../sculpt/`, rigged by `../sculpt/rig_sculpt.py`), shaded soft matte.
> `build_hero.py` below built the earlier self-made body and is kept for reference. Read `../sculpt/README.md` first.

The page's persona: a masked hero whose face is the Scent Atlas logo. The owner reviews; the hero performs. He is a
rigged 3D model, posed and animated by the video engine frame by frame, drawn comic style, over the owner's backdrop
plate. No video-generation models are involved: each video costs only the ElevenLabs voice, and the logo on the mask
is the same in every frame.

## The owner's decisions (2026-12-02, do not re-litigate)

- He is our own 3D character, with **no filming and no motion capture**. Movement and gestures are written as
  keyframes.
- **Comic style, not 3D-animated and not photoreal.** He has flat cel bands, an ink outline, halftone texture and
  print grain.
- **The backdrop is the owner's image** (`public/persona/backdrops/amber-desk.png`), not a 3D room. He is composited
  into it; the procedural 3D room in `stage.tsx` is only a fallback.
- **The proportions follow the owner's reference image** (`persona/reference/hero-at-desk.png`) and the character
  sheet's side view:
  - a tall skull with ears
  - a jaw tapering to a broad chin, and a short neck column
  - traps sloping into round shoulders
  - the orange fading out at the collarbones
- **The fingers must bend like a human's.** Check every hand change in the hand lab (below).

## Files

| Path | What |
| --- | --- |
| `persona/reference/` | The owner's character sheet, front and three-quarter crops, the reference image and its silhouette |
| `persona/hero/setup.sh` | One-time setup: headless Blender (`bpy` 5.3) + MPFB (MakeHuman, CC0), pinned |
| `persona/hero/build_hero.py` | Builds `public/persona/hero.glb` + `hero.json` (about 10 s) |
| `persona/hero/params.json` | All proportions, including the traced head outlines. Edit this, rebuild, and compare. |
| `persona/hero/compare.py` | Silhouette check against the reference: landmarks, overlap and an overlay image |
| `src/engine/hero/rig.ts` | Loads the GLB; the comic suit shader (cel bands, ember fade, logo and nostrils, glove cuff, halftone, grain), the ink outline, and the pose solver (FK, two-bone IK, hand orientation, fingers, thumb) |
| `src/engine/hero/poses.ts` | The seat and desk, the hand library, the performance timeline, and procedural life (breathing, head drift, talking beats, blinks) |
| `src/engine/hero/stage.tsx` | `HeroStage`: the plate, the matched camera (`SHOTS.plate`), lights, and an invisible desk that hides him below its edge and catches the hand shadows |
| `src/stories/hero-test/` | `hero-test` (the gesture take on the plate), `hero-ref` (the reference pose on the plate), `hero-matte` (on magenta, for `compare.py`) |
| `src/stories/hand-lab/` | `hand-lab-front` / `-side` / `-q34`: the right hand in 8 poses from 3 angles |

## How the body is built (build_hero.py)

1. **Body.** An MPFB human (male, max muscle, idealised proportions) with targets from `params.json`. The rig is the
   Mixamo-named skeleton with full fingers.
2. **Mask head**, lofted from hand-traced outlines (`params.json > head_trace`):
   - the front outline from the owner's reference
   - the side profile from the sheet's third figure: skull, forehead, brow, jaw line, skull base

   One ring per height, with a skull-like cross-section, ears from both drawings and a soft nose bump.
   `--head-check` draws the mesh's front and side silhouettes over the traced lines.
3. **Neck.** MakeHuman's neck is removed and replaced by a tube that leans forward from the shoulders into the skull.
4. **Traps.** A slope line from just under the chin runs down and out at the reference's angle, then curves down over
   the deltoids. It applies to the torso only, weighted by arm influence. Shoulder tops rise or fall to meet it, and
   the hole where the neck was is capped.
5. **Subdivision:** one Catmull-Clark level, about 57k vertices. It gives smooth cel-band edges and enough detail for
   the ink lines. The neck cap is subdivided to match the rest of the body.
6. **Vertex colour `COLOR_0`:**
   - R = ember amount, measured with the arms down, ending at the collarbones
   - G = glove, the share of hand versus forearm weight; the cuff line is drawn at 0.5, at the wrist
   - B and A = the comic definition lines: a signed distance to the nearest line (the line is the 0.5 crossing, so
     it stays continuous between vertices), plus a strength that fades each line at its ends. The lines are the
     collarbones, the sternum, the lower pec borders, the deltoid's V over the biceps, and the two neck muscles from
     behind the ears to the notch at the base of the throat. `--ink-check` plots them by type, front view, on the
     rest pose. Tune them in `params.json > ink`.
7. **Attribute `_AO`:** a blurred cavity map (`params.json > crease`), giving soft painted-in shade in the folds.

`params.json` is read section by section: every key overrides the defaults. An earlier loader silently ignored new
sections, so check that a change actually shows up.

Rebuild and check:

```bash
bash video/persona/hero/setup.sh
```

```bash
python3 -I video/persona/hero/build_hero.py --preview --head-check --ink-check
```

```bash
cd video && node scripts/render.mjs hero-matte --stills 0 && python3 persona/hero/compare.py
```

Last result (2026-12-02):
- overlap with the reference silhouette: 0.92
- head width and height: within 2–3%
- head-to-shoulder ratio: 3.11 (reference 2.95)

The plate camera depends on the body's scale (`height / meta.height` in `rig.ts`). If the head or the height changes
a lot, re-run the compare and re-check `SHOTS.plate`.

## Animating him (a story)

```tsx
import { HeroStage } from '../../engine/hero/stage'
import type { Performance } from '../../engine/hero/poses'

const perf: Performance = {
  keys: [
    { at: 0, pose: { L: 'flat', R: 'flat' } },                     // hands resting on the desk
    { at: 30, pose: { R: 'explain', yaw: -0.08 }, blend: 14 },     // right hand up, head turns a little
    { at: 120, pose: { L: 'present', yaw: 0.45, turn: 0.12 }, blend: 18 },
  ],
  talk: [[24, 150]],   // frames where he speaks: head bobs and hand beats
  blinks: [90],        // extra blinks; automatic ones happen every 3-4 s
}
<HeroStage perf={perf} backdrop="persona/backdrops/amber-desk.png" />
```

**Hands** (`HANDS` in `poses.ts`): `flat`, `fistDesk`, `explain`, `palmUp` (shrug), `point`, `present`, `chin`,
`raisedFist`, or an explicit `HandPose`. Each is a wrist position, a finger direction, a palm direction, a curl and
`point`.

**Rules for writing a gesture:**
- He sits low, with shoulders about 1.0 m up and the chin about 1.1 m up. His reach is 0.58 m from the shoulder.
- With the 24° plate lens, keep the hands within ±0.25 m of the centre, and don't aim fingers straight at the lens,
  because they foreshorten into stubs.
- A still taken exactly on a key's frame shows the previous pose, since the blend starts there. Check stills a few
  frames after the key.

**Head pitch is absolute.** `pitch: 0` means the face looks straight at the lens, whatever the spine does.
`HEAD_LEVEL` (0.08) tips the face slightly down toward the plate camera, which sits below his head. Seen from
below, the long skull would read flat-topped and wide-jawed.

**The desk:** the rig knows the desk top (`rig.desk`). After each arm is solved:
1. If the knuckles are under the desk top, the hand is lifted and the arm solved again.
2. Any finger that still dips is straightened, end joints first.

Hands never go through the desk.

**Fingers:**
- They curl about `dir × palm`, which moves the fingertips toward the palm. This is checked in the hand lab.
- They also close together as they curl, because MakeHuman's rest hand is splayed.
- The thumb is aimed in the hand's own frame: alongside the fingers when open, across the fingers in a fist.

## Next

- **Voice:** the owner records the review, ElevenLabs speech-to-speech turns it into the brand voice, and the word
  timings drive the `talk` ranges and blink accents.
- **Bulkier arms and biceps,** to match the reference.
- **A bottle in hand.**
- **More plates** (the Lab look) and more shots.
