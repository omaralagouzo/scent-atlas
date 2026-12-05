// A brand's whole line on a two-tier glass shelf (owner, 2026-12-05: "the full lineup organized nicely"). Bottles drop
// in one by one from `at`; `blur` softens the whole shelf (a mystery), `focus` spotlights one bottle (the others dim
// and soften) and `lift` raises it out of the shelf.
import { interpolate, useCurrentFrame } from 'remotion'
import { Bottle } from './studio'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)

export function Lineup({ ids, at = 0, y = 1300, h = 270, blur = 0, focus, lift = 0, gap = 190, stagger = 3, top = 4, hidden = [], glow = 0 }: {
  ids: number[]; at?: number; y?: number; h?: number; blur?: number; focus?: number; lift?: number; gap?: number; stagger?: number
  /** indexes shown as flat grey silhouettes (a bottle that must stay a mystery) */
  hidden?: number[]
  /** 0-1: the whole shelf brightens and rises a little (being pointed at) */
  glow?: number
  /** how many sit on the back (upper) shelf */
  top?: number
}) {
  const frame = useCurrentFrame()
  const back = ids.slice(0, top)
  const front = ids.slice(top)
  const row = (list: number[], floor: number, hh: number, offset: number, dim: number) => list.map((id, i) => {
    const idx = offset + i
    const x = 540 + (i - (list.length - 1) / 2) * gap * (hh / h)
    const t0 = at + idx * stagger
    const p = out3(interpolate(frame, [t0, t0 + 10], [0, 1], clamp))
    const isFocus = focus === idx
    const others = focus !== undefined && !isFocus
    const bottle = (
      <Bottle key={id} id={id} x={x} floor={floor} h={hh * (isFocus ? 1 + 0.08 * lift : 1)} reflection={hidden.includes(idx) ? 0 : 0.16} opacity={p * (others ? 0.45 : 1) * dim}
        lift={(1 - p) * 160 + (isFocus ? lift * 70 : 0) + glow * 14} blur={blur + (others ? 4 : 0)} />
    )
    return hidden.includes(idx)
      ? <div key={id} style={{ position: 'absolute', inset: 0, filter: 'grayscale(1) contrast(0) brightness(1.05)', opacity: 0.9 }}>{bottle}</div>
      : bottle
  })
  const shelf = (yy: number, w: number) => (
    <div style={{ position: 'absolute', left: 540 - w / 2, width: w, top: yy, height: 16, borderRadius: 8, background: 'linear-gradient(180deg, rgba(255,255,255,.85), rgba(210,200,188,.55))',
      boxShadow: '0 18px 30px -14px rgba(60,40,20,.35)', filter: blur ? `blur(${blur * 0.5}px)` : undefined }} />
  )
  return (
    <>
      {shelf(y - h * 1.1 + 2, gap * top * 0.92 + 80)}
      {row(back, y - h * 1.1, h * 0.86, 0, 0.92)}
      {shelf(y + 2, gap * front.length + 60)}
      {row(front, y, h, top, 1)}
    </>
  )
}
