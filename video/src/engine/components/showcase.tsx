// Showcase pieces for brand stories, on the light stage:
// PhoneMock   - a light titanium phone playing a clip or showing an app screen (scrolls between stops)
// Turntable   - real bottle cutouts riding a slowly turning ring (pseudo-3D: depth sorts, scales and softens)
// MiniStacks  - towers of real, shrunk bottle cutouts that build up (sales, volume)
// Droplets    - glass oil droplets that fill (shares: "9 in 10")
// Flow        - particles streaming along a curve between two points (where things come from / go to)
// Treaty      - a parchment document with an ember wax seal that stamps on cue
// FlipDate    - a desk calendar that flips to a date
// CommentBox  - a comment composer typing a word, posting it; FollowButton - tapped to "Following"
import type { CSSProperties, ReactNode } from 'react'
import { Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { rand } from './dust'
import { aspect } from './studio'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// ------------------------------------------------------------------------------------------------ phone
/** A light phone. Either a clip (`video`, plays from `at`) or a tall app screenshot (`screen`, scrolled by `stops`). */
export function PhoneMock({ w = 380, video, at = 0, screen, stops, credit, style, children }: {
  w?: number; video?: string; at?: number; screen?: string; stops?: [number, number][]; credit?: string; style?: CSSProperties; children?: ReactNode
}) {
  const frame = useCurrentFrame()
  const h = w * 2.06
  const r = w * 0.16
  const sy = stops && stops.length > 1 ? interpolate(frame, stops.map((s) => s[0]), stops.map((s) => s[1]), { ...clamp, easing: inOut }) : stops?.[0]?.[1] ?? 0
  const inner = w - 2 * w * 0.035
  return (
    <div style={{ position: 'relative', width: w, height: h, borderRadius: r, padding: w * 0.035,
      background: 'linear-gradient(145deg, #f4f1ed 0%, #d9d3cb 45%, #f1ede8 70%, #cbc4ba 100%)',
      boxShadow: '0 50px 80px -40px rgba(60,40,20,.45), 0 16px 30px -18px rgba(60,40,20,.35), inset 0 0 0 1.5px rgba(255,255,255,.7)', ...style }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: r * 0.82, overflow: 'hidden', background: '#111', boxShadow: '0 0 0 3px #1b1a19' }}>
        {video && (
          <Sequence from={Math.max(0, at)} layout="none">
            <OffthreadVideo src={staticFile(video)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} delayRenderTimeoutInMilliseconds={60000} />
          </Sequence>
        )}
        {screen && <Img src={staticFile(screen)} style={{ position: 'absolute', left: 0, top: -sy * (inner / 430), width: inner }} />}
        <div style={{ position: 'absolute', top: w * 0.03, left: '50%', width: w * 0.3, height: w * 0.085, marginLeft: -w * 0.15, borderRadius: 999, background: '#0d0d0d' }} />
        {children}
        {credit && (
          <div style={{ position: 'absolute', left: 14, bottom: 16, padding: '6px 14px', borderRadius: 999, background: 'rgba(255,255,255,.9)', fontFamily: font.sans, fontWeight: 650,
            fontSize: w * 0.06, color: sand[900], whiteSpace: 'nowrap' }}>{credit} · TikTok</div>
        )}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ turntable
/**
 * Bottles riding an elliptical ring (cx, cy = ring centre on the floor; rx, ry = radii). `angle(frame)` turns it.
 * The front bottle is biggest and sharp; the back ones shrink, soften and sit behind.
 */
export function Turntable({ ids, cx = 540, cy = 1240, rx = 400, ry = 120, h = 380, angle, appear = 0 }: {
  ids: (number | string)[]; cx?: number; cy?: number; rx?: number; ry?: number; h?: number; angle: number; appear?: number
}) {
  const frame = useCurrentFrame()
  const n = ids.length
  const items = ids.map((id, i) => {
    const a = angle + (i / n) * Math.PI * 2
    const z = Math.cos(a) // 1 = front
    const x = cx + Math.sin(a) * rx
    const y = cy + z * ry
    const k = 0.55 + 0.45 * ((z + 1) / 2)
    const p = out3(interpolate(frame, [appear + i * 1.5, appear + i * 1.5 + 14], [0, 1], clamp))
    return { id, x, y, z, k, p }
  }).sort((a, b) => a.z - b.z)
  return (
    <>
      {/* the turntable: a marble disc seen at an angle */}
      <div style={{ position: 'absolute', left: cx - rx - 90, top: cy - ry - 30, width: (rx + 90) * 2, height: (ry + 30) * 2, borderRadius: '50%',
        background: 'radial-gradient(closest-side, #fbf8f3 0%, #efe7dc 70%, #e2d6c6 100%)', boxShadow: '0 40px 60px -30px rgba(60,40,20,.35), inset 0 -10px 30px -10px rgba(90,70,50,.25)' }} />
      {items.map((b) => {
        const hh = h * b.k * b.p
        const ww = hh * aspect(b.id)
        return (
          <div key={b.id} style={{ position: 'absolute', left: b.x - ww / 2, top: b.y - hh, width: ww, height: hh, filter: b.z < 0.2 ? `blur(${(0.2 - b.z) * 3}px)` : undefined, opacity: b.p }}>
            <div style={{ position: 'absolute', left: ww * 0.1, right: ww * 0.1, top: hh - 8, height: 16, borderRadius: '50%', background: 'rgba(60,40,20,.28)', filter: 'blur(5px)' }} />
            <Img src={staticFile(`img/cut/${b.id}.png`)} style={{ position: 'relative', width: ww, height: hh }} />
          </div>
        )
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ mini stacks
/** Towers of real mini bottles (`ids` cycle through), column c gets heights[c] bottles; builds from `at`. */
export function MiniStacks({ ids, heights, at = 0, x = 90, floor = 1300, gap = 100, bh = 70, labels, columns }: {
  ids: (number | string)[]; heights: number[]; at?: number; x?: number; floor?: number; gap?: number; bh?: number; labels?: string[]
  /** the exact bottles of each column (e.g. that year's real twins); otherwise `ids` cycle */
  columns?: (number | string)[][]
}) {
  const frame = useCurrentFrame()
  let k = 0
  return (
    <>
      {heights.map((n, c) => (
        <div key={c}>
          {Array.from({ length: n }, (_, j) => {
            const id = columns?.[c]?.[j] ?? ids[(c * 3 + j) % ids.length]
            k++
            const t0 = at + c * 4 + j * 1.2
            const p = out3(interpolate(frame, [t0, t0 + 10], [0, 1], clamp))
            if (p <= 0) return null
            const bw = bh * aspect(id)
            const wob = (rand(c * 31 + j)() - 0.5) * 6
            return (
              <Img key={j} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: x + c * gap - bw / 2 + wob, top: floor - (j + 1) * bh * 0.9 - (1 - p) * 260, width: bw, height: bh,
                opacity: p, filter: 'drop-shadow(0 6px 6px rgba(60,40,20,.25))' }} />
            )
          })}
          {labels && (
            <div style={{ position: 'absolute', left: x + c * gap - 50, width: 100, top: floor + 14, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 22, color: sand[500],
              opacity: interpolate(frame, [at + c * 4, at + c * 4 + 10], [0, 1], clamp) }}>{labels[c]}</div>
          )}
        </div>
      ))}
      <div style={{ position: 'absolute', left: x - gap / 2, width: heights.length * gap, top: floor, height: 6, borderRadius: 3, background: 'rgba(120,100,80,.25)' }} data-k={k} />
    </>
  )
}

// ------------------------------------------------------------------------------------------------ droplets
const DROP = 'M30 2 C 30 2, 4 36, 4 56 a26 26 0 0 0 52 0 C 56 36, 30 2, 30 2 Z'
/** `n` glass droplets in rows; the first `fill` fill with amber oil from `at`, one after another. */
export function Droplets({ n = 10, fill = 9, at, x = 520, y = 760, cols = 5, size = 96, gapX = 98, gapY = 150, color = '#c98a3c' }: {
  n?: number; fill?: number; at: number; x?: number; y?: number; cols?: number; size?: number; gapX?: number; gapY?: number; color?: string
}) {
  const frame = useCurrentFrame()
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const appear = out3(interpolate(frame, [at - 30 + i * 2, at - 18 + i * 2], [0, 1], clamp))
        const lvl = i < fill ? inOut(interpolate(frame, [at + i * 3, at + i * 3 + 18], [0, 1], clamp)) : 0
        const top = 86 - lvl * 82
        const wave = Array.from({ length: 13 }, (_, k) => `${k ? 'L' : 'M'}${(k / 12) * 60} ${top + Math.sin(frame * 0.4 + k + i) * (lvl > 0 && lvl < 1 ? 2.2 : 0.5)}`).join(' ')
        return (
          <svg key={i} viewBox="0 0 60 86" width={size * 0.7} height={size} style={{ position: 'absolute', left: x + (i % cols) * gapX, top: y + Math.floor(i / cols) * gapY - (1 - appear) * 40, opacity: appear, overflow: 'visible' }}>
            <defs>
              <clipPath id={`drop-${i}`}><path d={DROP} /></clipPath>
              <linearGradient id={`oil-${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0a85a" /><stop offset="1" stopColor={color} /></linearGradient>
            </defs>
            <ellipse cx="30" cy="85" rx="20" ry="2.5" fill="rgba(60,40,20,.15)" />
            <path d={DROP} fill="rgba(255,255,255,.75)" />
            <g clipPath={`url(#drop-${i})`}>
              {lvl > 0 && <path d={`${wave} L60 90 L0 90 Z`} fill={`url(#oil-${i})`} />}
              <path d="M18 40 Q 14 54 20 66" stroke="rgba(255,255,255,.7)" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <path d={DROP} fill="none" stroke={lvl > 0.5 ? '#9a6224' : sand[300]} strokeWidth="1.8" />
          </svg>
        )
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ flow
/** Particles streaming from (x1,y1) to (x2,y2) along a bowed curve, from `at` (until `end`). */
export function Flow({ x1, y1, x2, y2, at, end, bow = -160, count = 46, color = ember[500], line = true, seed = 3 }: {
  x1: number; y1: number; x2: number; y2: number; at: number; end?: number; bow?: number; count?: number; color?: string; line?: boolean; seed?: number
}) {
  const frame = useCurrentFrame()
  const t = frame - at
  if (t < 0) return null
  const fade = end !== undefined ? 1 - interpolate(frame, [end, end + 12], [0, 1], clamp) : 1
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 + bow
  const pt = (u: number) => [(1 - u) ** 2 * x1 + 2 * (1 - u) * u * mx + u * u * x2, (1 - u) ** 2 * y1 + 2 * (1 - u) * u * my + u * u * y2]
  const draw = inOut(Math.min(1, t / 24))
  const r = rand(seed)
  const parts = Array.from({ length: count }, () => ({ off: r(), sp: 0.012 + r() * 0.01, s: 4 + r() * 7, j: (r() - 0.5) * 16 }))
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity: fade }} width={1080} height={1920}>
      {line && <path d={`M${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" pathLength={1}
        style={{ strokeDasharray: `${draw} 1` }} />}
      {parts.map((p, i) => {
        const u = (p.off + t * p.sp) % 1
        if (u > draw) return null
        const [px, py] = pt(u)
        return <rect key={i} x={px - p.s / 2} y={py - p.s / 2 + p.j * Math.sin(u * Math.PI)} width={p.s} height={p.s} rx={1.5} fill={color} opacity={Math.sin(u * Math.PI) * 0.9} />
      })}
    </svg>
  )
}

// ------------------------------------------------------------------------------------------------ treaty
/** A parchment document (title, year, lines of script) with an ember wax seal stamped at `seal`. */
export function Treaty({ x, y, w = 460, at, seal, title, year, rot = -4 }: { x: number; y: number; w?: number; at: number; seal: number; title: string; year: string; rot?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at, at + 16], [0, 1], clamp))
  const s = interpolate(frame, [seal - 6, seal, seal + 6], [2.2, 0.92, 1], clamp)
  const so = interpolate(frame, [seal - 6, seal], [0, 1], clamp)
  const h = w * 0.72
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 80}px) rotate(${rot + (1 - p) * 8}deg)`,
      background: 'linear-gradient(160deg, #fbf3e2 0%, #f1e2c4 60%, #e9d6b2 100%)', borderRadius: 6, boxShadow: '0 40px 50px -30px rgba(60,40,20,.5), inset 0 0 40px rgba(160,120,60,.25)', padding: 34 }}>
      <div style={{ fontFamily: font.serif, fontSize: 40, color: '#5b4128', textAlign: 'center' }}>{title}</div>
      <div style={{ fontFamily: font.serif, fontSize: 30, color: '#7b5b3a', textAlign: 'center', marginTop: 2 }}>{year}</div>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ height: 3, borderRadius: 2, background: 'rgba(110,80,50,.28)', margin: `${i ? 16 : 26}px ${i % 2 ? 40 : 10}px 0 10px` }} />
      ))}
      <div style={{ position: 'absolute', right: 28, bottom: 22, width: 96, height: 96, borderRadius: '48% 52% 50% 46%', opacity: so, transform: `scale(${s}) rotate(-12deg)`,
        background: `radial-gradient(circle at 40% 35%, ${ember[400]}, ${ember[600]} 60%, ${ember[800]})`, boxShadow: '0 8px 14px -6px rgba(90,40,10,.6), inset 0 0 0 6px rgba(255,255,255,.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font.serif, fontSize: 40, color: 'rgba(255,240,225,.85)' }}>S</div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ flip date
/** A desk calendar flipping from `from` to `to` (day, month) at `at`, with a city line. */
export function FlipDate({ x = 340, y = 760, from = ['29', 'APR'], to = ['30', 'APR'], at, city }: { x?: number; y?: number; from?: [string, string]; to?: [string, string]; at: number; city?: string }) {
  const frame = useCurrentFrame()
  const f = inOut(interpolate(frame, [at, at + 14], [0, 1], clamp))
  const page = (d: [string, string]) => (
    <div style={{ position: 'absolute', inset: 0, borderRadius: 26, background: '#fffdf9', boxShadow: 'inset 0 -4px 0 rgba(0,0,0,.04)', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden' }}>
      <div style={{ width: '100%', height: 90, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 46, letterSpacing: '0.08em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{d[1]}</div>
      <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 230, letterSpacing: '-0.06em', color: sand[900], lineHeight: 1.05 }}>{d[0]}</div>
    </div>
  )
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 400, height: 420, perspective: 1400 }}>
      <div style={{ position: 'absolute', left: 30, right: 30, top: 410, height: 40, borderRadius: '50%', background: 'rgba(60,40,20,.25)', filter: 'blur(14px)' }} />
      {page(to)}
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 0%', transform: `rotateX(${f * 110}deg)`, opacity: f > 0.85 ? 0 : 1, boxShadow: `0 ${20 + f * 30}px 40px -20px rgba(60,40,20,.4)`, borderRadius: 26 }}>{page(from)}</div>
      {city && <div style={{ position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 36, color: sand[700] }}>{city}</div>}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ comment + follow
/** A comment composer: the word types itself in from `at`, then the comment posts at `post` with a heart pop. */
export function CommentBox({ x = 90, y = 800, w = 900, word, at, post, handle = 'you' }: { x?: number; y?: number; w?: number; word: string; at: number; post: number; handle?: string }) {
  const frame = useCurrentFrame()
  const n = Math.max(0, Math.min(word.length, Math.floor((frame - at) / 2.2)))
  const posted = out3(interpolate(frame, [post, post + 12], [0, 1], clamp))
  const caret = Math.floor(frame / 8) % 2 === 0 && posted < 0.5
  const appear = out3(interpolate(frame, [at - 14, at], [0, 1], clamp))
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: appear, transform: `translateY(${(1 - appear) * 40}px)` }}>
      {/* the posted comment */}
      <div style={{ display: 'flex', gap: 22, alignItems: 'flex-start', opacity: posted, transform: `translateY(${(1 - posted) * 30}px)`, marginBottom: 30 }}>
        <div style={{ width: 84, height: 84, borderRadius: 99, background: `linear-gradient(135deg, ${ember[300]}, ${ember[600]})`, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[500] }}>{handle}</div>
          <div style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 52, color: sand[900], letterSpacing: '-0.02em' }}>{word}</div>
        </div>
        <svg viewBox="0 0 24 24" width={54} height={54} style={{ transform: `scale(${interpolate(frame, [post + 10, post + 16, post + 22], [0, 1.35, 1], clamp)})` }}>
          <path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.5 3 5 6.5 5c2 0 3.6 1.1 5.5 3 1.9-1.9 3.5-3 5.5-3C21 5 23.1 8.5 21.6 11.9 19.5 16.4 12 21 12 21z" fill={ember[500]} />
        </svg>
      </div>
      {/* the composer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '22px 24px', borderRadius: 999, background: '#fff', boxShadow: '0 24px 40px -26px rgba(60,40,20,.45), inset 0 0 0 1.5px rgba(143,133,122,.25)' }}>
        <span style={{ flex: 1, fontFamily: font.sans, fontWeight: 550, fontSize: 44, color: posted > 0.5 ? sand[400] : sand[900], letterSpacing: '-0.02em' }}>
          {posted > 0.5 ? 'Add a comment…' : word.slice(0, n)}{caret ? <span style={{ color: ember[500] }}>|</span> : null}
        </span>
        <div style={{ width: 76, height: 76, borderRadius: 99, background: n === word.length && posted < 0.5 ? ember[500] : sand[200], display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${interpolate(frame, [post - 4, post, post + 6], [1, 0.86, 1], clamp)})` }}>
          <svg viewBox="0 0 24 24" width={38} height={38}><path d="M4 12l15-7-5 15-3-6z" fill="#fff" /></svg>
        </div>
      </div>
    </div>
  )
}

export function FollowButton({ x, y, at, tap }: { x: number; y: number; at: number; tap: number }) {
  const frame = useCurrentFrame()
  const appear = out3(interpolate(frame, [at - 10, at], [0, 1], clamp))
  const done = frame >= tap
  const press = interpolate(frame, [tap - 4, tap, tap + 8], [1, 0.9, 1], clamp)
  const ring = interpolate(frame, [tap, tap + 20], [0, 1], clamp)
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${(0.8 + 0.2 * appear) * press})`, opacity: appear }}>
      {done && <div style={{ position: 'absolute', inset: -20 * ring, borderRadius: 999, border: `4px solid ${ember[400]}`, opacity: 1 - ring }} />}
      <div style={{ padding: '24px 64px', borderRadius: 999, background: done ? '#fff' : ember[500], color: done ? sand[900] : '#fff', fontFamily: font.sans, fontWeight: 700, fontSize: 46,
        boxShadow: done ? 'inset 0 0 0 2px rgba(143,133,122,.3)' : '0 20px 36px -20px rgba(200,90,20,.7)', whiteSpace: 'nowrap' }}>{done ? 'Following ✓' : 'Follow'}</div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ gauge
/**
 * A furnace thermometer dial on the light stage: a 240-degree arc that fills from cool sand to ember to crystal red as
 * the number counts up from `from` to `to` (Geist, tabular) between `at` and `at + dur`. (cx, cy) = the dial centre.
 */
export function Gauge({ cx, cy, r = 220, from = 20, to, at, dur = 40, unit = '°C', label }: { cx: number; cy: number; r?: number; from?: number; to: number; at: number; dur?: number; unit?: string; label?: string }) {
  const frame = useCurrentFrame()
  const appear = out3(interpolate(frame, [at - 18, at - 4], [0, 1], clamp))
  const p = inOut(interpolate(frame, [at, at + dur], [0, 1], clamp))
  const v = Math.round(from + (to - from) * p)
  const a0 = 150
  const sweep = 240
  const pt = (deg: number, rr: number) => [cx + Math.cos((deg * Math.PI) / 180) * rr, cy + Math.sin((deg * Math.PI) / 180) * rr]
  const arc = (d0: number, d1: number, rr: number) => {
    const [x0, y0] = pt(d0, rr)
    const [x1, y1] = pt(d1, rr)
    return `M${x0} ${y0} A ${rr} ${rr} 0 ${d1 - d0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }
  const [nx, ny] = pt(a0 + sweep * p, r * 0.78)
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: appear, transform: `translateY(${(1 - appear) * 40}px)` }}>
      {/* the dial face */}
      <div style={{ position: 'absolute', left: cx - r - 30, top: cy - r - 30, width: (r + 30) * 2, height: (r + 30) * 2, borderRadius: '50%',
        background: 'radial-gradient(closest-side, #ffffff 0%, #f8f3ec 80%, #ece3d6 100%)', boxShadow: '0 40px 60px -30px rgba(60,40,20,.4), inset 0 0 0 2px rgba(255,255,255,.8)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <defs>
          <linearGradient id="gauge-heat" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={ember[200]} /><stop offset="0.55" stopColor={ember[500]} /><stop offset="1" stopColor="#b3122b" />
          </linearGradient>
        </defs>
        <path d={arc(a0, a0 + sweep, r)} fill="none" stroke={sand[200]} strokeWidth={26} strokeLinecap="round" />
        {p > 0.002 && <path d={arc(a0, a0 + sweep * p, r)} fill="none" stroke="url(#gauge-heat)" strokeWidth={26} strokeLinecap="round" />}
        {Array.from({ length: 13 }, (_, i) => {
          const d = a0 + (sweep * i) / 12
          const [x0, y0] = pt(d, r - 34)
          const [x1, y1] = pt(d, r - (i % 3 ? 46 : 56))
          return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={sand[400]} strokeWidth={i % 3 ? 2 : 4} strokeLinecap="round" />
        })}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={sand[900]} strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={18} fill={sand[900]} />
      </svg>
      <div style={{ position: 'absolute', left: cx - 200, width: 400, top: cy + r * 0.3, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: r * 0.5,
        letterSpacing: '-0.05em', color: p > 0.98 ? '#a3122a' : sand[900], fontVariantNumeric: 'tabular-nums' }}>{v}<span style={{ fontSize: r * 0.22, marginLeft: 6, color: sand[600] }}>{unit}</span></div>
      {label && <div style={{ position: 'absolute', left: cx - 200, width: 400, top: cy + r * 0.3 + r * 0.56, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[500] }}>{label}</div>}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ gift box
/**
 * A gift box standing on the floor: a white box with a ribbon; its lid lifts off and tips away at `open` (the scene
 * lifts a Bottle out of it). (x, floor) = the middle of its base; appears on `at`.
 */
export function GiftBox({ x, floor, w = 420, h = 300, at, open, ribbon = '#b3122b' }: { x: number; floor: number; w?: number; h?: number; at: number; open: number; ribbon?: string }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 14, at], [0, 1], clamp))
  const lid = inOut(interpolate(frame, [open, open + 16], [0, 1], clamp))
  const lidH = h * 0.24
  const face = 'linear-gradient(90deg, #f1ebe3 0%, #fffdf9 40%, #f6f0e8 75%, #e6ddd1 100%)'
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * -200}px)` }}>
      <div style={{ position: 'absolute', left: -20, right: -20, top: h - 14, height: 34, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(58,44,30,.38), rgba(58,44,30,0))', filter: 'blur(6px)' }} />
      {/* box body */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: lidH * 0.6, bottom: 0, borderRadius: 8, background: face, boxShadow: 'inset 0 -24px 30px -24px rgba(90,70,50,.3)' }}>
        <div style={{ position: 'absolute', left: w / 2 - 22, width: 44, top: 0, bottom: 0, background: `linear-gradient(90deg, ${ribbon}, #d9344d 50%, ${ribbon})` }} />
      </div>
      {/* lid */}
      <div style={{ position: 'absolute', left: -12, right: -12, top: 0, height: lidH, borderRadius: 8, background: face, boxShadow: '0 10px 16px -10px rgba(60,40,20,.4)', transformOrigin: '100% 100%',
        transform: `translate(${lid * w * 0.55}px, ${-lid * h * 0.55}px) rotate(${lid * 28}deg)`, opacity: 1 - lid * 0.15 }}>
        <div style={{ position: 'absolute', left: w / 2 - 10, width: 44, top: 0, bottom: 0, background: `linear-gradient(90deg, ${ribbon}, #d9344d 50%, ${ribbon})` }} />
        {/* the bow */}
        <svg viewBox="0 0 120 60" width={150} height={75} style={{ position: 'absolute', left: w / 2 + 12 - 75, top: -62 }}>
          <path d="M60 50 C 30 0, 0 10, 10 40 C 18 58, 46 54, 60 50 Z" fill={ribbon} />
          <path d="M60 50 C 90 0, 120 10, 110 40 C 102 58, 74 54, 60 50 Z" fill="#c81f3a" />
          <circle cx="60" cy="48" r="9" fill="#8f0e22" />
        </svg>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ price tag
/** A hanging paper price tag on a string (`text`), swinging slightly; lands on `at`. (x, y) = where the string starts. */
export function PriceTag({ x, y, text, at, rot = 8, size = 40 }: { x: number; y: number; text: string; at: number; rot?: number; size?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 8, at + 4], [0, 1], clamp))
  if (p <= 0) return null
  const swing = Math.sin(frame * 0.18) * 3 * p + (1 - p) * 30
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot + swing}deg)`, transformOrigin: '0 0', opacity: p }}>
      <svg width={4} height={70} style={{ position: 'absolute', left: 30, top: 0 }}><line x1="2" y1="0" x2="2" y2="70" stroke={sand[400]} strokeWidth="2" /></svg>
      <div style={{ position: 'absolute', top: 70, padding: '16px 28px 16px 40px', borderRadius: '10px 10px 10px 10px', background: '#fffdf8', boxShadow: '0 16px 26px -16px rgba(60,40,20,.45)',
        fontFamily: font.sans, fontWeight: 700, fontSize: size, color: sand[900], whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>
        <i style={{ position: 'absolute', left: 14, top: '50%', marginTop: -7, width: 14, height: 14, borderRadius: 99, background: sand[200], boxShadow: 'inset 0 1px 2px rgba(0,0,0,.2)' }} />
        {text}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ ranked bars
/**
 * A short ranking as horizontal bars that grow from `at` (one row after another). `hidden` rows keep their name behind
 * a frosted blur (a mystery the viewer can guess in the comments) until `revealAt` (the answer sharpens in); `hot` marks
 * the row the story is about.
 */
export function RankBars({ rows, at, x = 90, y = 800, w = 900, rowH = 130, max, base = 0, decimals = 0 }: {
  rows: { label: string; sub?: string; value: number; hot?: boolean; hidden?: boolean; revealAt?: number; img?: string }[]; at: number; x?: number; y?: number; w?: number; rowH?: number; max?: number
  /** bars start at this value (for close values, e.g. ratings 3.8-4.4); `decimals` for the labels */
  base?: number; decimals?: number
}) {
  const frame = useCurrentFrame()
  const top = max ?? Math.max(...rows.map((r) => r.value))
  return (
    <>
      {rows.map((r, i) => {
        const t0 = at + i * 7
        const a = out3(interpolate(frame, [t0 - 8, t0 + 4], [0, 1], clamp))
        const g = inOut(interpolate(frame, [t0, t0 + 24], [0, 1], clamp))
        const bw = (w - 260) * ((r.value - base) / (top - base)) * g
        const rv = r.revealAt !== undefined ? out3(interpolate(frame, [r.revealAt - 4, r.revealAt + 10], [0, 1], clamp)) : 0
        const veil = r.hidden ? 1 - rv : 0
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y + i * rowH, width: w, height: rowH - 24, opacity: a, transform: `translateX(${(1 - a) * -40}px)` }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 66, height: 66, borderRadius: 99, background: i === 0 ? '#d9a52c' : i === 1 ? '#9aa3b0' : '#c47f4a', color: '#fff',
              fontFamily: font.sans, fontWeight: 750, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums' }}>{i + 1}</div>
            <div style={{ position: 'absolute', left: 90, top: -4, fontFamily: font.sans, fontWeight: 700, fontSize: 38, color: sand[900], letterSpacing: '-0.02em', whiteSpace: 'nowrap',
              filter: veil > 0.01 ? `blur(${veil * 14}px)` : undefined, transform: `scale(${1 + rv * (1 - rv) * 0.4})`, transformOrigin: '0 50%' }}>{r.label}{r.sub && <span style={{ fontWeight: 500, fontSize: 26, color: sand[500], marginLeft: 12 }}>{r.sub}</span>}</div>
            {veil > 0.01 && <div style={{ position: 'absolute', left: 90, top: -8, fontFamily: font.sans, fontWeight: 750, fontSize: 44, color: sand[700], opacity: veil }}>?</div>}
            <div style={{ position: 'absolute', left: 90, top: 50, height: 34, width: Math.max(bw, 6), borderRadius: 8, background: r.hot ? `linear-gradient(90deg, ${ember[300]}, #b3122b)` : sand[300] }} />
            <div style={{ position: 'absolute', left: 90 + bw + 16, top: 44, fontFamily: font.sans, fontWeight: 750, fontSize: 40, color: r.hot ? '#a3122a' : sand[700], fontVariantNumeric: 'tabular-nums',
              opacity: g }}>{decimals ? (base + (r.value - base) * g).toFixed(decimals) : Math.round(r.value * g)}</div>
          </div>
        )
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ intensity curve
/**
 * How strong a smell feels over time, as a chart on a frosted card: one flat line (`steady`, e.g. "everyone who walks
 * in") and one that fades (`you`) to near nothing by the end of the axis, drawn by a playhead from `at` over `dur`.
 * `resets` = frames where the fading line jumps back up (a re-spray) and fades again. Qualitative: no y numbers.
 */
