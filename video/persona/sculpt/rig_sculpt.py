"""Rig the sculpted hero (sculpt A, Hunyuan3D) with the MakeHuman skeleton we already animate.

    python3 -I video/persona/sculpt/rig_sculpt.py [--check]

Inputs: video/persona/sculpt/sculpt-A-hunyuan.glb (the owner-approved sculpt, 500k faces).
Output: video/public/persona/hero.glb + hero.json (the same contract as the old build: Mixamo-named skeleton with full
fingers, COLOR_0 = ember / glove / (no ink lines), attribute _AO = crease shade), so the engine, gestures, hand lab and
desk collision keep working.

1. MakeHuman (CC0) body + Mixamo rig with fingers, shape keys baked, helper and joint geometry kept.
2. The sculpt is scaled to the same height and centred.
3. MakeHuman's arms are posed into the sculpt's pose (two-bone IK to the sculpt's wrists, hands turned to the thighs)
   and that pose becomes its rest pose.
4. Registration: MakeHuman's skin is pulled onto the sculpt's surface in smoothed steps (closest point, displacement
   field relaxed over the mesh, step size growing), so fingers land in fingers. Its internal joint markers move with
   the nearest skin.
5. The skeleton is fitted again from the moved joint markers (MPFB's own rig fitting).
6. The sculpt is reduced to an animation mesh, its face smoothed into the mask (nose and ears kept), the wrist bands
   smoothed away; MakeHuman's skin weights are copied across (nearest surface, interpolated).
7. Vertex colours and crease shade are baked, and the GLB is exported.
"""
import json
import math
import os
import sys

sys.path.insert(0, os.environ.get('BPY_PATH', '/tmp/claude-0/pybpy'))
import bpy  # noqa: E402
import addon_utils  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Matrix, Quaternion, Vector  # noqa: E402
from mathutils.bvhtree import BVHTree  # noqa: E402
from mathutils.kdtree import KDTree  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
VIDEO = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(VIDEO, 'public', 'persona')
SCULPT = os.path.join(HERE, 'sculpt-A-hunyuan.glb')
CHECK = '--check' in sys.argv
CHECK_DIR = os.environ.get('CHECK_DIR', '/tmp')
P = {
    'target_faces': 240000,      # the animation mesh (more than before: smoother silhouettes and shading)
    'band_small': 300.0,         # implicit-smoothing scales (edge units^2) of the muscle band that is softened:
    'band_large': 3000.0,        #   ~12 edges (5 cm: ab grooves, separations) up to ~55 edges (large forms kept)
    'detail': 1.0,              # how much of the sculpt's fine muscle detail survives on the body (1 = all)
    'v_chin': 0.0,               # how much the lower face narrows towards the chin
    'face_detail': 0.05,
    'face_band': None,           # a wider band for the face only, e.g. (1200, 8000); None: the body's band         # how much of the sculpted face's features survive on the mask
    'traps': 0.35,               # the traps' height above the shoulder joints is reduced by this much (0 = as sculpted)
    'neck': 1.0,                 # the visible neck is shortened to this fraction (the head sinks into the traps)
    'spike': 0.9,                # a vertex further than this x its edge length off its neighbours' mean is a spike
    'weight_smooth': 6,          # passes of skin-weight smoothing (clean bends at shoulders and armpits)
    'reg_iters': 24,             # registration steps
    'face_smooth': 150,           # smoothing passes that turn the sculpted face into the mask
    'band_smooth': 60,           # smoothing passes at the wrists (removes the bands)
}

addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService  # noqa: E402
from bl_ext.user_default.mpfb.services.locationservice import LocationService  # noqa: E402
from bl_ext.user_default.mpfb.services.rigservice import RigService  # noqa: E402
from bl_ext.user_default.mpfb.entities.rig import Rig  # noqa: E402


def log(*a):
    print('[rig]', *a, flush=True)


def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def select_only(ob):
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob


for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)

# ------------------------------------------------------------------------------------------------ 1. MakeHuman
MACROS = {'gender': 1.0, 'age': 0.5, 'muscle': 1.0, 'weight': 0.6, 'proportions': 1.0, 'height': 0.7,
          'cupsize': 0.5, 'firmness': 0.5, 'race': {'asian': 0.33, 'caucasian': 0.34, 'african': 0.33}}
mh = HumanService.create_human(macro_detail_dict=MACROS, mask_helpers=False)
select_only(mh)
bpy.ops.object.shape_key_remove(all=True, apply_mix=True)
rig = HumanService.add_builtin_rig(mh, 'mixamo')
mh.name, rig.name = 'MH', 'AtlasHeroRig'
bgi = mh.vertex_groups['body'].index
BODY = [v.index for v in mh.data.vertices if any(g.group == bgi and g.weight > 0.5 for g in v.groups)]
BODY_SET = set(BODY)
log('makehuman verts', len(mh.data.vertices), 'skin', len(BODY))

