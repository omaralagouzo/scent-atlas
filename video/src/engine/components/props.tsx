// Set pieces for the light studio (all light, all physical):
// Plinth    - a marble plinth with an engraved name; a bottle stands on it like a statue
// Laurel    - a laurel wreath that draws itself on, leaf by leaf (gods, winners)
// Queue     - a line of people receding towards a shop door at dawn (crowds, hype)
// Reel      - a slot-machine reel of real names that spins and lands on one (searching a catalogue)
// Pane      - a frosted glass plaque standing on the floor (numbered points; `locked` = still hidden)
// Note      - a paper review note with a quote and its source
import type { CSSProperties, ReactNode } from 'react'
import { interpolate, useCurrentFrame } from 'remotion'
import { rand } from './dust'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// ------------------------------------------------------------------------------------------------ plinth
/** Marble plinth whose top face sits at `top` (bottles stand on it: floor = top). Engraved `name` on its front. */
export function Plinth({ x, top, w = 260, h = 220, name, nameSize = 40, at = 0, style }: { x: number; top: number; w?: number; h?: number; name?: string; nameSize?: number; at?: number; style?: CSSProperties }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at, at + 14], [0, 1], clamp))
  const veins = 'repeating-linear-gradient(115deg, rgba(160,150,140,.0) 0 38px, rgba(160,150,140,.10) 39px 41px, rgba(160,150,140,0) 42px 90px)'
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top, width: w, height: h * p, overflow: 'hidden', ...style }}>
      {/* top face */}
      <div style={{ position: 'absolute', left: -6, right: -6, top: 0, height: 14, borderRadius: 4, background: 'linear-gradient(180deg, #ffffff, #efe9e1)', boxShadow: '0 2px 0 rgba(0,0,0,.04)' }} />
      {/* body */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 12, bottom: 0, background: `${veins}, linear-gradient(90deg, #ece5dc 0%, #faf7f2 35%, #f3eee7 70%, #e4dcd1 100%)`,
        boxShadow: 'inset 0 -30px 40px -30px rgba(90,70,50,.25)' }}>
        {name && (
          <div style={{ position: 'absolute', top: 34, left: 0, right: 0, textAlign: 'center', fontFamily: font.serif, fontSize: nameSize, letterSpacing: '0.24em', whiteSpace: 'nowrap', color: 'rgba(120,104,88,.75)',
            textShadow: '0 1px 0 rgba(255,255,255,.9)', opacity: interpolate(frame, [at + 8, at + 20], [0, 1], clamp) }}>{name.toUpperCase()}</div>
        )}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ laurel
const LEAF = 'M0 0 C 6 -10, 18 -12, 26 -4 C 18 2, 6 4, 0 0 Z'
/** A laurel wreath (two branches) drawn on leaf by leaf from `at`. cx, cy = centre of the wreath; r = radius. */
export function Laurel({ cx, cy, r = 160, at, color = '#b8913a', leaves = 9 }: { cx: number; cy: number; r?: number; at: number; color?: string; leaves?: number }) {
  const frame = useCurrentFrame()
  const branch = (side: 1 | -1) => Array.from({ length: leaves }, (_, i) => {
    const t = i / (leaves - 1)
    const ang = Math.PI * (0.62 + t * 0.62) // from the bottom round to the top
    const x = cx + side * Math.cos(ang) * r * -1
    const y = cy + Math.sin(ang) * r
    const p = out3(interpolate(frame, [at + i * 2, at + i * 2 + 10], [0, 1], clamp))
    const rot = (side === 1 ? 180 - (ang * 180) / Math.PI : (ang * 180) / Math.PI) + (side === 1 ? -35 : 35) + 90
    return (
      <g key={`${side}-${i}`} transform={`translate(${x} ${y}) rotate(${rot}) scale(${p * (1.25 - t * 0.35)})`} opacity={p}>
        <path d={LEAF} fill={color} />
        <path d="M0 0 L 22 -4" stroke="rgba(255,255,255,.45)" strokeWidth="1.2" />
      </g>
    )
  })
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }} width={1080} height={1920}>
      {branch(1)}
      {branch(-1)}
    </svg>
  )
}

