// The Atlas Hero's rig: loading the GLB (built by video/persona/hero/build_hero.py) and posing it every frame.
// World axes: Y up, the hero faces +Z (the camera), his left hand is +X. Units are metres.
//
// A pose is applied from scratch each frame (reset to rest, then FK on spine/head/legs, two-bone IK on the arms, then
// hand orientation and finger curls), so any frame renders the same on its own, which is what Remotion needs.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { staticFile } from 'remotion'
import { WINGS } from '../components/brand'

export type V3 = [number, number, number]
export type Side = 'L' | 'R'

export interface HandPose {
  /** wrist position in world space */
  pos: V3
  /** where the fingers point (world), and where the palm faces (world); re-orthogonalised */
  dir: V3
  palm: V3
  /** 0 = open, 1 = fist */
  curl: number
  /** 0..1: the index finger stays straight while the others curl (pointing) */
  point?: number
  /** elbow hint (world direction the elbow should bend toward) */
  pole?: V3
}

export interface HeroPose {
  /** spine bend forward (+) / back, turn left (+) / right, side tilt (radians) */
  lean: number
  turn: number
  tilt: number
  /** head: yaw left(+)/right, pitch down(+)/up, roll (radians) */
  yaw: number
  pitch: number
  roll: number
  /** shoulders up (radians of clavicle lift) */
  shrug: number
  /** breathing phase amount 0..1 (procedural) */
  breath: number
  L: HandPose
  R: HandPose
}

export interface HeroMeta {
  height: number
  face: { centre: V3; width: number; height: number }
}

// ------------------------------------------------------------------------------------------------ loading
let cache: Promise<{ scene: THREE.Group; meta: HeroMeta }> | null = null
export function loadHero() {
  if (!cache) {
    cache = Promise.all([
      new GLTFLoader().loadAsync(staticFile('persona/hero.glb')),
      fetch(staticFile('persona/hero.json')).then((r) => r.json() as Promise<HeroMeta>),
    ]).then(([gltf, meta]) => ({ scene: gltf.scene, meta }))
  }
  return cache
}

/** collarbones forward and down (radians) */
const PROTRACT = 0
const SETTLE = 0
/** MakeHuman's head rests tipped forward; this levels it (pitch 0 = looking straight ahead) */
const HEAD_LEVEL = -0.02
/** gloved hero hands are bigger than MakeHuman's */
const HAND_SCALE = 1.0

const norm = (n: string) => n.replace(/[^A-Za-z0-9]/g, '').replace(/^mixamorig/, '')

// ------------------------------------------------------------------------------------------------ the logo on the mask
/**
 * The mask's face, drawn into a square texture that the shader projects from the front onto the rest-pose head:
 * the app's logo wings in white (alpha + red channel) and, below them, the two nostrils of the owner's reference
 * (alpha, red 0 = ink).
 */
function logoTexture() {
  const S = 1024
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  g.save()
  // glyph viewBox: x -102..102, y -129..89 (218 tall). Fit it to the square, centred.
  const k = S / 218
  g.translate(S / 2, S / 2 + (-129 + 89) / 2 * -k)
  g.scale(k, k)
  g.fillStyle = '#fff'
  for (const d of WINGS) g.fill(new Path2D(d))
  g.restore()
  // nostrils: 45% of the square below its centre, 9.5% either side (measured on the reference)
  g.fillStyle = '#000'
  for (const sx of [-1, 1]) {
    g.save()
    g.translate(S / 2 + sx * 0.095 * S, S * 0.95)
    g.rotate(sx * -0.45)
    g.beginPath()
    g.ellipse(0, 0, 0.016 * S, 0.032 * S, 0, 0, Math.PI * 2)
    g.fill()
    g.restore()
  }
  const t = new THREE.CanvasTexture(c)
  t.anisotropy = 8
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export const HERO_COLORS = { suit: '#F4F2EF', ember: '#F26A1B', petal: '#FFFFFF', ink: '#2a1308' }

/**
 * Cel-shading ramp, indexed by N.L (0..1): flat bands with soft, anti-aliased steps between them (a matte, drawn
 * look; hard 1-texel steps show every facet of the mesh as a jagged edge).
 */
function toonGradient(bands = [0.52, 0.78, 1.0], edges = [0.55, 0.82], soft = 0.035) {
  const N = 256
  const data = new Uint8Array(N)
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N
    let v = bands[0]
    edges.forEach((e, k) => {
      const t = Math.min(1, Math.max(0, (x - (e - soft)) / (2 * soft)))
      v += (bands[k + 1] - bands[k]) * t * t * (3 - 2 * t)
    })
    data[i] = Math.round(v * 255)
  }
  const t = new THREE.DataTexture(data, N, 1, THREE.RedFormat)
  t.minFilter = t.magFilter = THREE.LinearFilter
  t.generateMipmaps = false
  t.needsUpdate = true
  return t
}

