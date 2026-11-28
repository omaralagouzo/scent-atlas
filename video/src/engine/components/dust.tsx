// "Ember dust": the brand's signature effect. The logo tile's grainy orange (gradient + 15% static) imagined as
// millions of tiny ember particles. Particles are small squares coloured along the brand gradient with grain-like
// brightness jitter; they gather into shapes, sweep across the frame as a transition, burst on reveals and drift in
// the background.
//
// Everything is a pure function of the frame (seeded randomness, no state), so renders are deterministic and
// parallel-safe. Drawn on <canvas> for speed.
import { useLayoutEffect, useMemo, useRef } from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions'
import { WINGS } from './brand'

// ------------------------------------------------------------------------------------------------ primitives
/** Seeded PRNG (mulberry32): rand(seed)() -> [0, 1). */
export function rand(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const STOPS: [number, [number, number, number]][] = [[0, [255, 154, 77]], [0.5, [247, 127, 47]], [1, [224, 101, 31]]]

/** Colour on the brand gradient at t (0..1) with a grain-like brightness jitter j (-1..1). */
export function emberColor(t: number, j = 0, alpha = 1) {
  const i = t < 0.5 ? 0 : 1
  const [t0, c0] = STOPS[i]
  const [t1, c1] = STOPS[i + 1]
  const k = (t - t0) / (t1 - t0)
  const g = 1 + j * 0.28
  const ch = (n: number) => Math.max(0, Math.min(255, Math.round((c0[n] + (c1[n] - c0[n]) * k) * g)))
  return `rgba(${ch(0)},${ch(1)},${ch(2)},${alpha})`
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))

/** A full-frame canvas redrawn on every frame by `draw`. */
function DustCanvas({ draw, deps }: { draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void; deps: unknown[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { width, height } = useVideoConfig()
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    draw(ctx, width, height)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}

// ------------------------------------------------------------------------------------------------ ambient field
/** Sparse dust drifting slowly up and to the right (the gradient's direction). For dark and brand scenes. */
export function DustField({ count = 260, seed = 1, opacity = 0.55, speed = 1 }: { count?: number; seed?: number; opacity?: number; speed?: number }) {
  const frame = useCurrentFrame()
  const parts = useMemo(() => {
    const r = rand(seed)
    return Array.from({ length: count }, () => ({ x: r(), y: r(), s: 1.5 + r() * 2.5, v: 0.4 + r() * 1.1, ph: r() * 6.28, c: r(), j: r() * 2 - 1, a: 0.25 + r() * 0.75 }))
  }, [count, seed])
  return (
    <DustCanvas deps={[frame]} draw={(ctx, w, h) => {
      for (const p of parts) {
        const t = frame * speed
        const x = (((p.x * w + t * p.v * 0.6 + Math.sin(t / 40 + p.ph) * 14) % w) + w) % w
        const y = (((p.y * h - t * p.v + Math.cos(t / 55 + p.ph) * 10) % h) + h) % h
        ctx.fillStyle = emberColor(p.c, p.j, p.a * opacity * (0.6 + 0.4 * Math.sin(t / 25 + p.ph * 3)))
        ctx.fillRect(x, y, p.s, p.s)
      }
    }} />
  )
}

// ------------------------------------------------------------------------------------------------ assemble the mark
/**
 * The logo tile builds itself from dust: particles fly in from a scattered cloud and settle into the rounded tile,
 * leaving the moth as negative space. Place it centred at (cx, cy) with `size`; it is fully formed at start + dur.
 * Fade the crisp <Logo> in on top at the end.
 */
export function DustLogo({ cx, cy, size = 420, start = 0, dur = 45, seed = 7, step = 3 }: { cx: number; cy: number; size?: number; start?: number; dur?: number; seed?: number; step?: number }) {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const parts = useMemo(() => {
    // sample the tile minus the wings on an offscreen canvas
    const c = document.createElement('canvas')
    c.width = size
    c.height = size
    const g = c.getContext('2d')!
    g.scale(size / 200, size / 200)
    g.translate(100, 100)
    g.beginPath()
    g.roundRect(-100, -100, 200, 200, 46)
    g.fill()
    g.globalCompositeOperation = 'destination-out'
    g.save()
    g.translate(0, 15.15)
    g.scale(0.7551, 0.7551)
    for (const d of WINGS) g.fill(new Path2D(d))
    g.restore()
    const data = g.getImageData(0, 0, size, size).data
    const r = rand(seed)
    const out: { tx: number; ty: number; sx: number; sy: number; d: number; c: number; j: number; s: number }[] = []
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        if (data[(y * size + x) * 4 + 3] < 128) continue
        const ang = r() * Math.PI * 2
        const rad = (0.35 + r() * 0.75) * Math.max(width, height) * 0.55
        out.push({
          tx: x - size / 2, ty: y - size / 2,
          sx: Math.cos(ang) * rad, sy: Math.sin(ang) * rad,
          d: r() * 0.35 + ((x + y) / (2 * size)) * 0.25, // arrive top-left first, like the gradient
          c: (x + y) / (2 * size), j: r() * 2 - 1, s: step * (0.9 + r() * 0.5),
        })
      }
    }
    return out
  }, [size, seed, step, width, height])
  return (
    <DustCanvas deps={[frame]} draw={(ctx) => {
      const t = (frame - start) / dur
      if (t <= -0.05) return
      for (const p of parts) {
        const k = easeOutCubic(clamp01((t - p.d) / (1 - 0.6)))
        const swirl = (1 - k) * 0.9
        const x = cx + p.tx + (p.sx * Math.cos(swirl) - p.sy * Math.sin(swirl)) * (1 - k)
        const y = cy + p.ty + (p.sx * Math.sin(swirl) + p.sy * Math.cos(swirl)) * (1 - k)
        ctx.fillStyle = emberColor(p.c, p.j, clamp01(t * 3) * (0.35 + 0.65 * k))
        ctx.fillRect(x, y, p.s, p.s)
      }
    }} />
  )
}