# ------------------------------------------------------------------------------------------------ 2. the sculpt
bpy.ops.import_scene.gltf(filepath=SCULPT)
sc = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name not in ('MH',)][0]
sc.name = 'AtlasHero'
select_only(sc)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
mz = [(mh.matrix_world @ mh.data.vertices[i].co).z for i in BODY]
mh_lo, mh_hi = min(mz), max(mz)
svs = [v.co.copy() for v in sc.data.vertices]
lo = Vector((min(v.x for v in svs), min(v.y for v in svs), min(v.z for v in svs)))
hi = Vector((max(v.x for v in svs), max(v.y for v in svs), max(v.z for v in svs)))
s = (mh_hi - mh_lo) / (hi.z - lo.z)
for v in sc.data.vertices:
    v.co = Vector(((v.co.x - (lo.x + hi.x) / 2) * s, (v.co.y - (lo.y + hi.y) / 2) * s, (v.co.z - lo.z) * s + mh_lo))
sc.data.update()
log('sculpt scaled by', round(s, 3))

# ------------------------------------------------------------------------------------------------ 3. MakeHuman's arms into the sculpt's pose
def arm_line(side):
    """the sculpt's arm, from below the armpit to the fingertips: centre points per height (outer interval of each slice)"""
    sx = 1 if side == 'Left' else -1
    pts = []
    zs = sorted(v.co.z for v in sc.data.vertices)
    H = zs[-1] - zs[0]
    verts = [v.co for v in sc.data.vertices if v.co.x * sx > 0]
    by = {}
    for p in verts:
        by.setdefault(int(p.z / (0.006 * H)), []).append(p)
    for k in sorted(by):
        band = sorted(by[k], key=lambda p: p.x * sx)
        xs = [p.x * sx for p in band]
        # the outermost interval: everything past the largest gap
        gaps = [(xs[i + 1] - xs[i], i) for i in range(len(xs) - 1)]
        big = [g for g in gaps if g[0] > 0.012 * H]
        if not big:
            continue
        i0 = max(big, key=lambda g: xs[g[1]])[1] + 1   # the outermost gap
        arm = band[i0:]
        if len(arm) < 6:
            continue
        c = sum((p for p in arm), Vector()) / len(arm)
        pts.append((c, max(p.x * sx for p in arm) - min(p.x * sx for p in arm)))
    return pts


arms = {}
for side in ('Left', 'Right'):
    line = arm_line(side)
    tip = min(line, key=lambda c: c[0].z)[0]
    arms[side] = (line, tip)
    log(side, 'arm samples', len(line), 'fingertip', tuple(round(c, 3) for c in tip))

bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='POSE')
pb = rig.pose.bones


def wpos(name, tail=False):
    b = pb[f'mixamorig:{name}']
    return rig.matrix_world @ (b.tail if tail else b.head)


def rot_world(bone, q):
    """rotate a pose bone by a world-space rotation"""
    b = pb[f'mixamorig:{bone}']
    bpy.context.view_layer.update()
    M = rig.matrix_world @ b.matrix
    loc = M.to_translation()
    R = q.to_matrix().to_4x4()
    newM = Matrix.Translation(loc) @ R @ Matrix.Translation(-loc) @ M
    b.matrix = rig.matrix_world.inverted() @ newM
    bpy.context.view_layer.update()


def aim(bone, child, d):
    cur = (wpos(child) - wpos(bone)).normalized()
    rot_world(bone, cur.rotation_difference(d.normalized()))


for side in ('Left', 'Right'):
    sx = 1 if side == 'Left' else -1
    line, tip = arms[side]
    hand_len = (wpos(f'{side}HandMiddle3') - wpos(f'{side}Hand')).length * 1.18
    # wrist: the point of the sculpt's arm line one hand length above the fingertip
    cand = [c for c, w in line if c.z > tip.z]
    wrist = min(cand, key=lambda c: abs((c - tip).length - hand_len))
    S = wpos(f'{side}Arm')
    a = (wpos(f'{side}ForeArm') - S).length
    b_ = (wpos(f'{side}Hand') - wpos(f'{side}ForeArm')).length
    T = wrist
    d = min((T - S).length, a + b_ - 1e-3)
    u = (T - S).normalized()
    cosA = max(-1, min(1, (a * a + d * d - b_ * b_) / (2 * a * d)))
    pole = Vector((sx * 0.3, 0.6, 0)).normalized()          # elbows out a little and back
    pn = (pole - u * pole.dot(u)).normalized()
    elbow = S + u * (a * cosA) + pn * (a * math.sqrt(1 - cosA * cosA))
    aim(f'{side}Arm', f'{side}ForeArm', elbow - S)
    aim(f'{side}ForeArm', f'{side}Hand', T - wpos(f'{side}ForeArm'))
    # the hand: fingers down to the fingertip, palm to the thigh
    aim(f'{side}Hand', f'{side}HandMiddle1', tip - wpos(f'{side}Hand'))
    idx, pin = wpos(f'{side}HandIndex1'), wpos(f'{side}HandPinky1')
    fd = (tip - wpos(f'{side}Hand')).normalized()
    across = (idx - pin)
    across = (across - fd * across.dot(fd)).normalized()
    want = Vector((0, -1, 0))                                # thumb side (index) to the front
    want = (want - fd * want.dot(fd)).normalized()
    ang = across.angle(want)
    if across.cross(want).dot(fd) < 0:
        ang = -ang
    rot_world(f'{side}Hand', Quaternion(fd, ang))
    log(side, 'wrist', tuple(round(c, 3) for c in T), 'hand', round(hand_len, 3))