export function IntensityCurve({ x = 90, y = 700, w = 900, h = 560, at, dur, resets = [], resetDur = 26, axis = ['0:00', '1:00', '2:00'], you = 'you', steady = 'everyone else' }: {
  x?: number; y?: number; w?: number; h?: number; at: number; dur: number; resets?: number[]; resetDur?: number; axis?: string[]; you?: string; steady?: string
}) {
  const frame = useCurrentFrame()
  const appear = out3(interpolate(frame, [at - 16, at - 2], [0, 1], clamp))
  const pad = { l: 40, r: 40, t: 60, b: 80 }
  const cw = w - pad.l - pad.r
  const ch = h - pad.t - pad.b
  // the playhead runs once over the axis in `dur`; each reset restarts it from the left, faster (`resetDur`)
  const lastStart = [...resets].reverse().find((r) => frame >= r)
  const prog = lastStart === undefined ? Math.min(1, Math.max(0, (frame - at) / dur)) : Math.min(1, (frame - lastStart) / resetDur)
  const fall = (u: number) => 0.06 + 0.9 * Math.exp(-u * 3.4) * (u < 0.04 ? u / 0.04 : 1) // rise in ~5 s, fade by 2 min
  const pts = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n).filter((u) => u <= prog + 1e-6)
  const path = pts(80).map((u, i) => `${i ? 'L' : 'M'}${pad.l + u * cw} ${pad.t + ch * (1 - fall(u))}`).join(' ')
  const flat = pts(80).map((u, i) => `${i ? 'L' : 'M'}${pad.l + u * cw} ${pad.t + ch * 0.06}`).join(' ')
  const headY = pad.t + ch * (1 - fall(prog))
  const kick = resets.some((r) => frame >= r && frame < r + 6) ? 1 : 0
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 32, opacity: appear, transform: `translateY(${(1 - appear) * 40}px)`,
      background: 'linear-gradient(160deg, rgba(255,255,255,.92), rgba(248,244,238,.88))', boxShadow: '0 40px 70px -40px rgba(60,40,20,.4), inset 0 0 0 1.5px rgba(255,255,255,.9)' }}>
      <svg width={w} height={h} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={pad.l} x2={w - pad.r} y1={pad.t + ch * g} y2={pad.t + ch * g} stroke={sand[200]} strokeWidth={2} strokeDasharray="4 10" />)}
        <line x1={pad.l} x2={w - pad.r} y1={pad.t + ch} y2={pad.t + ch} stroke={sand[300]} strokeWidth={3} />
        <path d={flat} fill="none" stroke={sand[400]} strokeWidth={8} strokeLinecap="round" />
        <path d={path} fill="none" stroke={ember[500]} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={pad.l + prog * cw} cy={headY} r={14 + kick * 8} fill={ember[500]} stroke="#fff" strokeWidth={5} />
      </svg>
      {axis.map((t, i) => (
        <div key={t} style={{ position: 'absolute', left: pad.l + (i / (axis.length - 1)) * cw - 60, width: 120, top: h - pad.b + 18, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28,
          color: sand[500], fontVariantNumeric: 'tabular-nums' }}>{t}</div>
      ))}
      <div style={{ position: 'absolute', right: pad.r, top: pad.t - 50, fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[600] }}>{steady}</div>
      <div style={{ position: 'absolute', left: Math.min(pad.l + prog * cw + 24, w - pad.r - you.length * 19), top: headY - 58, fontFamily: font.sans, fontWeight: 750, fontSize: 34, color: ember[600], whiteSpace: 'nowrap',
        opacity: prog > 0.05 ? 1 : 0 }}>{you}</div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ donut