/**
 * The suit, comic style: flat cel bands, the ember gradient and the mask logo from the vertex data, a cuff line where
 * the glove meets the sleeve, halftone dots in the shadow bands and a fine print grain.
 */
/**
 * 'matte' (the owner's choice, 2026-12-02): soft, smooth stylised-3D shading like the reference image, the sculpt's own
 * forms carrying the definition. 'comic': flat cel bands, halftone and an ink outline (the earlier look).
 */
export type HeroStyle = 'matte' | 'comic'

function suitMaterial(meta: HeroMeta, style: HeroStyle = 'matte') {
  const comic = style === 'comic'
  const m: THREE.Material = comic
    ? new THREE.MeshToonMaterial({ color: '#ffffff', vertexColors: true, gradientMap: toonGradient() })
    : new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.78, metalness: 0 })
  const tex = logoTexture()
  const w = meta.face.width
  const [cx, cy] = meta.face.centre
  const uniforms = {
    uSuit: { value: new THREE.Color(HERO_COLORS.suit) },
    uEmber: { value: new THREE.Color(HERO_COLORS.ember) },
    uPetal: { value: new THREE.Color(HERO_COLORS.petal) },
    uInk: { value: new THREE.Color(HERO_COLORS.ink) },
    uLogoMap: { value: tex },
    uLogo: { value: new THREE.Vector4(cx, cy, w, w) },
    /** x: squint (0..1, petals narrow vertically), y: glow */
    uExpr: { value: new THREE.Vector2(0, 0) },
    /** definition-line width, as a fraction of the stored distance range (2 cm) */
    uInkW: { value: 0.18 },
    /** halftone: cell size (px), strength */
    uDots: { value: new THREE.Vector2(5, 0.16) },
  }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest;\nvarying vec3 vRestN;\nattribute float _ao;\nvarying float vAO;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;\nvRestN = normal;\nvAO = _ao;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vRest;
varying vec3 vRestN;
varying float vAO;
uniform vec3 uSuit; uniform vec3 uEmber; uniform vec3 uPetal; uniform vec3 uInk;
uniform sampler2D uLogoMap; uniform vec4 uLogo; uniform vec2 uExpr; uniform vec2 uDots; uniform float uInkW;
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`)
      .replace('#include <color_fragment>', `
#ifdef USE_COLOR
  float e = clamp(vColor.r, 0.0, 1.0);
  float glove = clamp(vColor.g, 0.0, 1.0);
  // the definition lines (collarbones, sternum, pecs, deltoids, neck): B holds a signed distance (line at 0.5),
  // A its strength (fades the line at its ends)
  float inkd = abs(vColor.b - 0.5) * 2.0;
  #ifdef USE_COLOR_ALPHA
    float inkA = clamp(vColor.a, 0.0, 1.0);
  #else
    float inkA = 0.0;
  #endif
  float inkLine = (1.0 - smoothstep(uInkW * inkA, uInkW * inkA + fwidth(inkd) * 1.2, inkd)) * smoothstep(0.05, 0.35, inkA);
#else
  float e = 0.0; float glove = 0.0; float inkLine = 0.0;