// ------------------------------------------------------------------------------------------------ burst
/** A short burst of dust from a point (a number landing, a #1 reveal). */
export function DustBurst({ x, y, start = 0, dur = 28, count = 220, radius = 260, seed = 3 }: { x: number; y: number; start?: number; dur?: number; count?: number; radius?: number; seed?: number }) {
  const frame = useCurrentFrame()
  const parts = useMemo(() => {
    const r = rand(seed)
    return Array.from({ length: count }, () => ({ a: r() * Math.PI * 2, d: 0.25 + r() * 0.75, s: 1.5 + r() * 3, c: r(), j: r() * 2 - 1 }))
  }, [count, seed])
  const t = (frame - start) / dur
  if (t < 0 || t > 1) return null
  return (
    <DustCanvas deps={[frame]} draw={(ctx) => {
      const k = easeOutCubic(t)
      for (const p of parts) {
        const rr = radius * p.d * k
        ctx.fillStyle = emberColor(p.c, p.j, (1 - t) * 0.9)
        ctx.fillRect(x + Math.cos(p.a) * rr, y + Math.sin(p.a) * rr + t * t * 40, p.s, p.s)
      }
    }} />
  )
}

// ------------------------------------------------------------------------------------------------ the transition
/**
 * Dust sweep: a band of ember dust crosses the frame along the brand gradient's direction (top-left to bottom-right).
 * Its core is dense enough to read as the logo's grainy orange; its edges break up into specks. The old scene is
 * covered by the leading edge, the new one appears behind the trailing edge as the dust thins out.
 */
const BAND = 520 // px, measured along x + y

function frontAt(p: number, w: number, h: number) {
  // position of the band's leading edge on the x + y axis
  return -BAND + easeInOutCubic(p) * (w + h + 2 * BAND)
}

