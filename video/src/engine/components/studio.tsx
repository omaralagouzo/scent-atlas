// The studio: a light, seamless photo stage where bottles stand as real objects (cut out, with their own contact
// shadow, floor reflection and depth of field), instead of sitting on tiles. Light only (owner, 2026-11-29: never a
// dark background). Gradients are directional (wall -> floor), no radial hotspots or glare (docs/DESIGN.md).
import type { CSSProperties, ReactNode } from 'react'
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions'
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import cuts from '../../data/cuts.json'
import { rand } from './dust'
import { font } from '../fonts'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

// ------------------------------------------------------------------------------------------------ colour helpers
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
/** Mix two #rrggbb colours (t = 0..1). */
export function mixHex(a: string, b: string, t: number) {
  const A = hex(a)
  const B = hex(b)
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`
}

/** Stage palettes: a cool "fresh" light and a warm "vanilla" light. `warm` blends between them. */
const COOL = { wallTop: '#f3f6f7', wallLow: '#e7edf0', floorTop: '#dde5e9', floorLow: '#eef2f4' }
const WARM = { wallTop: '#fcf7ef', wallLow: '#f5eadb', floorTop: '#ead9c1', floorLow: '#f6ede0' }
const NEUTRAL = { wallTop: '#fdfbf8', wallLow: '#f5efe7', floorTop: '#e9e0d4', floorLow: '#f6f1ea' }

export type Light = 'cool' | 'warm' | 'neutral'
const PAL = { cool: COOL, warm: WARM, neutral: NEUTRAL }

/**
 * A seamless studio sweep: the wall falls off gently towards the horizon, the floor comes forward lighter (a cyc).
 * `from`/`to` + `t` cross-fade the light (e.g. the sea turning to vanilla). `split` lights the left half with `from`
 * and the right half with `to` (two bottles, two worlds).
 */
export function Stage({ from = 'neutral', to, t = 0, horizon = 1260, split, children, style }: {
  from?: Light; to?: Light; t?: number; horizon?: number; split?: boolean; children?: ReactNode; style?: CSSProperties
}) {
  const a = PAL[from]
  const b = PAL[to ?? from]
  const c = (k: keyof typeof COOL) => mixHex(a[k], b[k], split ? 0 : t)
  const d = (k: keyof typeof COOL) => mixHex(a[k], b[k], split ? 1 : t)
  const hz = (horizon / 1920) * 100
  const sweep = (f: typeof c) =>
    `linear-gradient(180deg, ${f('wallTop')} 0%, ${f('wallLow')} ${hz - 6}%, ${f('floorTop')} ${hz + 2}%, ${f('floorLow')} 100%)`
  return (
    <AbsoluteFill style={{ background: sweep(c), overflow: 'hidden', ...style }}>
      {split && (
        <AbsoluteFill style={{ background: sweep(d), WebkitMaskImage: 'linear-gradient(90deg, transparent 38%, #000 62%)', maskImage: 'linear-gradient(90deg, transparent 38%, #000 62%)' }} />
      )}
      {children}
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ bottle
export type CutId = keyof typeof cuts
export const aspect = (id: string | number) => {
  const s = (cuts as Record<string, number[]>)[String(id)]
  return s ? s[0] / s[1] : 0.5
}

/**
 * A bottle standing on the floor as an object. (x, floor) = the middle of its base on the floor line; h = its height.
 * lift = how far it floats above the floor (its shadow softens and fades with height); blur = depth of field;
 * tint = colour wash masked to the bottle's own shape (amount 0..1; tintBlend 'multiply' stains clear glass). Never put it in a card.
 */
export function Bottle({ id, x, floor, h, lift = 0, blur = 0, opacity = 1, tilt = 0, scaleY = 1, tint, tintAmount = 0, tintBlend = 'color', reflection = 0.2, shadow = 1, style }: {
  id: number | string; x: number; floor: number; h: number; lift?: number; blur?: number; opacity?: number; tilt?: number; scaleY?: number
  tint?: string; tintAmount?: number; tintBlend?: CSSProperties['mixBlendMode']; reflection?: number; shadow?: number; style?: CSSProperties
}) {
  const w = h * aspect(id)
  const src = staticFile(`img/cut/${id}.png`)
  const lifted = Math.min(1, lift / (h * 0.6))
  const shadowW = w * (0.95 + lifted * 0.4)
  const mask = { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' } as CSSProperties
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, opacity, filter: blur > 0.05 ? `blur(${blur}px)` : undefined, ...style }}>
      {/* contact shadow: a tight dark core + a wide soft pool; both fade and spread as the bottle lifts */}
      <div style={{ position: 'absolute', left: (w - shadowW) / 2, top: h - h * 0.025, width: shadowW, height: h * 0.07, borderRadius: '50%',
        background: 'radial-gradient(closest-side, rgba(58,44,30,.42), rgba(58,44,30,0))', opacity: shadow * (1 - lifted * 0.85), filter: `blur(${4 + lifted * 18}px)` }} />
      <div style={{ position: 'absolute', left: w * 0.12, top: h - h * 0.012, width: w * 0.76, height: h * 0.022, borderRadius: '50%',
        background: 'rgba(40,30,20,.55)', opacity: shadow * (1 - lifted) * 0.9, filter: 'blur(3px)' }} />
      {/* floor reflection */}
      {reflection > 0 && (
        <div style={{ position: 'absolute', left: 0, top: h + lift * 1.0, width: w, height: h * 0.5, overflow: 'hidden', opacity: reflection * (1 - lifted),
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,.9), transparent 70%)', maskImage: 'linear-gradient(180deg, rgba(0,0,0,.9), transparent 70%)' }}>
          <Img src={src} style={{ width: w, height: h, transform: 'scaleY(-1)', transformOrigin: 'top', filter: 'blur(1.5px)' }} />
        </div>
      )}
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-lift}px) rotate(${tilt}deg) scaleY(${scaleY})`, transformOrigin: '50% 100%' }}>
        <Img src={src} style={{ width: w, height: h, display: 'block' }} />
        {tint && tintAmount > 0 && <div style={{ position: 'absolute', inset: 0, background: tint, mixBlendMode: tintBlend, opacity: tintAmount, ...mask }} />}
      </div>
    </div>
  )
}