#endif
  // ember: a comic gradient, softened a little less than the raw ramp
  // (blended in display space: a linear blend of orange into white goes pink in the middle)
  diffuseColor.rgb = pow(mix(pow(uSuit, vec3(1.0 / 2.2)), pow(uEmber, vec3(1.0 / 2.2)), smoothstep(0.0, 1.0, e)), vec3(2.2));
  // the glove cuff: a thin ink line where the glove meets the sleeve
  float cuff = 1.0 - smoothstep(0.0, fwidth(glove) * 1.5 + 0.02, abs(glove - 0.5));
  diffuseColor.rgb = mix(diffuseColor.rgb, uInk, cuff * ${comic ? '0.85' : '0.0'});
  vec2 luv = vec2((vRest.x - uLogo.x) / uLogo.z + 0.5, (vRest.y - uLogo.y) / uLogo.w + 0.5);
  vec2 puv = luv;
  // squint: compress each wing towards the glyph's horizontal axis (the nostrils stay)
  puv.y = 0.5 + (puv.y - 0.5) / max(0.05, 1.0 - 0.6 * uExpr.x);
  float inside = step(0.0, luv.x) * step(luv.x, 1.0) * step(0.0, luv.y) * step(luv.y, 1.0) * smoothstep(0.15, 0.4, vRestN.z) * step(${(cy - meta.face.height * 0.75).toFixed(4)}, vRest.y);
  vec4 lw = texture2D(uLogoMap, puv);
  vec4 ln = texture2D(uLogoMap, luv);
  float petal = lw.a * lw.r * inside;
  float nostril = ln.a * (1.0 - ln.r) * inside;
  diffuseColor.rgb = mix(diffuseColor.rgb, uPetal, petal);
  diffuseColor.rgb = mix(diffuseColor.rgb, uInk, nostril);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += uPetal * petal * (0.12 + uExpr.y);`)
      .replace('#include <opaque_fragment>', `
  // halftone in the shade, by how much darker than its own colour this pixel is lit
  float base = max(0.02, dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)));
  float lit = dot(outgoingLight, vec3(0.299, 0.587, 0.114)) / base;
  vec2 cell = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDots.x;
  // only the deepest shade gets dots, and small ones: a matte print, not blotches
  float rad = ${comic ? 'clamp((0.62 - lit) * 1.1, 0.0, 0.42)' : '0.0'} * (1.0 - petal);
  float dotm = 1.0 - smoothstep(rad - 0.08, rad + 0.08, length(fract(cell) - 0.5));
  outgoingLight *= 1.0 - dotm * uDots.y;
  // painted-in shade in the creases (the build's cavity map), never on the logo
  outgoingLight *= mix(1.0, vAO, 1.0 - petal);
  // print grain
  outgoingLight *= ${comic ? '0.985 + 0.03' : '0.993 + 0.014'} * hash12(floor(gl_FragCoord.xy));
  outgoingLight = mix(outgoingLight, uInk, inkLine * 0.85);
  #include <opaque_fragment>`)
  }
  return { material: m, uniforms }
}

/** the ink outline: the same skinned mesh, pushed out along its normals and drawn inside-out in ink */
function outlineMaterial(thickness: number) {
  const m = new THREE.MeshBasicMaterial({ color: HERO_COLORS.ink, side: THREE.BackSide })
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uInkW = { value: thickness }
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uInkW;')
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\ntransformed += normalize(objectNormal) * uInkW;')
  }
  return m
}

// ------------------------------------------------------------------------------------------------ the rig instance
export class HeroRig {
  root: THREE.Group
  bones: Record<string, THREE.Bone> = {}
  rest = new Map<THREE.Bone, { q: THREE.Quaternion; p: THREE.Vector3 }>()
  meta: HeroMeta
  uniforms: ReturnType<typeof suitMaterial>['uniforms']
  scale: number
  /** the head's world rotation in the rest pose (the mask faces +Z there) */
  headRest0 = new THREE.Quaternion()