bpy.ops.object.mode_set(mode='OBJECT')
# bake the pose into MakeHuman's mesh and make it the rest pose
select_only(mh)
arm_mod = [m for m in mh.modifiers if m.type == 'ARMATURE'][0]
bpy.ops.object.modifier_apply(modifier=arm_mod.name)
select_only(rig)
bpy.ops.object.mode_set(mode='POSE')
bpy.ops.pose.armature_apply(selected=False)
bpy.ops.object.mode_set(mode='OBJECT')
for n in ('Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftArm', 'LeftHand'):
    log('rest after arm pose', n, tuple(round(c, 3) for c in rig.matrix_world @ rig.data.bones['mixamorig:' + n].head_local))

# ------------------------------------------------------------------------------------------------ 4. registration
sbm = bmesh.new()
sbm.from_mesh(sc.data)
sbvh = BVHTree.FromBMesh(sbm)
mesh = mh.data
mbm = bmesh.new()
mbm.from_mesh(mesh)
mbm.verts.ensure_lookup_table()
nbr = [[e.other_vert(v).index for e in v.link_edges] for v in mbm.verts]
orig = [v.co.copy() for v in mesh.vertices]
cur = [v.co.copy() for v in mesh.vertices]
for it in range(P['reg_iters']):
    k = it / max(1, P['reg_iters'] - 1)
    disp = {}
    for i in BODY:
        hit = sbvh.find_nearest(cur[i])
        if hit[0] is not None:
            disp[i] = hit[0] - cur[i]
    # relax the displacement field over the skin: many passes early (moves as a whole), few late (detail)
    passes = int(30 * (1 - k) ** 2) + 1
    for _ in range(passes):
        nd = {}
        for i, d in disp.items():
            ns = [disp[j] for j in nbr[i] if j in disp]
            nd[i] = d * 0.5 + (sum(ns, Vector()) / len(ns)) * 0.5 if ns else d
        disp = nd
    step = 0.35 + 0.65 * k
    for i, d in disp.items():
        cur[i] = cur[i] + d * step
    err = sum((sbvh.find_nearest(cur[i])[0] - cur[i]).length for i in BODY[::40]) / len(BODY[::40])
    log(f'registration {it + 1}/{P["reg_iters"]}: mean distance {err * 1000:.1f} mm (passes {passes})')
# everything else (helpers, joint markers inside the body) moves like its nearest skin
kd = KDTree(len(BODY))
for n, i in enumerate(BODY):
    kd.insert(orig[i], n)
kd.balance()
for v in mesh.vertices:
    if v.index in BODY_SET:
        v.co = cur[v.index]
    else:
        near = kd.find_n(orig[v.index], 8)
        w = [1.0 / (dist + 1e-4) for _, _, dist in near]
        d = sum(((cur[BODY[n]] - orig[BODY[n]]) * wi for (_, n, _), wi in zip(near, w)), Vector()) / sum(w)
        v.co = orig[v.index] + d
mesh.update()
mbm.free()

# ------------------------------------------------------------------------------------------------ 5. the skeleton, moved with the skin
# Every bone head and tail moves by the same displacement field the skin moved by (inverse-distance blend of the
# nearest skin vertices), so a knuckle inside a finger moves with that finger. (Refitting from MakeHuman's joint
# markers put the first finger joints 20 cm off after the arm pose.)
def displaced(p, k=10, power=2):
    near = kd.find_n(p, k)
    w = [1.0 / (dist + 1e-4) ** power for _, _, dist in near]
    d = sum(((cur[BODY[n]] - orig[BODY[n]]) * wi for (_, n, _), wi in zip(near, w)), Vector()) / sum(w)
    return p + d


select_only(rig)
bpy.ops.object.mode_set(mode='EDIT')
inv = rig.matrix_world.inverted()
# all new positions first, from the original skeleton (moving a tail also moves a connected child's head)
plan = {}
for eb in rig.data.edit_bones:
    hw, tw = rig.matrix_world @ eb.head, rig.matrix_world @ eb.tail
    # knuckles follow their own finger; deep body joints average all the skin round them
    k, pw = (10, 2) if 'Hand' in eb.name else (60, 1)
    plan[eb.name] = (displaced(hw, k, pw), displaced(tw, k, pw), eb.roll)
    if (plan[eb.name][0] - hw).length > 0.05:
        log('large joint move', eb.name, round((plan[eb.name][0] - hw).length, 3))
for eb in rig.data.edit_bones:
    h, t, roll = plan[eb.name]
    eb.head, eb.tail, eb.roll = inv @ h, inv @ t, roll
bpy.ops.object.mode_set(mode='OBJECT')
log('skeleton moved with the skin, bones', len(rig.data.bones))

# ------------------------------------------------------------------------------------------------ 5b. softer definition, shorter neck
import numpy as np  # noqa: E402


def mesh_arrays(me):
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float64)
    me.vertices.foreach_get('co', co)
    ed = np.empty(len(me.edges) * 2, dtype=np.int64)
    me.edges.foreach_get('vertices', ed)
    return co.reshape(n, 3), ed.reshape(-1, 2)


def neighbour_mean(X, ed, n):
    acc = np.zeros_like(X)
    cnt = np.zeros(n)
    np.add.at(acc, ed[:, 0], X[ed[:, 1]])
    np.add.at(acc, ed[:, 1], X[ed[:, 0]])
    np.add.at(cnt, ed[:, 0], 1)
    np.add.at(cnt, ed[:, 1], 1)
    return acc / np.maximum(cnt, 1)[:, None]


