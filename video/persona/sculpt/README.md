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