  /** style 'none': no material at all (posing only, e.g. scripts/hero_pose.mts outside the browser) */
  constructor(src: THREE.Group, meta: HeroMeta, height = 1.88, style: HeroStyle | 'none' = 'matte') {
    this.meta = meta
    this.root = new THREE.Group()
    const model = cloneSkinned(src) as THREE.Group
    this.scale = height / meta.height
    model.scale.setScalar(this.scale)
    this.root.add(model)
    const { material, uniforms } = style === 'none'
      ? { material: new THREE.MeshBasicMaterial(), uniforms: null as unknown as ReturnType<typeof suitMaterial>['uniforms'] }
      : suitMaterial(meta, style)
    this.uniforms = uniforms
    const skinned: THREE.SkinnedMesh[] = []
    model.traverse((o) => {
      if ((o as THREE.Bone).isBone) {
        const b = o as THREE.Bone
        this.bones[norm(b.name)] = b
        this.rest.set(b, { q: b.quaternion.clone(), p: b.position.clone() })
      }
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) skinned.push(o as THREE.SkinnedMesh)
    })
    for (const sm of skinned) {
      sm.material = material
      sm.castShadow = true
      sm.frustumCulled = false
      if (style !== 'comic') continue
      // the ink line around him: ~3.5 mm, in model units
      const ink = new THREE.SkinnedMesh(sm.geometry, outlineMaterial(0.0035 / this.scale))
      ink.bind(sm.skeleton, sm.bindMatrix)
      ink.position.copy(sm.position)
      ink.quaternion.copy(sm.quaternion)
      ink.scale.copy(sm.scale)
      ink.frustumCulled = false
      sm.parent!.add(ink)
    }
    this.root.updateMatrixWorld(true)
    this.b('Head').getWorldQuaternion(this.headRest0)
    this.measureRestPalms()
  }

  b(name: string) {
    const bone = this.bones[name]
    if (!bone) throw new Error('no bone ' + name)
    return bone
  }

  reset() {
    for (const [b, r] of this.rest) {
      b.quaternion.copy(r.q)
      b.position.copy(r.p)
    }
    this.b('LeftHand').scale.setScalar(HAND_SCALE)
    this.b('RightHand').scale.setScalar(HAND_SCALE)
    this.root.updateMatrixWorld(true)
  }

  wp(name: string) {
    return this.b(name).getWorldPosition(new THREE.Vector3())
  }

  /** rotate a bone by a world-space rotation (keeps its children's local transforms) */
  rotW(bone: THREE.Bone, q: THREE.Quaternion) {
    const pq = bone.parent ? bone.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion()
    const local = pq.clone().invert().multiply(q).multiply(pq)
    bone.quaternion.premultiply(local)
    bone.updateMatrixWorld(true)
  }

  rotAxis(name: string, axis: V3, angle: number) {
    if (!angle) return
    this.rotW(this.b(name), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...axis).normalize(), angle))
  }

  /** turn `bone` so the direction from it to `child` points along `dir` (world) */
  aim(bone: string, child: string, dir: THREE.Vector3) {
    const from = this.wp(child).sub(this.wp(bone)).normalize()
    this.rotW(this.b(bone), new THREE.Quaternion().setFromUnitVectors(from, dir.clone().normalize()))
  }

  // ---------------------------------------------------------------------------------------------- pose
  apply(p: HeroPose) {
    this.reset()
    // seated: thighs forward, shins down
    for (const s of ['Left', 'Right']) {
      this.aim(`${s}UpLeg`, `${s}Leg`, new THREE.Vector3(s === 'Left' ? 0.1 : -0.1, -0.36, 1)) // thighs slope down, knees under the desk
      this.aim(`${s}Leg`, `${s}Foot`, new THREE.Vector3(0, -1, 0.05))
      this.aim(`${s}Foot`, `${s}ToeBase`, new THREE.Vector3(0, -0.25, 1))
    }
    // spine: spread the bend over three bones; breathing lifts the chest
    const br = p.breath
    for (const [bone, share] of [['Spine', 0.3], ['Spine1', 0.35], ['Spine2', 0.35]] as const) {
      this.rotAxis(bone, [1, 0, 0], p.lean * share - (bone === 'Spine2' ? br * 0.02 : 0))
      this.rotAxis(bone, [0, 1, 0], p.turn * share)
      this.rotAxis(bone, [0, 0, 1], -p.tilt * share)
    }
    // head and neck. Pitch is absolute: whatever the spine and MakeHuman's forward neck do, pitch 0 is the face
    // looking straight ahead (a head tipped down shows its flat-looking top and the underside of the jaw)
    for (const [bone, share] of [['Neck', 0.4], ['Head', 0.6]] as const) {
      this.rotAxis(bone, [0, 1, 0], p.yaw * share)
      this.rotAxis(bone, [0, 0, 1], -p.roll * share)
    }
    this.rotAxis('Neck', [1, 0, 0], p.pitch * 0.35)
    const head = this.b('Head')
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(head.getWorldQuaternion(new THREE.Quaternion()).multiply(this.headRest0.clone().invert()))
    const now = Math.atan2(-fwd.y, Math.hypot(fwd.x, fwd.z))
    const axis = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), fwd).normalize()
    this.rotW(head, new THREE.Quaternion().setFromAxisAngle(axis, p.pitch + HEAD_LEVEL - now))
    // shoulders: relaxed and a little rounded forward when seated (narrower in front view, like the reference)
    this.rotAxis('LeftShoulder', [0, 1, 0], -PROTRACT)
    this.rotAxis('RightShoulder', [0, 1, 0], PROTRACT)
    this.rotAxis('LeftShoulder', [0, 0, 1], p.shrug - SETTLE + br * 0.015)
    this.rotAxis('RightShoulder', [0, 0, 1], -(p.shrug - SETTLE + br * 0.015))
    this.arm('L', p.L)
    this.arm('R', p.R)
  }

  private arm(side: Side, h: HandPose, depth = 0) {
    const s = side === 'L' ? 'Left' : 'Right'
    const sx = side === 'L' ? 1 : -1
    if (depth === 0) {
      // remember the arm chain before solving, so the desk check can solve it again from the same start
      this.armSnapshot = Object.entries(this.bones)
        .filter(([n]) => n.startsWith(s) && (n.includes('Arm') || n.includes('Hand')))
        .map(([, b]) => [b, b.quaternion.clone()] as [THREE.Bone, THREE.Quaternion])
    }
    const up = `${s}Arm`, fore = `${s}ForeArm`, hand = `${s}Hand`
    const S = this.wp(up), E = this.wp(fore), H = this.wp(hand)
    const T = new THREE.Vector3(...h.pos)
    const a = E.distanceTo(S), bl = H.distanceTo(E)
    const toT = T.clone().sub(S)
    const d = THREE.MathUtils.clamp(toT.length(), Math.abs(a - bl) + 1e-3, a + bl - 1e-3)
    const u = toT.normalize()
    const cosA = THREE.MathUtils.clamp((a * a + d * d - bl * bl) / (2 * a * d), -1, 1)
    const pole = new THREE.Vector3(...(h.pole ?? [sx * 0.9, -0.6, -0.5])).normalize()
    const pn = pole.sub(u.clone().multiplyScalar(pole.dot(u))).normalize()
    const elbow = S.clone().add(u.clone().multiplyScalar(a * cosA)).add(pn.multiplyScalar(a * Math.sqrt(1 - cosA * cosA)))
    this.aim(up, fore, elbow.clone().sub(S))
    this.aim(fore, hand, T.clone().sub(this.wp(fore)))
    // orient the hand fully, then share its twist with the forearm (the mesh has no twist bones)
    this.orientHand(side, h, 1, hand)
    this.shareTwist(side)
    this.fingers(side, h)
    this.keepAboveDesk(side, h, depth)
  }

  /** the desk top (world y) and its near edge (world z); set by the stage. Hands never go through it. */
  desk: { y: number; z0: number } | null = null

  /** the finger joints and estimated fingertips of a hand (world), with the finger's thickness as radius */
  private fingerPoints(side: Side) {
    const s = side === 'L' ? 'Left' : 'Right'
    const pts: { p: THREE.Vector3; finger: string }[] = []
    for (const f of ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb']) {
      const j = [1, 2, 3].map((k) => this.wp(`${s}Hand${f}${k}`))
      const tip = j[2].clone().add(j[2].clone().sub(j[1]).multiplyScalar(0.85))
      for (const p of [...j, tip]) pts.push({ p, finger: f })
    }
    return pts
  }

  private keepAboveDesk(side: Side, h: HandPose, depth: number) {
    if (!this.desk) return
    const R = 0.009 // half a gloved finger's thickness
    const over = (p: THREE.Vector3) => p.z > this.desk!.z0 - 0.01
    // only the knuckles lift the hand; fingers that dip are straightened instead (step 2)
    const s0 = side === 'L' ? 'Left' : 'Right'
    const knuckles = ['Index', 'Middle', 'Ring', 'Pinky'].map((f) => this.wp(`${s0}Hand${f}1`)).filter(over)
    const need = knuckles.length ? this.desk.y - Math.min(...knuckles.map((p) => p.y - R * 1.4)) : 0
    if (need > 0.0005 && depth < 2) {
      // 1. lift the whole hand (wrist target up by the overlap) and solve the arm again
      for (const [b, q] of this.armSnapshot!) b.quaternion.copy(q)
      this.root.updateMatrixWorld(true)
      this.arm(side, { ...h, pos: [h.pos[0], h.pos[1] + need, h.pos[2]] }, depth + 1)
      return
    }
    // 2. any single finger still through the top: uncurl it at the knuckle until its tip rests on it
    const s = side === 'L' ? 'Left' : 'Right'
    const f = this.handFrame(side)
    const axis = new THREE.Vector3().crossVectors(f.dir, f.palm).normalize()
    for (const finger of ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb']) {
      for (let i = 0; i < 24; i++) {
        const pts = this.fingerPoints(side).filter((q) => q.finger === finger && over(q.p))
        if (!pts.length || Math.min(...pts.map((q) => q.p.y - R)) >= this.desk.y) break
        // straighten from the tip back: the end joints first, then the knuckle
        const joint = i < 8 ? 3 : i < 16 ? 2 : 1
        this.rotW(this.b(`${s}Hand${finger}${joint}`), new THREE.Quaternion().setFromAxisAngle(axis, -0.07))
      }
    }
  }

  private armSnapshot: [THREE.Bone, THREE.Quaternion][] | null = null

  /** the hand's palm normal at rest, in the forearm's frame (for measuring wrist twist) */
  palmRest: Record<Side, THREE.Vector3> = { L: new THREE.Vector3(), R: new THREE.Vector3() }

  private measureRestPalms() {
    this.reset()
    for (const side of ['L', 'R'] as Side[]) {
      const s = side === 'L' ? 'Left' : 'Right'
      const qF = this.b(`${s}ForeArm`).getWorldQuaternion(new THREE.Quaternion())
      this.palmRest[side] = this.handFrame(side).palm.applyQuaternion(qF.invert())
    }
  }

  /**
   * Wrist twist, shared: measure how far the hand is turned about the forearm's own axis relative to where the forearm
   * would carry it, then turn the forearm half of that and the hand back by the same, so the hand ends exactly where
   * it was put and the wrist never wrings.
   */
  private shareTwist(side: Side) {
    const s = side === 'L' ? 'Left' : 'Right'
    const fore = this.b(`${s}ForeArm`), hand = this.b(`${s}Hand`)
    const axis = this.wp(`${s}Hand`).sub(this.wp(`${s}ForeArm`)).normalize()
    const carried = this.palmRest[side].clone().applyQuaternion(fore.getWorldQuaternion(new THREE.Quaternion()))
    const actual = this.handFrame(side).palm
    const p0 = carried.sub(axis.clone().multiplyScalar(carried.dot(axis))).normalize()
    const p1 = actual.sub(axis.clone().multiplyScalar(actual.dot(axis))).normalize()
    let ang = Math.acos(THREE.MathUtils.clamp(p0.dot(p1), -1, 1))
    if (new THREE.Vector3().crossVectors(p0, p1).dot(axis) < 0) ang = -ang
    const half = ang * 0.5
    const handQ = hand.getWorldQuaternion(new THREE.Quaternion())
    this.rotW(fore, new THREE.Quaternion().setFromAxisAngle(axis, half))
    // put the hand back to its world orientation
    const nowQ = hand.getWorldQuaternion(new THREE.Quaternion())
    this.rotW(hand, handQ.multiply(nowQ.invert()))
  }

  /** current finger direction and palm normal of a hand (world) */
  handFrame(side: Side) {
    const s = side === 'L' ? 'Left' : 'Right'
    const w = this.wp(`${s}Hand`)
    const idx = this.wp(`${s}HandIndex1`), pin = this.wp(`${s}HandPinky1`), mid = this.wp(`${s}HandMiddle1`)
    const dir = mid.sub(w).normalize()
    const across = idx.sub(pin).normalize() // pinky -> index
    // right hand: dir x across = back of the hand; left hand mirrored
    const back = new THREE.Vector3().crossVectors(dir, across).multiplyScalar(side === 'R' ? 1 : -1).normalize()
    return { dir, palm: back.negate() }
  }

  private orientHand(side: Side, h: HandPose, amount: number, boneName: string) {
    const want = new THREE.Vector3(...h.dir).normalize()
    const palm = new THREE.Vector3(...h.palm)
    palm.sub(want.clone().multiplyScalar(palm.dot(want))).normalize()
    const cur = this.handFrame(side)
    const bone = this.b(boneName)
    if (boneName.endsWith('Hand')) {
      // 1. fingers along `want`
      this.rotW(bone, new THREE.Quaternion().setFromUnitVectors(cur.dir, want))
    }
    // 2. twist about the finger axis until the palm faces `palm`
    const f = this.handFrame(side)
    const axis = f.dir
    const p0 = f.palm.clone().sub(axis.clone().multiplyScalar(f.palm.dot(axis))).normalize()
    const p1 = palm.clone().sub(axis.clone().multiplyScalar(palm.dot(axis))).normalize()
    let ang = Math.acos(THREE.MathUtils.clamp(p0.dot(p1), -1, 1))
    if (new THREE.Vector3().crossVectors(p0, p1).dot(axis) < 0) ang = -ang
    this.rotW(bone, new THREE.Quaternion().setFromAxisAngle(axis, ang * amount))
  }

  private fingers(side: Side, h: HandPose) {
    const s = side === 'L' ? 'Left' : 'Right'
    const f = this.handFrame(side)
    // a positive turn about dir x palm moves the fingertips towards the palm side (checked in the hand lab)
    const axis = new THREE.Vector3().crossVectors(f.dir, f.palm).normalize()
    // towards the thumb side of the hand: pinky knuckle -> index knuckle
    const across = this.wp(`${s}HandIndex1`).sub(this.wp(`${s}HandPinky1`)).normalize()
    // a relaxed hand cascades: the little finger curls a bit more than the index
    const relax = { Index: 0.06, Middle: 0.1, Ring: 0.14, Pinky: 0.2 } as const
    // MakeHuman's rest hand is splayed: bring the fingers together (more so as the hand closes), about the palm normal
    for (const finger of ['Index', 'Middle', 'Ring', 'Pinky'] as const) {
      const fd = this.wp(`${s}Hand${finger}2`).sub(this.wp(`${s}Hand${finger}1`))
      fd.sub(f.palm.clone().multiplyScalar(fd.dot(f.palm))).normalize()
      const target = { Index: 0.1, Middle: 0.0, Ring: -0.08, Pinky: -0.16 }[finger]   // a slight fan, across-wise
      const want = f.dir.clone().add(across.clone().multiplyScalar(target * (1 - h.curl * 0.8))).normalize()
      let ang = Math.acos(THREE.MathUtils.clamp(fd.dot(want), -1, 1))
      if (new THREE.Vector3().crossVectors(fd, want).dot(f.palm) < 0) ang = -ang
      this.rotW(this.b(`${s}Hand${finger}1`), new THREE.Quaternion().setFromAxisAngle(f.palm, ang * (0.6 + 0.4 * h.curl)))
    }
    for (const finger of ['Index', 'Middle', 'Ring', 'Pinky'] as const) {
      const c = finger === 'Index' ? h.curl * (1 - (h.point ?? 0)) : h.curl
      // knuckle, middle joint, tip joint: a closed fist is about 85, 100 and 65 degrees
      for (const [j, k] of [[1, 1.5], [2, 1.75], [3, 1.1]] as const) {
        this.rotW(this.b(`${s}Hand${finger}${j}`), new THREE.Quaternion().setFromAxisAngle(axis, relax[finger] * (1 - c) + c * k))
      }
    }
    // thumb: each joint aimed in the hand's own frame. Open: alongside the fingers, a little out to the side.
    // Closed: the base swings in front of the palm and the end folds across the fingers.
    const mix = (a: number[], b: number[], t: number) => {
      const v = (w: number[]) => f.dir.clone().multiplyScalar(w[0]).add(across.clone().multiplyScalar(w[1])).add(f.palm.clone().multiplyScalar(w[2]))
      return v(a).normalize().lerp(v(b).normalize(), t).normalize()
    }
    const t = Math.min(1, h.curl * 1.1)
    this.aim(`${s}HandThumb1`, `${s}HandThumb2`, mix([0.6, 0.65, 0.25], [0.6, 0.0, 0.5], t))
    this.aim(`${s}HandThumb2`, `${s}HandThumb3`, mix([0.75, 0.55, 0.05], [0.1, -0.85, 0.25], t))
  }

  /** mask expression: squint 0..1, glow 0..1 */
  expr(squint: number, glow: number) {
    this.uniforms?.uExpr.value.set(squint, glow)
  }
}