# 1. Taubin smoothing (a shrink step then an inflate step): the fine, ripped detail goes, the big forms stay, the body
#    keeps its size. Hands get a quarter of it, so the fingers keep their shape.
co, ed = mesh_arrays(sc.data)
n = len(co)
hand_pts = np.array([list(rig.matrix_world @ rig.data.bones[f'mixamorig:{s_}Hand'].head_local) for s_ in ('Left', 'Right')])
dh = np.min(np.linalg.norm(co[:, None, :] - hand_pts[None, :, :], axis=2), axis=1)
# the head and ears keep their sculpted shape (the mask is handled on its own below)
hj = np.array(list(rig.matrix_world @ rig.data.bones['mixamorig:Head'].head_local))
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# gradual everywhere: an abrupt change of strength would itself leave a step in the surface
hand_k = ss(0.1, 0.24, dh)                                # 0 at the hand, 1 from mid-forearm up
head_k = 1 - ss(hj[2] - 0.08, hj[2] + 0.02, co[:, 2])     # 1 on the body, 0 on the head (from under the jaw up)
strength = (0.2 + 0.8 * hand_k) * (0.15 + 0.85 * head_k)
strength = strength[:, None]
import scipy.sparse as sp  # noqa: E402
from scipy.sparse.linalg import cg  # noqa: E402
A = sp.coo_matrix((np.ones(len(ed) * 2), (np.r_[ed[:, 0], ed[:, 1]], np.r_[ed[:, 1], ed[:, 0]])), shape=(n, n)).tocsr()
A.data[:] = 1.0
Lg = sp.diags(np.asarray(A.sum(axis=1)).ravel()) - A    # graph Laplacian (symmetric, positive semi-definite)


def implicit_smooth(X, t):
    """(I + t L) Y = X: unconditionally stable low-pass (no overshoot, no folds); feature scale ~ sqrt(t) edges"""
    M = (sp.identity(n) + t * Lg).tocsr()
    return np.stack([cg(M, X[:, k], x0=X[:, k], rtol=1e-7, maxiter=3000)[0] for k in range(3)], axis=1)


# band split: the muscle-separation band (between the two scales) is attenuated; the large forms, and the body's size
# (which plain smoothing would shrink), are kept exactly
orig_co = co.copy()
S_small = implicit_smooth(co, P['band_small'])
D = orig_co - S_small                                     # everything finer than the small scale
D_low = implicit_smooth(D, P['band_large'])               # ...minus its large-scale part (that is shrinkage, not detail)
band = D - D_low
keep = P['detail'] + (1 - P['detail']) * (1 - strength)   # strength 1: body; lower: hands and head keep more
# the face becomes a mask: the face-sized band (brow, eye sockets, cheekbones, mouth, chin dimple) is removed on the
# front of the head; the head's overall shape and size stay (this filter cannot shrink or fold)
# the sculpt's own nose tip, measured before anything is smoothed (the logo is placed from it)
_mid = (np.abs(co[:, 0] - hj[0]) < 0.015) & (co[:, 2] > hj[2] - 0.05) & (co[:, 2] < hj[2] + 0.15)
NOSE0 = co[_mid][np.argmin(co[_mid][:, 1])].copy()
log('sculpt nose tip', np.round(NOSE0, 3))
fc = hj + np.array([0.0, -0.09, 0.03])                    # the middle of the face, in front of the head joint
dfc = co - fc
face_r = np.sqrt((dfc[:, 0] / 0.1) ** 2 + (dfc[:, 2] / 0.12) ** 2)
face_w = (1 - ss(0.7, 1.1, face_r)) * ss(hj[1] - 0.01, hj[1] - 0.06, co[:, 1])
keep = keep[:, None] if keep.ndim == 1 else keep
co = orig_co - band * (1 - keep)
# the face: its own, wider band (whole-face forms: the muzzle, the mouth, the chin pad, the cheekbones)
if P['face_band']:   # (tried 2026-12-03 at 1200/8000: distorts the whole head; left off)
    Sf = implicit_smooth(orig_co, P['face_band'][0])
    Df = orig_co - Sf
    band_f = Df - implicit_smooth(Df, P['face_band'][1])
    co = co - band_f * (face_w * (1 - P['face_detail']))[:, None]
else:
    co = co - band * (face_w * (1 - P['face_detail']))[:, None]
_d = np.linalg.norm(band, axis=1)
log('band removed, mm  median', round(float(np.median(_d)) * 1000, 2), ' p95', round(float(np.percentile(_d, 95)) * 1000, 2),
    ' mean edge mm', round(float(np.linalg.norm(orig_co[ed[:, 0]] - orig_co[ed[:, 1]], axis=1).mean()) * 1000, 2))
sc.data.vertices.foreach_set('co', co.ravel())
sc.data.update()
log('definition softened')

# 2. the neck: the column between the base of the neck and the skull base is compressed and the head comes down with
#    it, only near the neck axis (the traps round it stay where they are)
nb_ = rig.data.bones['mixamorig:Neck']
# the visible neck: from just under the shoulder joints (the collarbones) to the skull base
z_a = (rig.matrix_world @ rig.data.bones['mixamorig:LeftArm'].head_local).z - 0.02
z_b = (rig.matrix_world @ rig.data.bones['mixamorig:Head'].head_local).z
ax_ = rig.matrix_world @ nb_.head_local
drop = (1 - P['neck']) * (z_b - z_a)


