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
# Proportions, tuned against the owner's reference (video/persona/reference/hero-at-desk.png): params.json overrides.
PARAMS = {
    'head': {'w': 0.195, 'h': 0.255, 'd': 0.215, 'chin_drop': 0.0},   # the mask egg, model units (x0.88 in the video)
    'neck': {'w': 0.133, 'depth_ratio': 0.95},                       # a column, this wide just under the chin
    'traps': {'flatten': 0.55},                                       # 1 = MakeHuman's slope, lower = flatter shoulders
}
_pp = os.path.join(ROOT, 'params.json')
if os.path.exists(_pp):
    with open(_pp) as _f:
        _over = json.load(_f)
    for _k in ('macros', 'targets'):
        if _k in _over:
            (MACROS if _k == 'macros' else HERO_TARGETS).clear()
            (MACROS if _k == 'macros' else HERO_TARGETS).update(_over[_k])
    for _k, _v in _over.items():
        if _k in ('macros', 'targets'):
            continue
        if isinstance(_v, dict):
            PARAMS.setdefault(_k, {}).update(_v)
        else:
            PARAMS[_k] = _v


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
# Lofted from the owner's drawings (params.json > head_trace): one ring per height. Each ring is as wide as the front
# outline at that height and spans the side outline's front and back edges; the cross-section is skull-like (flatter at
# the face, round at the back). Above the skull base the back edge is the back of the skull; below it, the jaw line.
# Plus ears and a soft nose. Skinned 100% to the head bone.
HP = PARAMS['head']
TR = PARAMS['head_trace']
FR, SD = dict(TR['front']), dict(TR['side'])
KPX = HP['w'] / (2 * max(h for _, h in FR['hw']) + 2 * TR['ears']['out_px'])   # model units per front-view pixel
S_SIDE = (FR['chin'] - FR['top']) / (SD['chin'] - SD['top'])                    # front pixels per side pixel
HEAD_H = (FR['chin'] - FR['top']) * KPX
chin0 = lo.z - size.z * 0.03 - HP['chin_drop']        # where MakeHuman's chin was
Z_TOP = chin0 + HEAD_H
head_bone = rig.matrix_world @ rig.data.bones['mixamorig:Head'].head_local
AXIS_X, AXIS_Y = head_bone.x, head_bone.y + HP.get('shift_y', 0.0)
T_BASE = (next(y for (y, x), (y2, x2) in zip(TR['side']['back'], TR['side']['back'][1:]) if x2 < x - 10) - SD['top']) / (SD['chin'] - SD['top'])


def chaikin(table, n=3, keep=()):
    """round a traced polyline (corner cutting), keeping its end points and any index in `keep` sharp"""
    pts = [tuple(p) for p in table]
    for _ in range(n):
        out = [pts[0]]
        for i, ((x0, y0), (x1, y1)) in enumerate(zip(pts, pts[1:])):
            out += [(0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1), (0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1)]
        out.append(pts[-1])
        pts = out
    return pts


def split_smooth(table):
    """chaikin each side of a jump (the skull base) separately, so the jump stays a jump"""
    for i, ((y0, x0), (y1, x1)) in enumerate(zip(table, table[1:])):
        if x1 < x0 - 10:
            return chaikin(table[:i + 1]) + chaikin(table[i + 1:])
    return chaikin(table)


def interp(table, x):
    if x <= table[0][0]:
        return table[0][1]
    for (x0, y0), (x1, y1) in zip(table, table[1:]):
        if x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return table[-1][1]


FR['hw'] = chaikin(FR['hw'])
SD['front'] = chaikin(SD['front'])
SD['back'] = split_smooth(SD['back'])


def ring(t):
    """the head's cross-section at height fraction t (0 = top, 1 = chin): (half width, y front, y back, y widest)"""
    w = interp(FR['hw'], FR['top'] + t * (FR['chin'] - FR['top'])) * KPX
    ys = SD['top'] + t * (SD['chin'] - SD['top'])
    yf = AXIS_Y + (interp(SD['front'], ys) - SD['neck_x']) * S_SIDE * KPX
    yb = AXIS_Y + (interp(SD['back'], ys) - SD['neck_x']) * S_SIDE * KPX
    yw = yf + (0.55 if t < T_BASE else 0.72) * (yb - yf)
    return w, yf, yb, yw


