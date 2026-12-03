// Poses and the gesture timeline for the Atlas Hero. A video is a list of keys ({ at, pose }) plus "talk" ranges;
// poseAt(frame) blends the keys (ease in-out) and layers the procedural life on top: breathing, head drift, mask
// blinks, and talking beats (head bobs and small hand beats while he speaks).
import type { HandPose, HeroPose, V3 } from './rig'

// ------------------------------------------------------------------------------------------------ the set
/**
 * Desk and seat, in metres. The hero (1.88 m) sits at z = SEAT.hipZ facing +Z; the desk's near edge is at DESK.z0.
 * Seated low, like the owner's reference (the desk comes up to his lower chest): shoulders y ~1.0 (x +-0.24),
 * top of the head ~1.33; upper arm 0.29 + forearm 0.28 = 0.58 m reach.
 */
/** the hero's height in the video (metres); calibrated against the owner's reference with persona/hero/compare.py */
export const HERO_HEIGHT = 1.72

export const SEAT = { hipY: 0.62, hipZ: -0.32 }
export const DESK = { top: 0.74, z0: -0.02, z1: 0.72, w: 1.7, thick: 0.045 }
const WRIST_ON_DESK = DESK.top + 0.05

// ------------------------------------------------------------------------------------------------ hands
const m = (side: 'L' | 'R', v: V3): V3 => (side === 'L' ? v : [-v[0], v[1], v[2]])

export const HANDS = {
  /** resting flat on the desk, fingers forward and a little inward */
  flat: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.25, WRIST_ON_DESK, 0.14]), dir: m(s, [-0.78, -0.08, 0.62]), palm: [0, -1, 0], curl: 0.12, pole: m(s, [0.6, -1, 0.15]) }),
  /** loosely closed, knuckles down on the desk */
  fistDesk: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.2, WRIST_ON_DESK + 0.01, 0.03]), dir: m(s, [-0.5, -0.1, 1]), palm: m(s, [-0.7, -0.7, 0]), curl: 0.85, pole: m(s, [1, -0.4, -0.5]) }),
  /** raised, palm facing in, "let me explain" */
  explain: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.2, 0.9, 0.2]), dir: m(s, [-0.15, 0.55, 0.8]), palm: m(s, [-1, 0, 0.15]), curl: 0.28, pole: m(s, [1, -0.8, -0.2]) }),
  /** open palm up, offering */
  palmUp: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.2, 0.88, 0.12]), dir: m(s, [0.55, 0.35, 0.75]), palm: [0, 1, 0.2], curl: 0.15, pole: m(s, [1, -1, -0.3]) }),
  /** pointing at the camera */
  point: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.16, 0.95, 0.26]), dir: m(s, [-0.35, 0.25, 1]), palm: m(s, [-0.55, -0.8, 0]), curl: 0.95, point: 1, pole: m(s, [1, -0.6, -0.3]) }),
  /** sweeping out to the side, presenting the Atlas behind him */
  present: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.58, 0.98, -0.02]), dir: m(s, [1, 0.25, 0.25]), palm: [0, 0.8, 0.6], curl: 0.08, pole: m(s, [0.3, -1, -0.3]) }),
  /** hand up near the chin, thinking */
  chin: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.04, 0.92, 0.05]), dir: m(s, [-0.2, 1, 0.35]), palm: m(s, [-0.2, 0, -1]), curl: 0.75, pole: m(s, [0.6, -1, 0.3]) }),
  /** thumbs-up-ish closed hand, raised */
  raisedFist: (s: 'L' | 'R'): HandPose => ({ pos: m(s, [0.24, 0.98, 0.16]), dir: m(s, [0, 1, 0.3]), palm: m(s, [-1, 0, 0]), curl: 1, pole: m(s, [1, -0.8, -0.2]) }),
}
export type HandName = keyof typeof HANDS

/** a named hand from HANDS, or an explicit pose (world space, as given: not mirrored) */
export type HandSpec = HandName | HandPose

export interface PoseSpec {
  L?: HandSpec
  R?: HandSpec
  lean?: number
  turn?: number
  tilt?: number
  yaw?: number
  pitch?: number
  roll?: number
  shrug?: number
}

export const BASE: Required<Omit<PoseSpec, 'L' | 'R'>> & { L: HandSpec; R: HandSpec } = {
  L: 'flat', R: 'flat', lean: 0.12, turn: 0, tilt: 0, yaw: 0, pitch: 0.06, roll: 0, shrug: 0,
}

export interface Key {
  at: number
  pose: PoseSpec
  /** frames to blend into this key from the previous one (default 12) */
  blend?: number
}

export interface Performance {
  keys: Key[]
  /** frame ranges where he speaks: [from, to] */
  talk?: [number, number][]
  /** extra blinks (the mask petals narrow) at these frames, on top of the automatic ones */
  blinks?: number[]
  seed?: number
}

