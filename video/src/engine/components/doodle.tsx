// Hand-drawn, frame-by-frame doodles (owner, 2026-12-05: "cartoon frame by frame animations, almost drawn"). Every line
// "boils": its points are re-jittered 12 times a second, like a hand-drawn animation redrawn on each frame, and strokes
// draw themselves on from `at`. Flat fills sit slightly off the line (riso misregistration). Shapes are built from
// primitives in a 200 x 200 box, so doodles scale cleanly. Also: a cartoon character with a real head cutout on a drawn
// body (CartoonGuy), a speech bubble and occasion icons (office, party, plane, date night...).
import type { ReactNode } from 'react'
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
export const INK = '#2b2622'

type P = [number, number]
export type Prim =
  | { t: 'line'; a: P; b: P; fill?: string; w?: number; color?: string }
  | { t: 'poly'; pts: P[]; close?: boolean; fill?: string; w?: number; color?: string }
  | { t: 'circle'; c: P; r: number; fill?: string; w?: number; color?: string }
  | { t: 'ellipse'; c: P; rx: number; ry: number; fill?: string; w?: number; color?: string }
  | { t: 'rect'; x: number; y: number; w2: number; h: number; fill?: string; w?: number; color?: string }
  | { t: 'arc'; c: P; r: number; a0: number; a1: number; fill?: string; w?: number; color?: string }

/** the boil step: a new hand-drawn frame every 2.5 video frames (12 fps) */
export const boilStep = (frame: number) => Math.floor(frame / 2.5)

function hash(n: number) {
  const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return s - Math.floor(s)
}

function sample(p: Prim): { pts: P[]; closed: boolean } {
  const n = 18
  switch (p.t) {
    case 'line': return { pts: Array.from({ length: 6 }, (_, i) => [p.a[0] + ((p.b[0] - p.a[0]) * i) / 5, p.a[1] + ((p.b[1] - p.a[1]) * i) / 5]), closed: false }
    case 'poly': {
      const out: P[] = []
      const segs = p.close ? p.pts.length : p.pts.length - 1
      for (let s = 0; s < segs; s++) {
        const a = p.pts[s]
        const b = p.pts[(s + 1) % p.pts.length]
        for (let i = 0; i < 4; i++) out.push([a[0] + ((b[0] - a[0]) * i) / 4, a[1] + ((b[1] - a[1]) * i) / 4])
      }
      if (!p.close) out.push(p.pts[p.pts.length - 1])
      return { pts: out, closed: !!p.close }
    }
    case 'circle': return { pts: Array.from({ length: n }, (_, i) => [p.c[0] + p.r * Math.cos((i / n) * Math.PI * 2), p.c[1] + p.r * Math.sin((i / n) * Math.PI * 2)]), closed: true }
    case 'ellipse': return { pts: Array.from({ length: n }, (_, i) => [p.c[0] + p.rx * Math.cos((i / n) * Math.PI * 2), p.c[1] + p.ry * Math.sin((i / n) * Math.PI * 2)]), closed: true }
    case 'rect': return sample({ t: 'poly', pts: [[p.x, p.y], [p.x + p.w2, p.y], [p.x + p.w2, p.y + p.h], [p.x, p.y + p.h]], close: true })
    case 'arc': return { pts: Array.from({ length: 12 }, (_, i) => { const a = p.a0 + ((p.a1 - p.a0) * i) / 11; return [p.c[0] + p.r * Math.cos(a), p.c[1] + p.r * Math.sin(a)] as P }), closed: false }
  }
}

