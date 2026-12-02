"""Clay preview of a generated sculpt: front, side, three-quarter and back, matte grey, soft studio light.

    python3 -I video/persona/sculpt/preview_glb.py <model.glb> <out.png>

Renders with Cycles on the CPU (about a minute). The model is scaled to 1.88 m and stood on the floor, facing -Y
(Blender's front) whichever way it was exported: the widest horizontal axis is taken as the shoulders.
"""
import math
import os
import sys

sys.path.insert(0, os.environ.get('BPY_PATH', '/tmp/claude-0/pybpy'))
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

src, out = sys.argv[-2], sys.argv[-1]
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
bpy.ops.import_scene.gltf(filepath=src)
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
if len(meshes) > 1:
    bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
vs = [ob.matrix_world @ v.co for v in ob.data.vertices]
lo = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
hi = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
size = hi - lo
print('bounds', tuple(round(c, 3) for c in size), 'verts', len(vs), 'faces', len(ob.data.polygons))
# height must be the largest dimension (Z up after the glTF import); scale to 1.88 m, feet on the floor, centred
s = 1.88 / size.z
ob.scale = (s, s, s)
ob.location = (-(lo.x + hi.x) / 2 * s, -(lo.y + hi.y) / 2 * s, -lo.z * s)
bpy.ops.object.transform_apply(location=True, scale=True)
if size.y > size.x:   # shoulders along Y: turn so they run along X
    ob.rotation_euler = (0, 0, math.pi / 2)
    bpy.ops.object.transform_apply(rotation=True)
for p in ob.data.polygons:
    p.use_smooth = True

mat = bpy.data.materials.new('clay')
mat.use_nodes = True
b = mat.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.72, 0.71, 0.7, 1)
b.inputs['Roughness'].default_value = 0.75
ob.data.materials.clear()
ob.data.materials.append(mat)

scn = bpy.context.scene
scn.render.engine = 'CYCLES'
scn.cycles.device = 'CPU'
scn.cycles.samples = 32
scn.cycles.use_denoising = True
scn.view_settings.view_transform = 'Standard'
scn.render.resolution_x, scn.render.resolution_y = 600, 1000
scn.world = bpy.data.worlds.new('w')
scn.world.use_nodes = True
scn.world.node_tree.nodes['Background'].inputs[0].default_value = (0.08, 0.08, 0.085, 1)
for name, loc, energy, size_ in (('key', (-2.5, -3.5, 3.2), 260, 2.0), ('fill', (3, -2.5, 1.6), 70, 3.0),
                                 ('rim', (1.5, 3, 3), 180, 2.0)):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.energy, ld.size = energy, size_
    lo_ = bpy.data.objects.new(name, ld)
    scn.collection.objects.link(lo_)
    lo_.location = loc
    lo_.rotation_euler = (Vector((0, 0, 1.1)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

cam_data = bpy.data.cameras.new('cam')
cam_data.type = 'ORTHO'
cam_data.ortho_scale = 2.15
cam = bpy.data.objects.new('cam', cam_data)
scn.collection.objects.link(cam)
scn.camera = cam
frames = []
for name, ang in (('front', 0), ('three-quarter', 35), ('side', 90), ('back', 180)):
    a = math.radians(ang)
    cam.location = (6 * math.sin(a), -6 * math.cos(a), 0.98)
    cam.rotation_euler = (math.radians(90), 0, a)
    path = out.replace('.png', f'-{name}.png')
    scn.render.filepath = path
    bpy.ops.render.render(write_still=True)
    frames.append(path)

from PIL import Image  # noqa: E402
ims = [Image.open(f) for f in frames]
sheet = Image.new('RGB', (600 * len(ims), 1000))
for i, im in enumerate(ims):
    sheet.paste(im.convert('RGB'), (600 * i, 0))
sheet.save(out)
for f in frames:
    os.remove(f)
print('wrote', out)