def neck_fn(p, force=False):
    r = math.hypot(p.x - ax_.x, p.y - ax_.y)
    if p.z <= z_a:
        return p
    w_neck = 1 - smoothstep(0.1, 0.17, r)                # the neck and the nape come down with the head, the traps stay
    # continuous in z: at the skull base the falloff is the neck's, and it widens to the whole head over 6 cm
    w = 1.0 if force else (w_neck if p.z <= z_b else w_neck + (1 - w_neck) * smoothstep(z_b, z_b + 0.06, p.z))
    if p.z <= z_b:
        return Vector((p.x, p.y, z_a + (p.z - z_a) * (1 - (1 - P['neck']) * w)))
    return Vector((p.x, p.y, p.z - drop * w))


for me_ in (sc.data, mh.data):
    for v in me_.vertices:
        v.co = neck_fn(v.co)
    me_.update()
select_only(rig)
bpy.ops.object.mode_set(mode='EDIT')
inv = rig.matrix_world.inverted()
# every bone moves exactly like the skin round it (same falloff), so shoulders and collarbones stay put
plan = {eb.name: (neck_fn(rig.matrix_world @ eb.head), neck_fn(rig.matrix_world @ eb.tail)) for eb in rig.data.edit_bones}
for eb in rig.data.edit_bones:
    if eb.name in plan:
        roll = eb.roll
        eb.head, eb.tail = inv @ plan[eb.name][0], inv @ plan[eb.name][1]
        eb.roll = roll
bpy.ops.object.mode_set(mode='OBJECT')
log('neck shortened by', round(drop, 3), 'm')

# ------------------------------------------------------------------------------------------------ 5c. lower, gentler traps
# The owner: "the traps are too large and too steep". Between the neck and the shoulders, everything above the
# shoulder joints is brought down towards them (heights above the joints scaled by 1 - traps). A smooth field (no
# hard edges): it fades in from the side of the neck, out before the deltoids, and out below the joints.
if P['traps'] > 0:
    sh_l = rig.matrix_world @ rig.data.bones['mixamorig:LeftArm'].head_local
    z_sh = sh_l.z
    nck = rig.matrix_world @ rig.data.bones['mixamorig:Neck'].head_local
    co, ed = mesh_arrays(sc.data)
    r = np.hypot(co[:, 0] - nck.x, co[:, 1] - nck.y)
    zc = co[:, 2]
    k = ss(0.065, 0.1, r) * (1 - ss(0.17, 0.235, r)) * ss(z_sh - 0.03, z_sh + 0.01, zc) * (1 - ss(z_sh + 0.2, z_sh + 0.26, zc))
    co[:, 2] = np.where(zc > z_sh, z_sh + (zc - z_sh) * (1 - P['traps'] * k), zc)
    sc.data.vertices.foreach_set('co', co.ravel())
    sc.data.update()
    log('traps lowered', P['traps'])

# ------------------------------------------------------------------------------------------------ 6. the animation mesh
select_only(sc)
dec = sc.modifiers.new('Decimate', 'DECIMATE')
dec.ratio = min(1.0, P['target_faces'] / max(1, len(sc.data.polygons)))
bpy.ops.object.modifier_apply(modifier=dec.name)
log('animation mesh faces', len(sc.data.polygons))
# no stray fragments: keep only the largest connected piece
bm = bmesh.new()
bm.from_mesh(sc.data)
bm.verts.ensure_lookup_table()
seen, parts = set(), []
for v0 in bm.verts:
    if v0.index in seen:
        continue
    stack, part = [v0], []
    seen.add(v0.index)
    while stack:
        v = stack.pop()
        part.append(v)
        for e in v.link_edges:
            o = e.other_vert(v)
            if o.index not in seen:
                seen.add(o.index)
                stack.append(o)
    parts.append(part)
parts.sort(key=len, reverse=True)
loose = [v for part in parts[1:] for v in part]
if loose:
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
bm.to_mesh(sc.data)
bm.free()
log('loose fragments removed', len(parts) - 1, 'pieces,', len(loose), 'verts')
bm = bmesh.new()
bm.from_mesh(sc.data)
before = len(bm.verts)
bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
open_e = [e for e in bm.edges if e.is_boundary]
log('merged duplicate verts', before - len(bm.verts), '; open edges left', len(open_e),
    'z', round(min((e.verts[0].co.z for e in open_e), default=0), 3), '..', round(max((e.verts[0].co.z for e in open_e), default=0), 3))
bm.to_mesh(sc.data)
bm.free()

bones = {b.name.replace('mixamorig:', ''): rig.matrix_world @ b.head_local for b in rig.data.bones}
bone_tail = {b.name.replace('mixamorig:', ''): rig.matrix_world @ b.tail_local for b in rig.data.bones}
head_j, neck_j = bones['Head'], bones['Neck']
sv = sc.data.vertices
top_z = max(v.co.z for v in sv)