// ------------------------------------------------------------------------------------------------ blending
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function blendHand(a: HandPose, b: HandPose, t: number): HandPose {
  return {
    pos: lerp3(a.pos, b.pos, t), dir: lerp3(a.dir, b.dir, t), palm: lerp3(a.palm, b.palm, t),
    curl: lerp(a.curl, b.curl, t), point: lerp(a.point ?? 0, b.point ?? 0, t),
    pole: lerp3(a.pole ?? [0, -1, 0], b.pole ?? [0, -1, 0], t),
  }
}

function resolve(spec: PoseSpec, prev: ReturnType<typeof full>) {
  return { ...prev, ...spec }
}
function full(spec: PoseSpec) {
  return { ...BASE, ...spec }
}

// smooth pseudo-noise: a few incommensurate sines, deterministic per seed
const wobble = (t: number, seed: number) =>
  Math.sin(t * 0.73 + seed) * 0.5 + Math.sin(t * 1.37 + seed * 2.1) * 0.3 + Math.sin(t * 2.11 + seed * 0.7) * 0.2

export function poseAt(perf: Performance, frame: number, fps = 30): { pose: HeroPose; squint: number } {
  const keys = [...perf.keys].sort((a, b) => a.at - b.at)
  // walk the keys: cur = the pose we are blending into, prev = where it came from
  let prev = full(keys[0]?.pose ?? {})
  let cur = prev
  let t = 1
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i]
    if (frame < k.at) break
    const next = resolve(k.pose, cur)
    const blend = k.blend ?? 12
    const kt = Math.min(1, (frame - k.at) / Math.max(1, blend))
    if (i === 0) {
      prev = next
      cur = next
      t = 1
      continue
    }
    // what was on screen when this key started: the previous blend, possibly unfinished
    prev = t >= 1 ? cur : mixSpec(prev, cur, t)
    cur = next
    t = ease(kt)
  }
  const s = mixSpec(prev, cur, t)
  const get = (h: HandSpec, side: 'L' | 'R') => (typeof h === 'string' ? HANDS[h](side) : h)
  const hand = (side: 'L' | 'R') => blendHand(get(prev[side], side), get(cur[side], side), t)
  const L = hand('L'), R = hand('R')

  // ---- procedural life
  const sec = frame / fps
  const seed = perf.seed ?? 1
  const breath = (Math.sin(sec * Math.PI * 2 / 4.2) + 1) / 2
  const talking = (perf.talk ?? []).some(([a, b]) => frame >= a && frame <= b)
  const talkIn = (perf.talk ?? []).reduce((acc, [a, b]) => Math.max(acc, Math.min(1, (frame - a) / 8, (b - frame) / 8)), 0)
  const tk = talking ? Math.max(0, talkIn) : 0
  const yaw = s.yaw + wobble(sec * 0.6, seed) * 0.035 + tk * Math.sin(sec * 3.1 + seed) * 0.03
  const pitch = s.pitch + wobble(sec * 0.5, seed + 3) * 0.02 + tk * Math.abs(Math.sin(sec * 4.3)) * 0.045
  const roll = s.roll + wobble(sec * 0.4, seed + 5) * 0.025
  // hand beats while talking, only for raised hands (resting hands stay put on the desk)
  for (const [h, ph] of [[L, 0], [R, 1.7]] as const) {
    const raised = Math.max(0, Math.min(1, (h.pos[1] - (DESK.top + 0.1)) / 0.12))
    const beat = tk * raised * Math.sin(sec * 5.2 + ph) * 0.018
    h.pos = [h.pos[0], h.pos[1] + beat, h.pos[2] + beat * 0.5]
  }

  // mask blinks: a quick narrowing of the petals every few seconds, plus the scripted ones
  const blinkAt = [...(perf.blinks ?? [])]
  for (let f = 50 + ((seed * 37) % 40); f < frame + 20; f += 95 + Math.round(30 * Math.sin(f * 0.31 + seed))) blinkAt.push(f)
  const squint = blinkAt.reduce((acc, f) => {
    const d = frame - f
    return d < 0 || d > 7 ? acc : Math.max(acc, Math.sin((d / 7) * Math.PI) * 0.85)
  }, 0)

  return {
    pose: { lean: s.lean + breath * 0.01, turn: s.turn, tilt: s.tilt, yaw, pitch, roll, shrug: s.shrug, breath, L, R },
    squint,
  }
}

type Full = ReturnType<typeof full>
function mixSpec(a: Full, b: Full, t: number): Full {
  // numeric fields blend; hand names are taken from `b` (the hands blend separately, by pose)
  return {
    L: b.L, R: b.R,
    lean: lerp(a.lean, b.lean, t), turn: lerp(a.turn, b.turn, t), tilt: lerp(a.tilt, b.tilt, t),
    yaw: lerp(a.yaw, b.yaw, t), pitch: lerp(a.pitch, b.pitch, t), roll: lerp(a.roll, b.roll, t), shrug: lerp(a.shrug, b.shrug, t),
  }
}
