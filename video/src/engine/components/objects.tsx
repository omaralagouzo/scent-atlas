// Moving metaphors for perfume data, built as physical objects on the light stage (no static charts):
// AccordTubes  - each accord is a glass tube of its own colour; levels pour and rows re-sort between two years
// FillGrid     - a shelf of flacons, some filling with caramel (an isotype that pours)
// Blotter      - the paper test strip: dropped in, sprayed, stained warm, timed by a ten-second ring
// FocusRing    - the app's ember focus ring, drawn on around something
import { useMemo } from 'react'
import { interpolate, useCurrentFrame } from 'remotion'
import { rand } from './dust'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const num = { fontFamily: font.sans, fontVariantNumeric: 'tabular-nums' as const, fontFeatureSettings: '"tnum" 1' }

// ------------------------------------------------------------------------------------------------ focus ring
/** A rounded ember ring that draws itself on around a box (x, y, w, h), landing at `at`. */
export function FocusRing({ x, y, w, h, at, r = 26, color = ember[500], width = 4, out }: { x: number; y: number; w: number; h: number; at: number; r?: number; color?: string; width?: number; out?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 10, at + 4], [0, 1], clamp))
  const q = out !== undefined ? interpolate(frame, [out, out + 8], [0, 1], clamp) : 0
  if (p <= 0 || q >= 1) return null
  const per = 2 * (w + h) - (8 - 2 * Math.PI) * r
  return (
    <svg style={{ position: 'absolute', left: x - 8, top: y - 8, overflow: 'visible', opacity: 1 - q }} width={w + 16} height={h + 16}>
      <rect x={8} y={8} width={w} height={h} rx={r} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round"
        strokeDasharray={per} strokeDashoffset={per * (1 - p)} />
    </svg>
  )
}

// ------------------------------------------------------------------------------------------------ accord tubes
export interface Ranked { accord: string; pct: number }

/**
 * The top accords of year A as glass tubes filled with each accord's colour; at `at` the liquid levels pour to year B's
 * values and the rows slide into B's order (the ones leaving the top 6 sink and fade). `rings` = accord -> frame to
 * draw the ember focus ring around that row.
 */
export function AccordTubes({ a, b, at, colors, yearA, yearB, x = 70, y = 640, width = 940, rows = 6, rowH = 118, max = 15, rings = [] }: {
  a: Ranked[]; b: Ranked[]; at: number; colors: Record<string, string>; yearA: number; yearB: number
  x?: number; y?: number; width?: number; rows?: number; rowH?: number; max?: number; rings?: { accord: string; at: number; out?: number }[]
}) {
  const frame = useCurrentFrame()
  const topA = a.slice(0, rows).map((r) => r.accord)
  const topB = b.slice(0, rows).map((r) => r.accord)
  const all = [...new Set([...topA, ...topB])]
  const val = (list: Ranked[], k: string) => list.find((r) => r.accord === k)?.pct ?? 0
  const t = inOut(interpolate(frame, [at, at + 22], [0, 1], clamp))
  const labelW = 270
  const tubeX = labelW
  const tubeW = width - labelW - 150
  const yearT = interpolate(frame, [at, at + 22], [yearA, yearB], { ...clamp, easing: inOut })
  return (
    <div style={{ position: 'absolute', left: x, top: y, width }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 26 }}>
        <span style={{ ...num, fontWeight: 750, fontSize: 64, letterSpacing: '-0.04em', color: sand[900] }}>{Math.round(yearT)}</span>
        <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 30, color: sand[500], letterSpacing: '-0.01em' }}>most common lead accord, popular launches</span>
      </div>
      <div style={{ position: 'relative', height: rows * rowH }}>
        {all.map((k, i) => {
          const pa = topA.indexOf(k)
          const pb = topB.indexOf(k)
          const ya = (pa < 0 ? rows + 0.4 : pa) * rowH
          const yb = (pb < 0 ? rows + 0.4 : pb) * rowH
          const stagger = inOut(interpolate(frame, [at + i, at + 22 + i], [0, 1], clamp))
          const yy = ya + (yb - ya) * stagger
          const op = (pa < 0 ? t : 1) * (pb < 0 ? 1 - t : 1)
          const enter = out3(interpolate(frame, [4 + i * 3, 20 + i * 3], [0, 1], clamp))
          const v = val(a, k) + (val(b, k) - val(a, k)) * t
          const fill = Math.min(1, v / max) * enter
          const c = colors[k] ?? sand[400]
          const wob = Math.sin(frame * 0.35 + i) * (1 - Math.abs(t - 0.5) * 2) * 6 // liquid sloshes while it pours
          return (
            <div key={k} style={{ position: 'absolute', left: 0, top: yy, width, height: rowH - 22, opacity: op * enter, transform: `translateX(${(1 - enter) * -40}px)` }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: rowH - 22, display: 'flex', alignItems: 'center', gap: 16 }}>
                <i style={{ width: 24, height: 24, borderRadius: 99, background: c, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.1)' }} />
                <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 40, letterSpacing: '-0.03em', color: sand[900] }}>{k}</span>
              </div>
              {/* the glass tube */}
              <div style={{ position: 'absolute', left: tubeX, top: (rowH - 22) / 2 - 27, width: tubeW, height: 54, borderRadius: 27,
                background: 'linear-gradient(180deg, rgba(255,255,255,.95), rgba(240,234,226,.9))', boxShadow: 'inset 0 0 0 1.5px rgba(143,133,122,.28), 0 14px 26px -18px rgba(70,50,30,.35)' }}>
                <div style={{ position: 'absolute', left: 5, top: 5, bottom: 5, width: Math.max(0, (tubeW - 10) * fill + wob), borderRadius: 22,
                  background: `linear-gradient(180deg, ${c}cc 0%, ${c} 55%, ${c} 100%)`, boxShadow: 'inset 0 -6px 10px -6px rgba(0,0,0,.18)' }} />
                <div style={{ position: 'absolute', left: 16, right: 16, top: 9, height: 7, borderRadius: 9, background: 'rgba(255,255,255,.55)' }} />
              </div>
              <span style={{ position: 'absolute', left: tubeX + tubeW + 22, top: (rowH - 22) / 2 - 24, ...num, fontWeight: 650, fontSize: 40, letterSpacing: '-0.03em', color: sand[800] }}>{v.toFixed(1)}%</span>
            </div>
          )
        })}
        {rings.map(({ accord: k, at: f, out }, i) => {
          // a ring belongs to the order shown when it lands (before the pour: year A, after: year B)
          const pos = (f < at + 20 ? topA : topB).indexOf(k)
          if (pos < 0) return null
          return <FocusRing key={i} x={-14} y={pos * rowH - 12} w={width + 10} h={rowH - 2} at={f} out={out} r={30} />
        })}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ fill grid