// ------------------------------------------------------------------------------------------------ queue
/**
 * People queueing towards a door at the right, receding into depth (front = left, big; back = right, small).
 * They shuffle forward a little; new ones arrive at the tail from `at`.
 */
export function Queue({ at = 0, count = 13, floor = 1320, seed = 2 }: { at?: number; count?: number; floor?: number; seed?: number }) {
  const frame = useCurrentFrame()
  const r = rand(seed)
  const CLOTHES = ['#8fa39a', '#c98f6e', '#6f7f95', '#d8c3a5', '#3f3a36', '#b5675a', '#9db0c2', '#c8b07a', '#7d6a8a']
  const SKIN = ['#e7c3a0', '#c99b76', '#a8754f', '#f0d2b4', '#8d5f3f']
  const people = Array.from({ length: count }, (_, i) => ({ k: i / (count - 1), h: 0.92 + r() * 0.14, w: 0.9 + r() * 0.25, c: CLOTHES[Math.floor(r() * CLOTHES.length)],
    skin: SKIN[Math.floor(r() * SKIN.length)], hair: r() < 0.5 ? '#2b2420' : '#5a4232', bob: r() * 6.28, bag: r() < 0.3 }))
  return (
    <>
      {/* the mall door, far end */}
      <div style={{ position: 'absolute', left: 800, top: floor - 600, width: 230, height: 600, borderRadius: '16px 16px 0 0', background: 'linear-gradient(180deg, rgba(214,228,236,.95), rgba(236,241,244,.8))',
        boxShadow: 'inset 0 0 0 8px #d9cfc3, 0 30px 50px -30px rgba(60,40,20,.3)' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 5, marginLeft: -2.5, background: '#d9cfc3' }} />
        <div style={{ position: 'absolute', left: 22, right: 22, top: 30, padding: '10px 0', borderRadius: 10, background: '#fff', textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 24, color: sand[800], letterSpacing: '0.06em' }}>OPENS 10:00</div>
      </div>
      {people.slice().reverse().map((p, ri) => {
        const i = count - 1 - ri
        const appear = out3(interpolate(frame, [at + i * 1.5, at + i * 1.5 + 12], [0, 1], clamp))
        const depth = 1 - (1 - p.k) * 0.0 - p.k * 0.55 // front (k=0) = 1, back = .45
        const x = 110 + Math.pow(p.k, 0.85) * 640 + Math.min(14, frame * 0.06) * depth
        const H = 520 * depth * p.h
        const W = H * 0.3 * p.w
        const head = W * 0.5
        const bob = Math.sin(frame * 0.1 + p.bob) * 2.5 * depth
        const fl = floor - (1 - depth) * 90
        return (
          <div key={i} style={{ position: 'absolute', left: x - W / 2, top: fl - H + bob, width: W, height: H, opacity: appear,
            filter: depth < 0.75 ? `blur(${(0.75 - depth) * 7}px)` : undefined, transform: `translateY(${(1 - appear) * 30}px)` }}>
            <div style={{ position: 'absolute', left: (W - W * 1.1) / 2, top: H - 10, width: W * 1.1, height: 18, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(60,40,20,.25), transparent)' }} />
            {/* legs */}
            <div style={{ position: 'absolute', left: W * 0.22, width: W * 0.22, top: H * 0.58, bottom: 0, borderRadius: 6, background: '#4a4540' }} />
            <div style={{ position: 'absolute', left: W * 0.56, width: W * 0.22, top: H * 0.58, bottom: 0, borderRadius: 6, background: '#4a4540' }} />
            {/* torso */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: head * 1.05, height: H * 0.46, borderRadius: `${W * 0.4}px ${W * 0.4}px ${W * 0.16}px ${W * 0.16}px`, background: p.c,
              boxShadow: 'inset -6px 0 10px -6px rgba(0,0,0,.25)' }} />
            {p.bag && <div style={{ position: 'absolute', left: W * 0.78, top: H * 0.4, width: W * 0.34, height: W * 0.4, borderRadius: 6, background: '#efe6da', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,.08)' }} />}
            {/* head + hair */}
            <div style={{ position: 'absolute', left: (W - head) / 2, top: 0, width: head, height: head * 1.1, borderRadius: '45%', background: p.skin }} />
            <div style={{ position: 'absolute', left: (W - head) / 2 - 1, top: -2, width: head + 2, height: head * 0.5, borderRadius: `${head}px ${head}px ${head * 0.2}px ${head * 0.2}px`, background: p.hair }} />
          </div>
        )
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ reel
/**
 * A slot-machine reel of real names: spins fast from `start`, decelerates and lands on `land` at frame `at`.
 * The landing row gets a light marker and its `badge` (e.g. "#1 · 85%").
 */
export function Reel({ names, land, badge, start, at, x = 90, y = 700, w = 900, rowH = 96 }: { names: string[]; land: ReactNode; badge?: ReactNode; start: number; at: number; x?: number; y?: number; w?: number; rowH?: number }) {
  const frame = useCurrentFrame()
  const total = names.length
  const t = interpolate(frame, [start, at], [0, 1], clamp)
  const eased = 1 - Math.pow(1 - t, 4)
  const pos = eased * (total - 1) // fractional index of the row in the window centre
  const done = frame >= at
  const settle = out3(interpolate(frame, [at, at + 10], [0, 1], clamp))
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: rowH * 5, overflow: 'hidden',
      WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 30%, #000 70%, transparent)', maskImage: 'linear-gradient(180deg, transparent, #000 30%, #000 70%, transparent)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: rowH * 2, height: rowH, borderRadius: 18, background: done ? `rgba(255,255,255,${0.9 * settle})` : 'transparent',
        boxShadow: done ? `0 0 0 ${3 * settle}px ${ember[400]}` : undefined }} />
      {names.map((n, i) => {
        const off = i - pos
        if (Math.abs(off) > 3) return null
        const blur = done ? 0 : Math.min(6, (1 - eased) * 10)
        const isLand = i === total - 1
        return (
          <div key={i} style={{ position: 'absolute', left: 30, right: 30, top: rowH * (2 + off), height: rowH, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            fontFamily: font.sans, fontWeight: isLand ? 700 : 500, fontSize: isLand ? 44 : 38, letterSpacing: '-0.02em', color: isLand ? sand[950] : sand[500], filter: blur ? `blur(${blur}px)` : undefined, whiteSpace: 'nowrap' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{isLand ? land : n}</span>
            {isLand && badge && <span style={{ opacity: settle, transform: `scale(${0.8 + 0.2 * settle})` }}>{badge}</span>}
          </div>
        )
      })}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ glass pane
/** A frosted glass plaque standing on the floor (bottom at `floor`). `locked` blurs its content behind frost + lock. */
export function Pane({ x, floor, w = 280, h = 380, at, locked, children }: { x: number; floor: number; w?: number; h?: number; at: number; locked?: boolean; children: ReactNode }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 10, at + 2], [0, 1], clamp))
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 60}px) rotateX(${(1 - p) * 30}deg)`, transformOrigin: '50% 100%' }}>
      <div style={{ position: 'absolute', left: w * 0.1, right: w * 0.1, top: h - 10, height: 30, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(60,40,20,.25), transparent)', filter: 'blur(6px)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(160deg, rgba(255,255,255,.92), rgba(244,238,230,.78))', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.9), 0 30px 50px -30px rgba(60,40,20,.35)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', filter: locked ? 'blur(14px)' : undefined, opacity: locked ? 0.5 : 1 }}>{children}</div>
        {locked && (
          <svg viewBox="0 0 40 48" width={70} style={{ position: 'absolute', left: '50%', top: '50%', marginLeft: -35, marginTop: -42 }}>
            <path d="M10 20 V13 a10 10 0 0 1 20 0 V20" fill="none" stroke={sand[700]} strokeWidth="4" strokeLinecap="round" />
            <rect x="4" y="20" width="32" height="26" rx="6" fill={sand[700]} />
            <circle cx="20" cy="32" r="3.5" fill="#fff" />
          </svg>
        )}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ paper note
/** A paper review note pinned at an angle: the quote, then who said it where. Lands on `at`. */
export function Note({ x, y, w = 440, rot = -3, at, quote, by, accent = ember[500] }: { x: number; y: number; w?: number; rot?: number; at: number; quote: string; by: string; accent?: string }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 10, at + 2], [0, 1], clamp))
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, padding: '34px 34px 28px', background: '#fffdf8', borderRadius: 6, opacity: p,
      transform: `translateY(${(1 - p) * 50}px) rotate(${rot + (1 - p) * 6}deg) scale(${0.94 + 0.06 * p})`,
      boxShadow: '0 1px 0 rgba(0,0,0,.04), 0 26px 40px -24px rgba(60,40,20,.35)', borderTop: `6px solid ${accent}` }}>
      <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 46, lineHeight: 1.12, color: sand[900] }}>“{quote}”</div>
      <div style={{ marginTop: 18, fontFamily: font.sans, fontWeight: 550, fontSize: 24, color: sand[500] }}>{by}</div>
    </div>
  )
}

/** Eased 0..1 between two frames (scenes use it for camera moves). */
export const ease = (f: number, a: number, b: number) => inOut(interpolate(f, [a, b], [0, 1], clamp))

// ------------------------------------------------------------------------------------------------ kintsugi bowl
/**
 * A cream ceramic bowl standing on the floor whose cracks are mended in gold: the seams draw themselves on from `at`
 * (Kintsugi, the art of golden repair). (x, floor) = the middle of its foot on the floor; w = rim width; `show` = when
 * the bowl appears (default: just before `at`).
 */
export function KintsugiBowl({ x, floor, w = 520, at, show }: { x: number; floor: number; w?: number; at: number; show?: number }) {
  const frame = useCurrentFrame()
  const h = w * 0.5
  const s0 = show ?? at - 24 // when the bowl itself appears (the seams draw on from `at`)
  const appear = out3(interpolate(frame, [s0, s0 + 16], [0, 1], clamp))
  // seams in the bowl's own 200 x 100 box
  const seams = [
    'M38 22 L52 40 L47 55 L62 70 L58 92',
    'M118 18 L110 34 L124 46 L117 62',
    'M150 30 L138 44 L146 58 L134 72 L140 86',
    'M52 40 L78 44 L92 58',
    'M124 46 L140 50',
  ]
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, opacity: appear, transform: `translateY(${(1 - appear) * 40}px)` }}>
      <div style={{ position: 'absolute', left: w * 0.08, right: w * 0.08, top: h * 0.94, height: h * 0.12, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(58,44,30,.4), rgba(58,44,30,0))', filter: 'blur(5px)' }} />
      <svg viewBox="0 0 200 100" width={w} height={h} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <linearGradient id="kb-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e7ddcf" /><stop offset="0.35" stopColor="#fbf7f1" /><stop offset="0.7" stopColor="#f2ebe1" /><stop offset="1" stopColor="#d9ccba" />
          </linearGradient>
          <linearGradient id="kb-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5d889" /><stop offset="0.5" stopColor="#c9962f" /><stop offset="1" stopColor="#f0cf78" />
          </linearGradient>
          <clipPath id="kb-clip"><path d="M4 14 Q 8 92 100 96 Q 192 92 196 14 Z" /></clipPath>
        </defs>
        <path d="M4 14 Q 8 92 100 96 Q 192 92 196 14 Z" fill="url(#kb-body)" />
        <ellipse cx="100" cy="14" rx="96" ry="12" fill="#efe6da" />
        <ellipse cx="100" cy="15" rx="88" ry="9" fill="#e2d5c3" />
        <g clipPath="url(#kb-clip)">
          {seams.map((d, i) => {
            const p = interpolate(frame, [at + i * 6, at + i * 6 + 20], [0, 1], clamp)
            return <path key={i} d={d} fill="none" stroke="url(#kb-gold)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
          })}
        </g>
        <path d="M88 96 L 112 96 L 108 100 L 92 100 Z" fill="#d6c8b4" />
      </svg>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ guitar
/** An electric guitar lying at an angle, sunburst body, drawn in SVG; rises in at `at`. (cx, cy) = body centre. */
export function Guitar({ cx, cy, size = 620, at, rot = -32 }: { cx: number; cy: number; size?: number; at: number; rot?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 12, at + 4], [0, 1], clamp))
  if (p <= 0) return null
  const sway = Math.sin(frame * 0.06) * 1.5
  return (
    <svg viewBox="-150 -360 300 520" width={size * 0.58} height={size} style={{ position: 'absolute', left: cx - size * 0.29, top: cy - size * 0.69, overflow: 'visible', opacity: p,
      transform: `translateY(${(1 - p) * 80}px) rotate(${rot + sway + (1 - p) * 10}deg)`, transformOrigin: '50% 69%', filter: 'drop-shadow(0 30px 24px rgba(60,40,20,.3))' }}>
      <defs>
        <radialGradient id="gt-burst" cx="0.45" cy="0.45" r="0.6"><stop offset="0" stopColor="#f2c46b" /><stop offset="0.55" stopColor="#d27a2c" /><stop offset="1" stopColor="#6e2a12" /></radialGradient>
      </defs>
      {/* neck + headstock */}
      <rect x="-13" y="-330" width="26" height="300" rx="4" fill="#c79b63" />
      <rect x="-11" y="-330" width="22" height="300" rx="3" fill="#7a4a2a" />
      <path d="M-18 -330 L 18 -330 L 22 -372 L -16 -380 Z" fill="#2b2420" />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1="-11" x2="11" y1={-320 + i * 20} y2={-320 + i * 20} stroke="#d8d0c4" strokeWidth="1.5" />)}
      {/* body */}
      <path d="M-30 -60 C -60 -112, -112 -96, -102 -40 C -96 -8, -122 12, -116 62 C -110 132, -60 170, 0 166 C 70 170, 120 130, 112 62 C 108 22, 90 2, 95 -28 C 110 -102, 60 -116, 30 -70 C 15 -50, -15 -50, -30 -60 Z" fill="url(#gt-burst)" />
      <path d="M-14 -48 C -50 -70, -84 -60, -80 -30 C -78 0, -96 20, -88 64 C -70 110, -20 120, 10 100 L 40 40 L 20 -40 Z" fill="#f7efe3" opacity="0.92" />
      <rect x="-30" y="0" width="60" height="16" rx="4" fill="#2b2420" />
      <rect x="-30" y="40" width="60" height="16" rx="4" fill="#2b2420" />
      <rect x="-26" y="92" width="52" height="10" rx="3" fill="#bdb5aa" />
      {[-7, -4, -1, 2, 5, 8].map((sx) => <line key={sx} x1={sx} x2={sx} y1="-372" y2="98" stroke="#efe9df" strokeWidth="0.8" />)}
      <circle cx="78" cy="96" r="7" fill="#efe3cf" /><circle cx="70" cy="122" r="7" fill="#efe3cf" />
    </svg>
  )
}