/**
 * Spring drop onto the floor: returns { lift, scaleY } for a bottle that falls from `height` px and lands on `at`
 * (put the glass sound on `at`). A tiny squash on contact sells the weight.
 */
export function useDrop(at: number, height = 520, lead = 14) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const fall = interpolate(frame, [at - lead, at], [0, 1], { ...clamp, easing: (t) => t * t })
  const settle = spring({ frame: frame - at, fps, config: { damping: 11, stiffness: 260, mass: 0.7 } })
  const bounce = frame < at ? 0 : Math.sin(settle * Math.PI) * (1 - settle) * 18
  const squash = frame >= at && frame < at + 8 ? 1 - Math.sin(((frame - at) / 8) * Math.PI) * 0.025 : 1
  return { lift: (1 - fall) * height + bounce, scaleY: squash, visible: frame >= at - lead }
}

// ------------------------------------------------------------------------------------------------ particles
const emberTone = (t: number) => mixHex('#ffb983', '#b94e18', t)
export type ParticleKind = 'sugar' | 'mist' | 'vanilla' | 'notes'

/**
 * Floating matter, deterministic from the frame. sugar = translucent crystals tumbling slowly; vanilla = dark seed
 * specks; mist = fine sea spray drifting up; notes = ember music notes rising (music, a "symphony"). Depth: far particles
 * are smaller, slower and softer.
 */
