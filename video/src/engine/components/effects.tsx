// Small animated metaphors, so numbers are shown, not just printed: a queue that fills dot by dot, hearts that
// stream up, cards that flip to reveal what's behind them. Ember for the subject, sand for the rest.
import type { CSSProperties, ReactNode } from 'react'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import { emberColor, rand } from './dust'
import { easeInOut, easeOut } from '../motion'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number, deps: unknown[]) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}

/**
 * A queue of `count` people (dots) snaking across a box, filling in order from `start` to `start + dur`
 * (ease-in-out, so it lands on its word). Returns how many are in line via the label.
 */
export function CrowdLine({ count = 1000, start, dur = 40, width = 936, height = 520, rows = 14, style }: {
  count?: number; start: number; dur?: number; width?: number; height?: number; rows?: number; style?: CSSProperties
}) {
  const frame = useCurrentFrame()
  const pts = useMemo(() => {
    const r = rand(77)
    const perRow = Math.ceil(count / rows)
    return Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / perRow)
      const k = i % perRow
      const t = row % 2 === 0 ? k / (perRow - 1) : 1 - k / (perRow - 1) // serpentine
      return { x: 14 + t * (width - 28) + (r() - 0.5) * 5, y: 14 + (row / (rows - 1)) * (height - 28) + (r() - 0.5) * 6, j: r() * 2 - 1, c: r() }
    })
  }, [count, rows, width, height])
  const shown = Math.round(count * interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: easeInOut }))
  const ref = useCanvas((ctx) => {
    for (let i = 0; i < shown; i++) {
      const p = pts[i]
      const fresh = shown - i < 14 // the newest arrivals are brighter and still dropping in
      ctx.fillStyle = emberColor(p.c, p.j, fresh ? 1 : 0.8)
      ctx.beginPath()
      ctx.arc(p.x, p.y - (fresh ? (14 - (shown - i)) * 0.8 : 0), fresh ? 5.5 : 4.5, 0, Math.PI * 2)
      ctx.fill()
    }
  }, width, height, [shown, frame])
  return <canvas ref={ref} width={width} height={height} style={{ width, height, ...style }} />
}

const HEART = new Path2D('M0 -3.5C-1.8 -7 -7 -6.6 -7 -2.4C-7 1.2 -3 3.8 0 6.5C3 3.8 7 1.2 7 -2.4C7 -6.6 1.8 -7 0 -3.5Z')

/** Ember hearts streaming up the frame between `start` and `end` (likes, love). */
export function HeartStream({ start, end, count = 70, seed = 4 }: { start: number; end: number; count?: number; seed?: number }) {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const hs = useMemo(() => {
    const r = rand(seed)
    return Array.from({ length: count }, () => ({ x: r(), birth: r(), sp: 0.6 + r() * 0.9, s: 2 + r() * 3.5, sw: r() * 6.28, c: r(), j: r() * 2 - 1 }))
  }, [count, seed])
  const ref = useCanvas((ctx) => {
    const span = end - start
    for (const h of hs) {
      const born = start + h.birth * span * 0.85
      const age = frame - born
      if (age < 0) continue
      const y = height + 40 - age * 14 * h.sp
      if (y < -60) continue
      const fade = interpolate(frame, [end - 10, end], [1, 0], clamp)
      ctx.save()
      ctx.translate(h.x * width + Math.sin(age / 9 + h.sw) * 26, y)
      ctx.scale(h.s, h.s)
      ctx.fillStyle = emberColor(h.c, h.j, 0.85 * fade * interpolate(age, [0, 8], [0, 1], clamp))
      ctx.fill(HEART)
      ctx.restore()
    }
  }, width, height, [frame])
  if (frame < start || frame > end + 2) return null
  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}

/**
 * A card that flips in 3D. `flips` are the frames at which it turns over (front -> back -> front ...), each turn
 * landing on its frame.
 */
export function FlipCard({ front, back, flips, width, height, style }: { front: ReactNode; back: ReactNode; flips: number[]; width: number; height: number; style?: CSSProperties }) {
  const frame = useCurrentFrame()
  let turns = 0
  for (const f of flips) turns += interpolate(frame, [f - 12, f], [0, 1], { ...clamp, easing: easeInOut })
  const deg = turns * 180
  const face: CSSProperties = { position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
  return (
    <div style={{ width, height, perspective: 1600, ...style }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateY(${deg}deg)` }}>
        <div style={face}>{front}</div>
        <div style={{ ...face, transform: 'rotateY(180deg)' }}>{back}</div>
      </div>
    </div>
  )
}

/** 0 -> 1 across [at - lead, at]: a motion that LANDS on `at` (put its sound on `at`, not on the start). */
export function useLand(at: number, lead = 12) {
  const frame = useCurrentFrame()
  return interpolate(frame, [at - lead, at], [0, 1], { ...clamp, easing: easeOut })
}
