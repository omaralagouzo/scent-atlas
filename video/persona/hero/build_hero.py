"""Build the Atlas Hero: a rigged 3D character file (GLB) for the video engine.

Runs in headless Blender (the `bpy` pip wheel) with MPFB, the MakeHuman add-on, whose body, targets, rigs and weights
are CC0. See video/persona/hero/README.md for the one-time setup.

    python3 -I video/persona/hero/build_hero.py [--preview]

Steps:
1. MPFB human with hero macros (male, max muscle, idealised proportions), plus the Mixamo-named rig with fingers.
2. Bake the shape keys and delete the helper geometry (eyeballs, teeth, tongue, hair, clothing helpers).
3. Make the mask: delete the ears, fill the eye and mouth holes, then pull the head onto a smooth egg (the face is the
   logo, so it has no features) and let that blend out down the neck.
4. Smooth the details the suit hides (nipples, navel, nails, toes).
5. Paint the suit: vertex colour COLOR_0 = 1 where the ember of the mask reaches (head, neck, top of the shoulders),
   fading to 0 (white) over the chest. Measured with the arms down, so the arms stay white.
6. Export video/public/persona/hero.glb plus hero.json (the face centre and size for the logo shader, and the bone
   names).
"""
import json
import math
import os
import sys

sys.path.insert(0, os.environ.get('BPY_PATH', '/tmp/claude-0/pybpy'))
import bpy  # noqa: E402  (bpy first: it puts addon_utils and bmesh on the path)
import addon_utils  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(ROOT, '..', '..', 'public', 'persona'))
PREVIEW = '--preview' in sys.argv

addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService  # noqa: E402

MACROS = {'gender': 1.0, 'age': 0.5, 'muscle': 1.0, 'weight': 0.68, 'proportions': 1.0, 'height': 0.8,
          'cupsize': 0.5, 'firmness': 0.5, 'race': {'asian': 0.33, 'caucasian': 0.34, 'african': 0.33}}
# the drawing's hero build on top of the macros: V-taper, broad shoulders, big chest, lats and arms
HERO_TARGETS = {
    'torso-vshape-incr': 0.9, 'measure-shoulder-dist-incr': 0.7, 'torso-muscle-pectoral-incr': 0.6,
    'torso-muscle-dorsi-incr': 0.7, 'measure-waist-circ-decr': 0.35, 'measure-neck-circ-incr': 0.6,
    'l-upperarm-shoulder-muscle-incr': 0.7, 'r-upperarm-shoulder-muscle-incr': 0.7,
    'l-upperarm-muscle-incr': 0.6, 'r-upperarm-muscle-incr': 0.6, 'l-lowerarm-muscle-incr': 0.4,
    'r-lowerarm-muscle-incr': 0.4, 'l-upperleg-muscle-incr': 0.4, 'r-upperleg-muscle-incr': 0.4,
}
HEAD_CUT = 0.5   # MakeHuman verts this much (or more) on the head bone are replaced by the mask


def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def group_weights(obj, name):
    gi = obj.vertex_groups[name].index
    out = {}
    for v in obj.data.vertices:
        for g in v.groups:
            if g.group == gi and g.weight > 0:
                out[v.index] = g.weight
    return out


# ------------------------------------------------------------------------------------------------ 1. human + rig
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
body = HumanService.create_human(macro_detail_dict=MACROS)
from bl_ext.user_default.mpfb.services.targetservice import TargetService  # noqa: E402
for name, w in HERO_TARGETS.items():
    TargetService.load_target(body, TargetService.target_full_path(name), weight=w, name=name)
rig = HumanService.add_builtin_rig(body, 'mixamo')
body.name, rig.name = 'AtlasHero', 'AtlasHeroRig'

# ------------------------------------------------------------------------------------------------ 2. bake + strip helpers
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active = body
body.select_set(True)
bpy.ops.object.shape_key_remove(all=True, apply_mix=True)
for m in list(body.modifiers):
    if m.type == 'MASK':
        body.modifiers.remove(m)

mesh = body.data
head_w = group_weights(body, 'mixamorig:Head')
head_pts = [mesh.vertices[i].co.copy() for i, w in head_w.items() if w > 0.6 and i in set(group_weights(body, 'body'))]
lo = Vector((min(p.x for p in head_pts), min(p.y for p in head_pts), min(p.z for p in head_pts)))
hi = Vector((max(p.x for p in head_pts), max(p.y for p in head_pts), max(p.z for p in head_pts)))
size = hi - lo

# drop helpers, and the whole MakeHuman head (the mask replaces it); the neck stays and runs up inside the mask
keep = set(group_weights(body, 'body'))
bm = bmesh.new()
bm.from_mesh(mesh)
bm.verts.ensure_lookup_table()
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in keep or head_w.get(v.index, 0) > HEAD_CUT], context='VERTS')
bm.to_mesh(mesh)
bm.free()