# the face becomes the mask: smooth the front of the head below the brow, keeping the nose and the ears
bm = bmesh.new()
bm.from_mesh(sc.data)
bm.verts.ensure_lookup_table()
# the nose tip: the most forward point near the middle line, between the head joint and the top of the head
mid = [v for v in bm.verts if abs(v.co.x - head_j.x) < 0.015 and head_j.z - 0.05 < v.co.z < top_z - 0.08]
nose_c = min(mid, key=lambda v: v.co.y).co.copy()
face, keep = [], []
for v in bm.verts:
    d = v.co - nose_c
    # the face: an ellipse centred a little above the nose tip, taking in the brow, the eye sockets, the cheeks, the
    # mouth and the chin; on the front of the head only (the ears and the skull keep their shape)
    dc = d - Vector((0, 0, 0.025))
    r = Vector((dc.x / 0.105, 0, dc.z / 0.13)).length
    if r > 1.0 or d.y > 0.075 or v.normal.y > 0.15:
        continue
    face.append(v)
    dn = Vector((d.x / 0.016, 0, (d.z - 0.004) / 0.026)).length
    edge = smoothstep(1.0, 0.6, r) * smoothstep(0.15, -0.25, v.normal.y)   # long fade at the border and round the sides
    keep.append((v, edge * (0.55 + 0.45 * smoothstep(0.6, 1.4, dn))))   # the nose stays as a small soft bump
for _ in range(P['face_smooth']):
    for v, w in keep:
        ns = [e.other_vert(v).co for e in v.link_edges]
        v.co = v.co.lerp(sum(ns, Vector()) / len(ns), 0.5 * w)

# the V chin: below the nose the lower face narrows towards the chin (the owner's reference tapers to a V); the front
# of the jaw narrows most, the back of the jaw under the ears not at all, so the head keeps its width at the ears
chin_v = min((v for v in bm.verts if abs(v.co.x - head_j.x) < 0.02 and v.co.y < nose_c.y + 0.05 and nose_c.z - 0.12 < v.co.z < nose_c.z
               and v.normal.y < -0.3),
             key=lambda v: v.co.z).co.copy()
for v in bm.verts:
    p = v.co
    if not (chin_v.z - 0.02 < p.z < nose_c.z) or abs(p.x - head_j.x) > 0.13:
        continue
    t = smoothstep(nose_c.z, chin_v.z, p.z)                 # 0 at the nose, 1 at the chin
    front = smoothstep(head_j.y + 0.02, head_j.y - 0.06, p.y)   # 0 at the back of the jaw, 1 at the face
    k = 1 - P['v_chin'] * t * front
    p.x = head_j.x + (p.x - head_j.x) * k
log('V chin, chin at z', round(chin_v.z, 3))

# the suit hides nipples: MakeHuman marks its nipples, and after registration they sit on the sculpt's chest; smooth a
# small disc round each
nip_g = mh.vertex_groups['nipple'].index if 'nipple' in mh.vertex_groups else None
seeds = []
if nip_g is not None:
    for sx in (1, -1):
        pts = [mh.data.vertices[i].co for i in BODY if mh.data.vertices[i].co.x * sx > 0
               and any(g.group == nip_g and g.weight > 0.3 for g in mh.data.vertices[i].groups)]
        if pts:
            seeds.append(sum(pts, Vector()) / len(pts))
# refine each seed to the sculpt's own nipple: the most protruding small bump within 6 cm (offset along the normal
# from the average of its 3-ring neighbourhood)
refined = []
for s_ in seeds:
    cand = [v for v in bm.verts if (v.co - s_).length < 0.06 and v.normal.y < -0.3]
    best, best_b = None, -1
    for v in cand:
        ring, frontier = {v}, {v}
        for _ in range(3):
            frontier = {e.other_vert(u) for u in frontier for e in u.link_edges} - ring
            ring |= frontier
        avg = sum((u.co for u in ring), Vector()) / len(ring)
        b_ = (v.co - avg).dot(v.normal)
        if b_ > best_b:
            best, best_b = v, b_
    refined.append(best.co.copy() if best else s_)
# (checked on a rest-pose grid render: the refined spots are the sculpt's nipples, at x +-0.15, z 1.445)
seeds = refined
nip = [v for v in bm.verts if any((v.co - s_).length < 0.04 for s_ in seeds)]
for _ in range(150):
    for v in nip:
        d = min((v.co - s_).length for s_ in seeds)
        ns = [e.other_vert(v).co for e in v.link_edges]
        v.co = v.co.lerp(sum(ns, Vector()) / len(ns), 0.5 * smoothstep(0.04, 0.02, d))
log('nipples smoothed at', [tuple(round(c, 3) for c in s_) for s_ in seeds], len(nip), 'verts')
log('face verts smoothed into the mask', len(face))

# the wrist bands: smooth a ring round each wrist joint
for side in ('Left', 'Right'):
    wj = bones[f'{side}Hand']
    fa = (bones[f'{side}Hand'] - bones[f'{side}ForeArm']).normalized()
    ring = [v for v in bm.verts if -0.07 < (v.co - wj).dot(fa) < 0.03 and ((v.co - wj) - fa * (v.co - wj).dot(fa)).length < 0.08]
    for _ in range(P['band_smooth']):
        for v in ring:
            ns = [e.other_vert(v).co for e in v.link_edges]
            t_ = (v.co - wj).dot(fa)
            k_ = smoothstep(-0.07, -0.045, t_) * (1 - smoothstep(0.005, 0.03, t_))   # fades out at both ends of the zone
            v.co = v.co.lerp(sum(ns, Vector()) / len(ns), 0.5 * k_)
    log(side, 'wrist ring verts', len(ring))
bm.to_mesh(sc.data)
bm.free()
sc.data.update()