def ring_point(t, th):
    w, yf, yb, yw = ring(t)
    c, sn = math.cos(th), math.sin(th)
    nf, nb, nx = 2.5, 2.0, 2.2
    x = w * math.copysign(abs(sn) ** (2 / nx), sn)
    y = yw + (yb - yw) * abs(c) ** (2 / nb) if c >= 0 else yw - (yw - yf) * abs(c) ** (2 / nf)
    return Vector((AXIS_X + x, y, Z_TOP - t * HEAD_H))


NO = TR['nose']
T_NOSE = (NO['front_y'] - FR['top']) / (FR['chin'] - FR['top']) - 0.03
NOSE_OUT = NO['out_side_px'] * S_SIDE * KPX


def nose_push(p, t):
    """forward (-Y) push for the nose: a soft ridge centred on the face"""
    sx = NO['front_w'] * 0.45 * KPX
    st = NO['front_h'] / (FR['chin'] - FR['top']) * 0.32
    _, yf, _, yw = ring(t)
    front = smoothstep(0.0, 1.0, (yw - p.y) / max(1e-6, yw - yf)) ** 3
    return NOSE_OUT * math.exp(-((p.x - AXIS_X) / sx) ** 2) * math.exp(-((t - T_NOSE) / st) ** 2) * front


NR, NS = 56, 64
ts = [(1 - math.cos(math.pi * i / NR)) / 2 for i in range(1, NR)]   # denser at the top and the chin
bm = bmesh.new()
rings = []
for t in ts:
    row = []
    for j in range(NS):
        p = ring_point(t, 2 * math.pi * j / NS)
        p.y -= nose_push(p, t)
        row.append(bm.verts.new(p))
    rings.append(row)
top_v = bm.verts.new(ring_point(0.0, 0.0))
_, yf1, yb1, _ = ring(1.0)
bot_v = bm.verts.new(Vector((AXIS_X, (yf1 + yb1) / 2, Z_TOP - HEAD_H)))
for r0, r1 in zip(rings, rings[1:]):
    for j in range(NS):
        bm.faces.new((r0[j], r0[(j + 1) % NS], r1[(j + 1) % NS], r1[j]))
for j in range(NS):
    bm.faces.new((top_v, rings[0][(j + 1) % NS], rings[0][j]))
    bm.faces.new((bot_v, rings[-1][j], rings[-1][(j + 1) % NS]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])

# ears: flattened ellipsoids on the sides, where both drawings put them
EA = TR['ears']
t_e0, t_e1 = [(y - FR['top']) / (FR['chin'] - FR['top']) for y in EA['front_y']]
t_e = (t_e0 + t_e1) / 2
ear_h = (t_e1 - t_e0) * HEAD_H
ear_d = (EA['side_x'][1] - EA['side_x'][0]) * S_SIDE * KPX
ear_y = AXIS_Y + ((EA['side_x'][0] + EA['side_x'][1]) / 2 - SD['neck_x']) * S_SIDE * KPX
w_e = ring(t_e)[0]
for side in (1, -1):
    eb = bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=14, radius=1.0)
    for v in eb['verts']:
        v.co = Vector((AXIS_X + side * (w_e - 0.004 + v.co.x * 0.011 + 0.006), ear_y + v.co.y * ear_d / 2,
                       Z_TOP - t_e * HEAD_H + v.co.z * ear_h / 2))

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
chin_z = Z_TOP - HEAD_H
if '--head-check' in sys.argv:
    # draw the mask's front and side silhouettes (orthographic) with the traced outlines over them
    from PIL import Image, ImageDraw
    SC = 2.0 / KPX / 1.0            # 2 image px per front-view px
    W_, H_ = 900, 800
    img = Image.new('RGB', (W_ * 2, H_), (20, 20, 24))
    dr = ImageDraw.Draw(img)
    hv = [v.co.copy() for v in mesh.vertices if head_w.get(v.index, 0) >= 0.999]
    hidx = {v.index for v in mesh.vertices if head_w.get(v.index, 0) >= 0.999}
    def fx(p):   # front: x right, z up; centre line at image x 450, top of head at y 80
        return (W_ / 2 + (p.x - AXIS_X) * SC, 80 + (Z_TOP - p.z) * SC)
    def sx_(p):  # side: facing left (front = -Y to the left), neck_x at image x 450
        return (W_ + W_ / 2 + (p.y - AXIS_Y) * SC, 80 + (Z_TOP - p.z) * SC)
    for poly in mesh.polygons:
        if all(i in hidx for i in poly.vertices):
            pts = [mesh.vertices[i].co for i in poly.vertices]
            dr.polygon([fx(p) for p in pts], fill=(200, 90, 30))
            dr.polygon([sx_(p) for p in pts], fill=(200, 90, 30))
    # traced front outline (both sides) and side outline, in the same scale
    fo = [(W_ / 2 + h * 2, 80 + (y - FR['top']) * 2) for y, h in TR['front']['hw']]
    dr.line(fo, fill=(0, 255, 255), width=2)
    dr.line([(W_ - x, y) for x, y in fo], fill=(0, 255, 255), width=2)
    for key in ('front', 'back'):
        pts = [(W_ + W_ / 2 + (x - SD['neck_x']) * S_SIDE * 2, 80 + (y - SD['top']) * S_SIDE * 2) for y, x in TR['side'][key]]
        dr.line(pts, fill=(0, 255, 255), width=2)
    img.save(os.environ.get('HEAD_CHECK', '/tmp/head_check.png'))
    print('head check written')

