// Trial-reel intros for "The most-copied" episodes (owner 2026-12-08: four trial reels per video, "where we experiment
// with different hooks and different openings, like we did for the PDM Altair video"). Each variant = two new intro beats
// (hook + super hook) + the episode from its third beat to the end, unchanged (same scenes, same voice clips).
// The same four formats run on every episode, so the Studio results compare format against format:
//   a  shell game          "One of these is the original…"  three bottles shuffle, the original lifts out (won on Althaïr)
//   b  the copier          "You know you've made it when…"  a light bar copies the bottle, the twins fan out (won on Althaïr)
//   c  guess the notes     "Toffee, pink pepper, vanilla…"  a grey silhouette, its notes pop in, twins crowd it; colours in
//   d  find the original   "34 bottles. 33 are twins."      every twin + the original in one wall, a ring searches, locks
// An episode passes a TrialCfg (src/stories/<p>-hooks/index.tsx, with "// beat: <k>.hook" markers for cuecheck.py).
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import type { CSSProperties, ReactNode } from 'react'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { Lines, type Card } from '../../engine/components/lines'
import { Bottle, Stage, aspect } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import type { At, TwinsData } from './template'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const GREY: CSSProperties = { position: 'absolute', inset: 0, filter: 'grayscale(1) contrast(0) brightness(1.05)' }
type Id = number | string

function useAt(a: At | undefined, fallback = 0) {
  const c = useCue(a?.cue ?? '\u0000', a?.at ?? fallback, { nth: a?.nth ?? 1 })
  return (a?.cue ? c : a?.at ?? fallback) + (a?.offset ?? 0)
}
const caps = (cards: Card[]) => <Lines cards={cards} />

// ------------------------------------------------------------------------------------------------ shared pieces
/** a bottle that is a flat grey silhouette until `p` (0-1) colours it in */
function Mystery({ p, ...b }: { p: number } & Parameters<typeof Bottle>[0]) {
  return (
    <>
      {p < 1 && <div style={{ ...GREY, opacity: 1 - p }}><Bottle {...b} reflection={0} /></div>}
      {p > 0 && <Bottle {...b} opacity={(b.opacity ?? 1) * p} />}
    </>
  )
}

/** white pills of numbers */
function Chips({ items, top = 1560 }: { items: [string, string, number][]; top?: number }) {
  const frame = useCurrentFrame()
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: 16 }}>
      {items.map(([n, l, at]) => {
        const p = ramp(frame, at - 4, at + 8, out3)
        return (
          <span key={l} style={{ padding: '14px 26px', borderRadius: 24, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
            <b style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 50, color: ember[600], fontVariantNumeric: 'tabular-nums' }}>{n}</b>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], marginLeft: 10 }}>{l}</span>
          </span>
        )
      })}
    </div>
  )
}
function useChips(chips: [string, string, At][]) {
  // fixed length per config (3 chips), so the hooks are called in the same order every frame
  return chips.map(([n, l, a]) => [n, l, useAt(a, 60)] as [string, string, number]) // eslint-disable-line react-hooks/rules-of-hooks
}

