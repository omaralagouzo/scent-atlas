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

const norm = (n: string) => n.replace(/[^A-Za-z0-9]/g, '').replace(/^mixamorig/, '')

// ------------------------------------------------------------------------------------------------ the logo on the mask
function logoTexture() {
  const S = 1024
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  // glyph viewBox: x -102..102, y -129..89 (218 tall). Fit it to the square, centred.
  const k = S / 218
  g.translate(S / 2, S / 2 + (-129 + 89) / 2 * -k)
  g.scale(k, k)
  g.fillStyle = '#fff'
  for (const d of WINGS) g.fill(new Path2D(d))
  const t = new THREE.CanvasTexture(c)
  t.anisotropy = 8
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export const HERO_COLORS = { suit: '#ECEAE6', ember: '#EC6A1F', petal: '#FFFFFF' }

function suitMaterial(meta: HeroMeta) {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.62, metalness: 0, vertexColors: true })
  const tex = logoTexture()
  // the glyph square is `w` metres wide on the face (rest pose, model units)
  const w = meta.face.width * 1.02
  const [cx, cy] = meta.face.centre
  const uniforms = {
    uSuit: { value: new THREE.Color(HERO_COLORS.suit) },
    uEmber: { value: new THREE.Color(HERO_COLORS.ember) },
    uPetal: { value: new THREE.Color(HERO_COLORS.petal) },
    uLogoMap: { value: tex },
    uLogo: { value: new THREE.Vector4(cx, cy + meta.face.height * 0.02, w, w) },
    /** x: squint (0..1, petals narrow vertically), y: glow */
    uExpr: { value: new THREE.Vector2(0, 0) },
  }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest;\nvarying vec3 vRestN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;\nvRestN = normal;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vRest;
varying vec3 vRestN;
uniform vec3 uSuit; uniform vec3 uEmber; uniform vec3 uPetal;
uniform sampler2D uLogoMap; uniform vec4 uLogo; uniform vec2 uExpr;`)
      .replace('#include <color_fragment>', `
#ifdef USE_COLOR
  float e = clamp(vColor.r, 0.0, 1.0);
#else
  float e = 0.0;
#endif
  diffuseColor.rgb = mix(uSuit, uEmber, e);
  vec2 luv = vec2((vRest.x - uLogo.x) / uLogo.z + 0.5, (vRest.y - uLogo.y) / uLogo.w + 0.5);
  // squint: compress each wing towards the glyph's horizontal axis
  luv.y = 0.5 + (luv.y - 0.5) / max(0.05, 1.0 - 0.6 * uExpr.x);
  float inside = step(0.0, luv.x) * step(luv.x, 1.0) * step(0.0, luv.y) * step(luv.y, 1.0) * smoothstep(0.15, 0.4, vRestN.z) * step(${(cy - meta.face.height * 0.75).toFixed(4)}, vRest.y);
  float petal = texture2D(uLogoMap, luv).a * inside;
  diffuseColor.rgb = mix(diffuseColor.rgb, uPetal, petal);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += uPetal * petal * (0.08 + uExpr.y);`)
  }
  return { material: m, uniforms }
}

// ------------------------------------------------------------------------------------------------ the rig instance
export class HeroRig {
  root: THREE.Group
  bones: Record<string, THREE.Bone> = {}
  rest = new Map<THREE.Bone, { q: THREE.Quaternion; p: THREE.Vector3 }>()
  meta: HeroMeta
  uniforms: ReturnType<typeof suitMaterial>['uniforms']
  scale: number

  constructor(src: THREE.Group, meta: HeroMeta, height = 1.88) {
    this.meta = meta
    this.root = new THREE.Group()
    const model = cloneSkinned(src) as THREE.Group
    this.scale = height / meta.height
    model.scale.setScalar(this.scale)
    this.root.add(model)
    const { material, uniforms } = suitMaterial(meta)
    this.uniforms = uniforms
    model.traverse((o) => {
      if ((o as THREE.Bone).isBone) {
        const b = o as THREE.Bone
        this.bones[norm(b.name)] = b
        this.rest.set(b, { q: b.quaternion.clone(), p: b.position.clone() })
      }
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) {
        const sm = o as THREE.SkinnedMesh
        sm.material = material
        sm.castShadow = true
        sm.frustumCulled = false
      }
    })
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
    // head and neck
    for (const [bone, share] of [['Neck', 0.4], ['Head', 0.6]] as const) {
      this.rotAxis(bone, [0, 1, 0], p.yaw * share)
      this.rotAxis(bone, [1, 0, 0], p.pitch * share)
      this.rotAxis(bone, [0, 0, 1], -p.roll * share)
    }
    // shoulders
    this.rotAxis('LeftShoulder', [0, 0, 1], p.shrug + br * 0.015)
    this.rotAxis('RightShoulder', [0, 0, 1], -(p.shrug + br * 0.015))
    this.arm('L', p.L)
    this.arm('R', p.R)
  }

  private arm(side: Side, h: HandPose) {
    const s = side === 'L' ? 'Left' : 'Right'
    const sx = side === 'L' ? 1 : -1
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
    // forearm twist toward the palm direction, half on the forearm (the mesh has no twist bones)
    this.orientHand(side, h, 0.5, fore)
    this.orientHand(side, h, 1, hand)
    this.fingers(side, h)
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
    const axis = new THREE.Vector3().crossVectors(f.palm, f.dir).normalize() // curls fingers toward the palm
    const rest = 0.05 // a relaxed hand is never dead straight
    for (const finger of ['Index', 'Middle', 'Ring', 'Pinky']) {
      const c = finger === 'Index' ? h.curl * (1 - (h.point ?? 0)) : h.curl
      const spread = { Index: 0, Middle: 0.06, Ring: 0.12, Pinky: 0.2 }[finger]!
      for (const [j, k] of [[1, 1.25], [2, 1.55], [3, 1.0]] as const) {
        this.rotW(this.b(`${s}Hand${finger}${j}`), new THREE.Quaternion().setFromAxisAngle(axis, (rest + spread * 0.5) + c * k))
      }
    }
    // thumb: fold across the palm as the hand closes
    const tAxis = f.dir.clone()
    for (const [j, k] of [[1, 0.35], [2, 0.55], [3, 0.6]] as const) {
      this.rotW(this.b(`${s}HandThumb${j}`), new THREE.Quaternion().setFromAxisAngle(side === 'L' ? tAxis : tAxis.clone().negate(), h.curl * k * 0.8))
      this.rotW(this.b(`${s}HandThumb${j}`), new THREE.Quaternion().setFromAxisAngle(axis, 0.1 + h.curl * k * 0.6))
    }
  }

  /** mask expression: squint 0..1, glow 0..1 */
  expr(squint: number, glow: number) {
    this.uniforms.uExpr.value.set(squint, glow)
  }
}