# kept for the logo placement below (metadata)
C = Vector((AXIS_X, AXIS_Y, Z_TOP - 0.5 * HEAD_H))
AZ_UP = AZ_DN = HEAD_H / 2
HP['h'] = HEAD_H

# neck column + flatter trapezius. Axis: the neck bone, rest pose.
nb = rig.data.bones['mixamorig:Neck']
neck_base = rig.matrix_world @ nb.head_local
axis_xy = Vector((neck_base.x, neck_base.y))
z_sh = (rig.matrix_world @ rig.data.bones['mixamorig:LeftArm'].head_local).z
rn = PARAMS['neck']['w'] / 2
egg_ids0 = {i for i, w in head_w.items() if w >= 0.999}


def neck_axis(z):
    """the neck leans forward: from the base of the neck (at the shoulders) to under the skull (the drawing's neck centre)"""
    k = max(0.0, min(1.0, (z - z_sh) / max(1e-6, chin_z - z_sh)))
    return axis_xy.lerp(Vector((AXIS_X, AXIS_Y)), k)


def neck_profile(label):
    """debug: the body's radius around the neck axis, in 1 cm height bands from the shoulders to the chin"""
    if '--debug-neck' not in sys.argv:
        return
    print(label, 'z_sh', round(z_sh, 3), 'chin', round(chin_z, 3), 'rn', rn)
    for zb in [z_sh - 0.02 + 0.01 * i for i in range(int((chin_z - z_sh) / 0.01) + 4)]:
        rs = [(Vector((v.co.x, v.co.y)) - axis_xy).length for v in mesh.vertices
              if v.index not in egg_ids0 and zb <= v.co.z < zb + 0.01 and abs(v.co.x - axis_xy.x) < 0.3]
        rs = sorted(rs)
        print(f'  z {zb:.3f}  n {len(rs):4d}  r10 {rs[len(rs) // 10] if rs else 0:.3f}  r50 {rs[len(rs) // 2] if rs else 0:.3f}  rmax {rs[-1] if rs else 0:.3f}')


neck_profile('before')
# 1. the traps: outside the neck, a clean slope from just under the chin down and out at the reference's angle;
#    nothing may sit above that line (soft minimum, 1 cm wide)
TP = PARAMS['traps']
R_CUT = rn * TP.get('split', 1.6)
arm_groups = {g.index for g in body.vertex_groups if g.name.startswith('mixamorig:') and ('Arm' in g.name or 'Hand' in g.name)}
ARMW = [min(1.0, sum(g.weight for g in v.groups if g.group in arm_groups)) for v in mesh.vertices]