# final clean-up: no tiny pieces sticking out. A vertex that sits far off the mean of its neighbours (relative to the
# local edge length) is a spike or a pit; pull it, and its ring, back. Repeated until none are left.
co, ed = mesh_arrays(sc.data)
n = len(co)
for it in range(10):
    m = neighbour_mean(co, ed, n)
    elen = np.zeros(n)
    cnt = np.zeros(n)
    L_ = np.linalg.norm(co[ed[:, 0]] - co[ed[:, 1]], axis=1)
    np.add.at(elen, ed[:, 0], L_); np.add.at(elen, ed[:, 1], L_)
    np.add.at(cnt, ed[:, 0], 1); np.add.at(cnt, ed[:, 1], 1)
    elen /= np.maximum(cnt, 1)
    off = np.linalg.norm(co - m, axis=1) / np.maximum(elen, 1e-6)
    bad = off > P['spike']
    if not bad.any():
        break
    # grow by one ring so the fix blends
    ring = bad.copy()
    ring[ed[bad[ed[:, 0]], 1]] = True
    ring[ed[bad[ed[:, 1]], 0]] = True
    for _ in range(4):
        co[ring] = 0.5 * co[ring] + 0.5 * neighbour_mean(co, ed, n)[ring]
    log(f'spike pass {it + 1}: {int(bad.sum())} spikes')
sc.data.vertices.foreach_set('co', co.ravel())
sc.data.update()

# skin weights: copied from MakeHuman's registered skin (nearest surface point, interpolated)
for g in mh.vertex_groups:
    if g.name.startswith('mixamorig:'):
        sc.vertex_groups.new(name=g.name)
mbvh_bm = bmesh.new()
mbvh_bm.from_mesh(mh.data)
# keep only the skin faces for the lookup (helpers live inside the body)
bmesh.ops.delete(mbvh_bm, geom=[v for v in mbvh_bm.verts if v.index not in BODY_SET], context='VERTS')
mbvh_bm.verts.ensure_lookup_table()
mbvh_bm.faces.ensure_lookup_table()
mvh = BVHTree.FromBMesh(mbvh_bm)
dl = mbvh_bm.verts.layers.deform.active
name_of = {g.index: g.name for g in mh.vertex_groups if g.name.startswith('mixamorig:')}
dst = {g.name: g for g in sc.vertex_groups}
acc_groups = {}
for v in sc.data.vertices:
    loc, nrm, fi, dist = mvh.find_nearest(v.co)
    f = mbvh_bm.faces[fi]
    # barycentric-ish: inverse-distance weights of the face's corners
    ws = [1.0 / ((c.co - loc).length + 1e-5) for c in f.verts]
    tot = sum(ws)
    acc = {}
    for c, w in zip(f.verts, ws):
        for gi, gw in c[dl].items():
            if gi in name_of:
                acc[gi] = acc.get(gi, 0.0) + gw * w / tot
    # keep the 4 strongest, normalised
    top = sorted(acc.items(), key=lambda kv: -kv[1])[:4]
    t = sum(w for _, w in top) or 1.0
    for gi, w in top:
        if w / t > 0.01:
            dst[name_of[gi]].add([v.index], w / t, 'REPLACE')
mbvh_bm.free()
# smooth the skin weights over the surface (clean bends: no abrupt weight steps at shoulders and armpits), then keep
# the four strongest per vertex
gnames = [g.name for g in sc.vertex_groups]
N_ = len(sc.data.vertices)
W = np.zeros((N_, len(gnames)))
for v in sc.data.vertices:
    for g in v.groups:
        W[v.index, g.group] = g.weight
_, ed2 = mesh_arrays(sc.data)
for _ in range(P['weight_smooth']):
    W = 0.5 * W + 0.5 * neighbour_mean(W, ed2, N_)
top4 = np.argsort(-W, axis=1)[:, :4]
for gi in range(len(gnames)):
    sc.vertex_groups[gi].remove(list(range(N_)))
for i in range(N_):
    idx = top4[i]
    ws = W[i, idx]
    t = ws.sum()
    for gi, w in zip(idx, ws):
        if t > 0 and w / t > 0.01:
            sc.vertex_groups[int(gi)].add([i], float(w / t), 'REPLACE')
log('skin weights smoothed', P['weight_smooth'], 'passes')

# hands: the copied weights blend neighbouring fingers (the sculpt's fingers sit close together), so every hand vertex
# is re-weighted from geometry: it follows the finger bone it sits round (distance to each bone segment, Gaussian
# falloff), and the forearm's share at the wrist is kept.
def seg_dist(p, a, b):
    ab = b - a
    t = max(0.0, min(1.0, (p - a).dot(ab) / max(1e-9, ab.dot(ab))))
    return (p - (a + ab * t)).length


