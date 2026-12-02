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