/** A share ring (0..1) that fills from `at` with a big tabular percentage in the middle and a label under it. */
export function Donut({ cx, cy, r = 200, value, at, dur = 30, label, color = ember[500] }: { cx: number; cy: number; r?: number; value: number; at: number; dur?: number; label?: string; color?: string }) {
  const frame = useCurrentFrame()
  const appear = out3(interpolate(frame, [at - 4, at + 6], [0, 1], clamp)) // in as it starts filling: no idle 0%
  const p = inOut(interpolate(frame, [at, at + dur], [0, 1], clamp)) * value
  const C = 2 * Math.PI * r
  return (
    <div style={{ position: 'absolute', left: cx - r - 40, top: cy - r - 40, width: (r + 40) * 2, height: (r + 40) * 2, opacity: appear, transform: `scale(${0.9 + 0.1 * appear})` }}>
      <svg width={(r + 40) * 2} height={(r + 40) * 2} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={r + 40} cy={r + 40} r={r} fill="rgba(255,255,255,.85)" stroke={sand[200]} strokeWidth={44} />
        <circle cx={r + 40} cy={r + 40} r={r} fill="none" stroke={color} strokeWidth={44} strokeLinecap="round" strokeDasharray={`${p * C} ${C}`} transform={`rotate(-90 ${r + 40} ${r + 40})`} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: r + 40 - r * 0.32, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: r * 0.5, letterSpacing: '-0.05em', color: sand[900],
        fontVariantNumeric: 'tabular-nums' }}>{Math.round(p * 100)}%</div>
      {label && <div style={{ position: 'absolute', left: 0, right: 0, top: r + 40 + r * 0.22, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: r * 0.13, color: sand[600] }}>{label}</div>}
    </div>
  )
}