/** a small label pill under or over an object */
function Pill({ x, y, at, children, tone = 'light', w = 300 }: { x: number; y: number; at: number; children: ReactNode; tone?: 'light' | 'ember'; w?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 3, at + 8, out3)
  if (p <= 0) return null
  return (
    <div style={{ position: 'absolute', left: x - w / 2, width: w, top: y, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 18}px) scale(${0.9 + 0.1 * p})` }}>
      <span style={{ padding: '9px 20px', borderRadius: 999, whiteSpace: 'nowrap', fontFamily: font.sans, fontWeight: 700, fontSize: 28,
        background: tone === 'ember' ? ember[500] : '#fff', color: tone === 'ember' ? '#fff' : sand[800], boxShadow: '0 14px 26px -16px rgba(60,40,20,.55)' }}>{children}</span>
    </div>
  )
}

/** a light sweep across one bottle, masked to its glass */
function Glint({ id, x, floor, h, at, dur = 14 }: { id: Id; x: number; floor: number; h: number; at: number; dur?: number }) {
  const frame = useCurrentFrame()
  const t = (frame - at) / dur
  if (t < 0 || t > 1) return null
  const w = h * aspect(id)
  const mask = `url(${staticFile(`img/cut/${id}.png`)})`
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
      background: `linear-gradient(115deg, transparent ${lerp(-40, 100, t)}%, rgba(255,255,255,.85) ${lerp(-25, 115, t)}%, transparent ${lerp(-10, 130, t)}%)`, mixBlendMode: 'screen' }} />
  )
}

/** a small real bottle as an image (walls, crowds) */
function Mini({ id, cx, floor, h, p, opacity = 1, blur = 0 }: { id: Id; cx: number; floor: number; h: number; p: number; opacity?: number; blur?: number }) {
  if (p <= 0) return null
  const w = h * aspect(id)
  return <Img src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: cx - w / 2, top: floor - h - (1 - p) * 34, width: w, height: h, opacity: p * opacity,
    filter: `drop-shadow(0 5px 5px rgba(60,40,20,.22))${blur ? ` blur(${blur}px)` : ''}` }} />
}

/** a grid of small real twins fading in row by row */
function TwinGrid({ ids, at, top = 640, cols = 9, h = 78, stepY = 94 }: { ids: Id[]; at: number; top?: number; cols?: number; h?: number; stepY?: number }) {
  const frame = useCurrentFrame()
  const gapX = 900 / cols
  return (
    <>
      {ids.map((id, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const inRow = Math.min(cols, ids.length - r * cols)
        const t0 = at + i * 0.9
        return <Mini key={id} id={id} cx={540 + (c - (inRow - 1) / 2) * gapX} floor={top + r * stepY + h} h={h} p={ramp(frame, t0, t0 + 8, out3)} />
      })}
    </>
  )
}

// ================================================================================================ A: the shell game
export interface ShellCfg {
  /** the two twins on the table (keep the #1 favourite for the episode's podium) */
  twins: [{ id: Id; house: string }, { id: Id; house: string }]
  hook: { shuffle: At; pills: At; lines: Card[] }
  super: { thisOne: At; name: At; those: At; num: At; lines: Card[] }
}
const SLOT_X = [250, 540, 830]
const A_FLOOR = 1420
const A_H = 330
const SWAPS: [number, number][] = [[0, 1], [1, 2], [0, 2], [0, 1]]
const SW = 9
function shuffle(ids: Id[], frame: number, start: number) {
  const pos = [0, 1, 2]
  const out = ids.map((_, i) => ({ x: SLOT_X[i], lift: 0, front: false }))
  for (let k = 0; k < SWAPS.length; k++) {
    const t0 = start + k * SW
    const [a, b] = SWAPS[k]
    const ia = pos.indexOf(a)
    const ib = pos.indexOf(b)
    if (frame >= t0 + SW) { pos[ia] = b; pos[ib] = a; continue }
    if (frame > t0) {
      const e = inOut((frame - t0) / SW)
      out[ia] = { x: lerp(SLOT_X[a], SLOT_X[b], e), lift: Math.sin(e * Math.PI) * 90, front: true }
      out[ib] = { x: lerp(SLOT_X[b], SLOT_X[a], e), lift: Math.sin(e * Math.PI) * 18, front: false }
    }
    break
  }
  return out.map((o, i) => (o.lift === 0 && !o.front ? { ...o, x: SLOT_X[pos[i]] } : o))
}
const A_FINAL = (() => { const pos = [0, 1, 2]; for (const [a, b] of SWAPS) { const ia = pos.indexOf(a); const ib = pos.indexOf(b); pos[ia] = b; pos[ib] = a } return pos })() // twin1 -> 1, original -> 2, twin2 -> 0

function shellComps(D: TwinsData, c: ShellCfg): [Beat['Comp'], Beat['Comp']] {
  const O = D.original.id
  const [T1, T2] = c.twins
  const ids: Id[] = [T1.id, O, T2.id]
  const twinIds = D.twin_list.map((t) => t.id)
  function Hook() {
    const frame = useCurrentFrame()
    const start = useAt(c.hook.shuffle, 60)
    const cPills = useAt(c.hook.pills, 80)
    const st = shuffle(ids, frame, start)
    const order = ids.map((id, i) => ({ id, i, ...st[i] })).sort((p, q) => Number(p.front) - Number(q.front))
    return (
      <Stage from="neutral" to="warm" t={0.15}>
        {SLOT_X.map((x, s) => (
          <div key={s} style={{ position: 'absolute', left: x - 150, top: A_FLOOR - 40, width: 300, height: 80, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))' }} />
        ))}
        {order.map((b) => {
          const p = ramp(frame, b.i * 2 - 6, b.i * 2 + 6, out3)
          return <Bottle key={String(b.id)} id={b.id} x={b.x} floor={A_FLOOR} h={A_H} lift={b.lift + (1 - p) * 40} reflection={0.16} />
        })}
        {SLOT_X.map((x, s) => <Pill key={s} x={x} y={A_FLOOR + 26} at={cPills + s * 3} w={120}>{s + 1}</Pill>)}
        {caps(c.hook.lines)}
        <Watermark />
        <Sfx at={3} src="glass-set-down" volume={0.35} />
        {SWAPS.map((_, k) => <Sfx key={k} at={start + k * SW} src="whoosh-air" volume={0.16} />)}
      </Stage>
    )
  }
  function Super() {
    const frame = useCurrentFrame()
    const cThis = useAt(c.super.thisOne, 6)
    const cName = useAt(c.super.name, 24)
    const cThose = useAt(c.super.those, 70)
    const cNum = useAt(c.super.num, 100)
    const m = ramp(frame, cName, cName + 12)
    const xO = lerp(SLOT_X[A_FINAL[1]], 540, m)
    const x1 = lerp(SLOT_X[A_FINAL[0]], 830, m)
    const x2 = SLOT_X[A_FINAL[2]]
    const pick = ramp(frame, cThis - 2, cThis + 8, out3)
    const back = ramp(frame, cThose - 4, cThose + 6)
    const dim = 1 - pick * 0.45 * (1 - back)
    const others = twinIds.filter((id) => id !== T1.id && id !== T2.id)
    return (
      <Stage from="warm" to="neutral" t={0.25}>
        <TwinGrid ids={others} at={cNum - 6} />
        <Bottle id={T2.id} x={x2} floor={A_FLOOR} h={A_H} opacity={dim} blur={(1 - dim) * 4} reflection={0.16} />
        <Bottle id={T1.id} x={x1} floor={A_FLOOR} h={A_H} opacity={dim} blur={(1 - dim) * 4} reflection={0.16} lift={Math.sin(m * Math.PI) * 16} />
        <Bottle id={O} x={xO} floor={A_FLOOR} h={A_H * (1 + 0.22 * pick)} lift={pick * 40 + Math.sin(m * Math.PI) * 70} reflection={0.2} />
        <Glint id={O} x={xO} floor={A_FLOOR - pick * 40} h={A_H * (1 + 0.22 * pick)} at={cThis} />
        <DustBurst x={SLOT_X[2]} y={1150} start={cThis} count={160} radius={220} />
        <Pill x={x2} y={A_FLOOR + 26} at={cThose} w={340}>{`twin · ${T2.house}`}</Pill>
        <Pill x={x1} y={A_FLOOR + 26} at={cThose + 4} w={340}>{`twin · ${T1.house}`}</Pill>
        <Pill x={540} y={A_FLOOR + 26} at={cName + 8} tone="ember" w={340}>the original</Pill>
        <Chips items={[[String(D.twins), 'twins', cNum]]} top={1500} />
        {caps(c.super.lines)}
        <Watermark />
        <Sfx at={cThis} src="impact-deep" volume={0.3} />
        <Sfx at={cName} src="whoosh-air" volume={0.2} />
        <Sfx at={cName + 12} src="glass-set-down" volume={0.35} />
        <Sfx at={cThose} src="pop" volume={0.3} />
        <Sfx at={cNum - 6} src="ticks" volume={0.2} dur={Math.round(others.length * 0.9) + 8} />
      </Stage>
    )
  }
  return [Hook, Super]
}

// ================================================================================================ B: the copier
export interface CopierCfg {
  hook: { made: At; every: At; lines: Card[] }
  super: { name: At; copied: At; chips: [string, string, At][]; lines: Card[] }
}
const B_C = [540, 1300]
const B_FLOOR = 1480
const B_H = 470
/** n places on two arcs around the bottle (inner first, from the middle outwards) */
function bSlots(n: number) {
  const nIn = Math.round(n * 0.42)
  const big = n > 27
  const arc = (k: number, r: number, a0: number, a1: number, h: number) => Array.from({ length: k }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / Math.max(1, k - 1)) * Math.PI) / 180
    return { x: B_C[0] + r * Math.cos(a), y: B_C[1] - r * Math.sin(a), h, d: Math.abs(a - Math.PI / 2) }
  })
  const inner = arc(nIn, 390, 160, 20, big ? 74 : 86).sort((p, q) => p.d - q.d || p.x - q.x)
  const outer = arc(n - nIn, 495, 154, 26, big ? 66 : 76).sort((p, q) => p.d - q.d || p.x - q.x)
  return [...inner, ...outer]
}
function Copies({ ids, times }: { ids: Id[]; times: number[] }) {
  const frame = useCurrentFrame()
  const slots = bSlots(ids.length)
  return (
    <>
      {ids.map((id, k) => {
        const t0 = times[k]
        if (t0 === undefined || frame < t0) return null
        const p = ramp(frame, t0, t0 + 11, out3)
        const s = slots[k]
        const h = lerp(B_H * 0.55, s.h, p)
        const cx = lerp(540, s.x, p)
        const cy = lerp(B_FLOOR - B_H * 0.5, s.y, p)
        const w = h * aspect(id)
        const g = 1 - ramp(frame, t0 + 5, t0 + 12)
        return <Img key={String(id)} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h,
          opacity: ramp(frame, t0, t0 + 3) * (0.55 + 0.45 * (1 - g)), filter: `brightness(${1 + g * 1.4}) saturate(${1 - g}) drop-shadow(0 5px 5px rgba(60,40,20,${0.22 * (1 - g)}))` }} />
      })}
    </>
  )
}
function ScanBar({ from, to, period }: { from: number; to: number; period: number }) {
  const frame = useCurrentFrame()
  if (frame < from || frame > to + period) return null
  const ph = ((frame - from) % period) / period
  const y = B_FLOOR - B_H + ph * B_H
  return <div style={{ position: 'absolute', left: 540 - 230, width: 460, top: y - 10, height: 20, borderRadius: 999, background: `linear-gradient(90deg, transparent, ${ember[300]}, #fff3e0, ${ember[300]}, transparent)`,
    boxShadow: `0 0 40px 12px ${ember[200]}`, opacity: 0.85 * (1 - ramp(frame, to, to + period)) }} />
}
const Halo = () => <div style={{ position: 'absolute', left: 540 - 380, top: B_FLOOR - B_H - 120, width: 760, height: 760, borderRadius: '50%', background: `radial-gradient(closest-side, ${ember[100]}, rgba(255,255,255,0))`, opacity: 0.7 }} />