/** points -> smooth SVG path (quadratic through midpoints) */
function toPath(pts: P[], closed: boolean) {
  if (pts.length < 2) return ''
  const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  let d = closed ? `M${mid(pts[pts.length - 1], pts[0]).join(' ')}` : `M${pts[0].join(' ')}`
  const last = closed ? pts.length : pts.length - 1
  for (let i = closed ? 0 : 1; i < last; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % pts.length]
    const m = mid(p, q)
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`
  }
  if (!closed) d += ` L${pts[pts.length - 1].join(' ')}`
  return d + (closed ? ' Z' : '')
}

/**
 * A doodle: primitives in a 200 x 200 box, drawn at (x, y) with size `size`, boiling, drawn on from `at` over `draw`
 * frames. `amp` = how much the line wobbles (box units).
 */
export function Doodle({ prims, x, y, size = 200, at = 0, draw = 14, amp = 2.2, seed = 1, rot = 0, opacity = 1, stroke = INK, width = 6 }: {
  prims: Prim[]; x: number; y: number; size?: number; at?: number; draw?: number; amp?: number; seed?: number; rot?: number; opacity?: number; stroke?: string; width?: number
}) {
  const frame = useCurrentFrame()
  if (frame < at) return null
  const b = boilStep(frame)
  const reveal = out3(interpolate(frame, [at, at + draw], [0, 1], clamp))
  return (
    <svg width={size} height={size} viewBox="-20 -20 240 240" style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible', opacity, transform: `rotate(${rot}deg)` }}>
      {prims.map((p, i) => {
        const { pts, closed } = sample(p)
        const j = pts.map(([px, py], k) => [px + (hash(seed * 997 + i * 131 + k * 17 + b * 7.1) - 0.5) * 2 * amp, py + (hash(seed * 613 + i * 89 + k * 23 + b * 5.3) - 0.5) * 2 * amp] as P)
        const d = toPath(j, closed)
        const len = 2400
        return (
          <g key={i}>
            {p.fill && <path d={toPath(pts.map(([px, py]) => [px + 5, py + 4] as P), closed)} fill={p.fill} opacity={reveal} />}
            <path d={d} fill="none" stroke={p.color ?? stroke} strokeWidth={p.w ?? width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - reveal)} />
          </g>
        )
      })}
    </svg>
  )
}

// ------------------------------------------------------------------------------------------------ occasion icons
const E = ember[400]
const SKY = '#bcd6ea'
const MINT = '#cfe7d6'
const GOLD = '#f2d28a'
const ROSE = '#f3c4c4'
const ICE = '#d8ecf5'

export const ICONS: Record<string, Prim[]> = {
  office: [ // a laptop and a coffee cup
    { t: 'rect', x: 30, y: 60, w2: 110, h: 70, fill: SKY }, { t: 'poly', pts: [[16, 140], [154, 140], [166, 156], [4, 156]], close: true, fill: '#e9e2d8' },
    { t: 'rect', x: 150, y: 104, w2: 34, h: 40, fill: GOLD }, { t: 'arc', c: [184, 124], r: 10, a0: -1.4, a1: 1.4 },
    { t: 'line', a: [158, 92], b: [162, 80] }, { t: 'line', a: [172, 92], b: [176, 78] },
  ],
  party: [ // a mirror ball and confetti
    { t: 'line', a: [100, 4], b: [100, 30] }, { t: 'circle', c: [100, 92], r: 60, fill: '#d9d4ec' },
    { t: 'line', a: [44, 72], b: [156, 72] }, { t: 'line', a: [40, 92], b: [160, 92] }, { t: 'line', a: [44, 112], b: [156, 112] }, { t: 'line', a: [58, 132], b: [142, 132] }, { t: 'line', a: [58, 52], b: [142, 52] },
    { t: 'arc', c: [100, 92], r: 60, a0: -1.9, a1: 1.9 }, { t: 'arc', c: [140, 92], r: 60, a0: 2.2, a1: 4.1 }, { t: 'line', a: [100, 32], b: [100, 152] },
    { t: 'poly', pts: [[176, 30], [182, 46], [196, 52], [182, 58], [176, 74], [170, 58], [156, 52], [170, 46]], close: true, fill: '#f2d28a' },
    { t: 'line', a: [20, 160], b: [34, 176], color: E }, { t: 'line', a: [170, 156], b: [184, 140], color: E }, { t: 'line', a: [150, 186], b: [166, 192], color: '#7aa6c9' }, { t: 'line', a: [24, 40], b: [36, 28], color: '#7aa6c9' },
  ],
  plane: [ // an airplane, crossed out
    { t: 'poly', pts: [[20, 110], [150, 96], [184, 100], [190, 108], [184, 116], [150, 120]], close: true, fill: '#eef1f4' },
    { t: 'poly', pts: [[100, 104], [70, 50], [86, 48], [130, 102]], close: true, fill: SKY }, { t: 'poly', pts: [[100, 116], [70, 164], [86, 166], [130, 118]], close: true, fill: SKY },
    { t: 'poly', pts: [[30, 108], [18, 78], [30, 76], [46, 106]], close: true },
    { t: 'circle', c: [100, 104], r: 92, color: ember[600], w: 10 }, { t: 'line', a: [36, 40], b: [164, 168], color: ember[600], w: 10 },
  ],
  date: [ // two glasses, a candle and a moon
    { t: 'poly', pts: [[40, 70], [80, 70], [74, 112], [46, 112]], close: true, fill: ROSE }, { t: 'line', a: [60, 112], b: [60, 160] }, { t: 'line', a: [42, 162], b: [78, 162] },
    { t: 'poly', pts: [[120, 70], [160, 70], [154, 112], [126, 112]], close: true, fill: ROSE }, { t: 'line', a: [140, 112], b: [140, 160] }, { t: 'line', a: [122, 162], b: [158, 162] },
    { t: 'arc', c: [100, 30], r: 18, a0: -2.2, a1: 2.2, fill: GOLD },
  ],
  cold: [ // a snowflake
    { t: 'line', a: [100, 10], b: [100, 190] }, { t: 'line', a: [22, 55], b: [178, 145] }, { t: 'line', a: [22, 145], b: [178, 55] },
    { t: 'poly', pts: [[84, 26], [100, 42], [116, 26]] }, { t: 'poly', pts: [[84, 174], [100, 158], [116, 174]] },
    { t: 'circle', c: [100, 100], r: 18, fill: ICE },
  ],
  sun: [ // a sun over a wave
    { t: 'circle', c: [100, 80], r: 40, fill: GOLD },
    ...Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return { t: 'line', a: [100 + 54 * Math.cos(a), 80 + 54 * Math.sin(a)], b: [100 + 74 * Math.cos(a), 80 + 74 * Math.sin(a)] } as Prim }),
    { t: 'poly', pts: [[10, 170], [40, 156], [70, 170], [100, 156], [130, 170], [160, 156], [190, 170]], color: '#5b8fb9' },
  ],
  daily: [ // a calendar with a tick
    { t: 'rect', x: 30, y: 40, w2: 140, h: 130, fill: '#f6f1e8' }, { t: 'rect', x: 30, y: 40, w2: 140, h: 30, fill: E },
    { t: 'line', a: [60, 26], b: [60, 52] }, { t: 'line', a: [140, 26], b: [140, 52] },
    { t: 'poly', pts: [[66, 120], [92, 146], [140, 92]], color: '#3f8f5a', w: 10 },
  ],
  cocktail: [ // a margarita glass with a slice
    { t: 'poly', pts: [[30, 50], [170, 50], [100, 120]], close: true, fill: MINT }, { t: 'line', a: [100, 120], b: [100, 176] }, { t: 'line', a: [66, 178], b: [134, 178] },
    { t: 'circle', c: [158, 46], r: 20, fill: GOLD },
  ],
  tea: [ // a tea cup with steam
    { t: 'poly', pts: [[40, 90], [150, 90], [140, 160], [50, 160]], close: true, fill: MINT }, { t: 'arc', c: [150, 120], r: 18, a0: -1.4, a1: 1.4 },
    { t: 'poly', pts: [[80, 70], [74, 54], [84, 40], [78, 24]] }, { t: 'poly', pts: [[110, 70], [104, 54], [114, 40], [108, 24]] },
    { t: 'ellipse', c: [95, 172], rx: 70, ry: 10 },
  ],
  fire: [ // a flame
    { t: 'poly', pts: [[100, 10], [140, 70], [150, 120], [128, 170], [100, 186], [72, 170], [50, 120], [62, 72], [84, 90]], close: true, fill: '#f6b98a' },
    { t: 'poly', pts: [[100, 90], [120, 130], [112, 166], [100, 172], [88, 166], [80, 132]], close: true, fill: GOLD },
  ],
  heart: [{ t: 'poly', pts: [[100, 176], [30, 110], [26, 66], [56, 40], [100, 64], [144, 40], [174, 66], [170, 110]], close: true, fill: ROSE }],
  crown: [{ t: 'poly', pts: [[24, 150], [36, 60], [76, 106], [100, 40], [124, 106], [164, 60], [176, 150]], close: true, fill: GOLD }, { t: 'line', a: [24, 168], b: [176, 168] }],
  sparkle: [{ t: 'poly', pts: [[100, 10], [116, 84], [190, 100], [116, 116], [100, 190], [84, 116], [10, 100], [84, 84]], close: true, fill: GOLD }],
  gym: [ // a dumbbell
    { t: 'line', a: [40, 100], b: [160, 100], w: 10 }, { t: 'rect', x: 20, y: 60, w2: 26, h: 80, fill: '#d6d0c8' }, { t: 'rect', x: 154, y: 60, w2: 26, h: 80, fill: '#d6d0c8' },
  ],
}

/** An occasion card: a boiling doodle + a stamped label, sliding up at `at`. */
export function OccasionCard({ icon, label, at, x = 540, y = 1420, tone = 'light', prefix }: { icon: keyof typeof ICONS | string; label: string; at: number; x?: number; y?: number; tone?: 'light' | 'warn'; prefix?: string }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 4, at + 10], [0, 1], clamp))
  if (p <= 0) return null
  const s = interpolate(frame, [at + 6, at + 10, at + 16], [1.4, 0.94, 1], clamp)
  const warn = tone === 'warn'
  return (
    <div style={{ position: 'absolute', left: x - 330, top: y - 110, width: 660, height: 220, opacity: p, transform: `translateY(${(1 - p) * 60}px)` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: 'rgba(253,250,245,.94)', boxShadow: '0 30px 50px -28px rgba(40,25,10,.55)', border: `3px solid ${warn ? ember[300] : 'rgba(43,38,34,.08)'}` }} />
      <Doodle prims={ICONS[icon] ?? ICONS.sparkle} x={130} y={110} size={170} at={at} draw={16} seed={label.length} />
      <div style={{ position: 'absolute', left: 240, right: 24, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 26, letterSpacing: '0.12em', color: sand[600], textTransform: 'uppercase' }}>{prefix ?? (tone === 'warn' ? 'whatever you do' : 'best for')}</div>
        <div style={{ fontFamily: font.sans, fontWeight: 800, fontSize: 58, lineHeight: 1.02, letterSpacing: '-0.02em', color: warn ? ember[600] : INK, transform: `scale(${s})`, transformOrigin: 'left center' }}>{label}</div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ the cartoon character
export type Pose = 'idle' | 'wave' | 'point-left' | 'point-right' | 'shrug' | 'thumbs' | 'present'
const ARMS: Record<Pose, { l: P[]; r: P[] }> = {
  idle: { l: [[38, 80], [18, 140], [26, 196]], r: [[162, 80], [182, 140], [174, 196]] },
  wave: { l: [[38, 80], [18, 140], [26, 196]], r: [[162, 80], [206, 46], [214, -14]] },
  'point-left': { l: [[38, 80], [-24, 84], [-90, 66]], r: [[162, 80], [182, 140], [174, 196]] },
  'point-right': { l: [[38, 80], [18, 140], [26, 196]], r: [[162, 80], [224, 84], [290, 66]] },
  shrug: { l: [[38, 80], [-10, 106], [-20, 54]], r: [[162, 80], [210, 106], [220, 54]] },
  thumbs: { l: [[38, 80], [18, 140], [26, 196]], r: [[162, 80], [220, 116], [218, 44]] },
  present: { l: [[38, 80], [-30, 116], [-84, 104]], r: [[162, 80], [230, 116], [284, 104]] },
}

/**
 * A cartoon of a real person: their head cutout (a transparent PNG) on a drawn, boiling body that bobs and switches
 * poses frame by frame (`poses`: [{ at, pose }]). Pops in at `at`. (x, y) = the neck, `scale` 1 = a 200 px wide body.
 */
export function CartoonGuy({ head, x, y, scale = 1.6, at = 0, poses = [{ at: 0, pose: 'idle' }], shirt = ember[300], headW = 150, headAspect = 1.35, flip = false, talkHeads, talk = [] }: {
  head: string; x: number; y: number; scale?: number; at?: number; poses?: { at: number; pose: Pose }[]; shirt?: string; headW?: number
  /** the head cutout's height / width (it sits on the neck, chin just over the collar) */
  headAspect?: number; flip?: boolean
  /** [mouth closed, mouth open] head cutouts swapped frame by frame inside the `talk` windows ([from, to] frames) */
  talkHeads?: [string, string]; talk?: [number, number][]
}) {
  const frame = useCurrentFrame()
  if (frame < at) return null
  const pop = interpolate(frame, [at, at + 6, at + 10], [0.2, 1.12, 1], clamp)
  const pose = [...poses].reverse().find((p) => frame >= p.at)?.pose ?? 'idle'
  const changed = [...poses].reverse().find((p) => frame >= p.at)?.at ?? 0
  const snap = interpolate(frame, [changed, changed + 3, changed + 6], [1.06, 0.98, 1], clamp)
  const b = boilStep(frame)
  const bob = Math.sin(b * 0.9) * 3
  const arms = ARMS[pose]
  const body: Prim[] = [
    { t: 'poly', pts: [[44, 70], [80, 60], [120, 60], [156, 70], [172, 210], [28, 210]], close: true, fill: shirt },
    { t: 'arc', c: [100, 58], r: 20, a0: 0.25, a1: Math.PI - 0.25 },
    { t: 'poly', pts: arms.l, w: 9 }, { t: 'poly', pts: arms.r, w: 9 },
    { t: 'circle', c: arms.l[2], r: 9, fill: '#e9c7a8' }, { t: 'circle', c: arms.r[2], r: 9, fill: '#e9c7a8' },
  ]
  return (
    <div style={{ position: 'absolute', left: x - 100 * scale, top: y - 60 * scale + bob, width: 200 * scale, height: 260 * scale, transform: `scale(${pop * snap}) scaleX(${flip ? -1 : 1})`, transformOrigin: '50% 100%' }}>
      <Doodle prims={body} x={100 * scale} y={130 * scale} size={200 * scale} at={at} draw={8} amp={2.6} seed={7} width={7} />
      <Img src={staticFile(talkHeads && talk.some(([f0, f1]) => frame >= f0 && frame < f1) ? talkHeads[boilStep(frame) % 3 === 0 ? 0 : 1] : head)} style={{ position: 'absolute', left: (100 * scale) - (headW * scale) / 2,
        // the neck sits at (100, 92) of the container (scale 1); the chin overlaps the collar a little
        top: 104 * scale - headW * headAspect * scale + Math.sin(b * 1.3) * 2, width: headW * scale,
        transform: `rotate(${Math.sin(b * 0.7) * 3}deg) scaleX(${flip ? -1 : 1})`, filter: 'drop-shadow(0 8px 10px rgba(40,25,10,.25))' }} />
    </div>
  )
}

/** A hand-drawn speech bubble pointing down-left at (tx, ty), text typed on from `at`. */
export function SpeechBubble({ x, y, w = 520, at, text, tail = 'left', size = 44 }: { x: number; y: number; w?: number; at: number; text: ReactNode; tail?: 'left' | 'right'; size?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 2, at + 8], [0, 1], clamp))
  if (p <= 0) return null
  const h = 170
  const tx = tail === 'left' ? 60 : 140
  const prims: Prim[] = [{ t: 'poly', pts: [[0, 0], [200, 0], [200, 120], [tx + 26, 120], [tx - 20, 168], [tx, 120], [0, 120]], close: true, fill: '#fffaf2' }]
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: tail === 'left' ? '10% 100%' : '90% 100%', opacity: p }}>
      <svg width={w} height={h} viewBox="-6 -6 212 180" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <DoodlePaths prims={prims} seed={3} />
      </svg>
      <div style={{ position: 'absolute', left: 24, right: 24, top: 0, height: h * 0.7, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        fontFamily: font.sans, fontWeight: 800, fontSize: size, lineHeight: 1.05, color: INK, letterSpacing: '-0.02em' }}>{text}</div>
    </div>
  )
}

/** raw boiling paths for an outer <svg> (no positioning) */
function DoodlePaths({ prims, seed = 1, amp = 1.6 }: { prims: Prim[]; seed?: number; amp?: number }) {
  const frame = useCurrentFrame()
  const b = boilStep(frame)
  return (
    <>
      {prims.map((p, i) => {
        const { pts, closed } = sample(p)
        const j = pts.map(([px, py], k) => [px + (hash(seed * 997 + i * 131 + k * 17 + b * 7.1) - 0.5) * 2 * amp, py + (hash(seed * 613 + i * 89 + k * 23 + b * 5.3) - 0.5) * 2 * amp] as P)
        return <path key={i} d={toPath(j, closed)} fill={p.fill ?? 'none'} stroke={INK} strokeWidth={p.w ?? 3} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      })}
    </>
  )
}
