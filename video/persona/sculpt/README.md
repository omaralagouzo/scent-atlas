# The Atlas Hero, sculpted (2026-12-02)

The self-built MakeHuman body (`../hero/`) could not reach the owner's reference: its "definition" was lines drawn on a
smooth body. The owner approved making a properly sculpted body with image-to-3D (Higgsfield credits).

1. `turnaround-v1.png`, `turnaround-v2.png`: front / left / back / right turnarounds made with GPT Image 2.6 from the
   owner's reference image and character sheet, in an A-pose with open hands (rig-friendly). v2 enlarges the head to
   the reference's proportion (shoulders about 2.6-3 head widths). The owner approves one before any 3D spend.
2. Next: multi-view image-to-3D (Hunyuan3D v3, Tripo H3.1, Meshy 7), keep the best; then clean, retopologise, bake the
   sculpted detail to normal and occlusion maps, and transfer the existing rig and weights so the gestures, hand lab and
   desk collision keep working.

## Results (2026-12-02)

- The owner chose `turnaround-v1.png` (the realistic proportions). The wrist bands it has are to be smoothed in 3D (a 2D
  retouch can't remove them cleanly). The four views (`view-front/left/back/right.png`) went to:
  - **A, Hunyuan3D v3** (500k faces, geometry only, 7 credits): clean, stylised anatomy, closest to the turnaround.
    Kept as `sculpt-A-hunyuan.glb`.
  - **B, Tripo H3.1 multi-view** (2M faces, detailed geometry, 12 credits): sharper anatomical detail. The file is
    56 MB, so it isn't committed; regenerate it from the views if it's needed.
- `preview_glb.py` renders a clay sheet (front, three-quarter, side, back) of any GLB.

## Rigging (rig_sculpt.py), 2026-12-02

`python3 -I video/persona/sculpt/rig_sculpt.py` writes `video/public/persona/hero.glb` + `hero.json`, the file the engine
loads. It replaces `../hero/build_hero.py`, which built the self-made MakeHuman body and is kept for reference.

1. A MakeHuman body with the Mixamo-named rig and full fingers. Its arms are posed into the sculpt's A-pose (two-bone
   IK to the sculpt's wrists), and that pose becomes the rest pose.
2. Registration: MakeHuman's skin is pulled onto the sculpt in 24 smoothed steps, ending 0.1 mm away. Joint helpers
   follow the nearest skin.
3. The skeleton is moved by the same displacement field. All new positions are computed first and then assigned,
   because moving a tail drags a connected child's head. Knuckles follow their own finger; body joints average the
   skin around them. Refitting from MakeHuman's joint markers put the first finger joints 20 cm off, so it isn't used.
4. The sculpt is reduced to 160k faces (80k vertices) and cleaned up:
   - the face, inside an ellipse round the nose, is smoothed into the mask, leaving a soft nose bump
   - the nipples are smoothed away (spots found from MakeHuman's nipple group, refined to the sculpt's most
     protruding bump, then checked on a rest-pose grid render)
   - the wrist bands are smoothed away
5. Weights are copied from MakeHuman's registered skin. Hand vertices are then re-weighted from geometry: Gaussian
   falloff by distance to each finger bone, so neighbouring fingers don't drag each other.
6. COLOR_0: R = ember, G = glove share (no cuff line in the matte style), B/A = no drawn lines. `_AO` = the sculpt's
   own crease shade.

Engine side (`src/engine/hero/`):
- `HeroStyle` 'matte' (default, the owner's choice) uses a soft MeshStandardMaterial with no outline and no halftone;
  'comic' keeps the earlier look.
- `HERO_HEIGHT` = 1.82 m and `SEAT.hipY` = 0.55 are calibrated with `compare.py`.
- Wrist twist is shared between forearm and hand (`shareTwist`), so the wrist never wrings.
- The hand lab cameras are pulled back to show the whole upper body.

Debug tools:
- `preview_glb.py`: a clay turnaround of any GLB
- `align_check.py`: the sculpt vs MakeHuman before registration
- the `hero-deskside` composition: a side view of the hands on the desk, with the skeleton drawn (`bones` prop)

Still to do: the resting-hands pose on the desk (the fingers drape down), small creases in a full fist, final
calibration against the reference, and the gesture take.

## v5 (2026-12-03): owner's notes "neck too long, definition too high, finish not smooth, no pieces sticking out"

- **Softer definition:** a stable band filter (implicit smoothing, `(I + tL)y = x`, solved with CG) splits the surface
  into scales. The muscle-separation band (`band_small` 150 to `band_large` 3000, about 5 to 25 cm) is kept at
  `detail` 0.3 on the body, more on the hands and head. Large forms and the body's size are untouched. Don't use many
  Taubin passes: high counts amplify mid frequencies and fold the surface into shards (tried, broke).
- **Shorter neck:** the visible neck (collarbones to skull base) is compressed to `neck` 0.78. The move is continuous
  in height and radius, so the nape comes down with the head and nothing shears. Bones move with the same function.
- **V chin:** the lower face narrows towards the chin (`v_chin` 0.42). The front of the jaw narrows most; the head
  stays full width at the ears.
- **Face to mask:** a larger, softer ellipse covering the brow, eye sockets and cheeks (400 passes).
- **Clean surface:**
  - 240k faces (finer than before)
  - only the largest connected piece is kept
  - duplicate vertices are merged
  - a wider, feathered wrist zone
  - smoothing-strength transitions are gradual (an abrupt step leaves a ledge)
  - a final spike pass: any vertex further than 0.45 edge lengths off its neighbours' mean, plus its ring, is pulled
    back until none are left
- **Skin weights** are smoothed over the surface (6 passes, top 4 kept) so shoulders and armpits bend without creases.
- A thin line at the wrists that shows in Blender's clay preview is not geometry (measured offsets under 0.01 mm) and
  doesn't show in the engine.

## v6 (2026-12-03): the sculpt as sculpted, rendered in Blender

The owner: "the initial 3D sculpt was great, the problem is how bad the 3D render of the final product is".

- **No more body reshaping.** In `rig_sculpt.py`: `detail` 1.0, `neck` 1.0, `v_chin` 0.0, spike threshold 0.9 (only real
  spikes, 7 of them). The shoulder hacks in `rig.ts` are off (`PROTRACT`, `SETTLE` = 0); they steepened the traps on
  this body.
- **Kept, targeted:**
  - `traps` 0.35: a smooth field lowers the traps' height above the shoulder joints (owner: "too large and too steep")
  - the face is band-filtered into a mask (`face_detail` 0.05, inside an ellipse at the front of the head)
  - the logo is placed from the sculpt's own nose tip, measured before smoothing
- **Rendered in Blender Cycles, not the browser** (`render_hero.py`):
  - `scripts/hero_pose.ts` runs the engine's pose solver in Node (`HeroRig` style 'none') and writes each bone's world
    matrix, at rest and per frame
  - Blender places the glTF in the same world and applies each bone's world-space change from rest, parents first
  - the plate camera, a holdout desk with a shadow catcher on top, a soft key, a fill, amber rims and warm bounce
  - the logo is projected from rest-pose positions (as the engine's shader does), with the ember fade from COLOR_0
  - about 2 min per 1080x1920 frame at 48 samples on the cloud CPU
- **Resting hands:** the wrists sit 5 cm over the desk, with a slight curl (they were dipping into the desk and reading
  as claws).
- **Open:** the head and chin read long, with a muzzle, against the reference's egg mask with a V chin; the lower pecs
  are square where the reference's are rounded; the neck shows the sculpt's neck-muscle ridges.
