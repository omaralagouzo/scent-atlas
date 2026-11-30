// Dust text: words and numbers made of ember particles. They assemble on a cue, hold with a slight shimmer, then
// swirl into the next word (or scatter). The signature of the channel: section titles morph from one section to the
// next across the whole video (DustTitles), and key phrases or numbers inside a scene can be spelled in dust
// (DustWords). Deterministic: positions are a pure function of the frame.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from 'remotion'
import { emberColor, rand } from './dust'
import { font } from '../fonts'

type Pt = [number, number]

// ------------------------------------------------------------------------------------------------ text -> points
const cache = new Map<string, Pt[]>()

/** Sample the pixels of `text` (lines split on \n) into points centred on (0, 0). Waits for the web font. */
export function useTextPoints(texts: string[], { size = 130, weight = 750, maxWidth = 930, step = 3 } = {}) {
  const key = JSON.stringify([texts, size, weight, maxWidth, step])
  const [handle] = useState(() => delayRender('dust text: font + sampling'))
  const [points, setPoints] = useState<Pt[][] | null>(null)
  useLayoutEffect(() => {
    let alive = true
    const fam = font.sans.split(',')[0].trim()
    document.fonts.load(`${weight} ${size}px ${fam}`).then(() => {
      if (!alive) return
      setPoints(texts.map((t) => sample(t, fam, size, weight, maxWidth, step)))
      continueRender(handle)
    })
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return points
}

function sample(text: string, fam: string, size: number, weight: number, maxWidth: number, step: number): Pt[] {
  const id = [text, fam, size, weight, maxWidth, step].join('|')
  const hit = cache.get(id)
  if (hit) return hit
  const lines = text.split('\n')
  const c = document.createElement('canvas')
  const g = c.getContext('2d')!
  let s = size
  g.font = `${weight} ${s}px ${fam}`
  const widest = Math.max(...lines.map((l) => g.measureText(l).width))
  if (widest > maxWidth) s = Math.floor((s * maxWidth) / widest)
  const lh = s * 1.02
  c.width = Math.ceil(maxWidth + 40)
  c.height = Math.ceil(lh * lines.length + s * 0.4)
  g.font = `${weight} ${s}px ${fam}`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillStyle = '#000'
  // the same tight tracking as our headings
  ;(g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${-0.04 * s}px`
  lines.forEach((l, i) => g.fillText(l, c.width / 2, s * 0.2 + lh * (i + 0.5)))
  const d = g.getImageData(0, 0, c.width, c.height).data
  const out: Pt[] = []
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (d[(y * c.width + x) * 4 + 3] > 140) out.push([x - c.width / 2, y - c.height / 2])
    }
  }
  cache.set(id, out)
  return out
}

// ------------------------------------------------------------------------------------------------ the morph
export interface DustKey { at: number; text?: string | null } // text null/undefined = scattered

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))

/**
 * Particles move through `keys` in order: each key's shape is fully formed at its `at` frame (so it lands on its
 * word), the move into it takes `morph` frames. A key without text scatters the dust.
 */
function DustMorphCanvas({ keys, cx, cy, morph = 20, size, weight, maxWidth, step, seed = 5, scatter = 620, frameOverride }: {
  keys: DustKey[]; cx: number; cy: number; morph?: number; size?: number; weight?: number; maxWidth?: number; step?: number
  seed?: number; scatter?: number; frameOverride?: number
}) {
  const local = useCurrentFrame()
  const frame = frameOverride ?? local
  const { width, height } = useVideoConfig()
  const texts = keys.map((k) => k.text ?? '')
  const pts = useTextPoints(texts, { size, weight, maxWidth, step })
  const ref = useRef<HTMLCanvasElement>(null)
  const parts = useMemo(() => {
    const r = rand(seed)
    const n = pts ? Math.max(1, ...pts.map((p) => p.length)) : 0
    return Array.from({ length: n }, () => {
      // a soft round cloud (denser in the middle), not a box
      const ang = r() * Math.PI * 2
      const rad = scatter * Math.pow(r(), 0.7)
      return {
      sx: Math.cos(ang) * rad, sy: Math.sin(ang) * rad * 0.75,
      sw: (r() - 0.5) * 140, ph: r() * 6.28, j: r() * 2 - 1, s: 2 + r() * 1.8, d: r() * 0.35,
    }})
  }, [pts, seed, scatter])
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx || !pts) return
    ctx.clearRect(0, 0, width, height)
    // which pair of keys are we between?
    let i = 0
    while (i < keys.length - 1 && frame >= keys[i + 1].at - morph) i++
    const next = keys[i + 1]
    const before = frame < keys[0].at - morph
    const tIn = next ? clamp01((frame - (next.at - morph)) / morph) : 0
    const firstIn = clamp01((frame - (keys[0].at - morph)) / morph)
    const posOf = (ki: number, k: number, p: (typeof parts)[number]): Pt => {
      const t = keys[ki]?.text ? pts[ki] : null
      if (!t || !t.length) return [p.sx, p.sy]
      const q = t[k % t.length]
      return [q[0], q[1]]
    }
    const allW = maxWidth ?? 930
    for (let k = 0; k < parts.length; k++) {
      const p = parts[k]
      let a: Pt, b: Pt, e: number
      if (before || (i === 0 && firstIn < 1 && frame < keys[0].at)) {
        a = [p.sx, p.sy]; b = posOf(0, k, p); e = ease(clamp01((firstIn - p.d * 0.5) / (1 - p.d * 0.5)))
      } else if (next && tIn > 0) {
        a = posOf(i, k, p); b = posOf(i + 1, k, p); e = ease(clamp01((tIn - p.d * 0.5) / (1 - p.d * 0.5)))
      } else {
        a = posOf(i, k, p); b = a; e = 1
      }
      const dx = b[0] - a[0], dy = b[1] - a[1]
      const len = Math.hypot(dx, dy) || 1
      const sw = Math.sin(Math.PI * e) * p.sw * Math.min(1, len / 200)
      const shimmer = e >= 1 ? Math.sin(frame / 8 + p.ph) * 0.7 : 0
      const x = cx + a[0] + dx * e + (-dy / len) * sw + shimmer
      const y = cy + a[1] + dy * e + (dx / len) * sw + Math.cos(frame / 9 + p.ph) * (e >= 1 ? 0.6 : 0)
      // fading: moving towards (or resting at) a key without text makes the dust disappear
      const toEmpty = next && tIn > 0 && !next.text
      const atEmpty = !(next && tIn > 0) && !keys[i]?.text
      const formed = atEmpty ? 0 : toEmpty ? 1 - e : 1
      const tCol = clamp01((x - cx + allW / 2) / allW)
      if (formed <= 0.01) continue
      ctx.fillStyle = emberColor(tCol, p.j, before ? 0 : formed * (0.75 + 0.25 * Math.sin(p.ph + frame / 20)))
      ctx.fillRect(x, y, p.s, p.s)
    }
  })
  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}

/** Words in dust inside a scene (local frames): e.g. [{text: 'From one box store…', at: 4}, {text: '…to the world.', at: 60}]. */
export function DustWords(props: { keys: DustKey[]; cx?: number; cy?: number; size?: number; weight?: number; maxWidth?: number; step?: number; seed?: number; morph?: number; scatter?: number }) {
  return <DustMorphCanvas cx={props.cx ?? 540} cy={props.cy ?? 900} scatter={props.scatter ?? 380} {...props} />
}

/**
 * The persistent dust headline across a whole story (absolute frames): one title per section, each formed when its
 * section starts and morphing into the next. Rendered once, above all beats (see Story).
 */
export function DustTitles({ items, cy = 330, size = 120 }: { items: DustKey[]; cy?: number; size?: number }) {
  const keys = items
  return <DustMorphCanvas keys={keys} cx={540} cy={cy} size={size} weight={760} maxWidth={930} step={3} morph={22} seed={17} />
}