/** Clip a w x h rectangle to the half-plane x + y >= k (keep = 'ahead') or x + y <= k ('behind'): CSS polygon. */
function halfPlane(w: number, h: number, k: number, keep: 'ahead' | 'behind') {
  const pts: [number, number][] = [[0, 0], [w, 0], [w, h], [0, h]]
  const inside = (p: [number, number]) => (keep === 'ahead' ? p[0] + p[1] >= k : p[0] + p[1] <= k)
  const out: [number, number][] = []
  for (let i = 0; i < 4; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % 4]
    const ia = inside(a)
    const ib = inside(b)
    if (ia) out.push(a)
    if (ia !== ib) {
      const ta = (k - a[0] - a[1]) / (b[0] + b[1] - a[0] - a[1])
      out.push([a[0] + (b[0] - a[0]) * ta, a[1] + (b[1] - a[1]) * ta])
    }
  }
  if (!out.length) return 'polygon(0 0, 0 0, 0 0)'
  return `polygon(${out.map(([x, y]) => `${x}px ${y}px`).join(', ')})`
}

/** The band between x + y = k1 and x + y = k2 inside a w x h frame, as polygon points. */
function band(w: number, h: number, k1: number, k2: number) {
  const clip = (pts: [number, number][], k: number, ahead: boolean) => {
    const out: [number, number][] = []
    const inside = (p: [number, number]) => (ahead ? p[0] + p[1] >= k : p[0] + p[1] <= k)
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length]
      if (inside(a)) out.push(a)
      if (inside(a) !== inside(b)) {
        const t = (k - a[0] - a[1]) / (b[0] + b[1] - a[0] - a[1])
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
      }
    })
    return out
  }
  return clip(clip([[0, 0], [w, 0], [w, h], [0, h]], k1, true), k2, false)
}

function DustSweepPresentation({ children, presentationDirection, presentationProgress }: TransitionPresentationComponentProps<Record<string, never>>) {
  const { width: w, height: h } = useVideoConfig()
  const cut = frontAt(presentationProgress, w, h) - BAND / 2 // where the two scenes meet, inside the dust
  if (presentationDirection === 'exiting') {
    return <AbsoluteFill style={{ clipPath: halfPlane(w, h, cut, 'ahead') }}>{children}</AbsoluteFill>
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: halfPlane(w, h, cut, 'behind') }}>{children}</AbsoluteFill>
      <SweepDust progress={presentationProgress} />
    </AbsoluteFill>
  )
}

/** Gaussian sample from two uniforms (Box-Muller). */
const gauss = (a: number, b: number) => Math.sqrt(-2 * Math.log(a + 1e-9)) * Math.cos(2 * Math.PI * b)

function SweepDust({ progress }: { progress: number }) {
  const { width: w, height: h } = useVideoConfig()
  const parts = useMemo(() => {
    const r = rand(11)
    return Array.from({ length: 52000 }, () => {
      const wide = r() < 0.3 // a third of the dust spills far, the rest hugs the seam
      return { off: gauss(r(), r()) * (wide ? 190 : 70), x: r(), j: r() * 2 - 1, s: 1.2 + r() * 2.6, ph: r() * 6.28, dr: r() }
    })
  }, [])
  return (
    <DustCanvas deps={[progress]} draw={(ctx) => {
      const cut = frontAt(progress, w, h) - BAND / 2
      const L = w + h
      // narrow solid seam: no scene shows through where they meet; the dust gives it a ragged edge
      const seam = band(w, h, cut - 34, cut + 34)
      if (seam.length > 2) {
        const g = ctx.createLinearGradient(0, 0, w, h)
        g.addColorStop(0, '#FF9A4D')
        g.addColorStop(0.5, '#F77F2F')
        g.addColorStop(1, '#E0651F')
        ctx.fillStyle = g
        ctx.beginPath()
        seam.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
        ctx.closePath()
        ctx.fill()
      }
      for (const p of parts) {
        // dust behind the seam lags and drifts (it is settling), dust ahead leads it
        const lag = p.off < 0 ? p.off * (1 + progress * 0.6) : p.off
        const k = cut + lag
        const x = -h + p.x * (L + h) + Math.sin(progress * 9 + p.ph) * 8 * p.dr
        const y = k - x
        if (y < -4 || y > h + 4 || x < -4 || x > w + 4) continue
        const a = clamp01(1.15 - Math.abs(p.off) / 260)
        ctx.fillStyle = emberColor(clamp01((x + y) / L), p.j, a)
        ctx.fillRect(x, y, p.s, p.s)
      }
    }} />
  )
}

export function dustSweep(): TransitionPresentation<Record<string, never>> {
  return { component: DustSweepPresentation, props: {} }
}
