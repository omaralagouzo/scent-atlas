"""Step 1 of rigging the sculpt: how far apart are the sculpt and the MakeHuman body before registration?

    python3 -I video/persona/sculpt/align_check.py <sculpt.glb> <out.png>

Scales the sculpt to the MakeHuman body's height, poses MakeHuman's arms to the sculpt's arm angle, and draws both
silhouettes (front and side, orthographic): sculpt in orange, MakeHuman as a cyan outline.
"""
import math
import os
import sys

sys.path.insert(0, os.environ.get('BPY_PATH', '/tmp/claude-0/pybpy'))
import bpy  # noqa: E402
import addon_utils  # noqa: E402
from mathutils import Vector  # noqa: E402

addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService  # noqa: E402

src, out = sys.argv[-2], sys.argv[-1]
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)

# MakeHuman: male, muscular, mixamo rig
macros = {'gender': 1.0, 'age': 0.5, 'muscle': 1.0, 'weight': 0.6, 'proportions': 1.0, 'height': 0.7,
          'cupsize': 0.5, 'firmness': 0.5, 'race': {'asian': 0.33, 'caucasian': 0.34, 'african': 0.33}}
body = HumanService.create_human(macro_detail_dict=macros)
rig = HumanService.add_builtin_rig(body, 'mixamo')
bgi = body.vertex_groups['body'].index
body_ids = [v.index for v in body.data.vertices if any(g.group == bgi for g in v.groups)]

# the sculpt, scaled to the same height, feet on the floor, centred
bpy.ops.import_scene.gltf(filepath=src)
sc = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o != body][0]
bpy.ops.object.select_all(action='DESELECT')
sc.select_set(True)
bpy.context.view_layer.objects.active = sc
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
dg = bpy.context.evaluated_depsgraph_get()
bme = body.evaluated_get(dg).to_mesh()
bvs = [body.matrix_world @ bme.vertices[i].co for i in body_ids]
bh = max(v.z for v in bvs) - min(v.z for v in bvs)
svs = [v.co for v in sc.data.vertices]
lo = Vector((min(v.x for v in svs), min(v.y for v in svs), min(v.z for v in svs)))
hi = Vector((max(v.x for v in svs), max(v.y for v in svs), max(v.z for v in svs)))
s = bh / (hi.z - lo.z)
for v in sc.data.vertices:
    v.co = Vector(((v.co.x - (lo.x + hi.x) / 2) * s, (v.co.y - (lo.y + hi.y) / 2) * s, (v.co.z - lo.z) * s + min(b.z for b in bvs)))
print('body height', round(bh, 3), 'sculpt scale', round(s, 3))

# draw silhouettes: front (x,z) and side (y,z)
from PIL import Image, ImageDraw  # noqa: E402
W, H, K = 900, 1100, 480
img = Image.new('RGB', (W * 2, H), (25, 25, 28))
dr = ImageDraw.Draw(img)
zmax = max(b.z for b in bvs)
def P(x, z, off):
    return (off + W / 2 + x * K, 40 + (zmax - z) * K)
for poly in list(sc.data.polygons)[::3]:
    pts = [sc.data.vertices[i].co for i in poly.vertices]
    dr.polygon([P(p.x, p.z, 0) for p in pts], fill=(210, 110, 40))
    dr.polygon([P(p.y, p.z, W) for p in pts], fill=(210, 110, 40))
for v in bvs[::2]:
    dr.point(P(v.x, v.z, 0), fill=(0, 230, 255))
    dr.point(P(v.y, v.z, W), fill=(0, 230, 255))
img.save(out)
bones = {b.name.replace('mixamorig:', ''): rig.matrix_world @ b.head_local for b in rig.data.bones}
for k in ('Hips', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftArm', 'LeftForeArm', 'LeftHand', 'LeftHandMiddle1', 'Neck', 'Head'):
    print(k, tuple(round(c, 3) for c in bones[k]))
print('wrote', out)