def trap_line(r):
    """the top of the shoulders, out from the neck: a straight trapezius slope, then curving down over the deltoid"""
    z = chin_z - TP.get('join', 0.022) - TP.get('slope', 0.33) * (r - rn)
    r1 = TP.get('round_from', 0.19)
    if r > r1:
        z -= TP.get('round', 3.5) * (r - r1) ** 2
    return z


R_OUT = TP.get('reach', 0.24)          # the traps end here (the deltoids start)
mesh.calc_normals_split() if hasattr(mesh, 'calc_normals_split') else None
shaped = []
for v in mesh.vertices:
    if v.index in egg_ids0 or v.co.z < z_sh - 0.06:
        continue
    r = (Vector((v.co.x, v.co.y)) - neck_axis(v.co.z)).length
    if r >= R_CUT:
        shaped.append(v.index)
        torso = 1.0 - smoothstep(0.15, 0.5, ARMW[v.index])     # the arms (deltoids) keep their own shape
        line = trap_line(r)
        d_ = v.co.z - line
        z0 = v.co.z
        if d_ > -0.03:
            z1 = line - 0.01 * math.log1p(math.exp(-d_ / 0.01)) if d_ < 0.05 else line
        elif r < R_OUT:
            # below the line: the top of the shoulders rises to meet it (only where the surface faces up)
            up = smoothstep(0.25, 0.7, v.normal.z) * (1 - smoothstep(R_OUT - 0.06, R_OUT, r))
            z1 = z0 + (line - z0) * up * TP.get('raise', 0.9)
        else:
            z1 = z0
        v.co.z = z0 + (z1 - z0) * torso

# 2. MakeHuman's neck goes: everything inside the neck zone above the shoulder joints; the hole is capped
bm = bmesh.new()
bm.from_mesh(mesh)
bm.verts.ensure_lookup_table()
gone = [v for v in bm.verts if v.index not in egg_ids0 and v.co.z > z_sh - 0.01
        and (Vector((v.co.x, v.co.y)) - neck_axis(v.co.z)).length < R_CUT]
bmesh.ops.delete(bm, geom=gone, context='VERTS')
edges = [e for e in bm.edges if e.is_boundary and all(v.co.z > z_sh - 0.06 for v in e.verts)]
res = bmesh.ops.holes_fill(bm, edges=edges, sides=0)
tri = bmesh.ops.triangulate(bm, faces=res['faces'])
# the cap is a few big triangles: subdivide it to the density of the rest of the body (for the shading and the ink)
cap_edges = list({e for f in tri['faces'] for e in f.edges})
bmesh.ops.subdivide_edges(bm, edges=cap_edges, cuts=3, use_grid_fill=True)
# relax the cap and the traps around it
near = [v for v in bm.verts if v.co.z > z_sh - 0.03 and (Vector((v.co.x, v.co.y)) - neck_axis(v.co.z)).length < R_CUT + 0.05
        and not (len(v.link_faces) == 0)]