HB = PARAMS_HAND = {'sigma': 0.011}
for side in ('Left', 'Right'):
    names = [f'mixamorig:{side}Hand'] + [f'mixamorig:{side}Hand{f}{j}' for f in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky') for j in (1, 2, 3)]
    segs = {}
    for n in names:
        b = rig.data.bones[n]
        h, t = rig.matrix_world @ b.head_local, rig.matrix_world @ b.tail_local
        if n.endswith('3') and 'Hand' in n:
            t = t + (t - h) * 0.6                      # the fingertip lies past the last joint's tail
        segs[n] = (h, t)
    gi = {n: sc.vertex_groups[n].index for n in names}
    hand_set = set(gi.values())
    fore = sc.vertex_groups[f'mixamorig:{side}ForeArm']
    n_done = 0
    for v in sc.data.vertices:
        hw = sum(g.weight for g in v.groups if g.group in hand_set)
        if hw < 0.05:
            continue
        ws = {n: math.exp(-(seg_dist(v.co, a, b) / HB['sigma']) ** 2) for n, (a, b) in segs.items()}
        top = sorted(ws.items(), key=lambda kv: -kv[1])[:3]
        tot = sum(w for _, w in top)
        if tot < 1e-6:
            continue
        for n in names:
            sc.vertex_groups[n].remove([v.index])
        for n, w in top:
            if w / tot > 0.02:
                sc.vertex_groups[n].add([v.index], hw * w / tot, 'REPLACE')
        n_done += 1
    log(side, 'hand vertices re-weighted from geometry', n_done)

select_only(sc)
sc.parent = rig
mod = sc.modifiers.new('Armature', 'ARMATURE')
mod.object = rig
log('weights transferred')

# ------------------------------------------------------------------------------------------------ 7. colours, crease shade, export
mesh = sc.data
sh = bones['LeftArm']
z_top, z_bot = sh.z + 0.035, sh.z - 0.12
hand_groups = {g.index for g in sc.vertex_groups if 'Hand' in g.name}
fore_groups = {g.index for g in sc.vertex_groups if 'ForeArm' in g.name}
col = mesh.color_attributes.new('Ember', 'FLOAT_COLOR', 'POINT')
for v in mesh.vertices:
    e = smoothstep(z_bot, z_top, v.co.z)
    hw = sum(g.weight for g in v.groups if g.group in hand_groups)
    fw = sum(g.weight for g in v.groups if g.group in fore_groups)
    gl = hw / (hw + fw) if hw + fw > 1e-6 else 0.0
    col.data[v.index].color = (e, gl, 1.0, 0.0)            # B = 1, A = 0: no drawn lines on the sculpt
mesh.color_attributes.active_color = col
# crease shade from the sculpt's own forms
bm = bmesh.new()
bm.from_mesh(mesh)
bm.verts.ensure_lookup_table()
bm.normal_update()
cav = []
for v in bm.verts:
    acc, n_ = 0.0, 0
    for e in v.link_edges:
        d = e.other_vert(v).co - v.co
        if d.length > 1e-7:
            acc += v.normal.dot(d.normalized())
            n_ += 1
    cav.append(acc / max(1, n_))
for _ in range(4):
    cav = [0.5 * cav[v.index] + 0.5 * sum(cav[e.other_vert(v).index] for e in v.link_edges) / max(1, len(v.link_edges)) for v in bm.verts]
bm.free()
ao = mesh.attributes.new('_AO', 'FLOAT', 'POINT')
for i, c in enumerate(cav):
    ao.data[i].value = 1.0 - smoothstep(0.004, 0.06, c) * 0.35
for p in mesh.polygons:
    p.use_smooth = True
mat = bpy.data.materials.new('Suit')
mesh.materials.clear()
mesh.materials.append(mat)

# metadata: the logo square on the face (front projection, rest pose)
head_vs = [v.co for v in mesh.vertices if v.co.z > head_j.z - 0.03 and abs(v.co.x - head_j.x) < 0.13 and abs(v.co.y - head_j.y) < 0.15]
h_top = max(p.z for p in head_vs)
chin = min(p.z for p in head_vs if p.y < head_j.y - 0.03 and abs(p.x - head_j.x) < 0.03)
h_h = h_top - chin
ear_band = [p for p in head_vs if abs(p.z - (h_top - 0.5 * h_h)) < 0.01]
h_w = max(p.x for p in ear_band) - min(p.x for p in ear_band)
front_y = min(p.y for p in head_vs)


def to_gltf(p):
    return [round(p.x, 5), round(p.z, 5), round(-p.y, 5)]


os.makedirs(OUT, exist_ok=True)
meta = {
    'units': 'metres (MakeHuman scale), glTF axes (Y up, the character faces +Z)',
    'source': 'sculpt-A-hunyuan.glb, rigged by rig_sculpt.py',
    'height': round(max(v.co.z for v in mesh.vertices), 4),
    # the logo is centred a little above the nose tip (the reference: the lower petals end just above the nostrils)
    'face': {'centre': to_gltf(Vector((head_j.x, front_y, float(NOSE0[2]) + 0.045))), 'width': round(h_w * 0.74, 4),
             'height': round(h_h, 4)},
    'head_bone_rest': to_gltf(head_j),
    'bones': [b.name for b in rig.data.bones],
}
with open(os.path.join(OUT, 'hero.json'), 'w') as f:
    json.dump(meta, f, indent=1)
bpy.data.objects.remove(mh)
bpy.ops.object.select_all(action='DESELECT')
sc.select_set(True)
rig.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'hero.glb'), export_format='GLB', use_selection=True,
                          export_skins=True, export_animations=False, export_morph=False,
                          export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_yup=True,
                          export_attributes=True, export_apply=False, export_materials='PLACEHOLDER')
log('wrote', os.path.join(OUT, 'hero.glb'), 'verts', len(mesh.vertices), 'head h/w', round(h_h, 3), round(h_w, 3))
