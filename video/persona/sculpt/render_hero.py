"""Render the Atlas Hero in Blender (Cycles) from poses solved by the video engine, over the owner's backdrop plate.

    cd video && npx tsx scripts/hero_pose.ts hero-ref out/hero-render/pose-ref.json --frames 0-0
    python3 -I persona/sculpt/render_hero.py out/hero-render/pose-ref.json out/hero-render/ref [--samples 64] [--plate]

Writes one RGBA PNG per frame (<prefix>-0000.png, ...): the hero, with the desk's shadow, on a transparent background,
framed by the engine's plate camera (SHOTS.plate). --plate also writes <prefix>-0000-plate.jpg composited on the plate.

The engine places and poses him (scripts/hero_pose.ts writes each bone's world matrix, rest and posed, in the engine's
world: Y up, facing +Z). Here the imported glTF is placed in the same world, and each bone gets the same world-space
change from rest; Blender only renders.
"""
import json
import math
import os
import sys

sys.path.insert(0, os.environ.get('BPY_PATH', '/tmp/claude-0/pybpy'))
import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
VIDEO = os.path.normpath(os.path.join(HERE, '..', '..'))
_vals = {sys.argv[i + 1] for i, a in enumerate(sys.argv[:-1]) if a in ('--samples',)}
args = [a for a in sys.argv[1:] if not a.startswith('--') and a not in _vals and not a.endswith('render_hero.py')]
pose_path, prefix = args[0], args[1]
opt = lambda f, d: sys.argv[sys.argv.index(f) + 1] if f in sys.argv else d  # noqa: E731
SAMPLES = int(opt('--samples', 64))
PLATE = '--plate' in sys.argv
data = json.load(open(pose_path))
meta = json.load(open(os.path.join(VIDEO, 'public/persona/hero.json')))

SUIT, EMBER, INK = (0xF4, 0xF2, 0xEF), (0xF2, 0x6A, 0x1B), (0x2A, 0x13, 0x08)
CAM = {'pos': (0, 1.023, 2.6), 'look': (0, 1.023, 0), 'fov': 23.6}       # SHOTS.plate (engine world)
W, H = 1080, 1920


def lin(c):
    return tuple(((x / 255) ** 2.2) for x in c) + (1.0,)


def m4(a):
    """three.js Matrix4.toArray() (column-major) -> mathutils Matrix"""
    return Matrix([a[0:4], a[4:8], a[8:12], a[12:16]]).transposed()


C = Matrix.Rotation(math.pi / 2, 4, 'X')        # engine world (Y up) -> Blender world (Z up)
Ci = C.inverted()


def to_b(p):
    return (C @ Vector((p[0], p[1], p[2], 1.0))).xyz


for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
for img in list(bpy.data.images):
    bpy.data.images.remove(img)
bpy.ops.import_scene.gltf(filepath=os.path.join(VIDEO, 'public/persona/hero.glb'))
arm = [o for o in bpy.context.scene.objects if o.type == 'ARMATURE'][0]
body = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]

# ------------------------------------------------------------------------------------------------ the logo UVs (rest pose)
# the engine's shader: luv = (rest.x - cx) / w + 0.5, (rest.y - cy) / w + 0.5 in glTF model space, on the front of the
# face only. Blender's imported coords are C @ glTF, so glTF x = bx, y = bz, z = -by.
cx, cy, _cz = meta['face']['centre']
w = meta['face']['width']
y_min = cy - meta['face']['height'] * 0.75
me = body.data
M = body.matrix_world
uv = me.uv_layers.new(name='logo')
for poly in me.polygons:
    for li in poly.loop_indices:
        vi = me.loops[li].vertex_index
        p = M @ me.vertices[vi].co
        n = (M.to_3x3() @ me.vertices[vi].normal).normalized()
        gx, gy, gz_n = p.x, p.z, -n.y
        if gz_n > 0.2 and gy > y_min:
            uv.data[li].uv = ((gx - cx) / w + 0.5, (gy - cy) / w + 0.5)
        else:
            uv.data[li].uv = (-5.0, -5.0)