/** A men's flacon silhouette (viewBox 0 0 60 100). */
const FLACON = 'M24 4h12v9h-12z M14 16c0-2 2-3 4-3h24c2 0 4 1 4 3v4c5 1 9 4 9 10v62c0 3-2 5-5 5H10c-3 0-5-2-5-5V30c0-6 4-9 9-10z'

/**
 * `n` flacons on a grid; `fills` = [{at, count}] cumulative: at each cue, more of them fill with caramel (seeded order).
 */
export function FillGrid({ n = 50, cols = 10, fills, x = 90, y = 700, w = 900, seed = 4, start = 0 }: { n?: number; cols?: number; fills: { at: number; count: number }[]; x?: number; y?: number; w?: number; seed?: number; start?: number }) {
  const frame = useCurrentFrame()
  const order = useMemo(() => {
    const r = rand(seed)
    const idx = Array.from({ length: n }, (_, i) => i)
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
    return idx
  }, [n, seed])
  const when = new Map<number, number>()
  let done = 0
  fills.forEach((f) => {
    for (let k = done; k < f.count; k++) when.set(order[k], f.at - 10 + (k - done) * 4)
    done = Math.max(done, f.count)
  })
  const cw = w / cols
  const bw = cw * 0.62
  const bh = bw * (100 / 60)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w }}>
      {Array.from({ length: n }, (_, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const appear = out3(interpolate(frame, [start + (col + row) * 1.2, start + (col + row) * 1.2 + 12], [0, 1], clamp))
        const f = when.get(i)
        const lvl = f === undefined ? 0 : inOut(interpolate(frame, [f, f + 26], [0, 1], clamp))
        const pour = lvl > 0 && lvl < 1
        const top = 97 - lvl * 72
        const wave = Array.from({ length: 13 }, (_, k) => {
          const xx = (k / 12) * 60
          const yy = top + Math.sin(frame * 0.4 + k * 0.9 + i) * (pour ? 2.4 : 0.6)
          return `${k ? 'L' : 'M'}${xx.toFixed(1)} ${yy.toFixed(1)}`
        }).join(' ')
        return (
          <svg key={i} viewBox="0 0 60 100" width={bw} height={bh}
            style={{ position: 'absolute', left: col * cw + (cw - bw) / 2, top: row * (bh + 26), opacity: appear, transform: `translateY(${(1 - appear) * 20}px) scale(${1 + Math.sin(lvl * Math.PI) * 0.06})`, overflow: 'visible' }}>
            <defs>
              <clipPath id={`fg-${seed}-${i}`}><path d={FLACON} /></clipPath>
              <linearGradient id={`fgc-${seed}-${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99a4e" /><stop offset="1" stopColor="#9c5a1f" /></linearGradient>
            </defs>
            <ellipse cx="30" cy="99" rx="24" ry="2.4" fill="rgba(60,40,20,.14)" />
            <path d={FLACON} fill="#fbf8f3" />
            <g clipPath={`url(#fg-${seed}-${i})`}>
              {lvl > 0 && <path d={`${wave} L60 100 L0 100 Z`} fill={`url(#fgc-${seed}-${i})`} />}
              <rect x="9" y="22" width="4" height="62" rx="2" fill="rgba(255,255,255,.5)" />
            </g>
            <path d={FLACON} fill="none" stroke={lvl > 0.5 ? '#8a4d17' : sand[300]} strokeWidth="1.6" />
          </svg>
        )
      })}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ blotter
/**
 * The paper test strip. Swings in from above (`at`), gets sprayed at `spray` (a cone of mist from the left), and the
 * scent stains it warm from the tip up. A ring times the first ten seconds (`ringFrom` -> `ringTo`).
 */
export function Blotter({ at = 0, spray, ringFrom, ringTo, x = 690, y = 520, h = 860 }: { at?: number; spray: number; ringFrom: number; ringTo: number; x?: number; y?: number; h?: number }) {
  const frame = useCurrentFrame()
  const w = h * 0.15
  const drop = out3(interpolate(frame, [at, at + 20], [0, 1], clamp))
  const swing = Math.sin((frame - at) * 0.16) * Math.exp(-(frame - at) / 26) * 7 * (frame > at ? 1 : 0)
  const stain = out3(interpolate(frame, [spray + 4, spray + 40], [0, 1], clamp))
  const ring = inOut(interpolate(frame, [ringFrom, ringTo], [0, 1], clamp))
  const ringIn = out3(interpolate(frame, [ringFrom - 12, ringFrom], [0, 1], clamp))
  const secs = Math.round(ring * 10)
  const R = 150
  const per = 2 * Math.PI * R
  // spray: a cone of droplets from the nozzle towards the strip
  const parts = useMemo(() => {
    const r = rand(17)
    return Array.from({ length: 170 }, () => ({ a: (r() - 0.5) * 0.55, v: 0.6 + r() * 0.8, s: 2 + r() * 6, d: r() * 8 }))
  }, [])
  const nx = x - 520
  const ny = y + h * 0.42
  return (
    <>
      {/* the timer ring */}
      <div style={{ position: 'absolute', left: 110, top: y + 120, width: R * 2 + 30, height: R * 2 + 30, opacity: ringIn, transform: `scale(${0.9 + 0.1 * ringIn})` }}>
        <svg width={R * 2 + 30} height={R * 2 + 30} style={{ position: 'absolute' }}>
          <circle cx={R + 15} cy={R + 15} r={R} fill="rgba(255,255,255,.6)" stroke={sand[200]} strokeWidth={10} />
          <circle cx={R + 15} cy={R + 15} r={R} fill="none" stroke={ember[500]} strokeWidth={10} strokeLinecap="round"
            strokeDasharray={per} strokeDashoffset={per * (1 - ring)} transform={`rotate(-90 ${R + 15} ${R + 15})`} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ ...num, fontWeight: 750, fontSize: 120, letterSpacing: '-0.05em', color: sand[900], lineHeight: 1 }}>{secs}</span>
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 28, color: sand[500] }}>seconds</span>
        </div>
      </div>
      {/* mist */}
      {parts.map((p, i) => {
        const t = (frame - spray - p.d) / 26
        if (t < 0 || t > 1) return null
        const dist = t * 560 * p.v
        const px = nx + Math.cos(p.a) * dist
        const py = ny + Math.sin(p.a) * dist - t * 30
        return <div key={i} style={{ position: 'absolute', left: px, top: py, width: p.s, height: p.s, borderRadius: 99, background: '#d8c3a4', opacity: (1 - t) * 0.55, filter: 'blur(1px)' }} />
      })}
      {/* the strip */}
      <div style={{ position: 'absolute', left: x - w / 2, top: y - (1 - drop) * 1100, width: w, height: h, transform: `rotate(${-6 + swing}deg)`, transformOrigin: '50% 0%',
        filter: 'drop-shadow(0 30px 30px rgba(70,50,30,.22))' }}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <defs>
            <clipPath id="strip"><path d={`M0 0 H${w} V${h - w * 0.9} L${w / 2} ${h} L0 ${h - w * 0.9} Z`} /></clipPath>
            <linearGradient id="stain" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#c98a3c" stopOpacity={0.75} />
              <stop offset={0.15 + stain * 0.35} stopColor="#e7bd7f" stopOpacity={0.55} />
              <stop offset={0.3 + stain * 0.45} stopColor="#f6e2c2" stopOpacity={0} />
            </linearGradient>
          </defs>
          <g clipPath="url(#strip)">
            <rect width={w} height={h} fill="#fffdf9" />
            <rect width={w} height={h} fill="url(#stain)" opacity={stain} />
            <rect x={w * 0.08} width={1.5} height={h} fill="rgba(143,133,122,.12)" />
          </g>
          <text x={w / 2} y={60} textAnchor="middle" fontFamily={font.sans} fontWeight={600} fontSize={15} letterSpacing="3" fill={sand[400]}
            transform={`rotate(90 ${w / 2} 60)`}>SCENT ATLAS</text>
        </svg>
      </div>
    </>
  )
}