function copierComps(D: TwinsData, c: CopierCfg): [Beat['Comp'], Beat['Comp']] {
  const O = D.original.id
  const ids = D.twin_list.map((t) => t.id)
  const hookN = Math.min(8, Math.floor(ids.length / 3))
  const EVERY = 4
  function Hook({ dur }: { dur: number }) {
    const frame = useCurrentFrame()
    const cMade = useAt(c.hook.made, 40)
    const cEvery = useAt(c.hook.every, 60)
    const times = Array.from({ length: hookN }, (_, k) => cEvery + k * EVERY)
    const push = lerp(1, 1.04, frame / dur)
    return (
      <Stage from="neutral" to="warm" t={0.2}>
        <Halo />
        <Copies ids={ids} times={times} />
        <Bottle id={O} x={540} floor={B_FLOOR} h={B_H * push} reflection={0.2} />
        <Glint id={O} x={540} floor={B_FLOOR} h={B_H * push} at={cMade - 2} dur={16} />
        <ScanBar from={cEvery - EVERY} to={times[times.length - 1]} period={EVERY} />
        {caps(c.hook.lines)}
        <Watermark />
        <Sfx at={2} src="glass-set-down" volume={0.35} />
        <Sfx at={cMade - 2} src="sparkle-chime" volume={0.22} />
        <Sfx at={cEvery - 2} src="ticks" volume={0.2} dur={hookN * EVERY + 4} />
      </Stage>
    )
  }
  function Super({ dur }: { dur: number }) {
    const frame = useCurrentFrame()
    const cName = useAt(c.super.name, 4)
    const cCopied = useAt(c.super.copied, 40)
    const chips = useChips(c.super.chips)
    const rest = ids.length - hookN
    const every = Math.min(2.2, 46 / Math.max(1, rest))
    const times = [...Array.from({ length: hookN }, () => -100), ...Array.from({ length: rest }, (_, k) => cCopied - 4 + k * every)]
    const last = times[times.length - 1]
    const push = lerp(1.04, 1.08, frame / dur)
    return (
      <Stage from="warm" to="neutral" t={0.25}>
        <Halo />
        <Copies ids={ids} times={times} />
        <Bottle id={O} x={540} floor={B_FLOOR} h={B_H * push} reflection={0.2} />
        <ScanBar from={cCopied - 4} to={last} period={4} />
        <DustBurst x={540} y={1150} start={cName} count={150} radius={260} />
        <Chips items={chips} />
        {caps(c.super.lines)}
        <Watermark />
        <Sfx at={cName} src="impact-deep" volume={0.28} />
        <Sfx at={cCopied - 4} src="counter-run" volume={0.2} dur={Math.round(last - cCopied + 10)} />
        {chips.map(([, l, at]) => <Sfx key={l} at={at} src="pop" volume={0.3} />)}
      </Stage>
    )
  }
  return [Hook, Super]
}

