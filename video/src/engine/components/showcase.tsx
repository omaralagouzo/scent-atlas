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
export function MiniStacks({ ids, heights, at = 0, x = 90, floor = 1300, gap = 100, bh = 70, labels }: {
  ids: (number | string)[]; heights: number[]; at?: number; x?: number; floor?: number; gap?: number; bh?: number; labels?: string[]
}) {
  const frame = useCurrentFrame()
  let k = 0
  return (
    <>
      {heights.map((n, c) => (
        <div key={c}>
          {Array.from({ length: n }, (_, j) => {
            const id = ids[(c * 3 + j) % ids.length]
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