# ------------------------------------------------------------------------------------------------ 3. the mask head
# An egg, sized from MakeHuman's skull without the ears: round dome, the jaw and chin narrowing, the face a little flatter
# than the back. One closed quad-sphere surface, skinned 100% to the head bone.
C = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2 + size.y * 0.03, lo.z + size.z * 0.55))
AX, AY, AZ_UP, AZ_DN = size.x * 0.40, size.y * 0.47, size.z * 0.47, size.z * 0.58


def egg_radius(d):
    """Distance from C to the mask surface along unit direction d."""
    az = AZ_UP if d.z >= 0 else AZ_DN
    jaw = 1.0 if d.z >= 0 else 1.0 - 0.30 * (-d.z) ** 1.4     # jaw and chin narrow
    ay = AY * (0.93 if d.y < 0 else 1.0)                         # face (-Y) slightly flatter than the back
    if d.z < 0 and d.y > 0:
        ay *= 1.0 - 0.35 * (-d.z) * d.y                          # under the skull at the back: tuck into the nape
    return 1.0 / math.sqrt((d.x / (AX * jaw)) ** 2 + (d.y / ay) ** 2 + (d.z / az) ** 2)


bm = bmesh.new()
bmesh.ops.create_cube(bm, size=2.0)
bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=14, use_grid_fill=True)
for v in bm.verts:
    dn = v.co.normalized()
    v.co = C + dn * egg_radius(dn)
for _ in range(2):
    bmesh.ops.smooth_vert(bm, verts=bm.verts[:], factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
head_mesh = bpy.data.meshes.new('Mask')
bm.to_mesh(head_mesh)
bm.free()
head_obj = bpy.data.objects.new('Mask', head_mesh)
bpy.context.scene.collection.objects.link(head_obj)
head_obj.vertex_groups.new(name='mixamorig:Head').add(list(range(len(head_mesh.vertices))), 1.0, 'REPLACE')
bpy.ops.object.select_all(action='DESELECT')
head_obj.select_set(True)
body.select_set(True)
bpy.context.view_layer.objects.active = body
bpy.ops.object.join()
mesh = body.data
head_w = group_weights(body, 'mixamorig:Head')
chin_z = C.z - AZ_DN

# tuck the top of the neck inside the mask: neck verts above the chin that poke out of the egg are pulled in radially,
# fading out just under the chin, so the mask's jaw sits over the neck like the drawing
egg_ids = {i for i, w in head_w.items() if w >= 0.999}
for v in mesh.vertices:
    if v.index in egg_ids:
        continue
    k = smoothstep(chin_z - 0.035, chin_z + 0.03, v.co.z)
    if k <= 0:
        continue
    d = v.co - C
    dn = d.normalized()
    r = egg_radius(dn) * 0.9
    if d.length > r:
        v.co = v.co.lerp(C + dn * r, k)

# ------------------------------------------------------------------------------------------------ 4. suit smoothing
detail = set()
for g in ('nipple', 'nippleTip', 'fingernails', 'toenails', 'lips'):
    if g in body.vertex_groups:
        detail |= set(group_weights(body, g))
bm = bmesh.new()
bm.from_mesh(mesh)
bm.verts.ensure_lookup_table()
dv = [bm.verts[i] for i in detail if i < len(bm.verts)]
grow = set(dv)
for v in dv:
    for e in v.link_edges:
        grow.add(e.other_vert(v))
for _ in range(8):
    bmesh.ops.smooth_vert(bm, verts=list(grow), factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
bm.to_mesh(mesh)
bm.free()

# ------------------------------------------------------------------------------------------------ 5. ember gradient (arms down)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='POSE')
for side, sgn in (('Left', 1), ('Right', -1)):
    pb = rig.pose.bones[f'mixamorig:{side}Arm']
    pb.rotation_mode = 'XYZ'
for side in ('Left', 'Right'):
    # rotate each upper arm down about the world Y axis until it hangs ~15 degrees off the body
    pb = rig.pose.bones[f'mixamorig:{side}Arm']
    arm_dir = (pb.tail - pb.head).normalized()
    want = Vector((0.26 if side == 'Left' else -0.26, 0, -0.97)).normalized()
    q = arm_dir.rotation_difference(want)
    bone_mat = (rig.matrix_world @ pb.bone.matrix_local).to_3x3()
    local_q = (bone_mat.inverted() @ q.to_matrix() @ bone_mat).to_quaternion()
    pb.rotation_mode = 'QUATERNION'
    pb.rotation_quaternion = local_q
bpy.ops.object.mode_set(mode='OBJECT')
dg = bpy.context.evaluated_depsgraph_get()
posed = body.evaluated_get(dg).to_mesh()
posed_z = [(body.matrix_world @ v.co).z for v in posed.vertices]
body.evaluated_get(dg).to_mesh_clear()
for pb in rig.pose.bones:
    pb.rotation_quaternion = (1, 0, 0, 0)
    pb.rotation_euler = (0, 0, 0)

shoulder_l = rig.matrix_world @ rig.data.bones['mixamorig:LeftArm'].head_local
neck_base = rig.matrix_world @ rig.data.bones['mixamorig:Neck'].head_local
z_top = neck_base.z - 0.015          # fully ember above here
z_bot = shoulder_l.z - 0.10           # fully white below here (upper chest)
col = mesh.color_attributes.new('Ember', 'FLOAT_COLOR', 'POINT')
for i, z in enumerate(posed_z):
    e = smoothstep(z_bot, z_top, z)
    col.data[i].color = (e, e, e, 1.0)
mesh.color_attributes.active_color = col

for p in mesh.polygons:
    p.use_smooth = True

# ------------------------------------------------------------------------------------------------ 6. materials + export
mat = bpy.data.materials.new('Suit')
mat.use_nodes = True
body.data.materials.clear()
body.data.materials.append(mat)

os.makedirs(OUT, exist_ok=True)
head_rest = rig.matrix_world @ rig.data.bones['mixamorig:Head'].head_local
front_y = min(v.co.y for v in mesh.vertices if head_w.get(v.index, 0) > 0.6)


def to_gltf(p):  # Blender Z-up (front = -Y)  ->  glTF Y-up (front = +Z)
    return [round(p.x, 5), round(p.z, 5), round(-p.y, 5)]


meta = {
    'units': 'metres, glTF axes (Y up, the character faces +Z)',
    'height': round(max(v.co.z for v in mesh.vertices), 4),
    'face': {'centre': to_gltf(Vector((C.x, front_y, C.z - size.z * 0.02))), 'width': round(AX * 2, 4),
             'height': round((AZ_UP + AZ_DN), 4), 'egg_centre': to_gltf(C)},
    'head_bone_rest': to_gltf(head_rest),
    'bones': [b.name for b in rig.data.bones],
    'macros': MACROS,
}
with open(os.path.join(OUT, 'hero.json'), 'w') as f:
    json.dump(meta, f, indent=1)

bpy.ops.object.select_all(action='DESELECT')
body.select_set(True)
rig.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'hero.glb'), export_format='GLB', use_selection=True,
                          export_skins=True, export_animations=False, export_morph=False,
                          export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_yup=True,
                          export_apply=False, export_materials='PLACEHOLDER')