// ================================================================================================ C: guess it from the notes
export interface NotesCfg {
  notes: { img: string; label: string; when: At }[]
  hook: { num: At; ask: At; lines: Card[] }
  super: { name: At; chips: [string, string, At][]; lines: Card[] }
}
const C_FLOOR = 1500
const C_H = 440
const C_BUB = 230
const C_Y = 770
/** the twins crowding the mystery bottle, on both sides, in rows */
function crowd(n: number) {
  const out: { x: number; floor: number }[] = []
  const xs = [296, 242, 188, 134, 84]
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 10)
    const k = i % 10
    const side = k % 2 === 0 ? -1 : 1
    const j = Math.floor(k / 2)
    out.push({ x: 540 + side * (540 - xs[j]) , floor: C_FLOOR - row * 84 })
  }
  return out
}
function Crowd({ ids, at, rate = 1 }: { ids: Id[]; at: number; rate?: number }) {
  const frame = useCurrentFrame()
  const pos = crowd(ids.length)
  return <>{ids.map((id, i) => <Mini key={String(id)} id={id} cx={pos[i].x} floor={pos[i].floor} h={72} p={ramp(frame, at + i * rate, at + i * rate + 8, out3)} />)}</>
}
function NoteBubbles({ notes, times, out = 0 }: { notes: NotesCfg['notes']; times: number[]; out?: number }) {
  const frame = useCurrentFrame()
  const xs = notes.length === 3 ? [220, 540, 860] : [320, 760]
  return (
    <>
      {notes.map((n, i) => {
        const p = ramp(frame, times[i] - 2, times[i] + 8, out3)
        if (p <= 0) return null
        const s = (0.6 + 0.4 * p) * (1 - out * 0.3)
        return (
          <div key={n.label} style={{ position: 'absolute', left: xs[i] - C_BUB / 2, top: C_Y - C_BUB / 2 - out * 60, width: C_BUB, opacity: p * (1 - out), transform: `scale(${s}) rotate(${(i - 1) * 4 * (1 - p)}deg)` }}>
            <Img src={staticFile(n.img)} style={{ width: C_BUB, height: C_BUB, borderRadius: '50%', objectFit: 'cover', border: '8px solid #fff', boxShadow: '0 22px 40px -22px rgba(60,40,20,.55)' }} />
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
              <span style={{ padding: '8px 18px', borderRadius: 999, background: '#fff', fontFamily: font.sans, fontWeight: 700, fontSize: 28, color: sand[800], whiteSpace: 'nowrap', boxShadow: '0 14px 26px -16px rgba(60,40,20,.55)' }}>{n.label}</span>
            </div>
          </div>
        )
      })}
    </>
  )
}
function notesComps(D: TwinsData, c: NotesCfg): [Beat['Comp'], Beat['Comp']] {
  const O = D.original.id
  const ids = D.twin_list.map((t) => t.id)
  const rate = Math.min(1.2, 30 / ids.length)
  function Hook() {
    const frame = useCurrentFrame()
    const times = c.notes.map((n, i) => useAt(n.when, 6 + i * 14)) // eslint-disable-line react-hooks/rules-of-hooks
    const cNum = useAt(c.hook.num, 60)
    const cAsk = useAt(c.hook.ask, 90)
    const q = ramp(frame, cAsk - 3, cAsk + 8, out3)
    const pulse = 1 + 0.06 * Math.sin(Math.max(0, frame - cAsk) / 3)
    return (
      <Stage from="neutral" to="warm" t={0.15}>
        <Crowd ids={ids} at={cNum} rate={rate} />
        <Mystery p={0} id={O} x={540} floor={C_FLOOR} h={C_H} lift={(1 - ramp(frame, 0, 10, out3)) * 30} />
        <div style={{ position: 'absolute', left: 340, width: 400, top: C_FLOOR - C_H * 0.62 - 110, textAlign: 'center', fontFamily: font.sans, fontWeight: 800, fontSize: 220, color: '#fff',
          opacity: q, transform: `scale(${(0.7 + 0.3 * q) * pulse})`, textShadow: '0 10px 30px rgba(60,40,20,.25)' }}>?</div>
        <NoteBubbles notes={c.notes} times={times} />
        {caps(c.hook.lines)}
        <Watermark />
        {times.map((t, i) => <Sfx key={i} at={t} src="pop" volume={0.28} />)}
        <Sfx at={cNum} src="ticks" volume={0.18} dur={Math.round(ids.length * rate) + 8} />
        <Sfx at={cAsk} src="card-swipe" volume={0.2} />
      </Stage>
    )
  }
  function Super() {
    const frame = useCurrentFrame()
    const cName = useAt(c.super.name, 6)
    const chips = useChips(c.super.chips)
    const reveal = ramp(frame, cName - 2, cName + 10)
    const lift = Math.sin(reveal * Math.PI) * 50
    return (
      <Stage from="warm" to="neutral" t={0.25}>
        <Crowd ids={ids} at={-100} />
        <Mystery p={reveal} id={O} x={540} floor={C_FLOOR} h={C_H} lift={lift} />
        <div style={{ position: 'absolute', left: 340, width: 400, top: C_FLOOR - C_H * 0.62 - 110, textAlign: 'center', fontFamily: font.sans, fontWeight: 800, fontSize: 220, color: '#fff',
          opacity: 1 - reveal, textShadow: '0 10px 30px rgba(60,40,20,.25)' }}>?</div>
        <NoteBubbles notes={c.notes} times={c.notes.map(() => -100)} out={ramp(frame, cName - 4, cName + 8)} />
        <Glint id={O} x={540} floor={C_FLOOR} h={C_H} at={cName + 6} />
        <DustBurst x={540} y={1180} start={cName} count={170} radius={260} />
        <Chips items={chips} />
        {caps(c.super.lines)}
        <Watermark />
        <Sfx at={cName} src="impact-deep" volume={0.28} />
        <Sfx at={cName + 6} src="sparkle-chime" volume={0.2} />
        {chips.map(([, l, at]) => <Sfx key={l} at={at} src="pop" volume={0.3} />)}
      </Stage>
    )
  }
  return [Hook, Super]
}