for _ in range(TP.get('smooth', 6)):
    bmesh.ops.smooth_vert(bm, verts=near, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
# the slope rule again, now over the cap too: it becomes a collar rising to the neck at the reference's angle
dl = bm.verts.layers.deform.active
for _pass in range(2):
    bm.normal_update()
    for v in bm.verts:
        armw = min(1.0, sum(w for gi, w in v[dl].items() if gi in arm_groups)) if dl else 0.0
        torso = 1.0 - smoothstep(0.15, 0.5, armw)
        if torso <= 0:
            continue
        if v.co.z < z_sh - 0.06 or v.co.z > chin_z - 0.018 or not v.link_faces:   # (the mask and its chin: never)
            continue
        r = (Vector((v.co.x, v.co.y)) - neck_axis(v.co.z)).length
        if r > R_OUT:
            continue
        line = trap_line(max(r, rn))
        if v.co.z > line:
            v.co.z += (line - v.co.z) * torso
        else:
            up = smoothstep(0.25, 0.7, v.normal.z) * (1 - smoothstep(R_OUT - 0.06, R_OUT, r))
            v.co.z += (line - v.co.z) * up * TP.get('raise', 0.9) * torso
    for _ in range(2):
        bmesh.ops.smooth_vert(bm, verts=near, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
bm.to_mesh(mesh)
bm.free()

# 3. the new neck: an elliptical tube along the leaning axis, from inside the torso up into the skull
NK = PARAMS['neck']
NRG, NSG = 14, 32
z0n, z1n = z_sh - 0.04, chin_z + HEAD_H * (1 - T_BASE) + 0.03
bm = bmesh.new()
rows = []
for i in range(NRG + 1):
    u = i / NRG
    z = z0n + (z1n - z0n) * u
    c = neck_axis(z)
    # below where the traps join, the neck flares out along the trap slope itself (a soft fillet), so the traps grow
    # out of the neck like the reference instead of meeting it at a crease
    d_ = (chin_z - TP.get('join', 0.022)) - z
    fw = NK.get('fillet', 0.012)
    rr = min(R_CUT * 1.08, rn + fw * math.log1p(math.exp(d_ / fw)) / TP.get('slope', 0.33))
    rows.append([bm.verts.new((c.x + rr * math.cos(2 * math.pi * j / NSG),
                               c.y + rr * NK['depth_ratio'] * math.sin(2 * math.pi * j / NSG), z)) for j in range(NSG)])
for r0, r1 in zip(rows, rows[1:]):
    for j in range(NSG):
        bm.faces.new((r0[j], r0[(j + 1) % NSG], r1[(j + 1) % NSG], r1[j]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
neck_mesh = bpy.data.meshes.new('Neck')
bm.to_mesh(neck_mesh)
bm.free()
neck_obj = bpy.data.objects.new('Neck', neck_mesh)
bpy.context.scene.collection.objects.link(neck_obj)
g_sp, g_nk, g_hd = (neck_obj.vertex_groups.new(name=n) for n in ('mixamorig:Spine2', 'mixamorig:Neck', 'mixamorig:Head'))
for v in neck_mesh.vertices:
    u = (v.co.z - z0n) / (z1n - z0n)
    ws, wh = 1 - smoothstep(0.0, 0.3, u), smoothstep(0.65, 1.0, u)
    wn = max(0.0, 1 - ws - wh)
    for g, w in ((g_sp, ws), (g_nk, wn), (g_hd, wh)):
        if w > 0:
            g.add([v.index], w, 'REPLACE')
bpy.ops.object.select_all(action='DESELECT')
neck_obj.select_set(True)
body.select_set(True)
bpy.context.view_layer.objects.active = body
bpy.ops.object.join()
mesh = body.data
head_w = group_weights(body, 'mixamorig:Head')
for p_ in mesh.polygons:
    p_.use_smooth = True

# tuck: neck verts that poke out of the skull are pulled inside it. Under the jaw only the face side is protected
# (the neck shows below the jaw on both sides, like the drawing).
egg_ids = {i for i, w in head_w.items() if w >= 0.999}
for v in mesh.vertices:
    if v.index in egg_ids or v.co.z < chin_z - 0.01 or v.co.z > Z_TOP:
        continue
    t = (Z_TOP - v.co.z) / HEAD_H
    w, yf, yb, yw = ring(min(1.0, max(0.0, t)))
    if t < T_BASE + 0.04:
        dx, dy = v.co.x - AXIS_X, v.co.y - yw
        hd = (yb - yw) if dy > 0 else (yw - yf)
        rho = math.sqrt((dx / max(w, 1e-4)) ** 2 + (dy / max(hd, 1e-4)) ** 2)
        if rho > 0.92:
            k = 0.92 / rho
            v.co.x, v.co.y = AXIS_X + dx * k, yw + dy * k
    elif v.co.y < yf + 0.01:
        v.co.y = yf + 0.01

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
for _ring in range(3):
    for v in list(grow):
        for e in v.link_edges:
            grow.add(e.other_vert(v))
for _ in range(20):
    bmesh.ops.smooth_vert(bm, verts=list(grow), factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
bm.to_mesh(mesh)
bm.free()

# ------------------------------------------------------------------------------------------------ 4b. subdivide
# one Catmull-Clark level: smoother silhouette and cel-band edges, and enough vertices for the ink lines
if PARAMS.get('subdivide', 1):
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = body
    body.select_set(True)
    sd = body.modifiers.new('Subdiv', 'SUBSURF')
    sd.levels = sd.render_levels = PARAMS.get('subdivide', 1)
    sd.uv_smooth = 'PRESERVE_CORNERS'
    while body.modifiers[0] != sd:
        bpy.ops.object.modifier_move_up(modifier=sd.name)
    bpy.ops.object.modifier_apply(modifier=sd.name)
    mesh = body.data
    head_w = group_weights(body, 'mixamorig:Head')

# ------------------------------------------------------------------------------------------------ 4c. ink lines
INK_DEBUG = [] if '--ink-check' in sys.argv else None


def ink_field():
    """
    The comic definition lines of the owner's reference, computed in the rest pose: collarbones, the sternum line, the
    lower pec borders, the deltoid's V over the biceps, and the two neck muscles from behind the ears to the throat.
    Per vertex: the SIGNED distance to the nearest line (B = 0.5 + 0.5 d / range, so the line is the exact 0.5
    crossing and stays continuous between vertices) and a strength (A: fades the line at its ends and away from it, so
    the saturated values far from a line never draw a false crossing).
    """
    IP = PARAMS.get('ink', {})
    rng = IP.get('range', 0.02)
    sh_l = rig.matrix_world @ rig.data.bones['mixamorig:LeftArm'].head_local
    zs, xs = sh_l.z, abs(sh_l.x)
    arm_gi = {side: body.vertex_groups[f'mixamorig:{side}Arm'].index for side in ('Left', 'Right')}
    neck_gi = body.vertex_groups['mixamorig:Neck'].index
    head_gi = body.vertex_groups['mixamorig:Head'].index
    arms = {}
    for side in ('Left', 'Right'):
        S = rig.matrix_world @ rig.data.bones[f'mixamorig:{side}Arm'].head_local
        E = rig.matrix_world @ rig.data.bones[f'mixamorig:{side}ForeArm'].head_local
        ax_ = (E - S).normalized()
        lat = Vector((1 if side == 'Left' else -1, 0, 0))
        lat = (lat - ax_ * lat.dot(ax_)).normalized()
        fr = ax_.cross(lat).normalized()
        if fr.y > 0:
            fr = -fr                                     # front = -Y
        arms[side] = (S, ax_, lat, fr, (E - S).length)
    out = []
    for v in mesh.vertices:
        p_, n_ = v.co, v.normal
        wmap = {g.group: g.weight for g in v.groups}
        armw = wmap.get(arm_gi['Left'], 0) + wmap.get(arm_gi['Right'], 0)
        neckw = wmap.get(neck_gi, 0) + wmap.get(head_gi, 0)
        front, ax = -n_.y, abs(p_.x)
        cands = []                                       # (signed distance, fade)
        torso_ok = neckw < 0.3
        # collarbones: from the throat notch out (and a little up) to the shoulder, along the top of the pecs
        if torso_ok and front > -0.35 and n_.z > -0.2 and ax < xs * 0.95 and armw < 0.4 and p_.y < 0.02:
            u = ax / (xs * 0.95)
            zc = zs + IP.get('clav_z', -0.035) + IP.get('clav_rise', 0.03) * u - IP.get('clav_sag', 0.012) * math.sin(math.pi * u)
            cands.append((p_.z - zc, smoothstep(0.02, 0.12, u) * (1 - smoothstep(0.8, 1.0, u)), 'clav'))
        # sternum line between the pecs
        if torso_ok and front > 0.4 and zs - 0.21 < p_.z < zs - 0.04:
            u = (zs - 0.04 - p_.z) / 0.17
            cands.append((p_.x, smoothstep(0.05, 0.3, u) * (1 - smoothstep(0.65, 0.85, u)) * 0.8, 'stern'))
        # lower pec border: from the sternum curving out and up to the armpit
        if torso_ok and front > 0.15 and ax < xs * 0.9 and armw < 0.5:
            u = ax / (xs * 0.9)
            zp = zs + IP.get('pec_z', -0.2) + 0.1 * u * u
            cands.append((p_.z - zp, smoothstep(0.14, 0.3, u) * (1 - smoothstep(0.75, 1.0, u)), 'pec'))
        # deltoid over the biceps: a V on the outside of each upper arm
        for side in ('Left', 'Right'):
            if wmap.get(arm_gi[side], 0) < 0.45:
                continue
            S, ax_, lat, fr, L = arms[side]
            d = p_ - S
            t = d.dot(ax_) / L
            q = d - ax_ * d.dot(ax_)
            th = math.atan2(q.dot(fr), q.dot(lat))      # 0 = straight out, +pi/2 = front
            if abs(th) < 1.9:
                tb = IP.get('delt_t', 0.5) - 0.28 * min(1.0, abs(th) / 1.6)
                cands.append(((t - tb) * L, 1 - smoothstep(1.3, 1.9, abs(th)), 'delt'))
        # neck muscles: from behind the ears down to the throat notch
        if wmap.get(neck_gi, 0) > 0.3 and wmap.get(head_gi, 0) < 0.5:
            c = neck_axis(p_.z)
            off = Vector((p_.x - c.x, p_.y - c.y))
            phi = math.atan2(abs(off.x), -off.y)        # 0 = front, pi/2 = side
            u = smoothstep(z_sh, chin_z + 0.04, p_.z)
            ph = IP.get('scm_low', 0.15) + (IP.get('scm_high', 1.9) - IP.get('scm_low', 0.15)) * u
            cands.append(((phi - ph) * rn, smoothstep(0.0, 0.2, u) * (1 - smoothstep(0.92, 1.0, u)), 'scm'))
        if not cands:
            out.append((1.0, 0.0))
            continue
        sd, fade, kind = min(cands, key=lambda c: abs(c[0]))
        strength = fade * (1 - smoothstep(0.5 * rng, rng, abs(sd)))
        out.append((0.5 + 0.5 * max(-1.0, min(1.0, sd / rng)), strength))
        if INK_DEBUG is not None and abs(sd) < 0.004 and strength > 0.3:
            INK_DEBUG.append((p_.copy(), kind))
    if INK_DEBUG is not None:
        from PIL import Image, ImageDraw
        cols = {'clav': (255, 60, 60), 'stern': (60, 200, 60), 'pec': (60, 120, 255), 'delt': (255, 200, 0), 'scm': (255, 0, 255)}
        img = Image.new('RGB', (900, 900), (30, 30, 30))
        dr = ImageDraw.Draw(img)
        for vv in mesh.vertices:          # the body, faint, front view
            if vv.normal.y < -0.2 and vv.co.z > zs - 0.35:
                X, Y = 450 + vv.co.x * 1400, 120 + (zs + 0.25 - vv.co.z) * 1400
                dr.point((X, Y), fill=(90, 90, 90))
        for pp, kind in INK_DEBUG:
            X, Y = 450 + pp.x * 1400, 120 + (zs + 0.25 - pp.z) * 1400
            dr.ellipse((X - 2, Y - 2, X + 2, Y + 2), fill=cols[kind])
        dr.line((0, 120 + 0.25 * 1400, 900, 120 + 0.25 * 1400), fill=(80, 80, 0))   # shoulder-joint height
        img.save(os.environ.get('INK_CHECK', '/tmp/ink_check.png'))
    return out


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
GP = PARAMS.get('gradient', {})
z_top = shoulder_l.z + GP.get('top', 0.01)       # fully ember above here (neck, traps, top of the deltoids)
z_bot = shoulder_l.z + GP.get('bottom', -0.16)   # fully white below here (upper chest)
# R = ember amount; G = glove (hand and finger bones), for the cuff line at the wrist
hand_groups = {g.index for g in body.vertex_groups if 'Hand' in g.name and g.name.startswith('mixamorig:')}
fore_groups = {g.index for g in body.vertex_groups if 'ForeArm' in g.name}
col = mesh.color_attributes.new('Ember', 'FLOAT_COLOR', 'POINT')
INK = ink_field()
for i, z in enumerate(posed_z):
    e = smoothstep(z_bot, z_top, z)
    # glove: 1 on the hand, 0 up the forearm; the cuff line is drawn at 0.5, so it can only sit at the wrist
    gs = mesh.vertices[i].groups
    hw_ = sum(g.weight for g in gs if g.group in hand_groups)
    fw_ = sum(g.weight for g in gs if g.group in fore_groups)
    gl = hw_ / (hw_ + fw_) if hw_ + fw_ > 1e-6 else 0.0
    col.data[i].color = (e, gl, INK[i][0], INK[i][1])
mesh.color_attributes.active_color = col

for p in mesh.polygons:
    p.use_smooth = True

# creases: a per-vertex cavity map (how much each vertex sits in a hollow), blurred, for soft painted-in shade in the
# folds (under the pecs, round the deltoids, where the neck meets the traps). Exported as the custom attribute _AO.
bm = bmesh.new()
bm.from_mesh(mesh)
bm.verts.ensure_lookup_table()
bm.normal_update()
cav = []
for v in bm.verts:
    acc, n_ = 0.0, 0
    for e in v.link_edges:
        o = e.other_vert(v)
        d = o.co - v.co
        if d.length > 1e-7:
            acc += v.normal.dot(d.normalized())          # > 0: the neighbours rise above this vertex's tangent plane
            n_ += 1
    cav.append(acc / max(1, n_))
for _ in range(PARAMS.get('crease', {}).get('blur', 6)):
    cav = [0.5 * cav[v.index] + 0.5 * sum(cav[e.other_vert(v).index] for e in v.link_edges) / max(1, len(v.link_edges)) for v in bm.verts]
bm.free()
CK = PARAMS.get('crease', {})
ao_attr = mesh.attributes.new('_AO', 'FLOAT', 'POINT')
for i, c_ in enumerate(cav):
    ao_attr.data[i].value = max(0.0, min(1.0, 1.0 - smoothstep(CK.get('lo', 0.02), CK.get('hi', 0.12), c_) * CK.get('depth', 0.45)))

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
    # the logo: a square texture `width` wide (the glyph fills its height, 94% of its width), centred on the face
    'face': {'centre': to_gltf(Vector((C.x, front_y, C.z + AZ_UP - HP.get('logo_y', 0.49) * HP['h']))),
             'width': round(HP['w'] * HP.get('logo_w', 0.78), 4), 'height': round((AZ_UP + AZ_DN), 4),
             'egg_centre': to_gltf(C)},
    'head_bone_rest': to_gltf(head_rest),
    'proportions': {'head_w': round(HP['w'], 4), 'head_h': round(AZ_UP + AZ_DN, 4), 'head_top': round(C.z + AZ_UP, 4),
                    'chin': round(C.z - AZ_DN, 4), 'neck_w': PARAMS['neck']['w'],
                    'shoulder_w': round(2 * max(abs(v.co.x) for v in mesh.vertices if abs(v.co.z - z_sh) < 0.05 and abs(v.co.y) < 0.2), 4)},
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
                          export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_yup=True, export_attributes=True,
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
    sep = nodes.new('ShaderNodeSeparateColor')
    mat.node_tree.links.new(attr.outputs['Color'], sep.inputs['Color'])
    mat.node_tree.links.new(sep.outputs['Red'], mix.inputs['Factor'])
    mat.node_tree.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.55
    top = max(v.co.z for v in mesh.vertices)
    for name, loc, rot in (('front', (0.9, -3.6, top * 0.55), (math.radians(88), 0, math.radians(14))),
                           ('head', (0.3, -1.2, top * 0.90), (math.radians(90), 0, math.radians(14))),
                           ('side', (-3.7, -0.6, top * 0.55), (math.radians(88), 0, math.radians(-80))),
                           ('neckside', (-1.25, 0.0, top * 0.87), (math.radians(90), 0, math.radians(-90))),
                           ('neck34', (-0.8, -0.95, top * 0.87), (math.radians(90), 0, math.radians(-40)))):
        cam_data = bpy.data.cameras.new(name)
        cam = bpy.data.objects.new(name, cam_data)
        scn.collection.objects.link(cam)
        cam.location, cam.rotation_euler = loc, rot
        cam_data.lens = 85 if name in ('head', 'neckside', 'neck34') else 50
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
