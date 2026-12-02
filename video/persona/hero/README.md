# The Atlas Hero: our own 3D character, animated in code

The page's persona: a masked hero whose face is the Scent Atlas logo. The owner reviews; the hero performs. He is a
rigged 3D model, posed and animated by the video engine frame by frame, so no video-generation models are involved:
each video costs only the ElevenLabs voice, and the logo on the mask is the same in every frame.

Decided 2026-12-02: no filming and no motion capture. Movement and gestures are written as keyframes. The look is
animated (stylised 3D), not photoreal.

## Files

| Path | What |
| --- | --- |
| `video/persona/reference/` | The owner's character sheet, plus front and three-quarter crops |
| `video/persona/hero/setup.sh` | One-time setup: headless Blender (`bpy` 5.3) + MPFB (MakeHuman, CC0), pinned |
| `video/persona/hero/build_hero.py` | Builds the character, writing `video/public/persona/hero.glb` + `hero.json` |
| `video/src/engine/hero/rig.ts` | Loads the GLB, the suit/mask shader (ember gradient, logo petals, blinks), the pose solver |
| `video/src/engine/hero/poses.ts` | The set (seat, desk), the hand library, the performance timeline, procedural life |
| `video/src/engine/hero/stage.tsx` | `HeroStage`: camera shots, lights, desk, backdrop plate or the procedural Atlas room |
| `video/src/stories/hero-test/` | The test bench: compositions `hero-test` (desk shot) and `hero-hands` (close on the hands) |

## The character (build_hero.py)

1. **Body.** MPFB human: male, max muscle, idealised proportions. Hero targets on top: V-taper, broad shoulders,
   chest, lats, arms. The rig is the Mixamo-named skeleton with full fingers, which means Mixamo-style animation
   libraries can drive it later.
2. **Mask.** The MakeHuman head is replaced by a smooth egg (dome, narrowing jaw, flatter face), skinned 100% to the
   head bone. The top of the neck is tucked inside it. There are no ears or facial features: the face is the logo.
3. **Suit.** Vertex colour `COLOR_0` holds the ember amount: 1 on the head, neck and the top of the shoulders, fading
   to white over the upper chest. It's measured with the arms down, so the arms stay white. Nipples, navel and nails
   are smoothed away.
4. **The logo** is not in the file. The shader draws it from the app's own wing paths (`WINGS` in
   `engine/components/brand.tsx`), projected from the front onto the rest-pose face. It's always exact, and it can
   animate: `uExpr.x` narrows the petals (a blink or squint) and `uExpr.y` makes them glow.

Rebuild after changing the build:

```bash
bash video/persona/hero/setup.sh
```

```bash
python3 -I video/persona/hero/build_hero.py --preview
```

`--preview` also renders Cycles stills (front, head, side) to `$PREVIEW_DIR`. The build takes about 10 s; the preview
about 90 s.

## Animating him (a story)

```tsx
import { HeroStage, SHOTS } from '../../engine/hero/stage'
import type { Performance } from '../../engine/hero/poses'

const perf: Performance = {
  keys: [
    { at: 0, pose: { L: 'flat', R: 'flat' } },                          // hands resting on the desk
    { at: 30, pose: { R: 'explain', yaw: -0.08 }, blend: 14 },          // right hand up, head turns a little
    { at: 120, pose: { L: 'present', yaw: 0.45, turn: 0.12 }, blend: 18 }, // presents the Atlas behind him
  ],
  talk: [[24, 150]],   // frames where he speaks: head bobs and hand beats
  blinks: [90],        // extra blinks; automatic ones happen every ~3-4 s
}
<HeroStage perf={perf} shot={SHOTS.desk} look="amber" backdrop="persona/backdrops/amber-desk.png" />
```

- **Hands** (`HANDS` in poses.ts): `flat`, `fistDesk`, `explain`, `palmUp`, `point`, `present`, `chin`, `raisedFist`.
  Each is a wrist position, a finger direction, a palm direction and a finger curl. The arm is solved backwards from
  the hand position (two-bone IK), so adding a gesture means adding one line.
- **Body and head** (radians): `lean`, `turn`, `tilt`, `yaw`, `pitch`, `roll`, `shrug`. Keys ease into each other
  over `blend` frames.
- **Shots**: `desk` (the creator shot, desk in the lower third), `medium` (chest up), `wide` (the room towers over
  him), and `hands` (for checking poses).
- **Background**: give `backdrop` a plate of the empty room (a generated image, same framing as the shot), or leave it
  out for the procedural Atlas: a cylindrical room, a shelf every 30 cm, bottles at real size (7-24 cm) in six shapes
  with mixed glass and caps, an LED strip with a halo under every level, haze towards the top, and a compass rose in
  the floor. `look="lab"` switches to white, cool light.

Render:

```bash
cd video && node scripts/render.mjs hero-test --stills 10,100,190
```

```bash
cd video && node scripts/render.mjs hero-test
```

A frame takes about 2 s on the cloud CPU (no GPU needed).

## Next

- **Voice:** the owner records the review, ElevenLabs speech-to-speech turns it into the brand voice, and the `talk`
  ranges (and later the head bobs and blink accents) come from the voice's word timings, which the engine already
  gets from `voiceover.mts`.
- **Bottles in hand:** a 3D bottle (or the catalogue photo as a card) parented to the hand bone, for a "holding it up"
  gesture.
- **Character polish:** boots (the feet are bare and hidden by the desk for now), glove cuffs, an optional ink
  outline to match the drawn sheet, a chair.
- **More of the room:** the wide and orbit shots, the ladder and the balcony rings, and the Lab look tuned.