// ================================================================================================ D: find the original
export interface FindCfg {
  hook: { num: At; find: At; lines: Card[] }
  super: { thisOne: At; name: At; chips: [string, string, At][]; lines: Card[] }
}
const D_TOP = 640
const D_BOTTOM = 1490
function findGrid(ids: Id[]) {
  const n = ids.length
  const base = n <= 16 ? 4 : n <= 25 ? 5 : 6
  // never leave one bottle alone on the last row (9 = 4 + 4 + 1 on Ombre Nomade / Victory Elixir D): an even split
  // one column narrower or wider wins, else any split without a lone bottle
  const lone = (c: number) => n > c && n % c === 1
  const cols = !lone(base) ? base
    : [base - 1, base + 1].find(c => n % c === 0) ?? [base - 1, base + 1].find(c => !lone(c)) ?? base
  const rows = Math.ceil(n / cols)
  const cell = Math.min(230, (D_BOTTOM - D_TOP) / rows)
  const h = cell * 0.8
  const gapX = 900 / cols
  return ids.map((id, i) => {
    const r = Math.floor(i / cols)
    const c = i % cols
    const inRow = Math.min(cols, n - r * cols)
    return { id, x: 540 + (c - (inRow - 1) / 2) * gapX, floor: D_TOP + (r + 1) * cell, h, cell }
  })
}
/** where the search ring sits: a fixed hop sequence over the twins, then it locks on the original */
function ringAt(frame: number, start: number, lockAt: number, seq: number[], cells: ReturnType<typeof findGrid>, oi: number, hop = 7) {
  const center = (i: number) => ({ x: cells[i].x, y: cells[i].floor - cells[i].h / 2 })
  if (frame < start) return null
  const k = Math.floor((frame - start) / hop)
  const t = ((frame - start) % hop) / hop
  if (frame >= lockAt) {
    const from = center(seq[Math.floor((lockAt - start) / hop) % seq.length])
    const e = ramp(frame, lockAt, lockAt + 8)
    const to = center(oi)
    return { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e), lock: e }
  }
  const a = center(seq[k % seq.length])
  const b = center(seq[(k + 1) % seq.length])
  const e = inOut(Math.min(1, t * 1.6))
  return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), lock: 0 }
}
function Ring({ r, at, size }: { r: { x: number; y: number; lock: number } | null; at: number; size: number }) {
  const frame = useCurrentFrame()
  if (!r) return null
  const p = ramp(frame, at, at + 6, out3)
  const s = size * (1 + 0.12 * r.lock)
  return <div style={{ position: 'absolute', left: r.x - s / 2, top: r.y - s / 2, width: s, height: s, borderRadius: '50%', border: `${6 + 3 * r.lock}px solid ${ember[500]}`,
    boxShadow: `0 0 ${30 + 30 * r.lock}px ${ember[200]}, inset 0 0 24px ${ember[100]}`, opacity: p }} />
}
function findComps(D: TwinsData, c: FindCfg): [Beat['Comp'], Beat['Comp']] {
  const O = D.original.id
  const twins = D.twin_list.map((t) => t.id)
  const oi = Math.min(twins.length, Math.round(twins.length * 0.62) + 1)
  const ids: Id[] = [...twins.slice(0, oi), O, ...twins.slice(oi)]
  const cells = findGrid(ids)
  // a scattered hop order over the twins (never the original): stride through the grid
  const stride = ids.length % 7 === 0 ? 5 : 7
  const seq = Array.from({ length: ids.length }, (_, k) => (k * stride + 2) % ids.length).filter((i) => i !== oi)
  const size = cells[0].cell * 0.98
  function Wall({ dropAt, dim = 0, hide = -1 }: { dropAt: number; dim?: number; hide?: number }) {
    const frame = useCurrentFrame()
    return <>{cells.map((b, i) => i === hide ? null : <Mini key={String(b.id)} id={b.id} cx={b.x} floor={b.floor} h={b.h} p={ramp(frame, dropAt + i * 0.6, dropAt + i * 0.6 + 7, out3)} opacity={1 - dim * 0.78} blur={dim * 3} />)}</>
  }
  function Hook() {
    const cNum = useAt(c.hook.num, 4)
    const cFind = useAt(c.hook.find, 70)
    const frame = useCurrentFrame()
    return (
      <Stage from="neutral" to="warm" t={0.15}>
        <Wall dropAt={-4} />
        <Ring r={ringAt(frame, cFind - 2, 1e9, seq, cells, oi)} at={cFind - 2} size={size} />
        {caps(c.hook.lines)}
        <Watermark />
        <Sfx at={2} src="ticks" volume={0.18} dur={Math.round(ids.length * 0.6) + 6} />
        <Sfx at={cNum} src="pop" volume={0.25} />
        {Array.from({ length: 6 }, (_, k) => <Sfx key={k} at={cFind - 2 + k * 7} src="whoosh-air" volume={0.1} />)}
      </Stage>
    )
  }
  function Super() {
    const frame = useCurrentFrame()
    const cThis = useAt(c.super.thisOne, 6)
    const cName = useAt(c.super.name, 20)
    const chips = useChips(c.super.chips)
    const lockAt = Math.max(2, cThis - 6)
    const grow = ramp(frame, cName, cName + 14)
    const dim = ramp(frame, cName - 2, cName + 10)
    const o = cells[oi]
    const x = lerp(o.x, 540, grow)
    const floor = lerp(o.floor, 1500, grow)
    const h = lerp(o.h, 420, grow)
    return (
      <Stage from="warm" to="neutral" t={0.25}>
        <Wall dropAt={-100} dim={dim} hide={oi} />
        <div style={{ opacity: 1 - grow }}><Ring r={ringAt(frame, -40, lockAt, seq, cells, oi)} at={-40} size={size} /></div>
        {grow > 0 && <div style={{ position: 'absolute', left: 140, right: 140, top: 1080, bottom: 300, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,250,244,.96), rgba(255,250,244,0))', opacity: grow }} />}
        <Bottle id={O} x={x} floor={floor} h={h} lift={Math.sin(grow * Math.PI) * 60} reflection={0.2 * grow} />
        <Glint id={O} x={540} floor={1500} h={420} at={cName + 14} />
        <DustBurst x={540} y={1200} start={cName + 10} count={170} radius={260} />
        <Pill x={540} y={1526} at={cName + 12} tone="ember" w={340}>the original</Pill>
        <Chips items={chips} top={1600} />
        {caps(c.super.lines)}
        <Watermark />
        <Sfx at={lockAt} src="stamp-thud" volume={0.3} />
        <Sfx at={cName} src="impact-deep" volume={0.26} />
        <Sfx at={cName + 14} src="glass-set-down" volume={0.38} />
        {chips.map(([, l, at]) => <Sfx key={l} at={at} src="pop" volume={0.3} />)}
      </Stage>
    )
  }
  return [Hook, Super]
}

// ================================================================================================ the variants
export interface TrialCfg {
  data: TwinsData
  /** the episode's beats: hook, reveal, then the rest (kept unchanged) */
  base: Beat[]
  /** the voice lines per variant (./lines.ts of the episode's hooks story) */
  hooks: Record<string, { hook: string; super: string }>
  a: ShellCfg
  b: CopierCfg
  c: NotesCfg
  d: FindCfg
}
export function trialVariants(cfg: TrialCfg): Record<string, Beat[]> {
  if (cfg.base[0]?.id !== 'hook' || cfg.base[1]?.id !== 'reveal') throw new Error('trialVariants: the episode must open on hook + reveal')
  const rest = cfg.base.slice(2)
  const D = cfg.data
  const intros: Record<string, [Beat['Comp'], Beat['Comp']]> = { a: shellComps(D, cfg.a), b: copierComps(D, cfg.b), c: notesComps(D, cfg.c), d: findComps(D, cfg.d) }
  return Object.fromEntries(Object.entries(intros).map(([k, [Hook, Super]]) => [k, [
    { id: 'hook', dur: 30, Comp: Hook, vo: cfg.hooks[k].hook },
    { id: 'super', dur: 30, Comp: Super, enter: 'cut', vo: cfg.hooks[k].super },
    ...rest,
  ] as Beat[]]))
}