def logo_png(path):
    """the app's wings (white) and the reference's nostrils (black) on transparent, as rig.ts's logoTexture() draws them"""
    from PIL import Image, ImageDraw
    sys.path.insert(0, VIDEO)
    S = 1024
    WINGS = ['M8 -8C13 -68 49 -118 99 -126C95 -68 63 -22 8 -8Z',
             'M8 8C11.3 47.6 35.06 80.6 68.06 85.88C65.42 47.6 44.3 17.24 8 8Z',
             'M-8 -8C-13 -68 -49 -118 -99 -126C-95 -68 -63 -22 -8 -8Z',
             'M-8 8C-11.3 47.6 -35.06 80.6 -68.06 85.88C-65.42 47.6 -44.3 17.24 -8 8Z']
    k = S / 218
    ox, oy = S / 2, S / 2 + 20 * k
    img = Image.new('RGBA', (S * 2, S * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for path_ in WINGS:
        t = path_.replace('M', ' M ').replace('C', ' C ').replace('Z', ' Z ').split()
        pts, i, cur = [], 0, None
        while i < len(t):
            if t[i] == 'M':
                cur = (float(t[i + 1]), float(t[i + 2])); pts.append(cur); i += 3
            elif t[i] == 'C':
                c1, c2, e = [(float(t[i + 1 + 2 * j]), float(t[i + 2 + 2 * j])) for j in range(3)]
                for s_ in range(1, 41):
                    u = s_ / 40
                    pts.append(tuple((1 - u) ** 3 * cur[a] + 3 * (1 - u) ** 2 * u * c1[a] + 3 * (1 - u) * u * u * c2[a] + u ** 3 * e[a] for a in (0, 1)))
                cur = e; i += 7
            else:
                i += 1
        d.polygon([((ox + x * k) * 2, (oy + y * k) * 2) for x, y in pts], fill=(255, 255, 255, 255))
    for sx in (-1, 1):
        cxn, cyn = (S / 2 + sx * 0.095 * S) * 2, S * 0.95 * 2
        el = Image.new('RGBA', img.size, (0, 0, 0, 0))
        ImageDraw.Draw(el).ellipse((cxn - 0.016 * S * 2, cyn - 0.032 * S * 2, cxn + 0.016 * S * 2, cyn + 0.032 * S * 2), fill=(0, 0, 0, 255))
        el = el.rotate(math.degrees(sx * 0.45), center=(cxn, cyn), resample=Image.BICUBIC)
        img.alpha_composite(el)
    img.resize((S, S), Image.LANCZOS).save(path)


logo_path = prefix + '-logo.png'
os.makedirs(os.path.dirname(logo_path) or '.', exist_ok=True)
logo_png(logo_path)

# ------------------------------------------------------------------------------------------------ the suit material
mat = bpy.data.materials.new('Suit')
mat.use_nodes = True
nt = mat.node_tree
N, L = nt.nodes, nt.links
for n_ in list(N):
    N.remove(n_)
out = N.new('ShaderNodeOutputMaterial')
bsdf = N.new('ShaderNodeBsdfPrincipled')
L.new(bsdf.outputs[0], out.inputs[0])
col_name = me.color_attributes[0].name if me.color_attributes else 'Color'
attr = N.new('ShaderNodeVertexColor'); attr.layer_name = col_name
sep = N.new('ShaderNodeSeparateColor'); L.new(attr.outputs['Color'], sep.inputs[0])
ramp = N.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color = lin(SUIT)
ramp.color_ramp.elements[1].color = lin(EMBER)
mid = ramp.color_ramp.elements.new(0.5)
# the half-way colour is the average in display space (a linear blend of orange into white turns pink)
mid.color = lin(tuple(255 * (((SUIT[i] / 255) ** (1 / 2.2) + (EMBER[i] / 255) ** (1 / 2.2)) / 2) ** 2.2 for i in range(3)))
L.new(sep.outputs['Red'], ramp.inputs['Fac'])
tex = N.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(os.path.abspath(logo_path)); tex.extension = 'CLIP'
uvn = N.new('ShaderNodeUVMap'); uvn.uv_map = 'logo'; L.new(uvn.outputs[0], tex.inputs[0])
# petal = alpha * R (white wings), nostril = alpha * (1 - R)
sep2 = N.new('ShaderNodeSeparateColor'); L.new(tex.outputs['Color'], sep2.inputs[0])
petal = N.new('ShaderNodeMath'); petal.operation = 'MULTIPLY'
L.new(tex.outputs['Alpha'], petal.inputs[0]); L.new(sep2.outputs['Red'], petal.inputs[1])
inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; L.new(sep2.outputs['Red'], inv.inputs[1])
nost = N.new('ShaderNodeMath'); nost.operation = 'MULTIPLY'
L.new(tex.outputs['Alpha'], nost.inputs[0]); L.new(inv.outputs[0], nost.inputs[1])
mix1 = N.new('ShaderNodeMix'); mix1.data_type = 'RGBA'
L.new(petal.outputs[0], mix1.inputs['Factor']); L.new(ramp.outputs['Color'], mix1.inputs[6]); mix1.inputs[7].default_value = (1, 1, 1, 1)
mix2 = N.new('ShaderNodeMix'); mix2.data_type = 'RGBA'
L.new(nost.outputs[0], mix2.inputs['Factor']); L.new(mix1.outputs[2], mix2.inputs[6]); mix2.inputs[7].default_value = lin(INK)
L.new(mix2.outputs[2], bsdf.inputs['Base Color'])
# matte suit fabric, a slightly smoother satin mask
rough = N.new('ShaderNodeMapRange')
L.new(sep.outputs['Red'], rough.inputs['Value'])
rough.inputs['To Min'].default_value = 0.62
rough.inputs['To Max'].default_value = 0.42
L.new(rough.outputs['Result'], bsdf.inputs['Roughness'])
bsdf.inputs['Specular IOR Level'].default_value = 0.35
bsdf.inputs['Subsurface Weight'].default_value = 0.0
bsdf.inputs['Subsurface Radius'].default_value = (0.02, 0.012, 0.008)
for p in me.polygons:
    p.use_smooth = True
me.materials.clear()
me.materials.append(mat)

# ------------------------------------------------------------------------------------------------ placement and pose
placement = m4(data['placement'])
root = bpy.data.objects.new('Placement', None)
bpy.context.scene.collection.objects.link(root)
root.matrix_world = C @ placement @ Ci
for o in (arm, body):
    if o.parent is None:
        o.parent = root
bpy.context.view_layer.update()

norm = lambda n: n.replace('mixamorig:', '').replace('mixamorig', '')  # noqa: E401,E731
pbs = {norm(pb.name): pb for pb in arm.pose.bones}
for pb in arm.pose.bones:
    pb.rotation_mode = 'QUATERNION'
depth = lambda b: 0 if b.parent is None else 1 + depth(b.parent)  # noqa: E731
order = sorted(arm.pose.bones, key=lambda pb: depth(pb.bone))
rest_b = {norm(pb.name): arm.matrix_world @ pb.bone.matrix_local for pb in arm.pose.bones}
rest3 = {k: m4(v) for k, v in data['rest'].items()}


def apply_pose(frame_bones):
    for pb in arm.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    by_depth = {}
    for pb in order:
        by_depth.setdefault(depth(pb.bone), []).append(pb)
    aw_inv = arm.matrix_world.inverted()
    for d_ in sorted(by_depth):
        for pb in by_depth[d_]:
            k = norm(pb.name)
            if k not in frame_bones:
                continue
            D = m4(frame_bones[k]) @ rest3[k].inverted()          # world-space change from rest, engine world
            pb.matrix = aw_inv @ (C @ D @ Ci) @ rest_b[k]
        bpy.context.view_layer.update()


# ------------------------------------------------------------------------------------------------ set: camera, desk, lights
scn = bpy.context.scene
cam_d = bpy.data.cameras.new('cam')
cam_d.sensor_fit = 'VERTICAL'
cam_d.angle_y = math.radians(CAM['fov'])
cam = bpy.data.objects.new('cam', cam_d)
scn.collection.objects.link(cam)
cam.location = to_b(CAM['pos'])
cam.rotation_euler = (to_b(CAM['look']) - to_b(CAM['pos'])).to_track_quat('-Z', 'Y').to_euler()
scn.camera = cam

desk = data['desk']
# the plate already has the desk: an invisible (holdout) desk hides him below its top and edge...
bpy.ops.mesh.primitive_cube_add()
occ = bpy.context.active_object
occ.name = 'DeskHoldout'
z_far = 2.4
occ.scale = (3.0, (z_far - desk['z0']) / 2, desk['top'] / 2)
occ.location = (0, -(desk['z0'] + z_far) / 2, desk['top'] / 2)
occ.is_holdout = True
# ...and a shadow catcher on its top takes the shadows of his hands and arms
bpy.ops.mesh.primitive_plane_add(size=1)
sh = bpy.context.active_object
sh.name = 'DeskShadow'
sh.scale = (6.0, z_far - desk['z0'], 1)
sh.location = (0, -(desk['z0'] + z_far) / 2, desk['top'] + 0.0005)
sh.is_shadow_catcher = True

scn.world = bpy.data.worlds.new('w')
scn.world.use_nodes = True
scn.world.node_tree.nodes['Background'].inputs[0].default_value = (0.05, 0.034, 0.022, 1)   # warm room bounce
scn.world.node_tree.nodes['Background'].inputs[1].default_value = 1.0
for name, p3, energy, size, color in (
        ('key', (-2.6, 2.3, 2.2), 160, 2.2, (1.0, 0.97, 0.93)),       # soft key, front left, above
        ('fill', (2.4, 1.2, 2.4), 45, 3.0, (1.0, 0.92, 0.84)),        # soft fill, front right
        ('rimL', (-2.2, 2.4, -2.6), 140, 2.0, (1.0, 0.62, 0.3)),      # amber rims from the glowing shelves behind
        ('rimR', (2.2, 2.4, -2.6), 140, 2.0, (1.0, 0.62, 0.3))):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.energy, ld.size, ld.color = energy, size, color
    lo = bpy.data.objects.new(name, ld)
    scn.collection.objects.link(lo)
    lo.location = to_b(p3)
    lo.rotation_euler = (to_b((0, 1.05, -0.3)) - lo.location).to_track_quat('-Z', 'Y').to_euler()

scn.render.engine = 'CYCLES'
scn.cycles.device = 'CPU'
scn.cycles.samples = SAMPLES
scn.cycles.use_denoising = True
scn.render.film_transparent = True
scn.render.resolution_x, scn.render.resolution_y = W, H
scn.render.image_settings.file_format = 'PNG'
scn.render.image_settings.color_mode = 'RGBA'
scn.view_settings.view_transform = 'Standard'
scn.view_settings.look = 'None'

# ------------------------------------------------------------------------------------------------ render
plate_img = None
for fr in data['frames']:
    apply_pose(fr['bones'])
    path = f"{prefix}-{fr['frame']:04d}.png"
    scn.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print('frame', fr['frame'], path, flush=True)
    if PLATE:
        from PIL import Image
        if plate_img is None:
            plate_img = Image.open(os.path.join(VIDEO, 'public/persona/backdrops/amber-desk.png')).convert('RGBA').resize((W, H), Image.LANCZOS)
        comp = plate_img.copy()
        comp.alpha_composite(Image.open(path).convert('RGBA'))
        comp.convert('RGB').save(path.replace('.png', '-plate.jpg'), quality=92)