export function Particles({ kind, count = 60, seed = 1, start = 0, fadeIn = 20, end, fadeOut = 12, area = [0, 300, 1080, 1500], rise = 1, opacity = 1 }: {
  kind: ParticleKind; count?: number; seed?: number; start?: number; fadeIn?: number; end?: number; fadeOut?: number; area?: [number, number, number, number]; rise?: number; opacity?: number
}) {
  const frame = useCurrentFrame()
  const t = frame - start
  if (t < 0) return null
  const fade = Math.min(1, t / fadeIn) * (end !== undefined ? interpolate(frame, [end - fadeOut, end], [1, 0], clamp) : 1)
  if (fade <= 0) return null
  const r = rand(seed)
  const [x0, y0, x1, y1] = area
  const items = Array.from({ length: count }, (_, i) => {
    const depth = 0.25 + r() * 0.75
    const px = x0 + r() * (x1 - x0)
    const py = y0 + r() * (y1 - y0)
    const ph = r() * Math.PI * 2
    const spin = (r() - 0.5) * 4
    const sz = r()
    const born = r() * 10
    const k = Math.min(1, Math.max(0, (t - born) / 14))
    const vy = (kind === 'mist' || kind === 'notes' ? -0.9 : kind === 'sugar' ? -0.45 : -0.3) * rise * depth
    const y = ((py + t * vy - y0) % (y1 - y0) + (y1 - y0)) % (y1 - y0) + y0
    const x = px + Math.sin(t * 0.025 * (0.6 + depth) + ph) * 26 * depth
    const a = k * fade * opacity
    if (kind === 'sugar') {
      const s = (6 + sz * 16) * depth
      return (
        <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, opacity: a * (0.55 + depth * 0.45),
          transform: `rotate(${ph * 57 + t * spin}deg) skew(${Math.sin(ph) * 8}deg)`, borderRadius: 1.5,
          background: 'linear-gradient(135deg, #ffffff 0%, #f6efe4 45%, #dcc8ab 100%)',
          boxShadow: '0 1px 2px rgba(120,90,50,.25), inset 0 0 0 1px rgba(255,255,255,.7)', filter: depth < 0.45 ? 'blur(1.2px)' : undefined }} />
      )
    }
    if (kind === 'notes') {
      const s = (26 + sz * 34) * depth
      return <div key={i} style={{ position: 'absolute', left: x, top: y, fontSize: s, lineHeight: 1, color: emberTone(sz), opacity: a * (0.45 + depth * 0.5), fontFamily: 'serif',
        transform: `rotate(${Math.sin(t * 0.04 + ph) * 14}deg)`, filter: depth < 0.45 ? 'blur(1.2px)' : undefined }}>{sz > 0.5 ? '♪' : '♫'}</div>
    }
    if (kind === 'vanilla') {
      const s = (2 + sz * 4) * depth
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s * 0.8, borderRadius: '50%', background: '#3a2618', opacity: a * 0.55 * depth,
        transform: `rotate(${ph * 57}deg)` }} />
    }
    const s = (3 + sz * 9) * depth
    return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: '#8eabb8', opacity: Math.min(1, a * 0.35 * depth),
      filter: depth < 0.5 ? 'blur(1.5px)' : undefined }} />
  })
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{items}</AbsoluteFill>
}

// ------------------------------------------------------------------------------------------------ accord chip
/** A small accord label in the app's style: colour dot + name. Lands on `at` (rises, unblurs). */
export function AccordTag({ name, color, at, x, y, size = 30, out }: { name: string; color: string; at: number; x: number; y: number; size?: number; out?: number }) {
  const frame = useCurrentFrame()
  const p = interpolate(frame, [at - 8, at], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) })
  const q = out !== undefined ? interpolate(frame, [out, out + 8], [0, 1], clamp) : 0
  if (p <= 0 || q >= 1) return null
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - p) * 16 - q * 10}px)`, opacity: p * (1 - q), filter: `blur(${(1 - p) * 6 + q * 6}px)`,
      display: 'flex', alignItems: 'center', gap: size * 0.35, padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999,
      background: 'rgba(255,255,255,.78)', border: '1.5px solid rgba(143,133,122,.22)', boxShadow: '0 10px 24px -16px rgba(60,40,20,.35)', whiteSpace: 'nowrap' }}>
      <i style={{ width: size * 0.42, height: size * 0.42, borderRadius: 999, background: color, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }} />
      <span style={{ fontFamily: font.sans, fontWeight: 550, fontSize: size, letterSpacing: '-0.02em', color: '#2a2521' }}>{name}</span>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ transition

/**
 * The house dissolve: the outgoing scene goes soft (blur), lifts and fades while the next one sharpens in under it.
 * Reads like a focus pull rather than a cut.
 */
function BlurDissolve({ children, presentationDirection, presentationProgress: p }: TransitionPresentationComponentProps<Record<string, never>>) {
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
  // the outgoing scene stays opaque (it only goes soft and drifts); the incoming one fades in over it, so the frame
  // never dips to the background between the two (two half-transparent scenes read as a grey flash)
  if (presentationDirection === 'exiting') {
    return <AbsoluteFill style={{ filter: `blur(${e * 22}px)`, transform: `scale(${1 + e * 0.04}) translateY(${-e * 30}px)` }}>{children}</AbsoluteFill>
  }
  return <AbsoluteFill style={{ opacity: e, filter: `blur(${(1 - e) * 18}px)`, transform: `scale(${1.03 - e * 0.03})` }}>{children}</AbsoluteFill>
}
export function blurDissolve(): TransitionPresentation<Record<string, never>> {
  return { component: BlurDissolve, props: {} }
}