print('wrote', os.path.join(OUT, 'hero.glb'), 'verts', len(mesh.vertices))

# ------------------------------------------------------------------------------------------------ optional quick look
if PREVIEW:
    scn = bpy.context.scene
    scn.render.engine = 'CYCLES'
    scn.cycles.samples = 24
    scn.cycles.device = 'CPU'
    scn.view_settings.view_transform = 'Standard'
    scn.view_settings.exposure = 1.2
    scn.render.resolution_x, scn.render.resolution_y = 720, 1080
    nodes = mat.node_tree.nodes
    bsdf = nodes['Principled BSDF']
    attr = nodes.new('ShaderNodeVertexColor')
    attr.layer_name = 'Ember'
    mix = nodes.new('ShaderNodeMix')
    mix.data_type = 'RGBA'
    mix.inputs[6].default_value = (0.92, 0.92, 0.93, 1)
    mix.inputs[7].default_value = (0.93, 0.33, 0.07, 1)
    mat.node_tree.links.new(attr.outputs['Color'], mix.inputs['Factor'])
    mat.node_tree.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.55
    top = max(v.co.z for v in mesh.vertices)
    for name, loc, rot in (('front', (0.9, -3.6, top * 0.55), (math.radians(88), 0, math.radians(14))),
                           ('head', (0.3, -1.2, top * 0.90), (math.radians(90), 0, math.radians(14))),
                           ('side', (-3.7, -0.6, top * 0.55), (math.radians(88), 0, math.radians(-80)))):
        cam_data = bpy.data.cameras.new(name)
        cam = bpy.data.objects.new(name, cam_data)
        scn.collection.objects.link(cam)
        cam.location, cam.rotation_euler = loc, rot
        cam_data.lens = 85 if name == 'head' else 50
        scn.camera = cam
        if not bpy.data.lights:
            for lname, lloc, energy in (('key', (-2, -3, 3), 2500), ('rim', (2, 2.5, 3), 1800), ('fill', (3, -2, 1.5), 900)):
                ld = bpy.data.lights.new(lname, 'AREA')
                ld.energy, ld.size = energy, 2.5
                lo_ = bpy.data.objects.new(lname, ld)
                scn.collection.objects.link(lo_)
                lo_.location = lloc
                lo_.rotation_euler = (Vector((0, 0, top * 0.6)) - Vector(lloc)).to_track_quat('-Z', 'Y').to_euler()
            scn.world = bpy.data.worlds.new('w')
            scn.world.use_nodes = True
            scn.world.node_tree.nodes['Background'].inputs[0].default_value = (0.25, 0.22, 0.2, 1)
        scn.render.filepath = os.path.join(os.environ.get('PREVIEW_DIR', '/tmp'), f'hero_{name}.png')
        bpy.ops.render.render(write_still=True)
        print('preview', scn.render.filepath)
