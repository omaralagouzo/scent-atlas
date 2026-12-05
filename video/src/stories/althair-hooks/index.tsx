// Althaïr trial reels: five new intros (hook + super hook) on the Althaïr twins video, which did extremely well (owner,
// 2026-12-05). Each variant = its own two intro beats + the original video from `origin` ("It launched in twenty
// twenty-three") to the end, unchanged (same scenes, same voice clips). Lines and sources: ./lines.ts.
//   a  "One of these is the original…"         shell game: three bottles shuffle, the original lifts out
//   b  "You know you've made it when…"         a copier light passes over the bottle and copies fan out around it
//   c  "In their first three years…"           towers of real twins: Sauvage 7, Baccarat Rouge 2, a grey "?" -> 23
//   d  "Got a vanilla from French Avenue…"     the viewer's shelf of twins, scanned and tagged, then the original drops
//   e  "The most-copied since 2021?"           a ranking with a frosted #1 and a grey silhouette, revealed
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import type { CSSProperties, ReactNode } from 'react'
import data from '../../data/twins-althair.json'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { Lineup } from '../../engine/components/lineup'
import { Lines, type Card } from '../../engine/components/lines'
import { RankBars } from '../../engine/components/showcase'
import { Bottle, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { HL } from '../twins/lines'
import { beats as althair } from '../twins-althair'
import { HOOKS } from './lines'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const O = 84109 // Althaïr
const TWINS = data.twin_list.map((t) => t.id)
const LB = 94713 // Liquid Brun, French Avenue
const AN = 98242 // Art Of Nature II, Lattafa
const GREY: CSSProperties = { position: 'absolute', inset: 0, filter: 'grayscale(1) contrast(0) brightness(1.05)' }

/** a bottle that is a flat grey silhouette until `p` (0-1) colours it in */
function Mystery({ p, ...b }: { p: number } & Parameters<typeof Bottle>[0]) {
  return (
    <>
      {p < 1 && <div style={{ ...GREY, opacity: 1 - p }}><Bottle {...b} reflection={0} /></div>}
      {p > 0 && <Bottle {...b} opacity={(b.opacity ?? 1) * p} />}
    </>
  )
}

/** white pills of numbers (the template's reveal chips) */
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
function Glint({ id, x, floor, h, at, dur = 14 }: { id: number; x: number; floor: number; h: number; at: number; dur?: number }) {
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

/** a grid of small real twins fading in (the rest of the 27) */
function TwinGrid({ ids, at, top = 640, cols = 9, h = 78, stepY = 94, opacity = 1 }: { ids: number[]; at: number; top?: number; cols?: number; h?: number; stepY?: number; opacity?: number }) {
  const frame = useCurrentFrame()
  const gapX = 900 / cols
  return (
    <>
      {ids.map((id, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const inRow = Math.min(cols, ids.length - r * cols)
        const t0 = at + i * 0.9
        const p = ramp(frame, t0, t0 + 8, out3)
        if (p <= 0) return null
        const w = h * aspect(id)
        const cx = 540 + (c - (inRow - 1) / 2) * gapX
        return <Img key={id} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: cx - w / 2, top: top + r * stepY + (1 - p) * -30, width: w, height: h, opacity: p * opacity,
          filter: 'drop-shadow(0 5px 5px rgba(60,40,20,.22))' }} />
      })}
    </>
  )
}

const caps = (cards: Card[]) => <Lines cards={cards} />

// ================================================================================================ A: the shell game
const A_IDS = [LB, O, AN]
const SLOT_X = [250, 540, 830]
const A_FLOOR = 1420
const A_H = 330
const SWAPS: [number, number][] = [[0, 1], [1, 2], [0, 2], [0, 1]]
const SW = 9
/** where each bottle stands (x, arc lift, in front?) while the slots swap from `start` */
function shuffle(frame: number, start: number) {
  const pos = [0, 1, 2] // bottle -> slot
  const out = A_IDS.map((_, i) => ({ x: SLOT_X[i], lift: 0, front: false }))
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
const A_FINAL = (() => { const pos = [0, 1, 2]; for (const [a, b] of SWAPS) { const ia = pos.indexOf(a); const ib = pos.indexOf(b); pos[ia] = b; pos[ib] = a } return pos })() // LB 1, O 2, AN 0

function AHook() {
  const frame = useCurrentFrame()
  const cCopies = useCue('copies', 60)
  const cCan = useCue('Can', 80)
  const start = cCopies + 6
  const st = shuffle(frame, start)
  const order = A_IDS.map((id, i) => ({ id, i, ...st[i] })).sort((p, q) => Number(p.front) - Number(q.front))
  return (
    <Stage from="neutral" to="warm" t={0.15}>
      {SLOT_X.map((x, s) => (
        <div key={s} style={{ position: 'absolute', left: x - 150, top: A_FLOOR - 40, width: 300, height: 80, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))' }} />
      ))}
      {order.map((b) => {
        const p = ramp(frame, b.i * 2 - 6, b.i * 2 + 6, out3) // on stage from frame 0, settling
        return <Bottle key={b.id} id={b.id} x={b.x} floor={A_FLOOR} h={A_H} lift={b.lift + (1 - p) * 40} reflection={0.16} />
      })}
      {SLOT_X.map((x, s) => <Pill key={s} x={x} y={A_FLOOR + 26} at={cCan + s * 3} w={120}>{s + 1}</Pill>)}
      {caps([
        { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
        { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
        { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
      ])}
      <Watermark />
      <Sfx at={3} src="glass-set-down" volume={0.35} />
      {SWAPS.map((_, k) => <Sfx key={k} at={start + k * SW} src="whoosh-air" volume={0.16} />)}
    </Stage>
  )
}

function ASuper() {
  const frame = useCurrentFrame()
  const cThis = useCue('this', 6)
  const cName = useCue('Parfums', 24)
  const cThose = useCue('those', 70)
  const cNum = useCue('twenty-seven', 110)
  // final slots: AN 250, LB 540, O 830; on the name O glides to the centre and LB to the right
  const m = ramp(frame, cName, cName + 12)
  const xO = lerp(SLOT_X[A_FINAL[1]], 540, m)
  const xLB = lerp(SLOT_X[A_FINAL[0]], 830, m)
  const xAN = SLOT_X[A_FINAL[2]]
  const pick = ramp(frame, cThis - 2, cThis + 8, out3)
  const back = ramp(frame, cThose - 4, cThose + 6)
  const dim = 1 - pick * 0.45 * (1 - back)
  const others = TWINS.filter((id) => id !== LB && id !== AN)
  return (
    <Stage from="warm" to="neutral" t={0.25}>
      <TwinGrid ids={others} at={cNum - 6} />
      <Bottle id={AN} x={xAN} floor={A_FLOOR} h={A_H} opacity={dim} blur={(1 - dim) * 4} reflection={0.16} />
      <Bottle id={LB} x={xLB} floor={A_FLOOR} h={A_H} opacity={dim} blur={(1 - dim) * 4} reflection={0.16} lift={Math.sin(m * Math.PI) * 16} />
      <Bottle id={O} x={xO} floor={A_FLOOR} h={A_H * (1 + 0.22 * pick)} lift={pick * 40 + Math.sin(m * Math.PI) * 70} reflection={0.2} />
      <Glint id={O} x={xO} floor={A_FLOOR - pick * 40} h={A_H * (1 + 0.22 * pick)} at={cThis} />
      <DustBurst x={SLOT_X[2]} y={1150} start={cThis} count={160} radius={220} />
      <Pill x={xAN} y={A_FLOOR + 26} at={cThose} w={340}>twin · Lattafa</Pill>
      <Pill x={xLB} y={A_FLOOR + 26} at={cThose + 4} w={340}>twin · French Avenue</Pill>
      <Pill x={540} y={A_FLOOR + 26} at={cName + 8} tone="ember" w={340}>the original</Pill>
      <Chips items={[['27', 'twins', cNum]]} top={1500} />
      {caps([
        { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
        { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Althaïr.', big: true, hl: HL.amber, cue: 'Parfums', br: true }], size: 150 },
        { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '27 twins.', big: true, hl: HL.twist, cue: 'twenty-seven', br: true }], size: 150 },
      ])}
      <Watermark />
      <Sfx at={cThis} src="impact-deep" volume={0.3} />
      <Sfx at={cName} src="whoosh-air" volume={0.2} />
      <Sfx at={cName + 12} src="glass-set-down" volume={0.35} />
      <Sfx at={cThose} src="pop" volume={0.3} />
      <Sfx at={cNum - 6} src="ticks" volume={0.2} dur={Math.round(others.length * 0.9) + 8} />
    </Stage>
  )
}

// ================================================================================================ B: the copier
const B_C = [540, 1300]
const B_FLOOR = 1480
const B_H = 470
/** 27 places on two arcs around the bottle (inner first, from the middle outwards) */
const B_SLOTS = (() => {
  const arc = (n: number, r: number, a0: number, a1: number, h: number) => Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    return { x: B_C[0] + r * Math.cos(a), y: B_C[1] - r * Math.sin(a), h, d: Math.abs(a - Math.PI / 2) }
  })
  const inner = arc(11, 390, 160, 20, 86).sort((p, q) => p.d - q.d || p.x - q.x)
  const outer = arc(16, 490, 152, 28, 76).sort((p, q) => p.d - q.d || p.x - q.x)
  return [...inner, ...outer]
})()

/** copies leave the bottle under the light bar and fly to their place, ghost-white until they land as a real twin */
function Copies({ times }: { times: number[] }) {
  const frame = useCurrentFrame()
  return (
    <>
      {TWINS.map((id, k) => {
        const t0 = times[k]
        if (t0 === undefined || frame < t0) return null
        const p = ramp(frame, t0, t0 + 11, out3)
        const s = B_SLOTS[k]
        const h = lerp(B_H * 0.55, s.h, p)
        const cx = lerp(540, s.x, p)
        const cy = lerp(B_FLOOR - B_H * 0.5, s.y, p)
        const w = h * aspect(id)
        const g = 1 - ramp(frame, t0 + 5, t0 + 12)
        return <Img key={id} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h,
          opacity: ramp(frame, t0, t0 + 3) * (0.55 + 0.45 * (1 - g)), filter: `brightness(${1 + g * 1.4}) saturate(${1 - g}) drop-shadow(0 5px 5px rgba(60,40,20,${0.22 * (1 - g)}))` }} />
      })}
    </>
  )
}

/** the copier's light bar passing down the bottle once per copy */
function ScanBar({ from, to, period }: { from: number; to: number; period: number }) {
  const frame = useCurrentFrame()
  if (frame < from || frame > to + period) return null
  const ph = ((frame - from) % period) / period
  const y = B_FLOOR - B_H + ph * B_H
  return <div style={{ position: 'absolute', left: 540 - 230, width: 460, top: y - 10, height: 20, borderRadius: 999, background: `linear-gradient(90deg, transparent, ${ember[300]}, #fff3e0, ${ember[300]}, transparent)`,
    boxShadow: `0 0 40px 12px ${ember[200]}`, opacity: 0.85 * (1 - ramp(frame, to, to + period)) }} />
}

const B_HOOK_N = 8
const B_HOOK_EVERY = 4
function bHookTimes(cEvery: number) { return Array.from({ length: B_HOOK_N }, (_, k) => cEvery + k * B_HOOK_EVERY) }

function BHook({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cMade = useCue('made', 40)
  const cEvery = useCue('everyone', 60)
  const times = bHookTimes(cEvery)
  const push = lerp(1, 1.04, frame / dur)
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <div style={{ position: 'absolute', left: 540 - 380, top: B_FLOOR - B_H - 120, width: 760, height: 760, borderRadius: '50%', background: `radial-gradient(closest-side, ${ember[100]}, rgba(255,255,255,0))`, opacity: 0.7 }} />
      <Copies times={times} />
      <Bottle id={O} x={540} floor={B_FLOOR} h={B_H * push} reflection={0.2} />
      <Glint id={O} x={540} floor={B_FLOOR} h={B_H * push} at={cMade - 2} dur={16} />
      <ScanBar from={cEvery - B_HOOK_EVERY} to={times[times.length - 1]} period={B_HOOK_EVERY} />
      {caps([
        { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
        { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
      ])}
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={cMade - 2} src="sparkle-chime" volume={0.22} />
      <Sfx at={cEvery - 2} src="ticks" volume={0.2} dur={B_HOOK_N * B_HOOK_EVERY + 4} />
    </Stage>
  )
}

function BSuper({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cName = useCue('Parfums', 4)
  const cCopied = useCue('copied', 40)
  const c27 = useCue('twenty-seven', 60)
  const c24 = useCue('twenty-four', 90)
  const cUnder = useCue('under', 120)
  const every = 1.6
  const times = [...Array.from({ length: B_HOOK_N }, () => -100), ...Array.from({ length: TWINS.length - B_HOOK_N }, (_, k) => cCopied - 4 + k * every)]
  const last = times[times.length - 1]
  const push = lerp(1.04, 1.08, frame / dur)
  return (
    <Stage from="warm" to="neutral" t={0.25}>
      <div style={{ position: 'absolute', left: 540 - 380, top: B_FLOOR - B_H - 120, width: 760, height: 760, borderRadius: '50%', background: `radial-gradient(closest-side, ${ember[100]}, rgba(255,255,255,0))`, opacity: 0.7 }} />
      <Copies times={times} />
      <Bottle id={O} x={540} floor={B_FLOOR} h={B_H * push} reflection={0.2} />
      <ScanBar from={cCopied - 4} to={last} period={4} />
      <DustBurst x={540} y={1150} start={cName} count={150} radius={260} />
      <Chips items={[['27', 'copies', c27], ['24', 'houses', c24], ['< 3', 'years', cUnder]]} />
      {caps([
        { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Althaïr', big: true, hl: HL.amber, cue: 'Parfums', br: true }], size: 150 },
        { segs: [{ t: 'copied', cue: 'copied' }, { t: '27 times.', big: true, hl: HL.twist, cue: 'twenty-seven' }], size: 150 },
        { segs: [{ t: 'by 24 houses, in', cue: 'twenty-four' }, { t: 'under 3 years.', big: true, hl: HL.gold, cue: 'under', br: true }], size: 140 },
      ])}
      <Watermark />
      <Sfx at={cName} src="impact-deep" volume={0.28} />
      <Sfx at={cCopied - 4} src="counter-run" volume={0.2} dur={Math.round(last - cCopied + 10)} />
      <Sfx at={c27} src="pop" volume={0.3} />
      <Sfx at={c24} src="pop" volume={0.3} />
      <Sfx at={cUnder} src="pop" volume={0.3} />
    </Stage>
  )
}

// ================================================================================================ C: the race
const C_FLOOR = 1300
const C_BH = 56
const C_STEP = 48
const C_COLS = [
  { orig: 31861, x: 250, twins: [50265, 40862, 42711, 43970, 49291, 56632, 47032] },
  { orig: 33519, x: 540, twins: [63062, 44056] },
  { orig: O, x: 830, twins: [94713, 123526, 106802, 98242, 109081, 107603, 109900, 89280, 98713, 115532, 112321, 104408, 109928, 129078, 105086, 121373, 100034, 117126, 120497, 120728, 121273, 123467, 111044] },
]
/** a two-wide tower of real twins on a shelf, bottle k landing at `at + k * rate`; the count rides on top */
function Tower({ x, ids, at, rate, hot = false, dim = 1 }: { x: number; ids: number[]; at: number; rate: number; hot?: boolean; dim?: number }) {
  const frame = useCurrentFrame()
  const shown = ids.filter((_, k) => frame >= at + k * rate).length
  const rows = Math.ceil(shown / 2)
  const topY = C_FLOOR - rows * C_STEP - (shown ? C_BH - C_STEP : 0)
  return (
    <>
      <div style={{ position: 'absolute', left: x - 100, width: 200, top: C_FLOOR + 2, height: 8, borderRadius: 4, background: 'linear-gradient(180deg, rgba(255,255,255,.9), rgba(200,188,175,.6))', boxShadow: '0 12px 20px -10px rgba(60,40,20,.35)' }} />
      {ids.map((id, k) => {
        const t0 = at + k * rate
        const p = ramp(frame, t0, t0 + 7, out3)
        if (p <= 0) return null
        const w = C_BH * aspect(id)
        const cx = x + (k % 2 === 0 ? -32 : 32)
        const bottom = C_FLOOR - Math.floor(k / 2) * C_STEP
        return <Img key={id} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: cx - w / 2, top: bottom - C_BH - (1 - p) * 70, width: w, height: C_BH, opacity: p * dim,
          filter: 'drop-shadow(0 4px 4px rgba(60,40,20,.25))' }} />
      })}
      {shown > 0 && (
        <div style={{ position: 'absolute', left: x - 120, width: 240, top: topY - 86, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: hot ? 80 : 64, color: hot ? ember[600] : sand[800],
          fontVariantNumeric: 'tabular-nums', opacity: dim }}>{shown}</div>
      )}
    </>
  )
}

function COriginals({ reveal, dim = 1 }: { reveal: number; dim?: number }) {
  const frame = useCurrentFrame()
  return (
    <>
      {C_COLS.map((c, i) => {
        const p = ramp(frame, i * 2 - 6, i * 2 + 6, out3)
        return c.orig === O
          ? <Mystery key={c.orig} p={reveal} id={c.orig} x={c.x} floor={1510} h={190} lift={(1 - p) * 30} reflection={0.12} />
          : <Bottle key={c.orig} id={c.orig} x={c.x} floor={1510} h={190} lift={(1 - p) * 30} opacity={dim} reflection={0.12} />
      })}
    </>
  )
}

function CHook() {
  const frame = useCurrentFrame()
  const cS = useCue('Sauvage', 50)
  const cB = useCue('Baccarat', 90)
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <COriginals reveal={0} />
      <Tower x={C_COLS[0].x} ids={C_COLS[0].twins} at={cS} rate={2.2} />
      <Tower x={C_COLS[1].x} ids={C_COLS[1].twins} at={cB} rate={2.2} />
      <Tower x={C_COLS[2].x} ids={[]} at={0} rate={1} />
      <div style={{ position: 'absolute', left: C_COLS[2].x - 100, width: 200, top: 1090, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 150, color: sand[400], opacity: ramp(frame, 4, 12) }}>?</div>
      {caps([
        { segs: [{ t: 'In their', cue: 'their' }, { t: 'first 3 years,', big: true, hl: HL.gold, cue: 'first', br: true }], size: 150 },
        { segs: [{ t: 'Sauvage:', big: true, hl: HL.blue, cue: 'Sauvage' }, { t: '7 twins.', big: true, hl: HL.num, cue: 'seven' }], size: 140 },
        { segs: [{ t: 'Baccarat Rouge:', big: true, hl: HL.rose, cue: 'Baccarat' }, { t: '2.', big: true, hl: HL.num, cue: 'two' }], size: 140 },
      ])}
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.3} />
      <Sfx at={cS} src="ticks" volume={0.2} dur={Math.round(7 * 2.2) + 6} />
      <Sfx at={cB} src="ticks" volume={0.2} dur={Math.round(2 * 2.2) + 6} />
    </Stage>
  )
}

function CSuper() {
  const frame = useCurrentFrame()
  const cName = useCue('Parfums', 4)
  const c23 = useCue('twenty-three', 30)
  const cFast = useCue('fastest', 70)
  const reveal = ramp(frame, cName, cName + 12)
  const rate = 1.4
  const done = c23 + 23 * rate
  const dim = 1 - 0.35 * ramp(frame, c23, c23 + 10)
  return (
    <Stage from="warm" to="neutral" t={0.25}>
      <COriginals reveal={reveal} dim={dim} />
      <Tower x={C_COLS[0].x} ids={C_COLS[0].twins} at={-100} rate={1} dim={dim} />
      <Tower x={C_COLS[1].x} ids={C_COLS[1].twins} at={-100} rate={1} dim={dim} />
      <Tower x={C_COLS[2].x} ids={C_COLS[2].twins} at={c23} rate={rate} hot />
      <div style={{ position: 'absolute', left: C_COLS[2].x - 100, width: 200, top: 1090, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 150, color: sand[400], opacity: 1 - reveal }}>?</div>
      <Glint id={O} x={C_COLS[2].x} floor={1510} h={190} at={cName + 4} />
      <DustBurst x={C_COLS[2].x} y={720} start={Math.round(done)} count={140} radius={200} />
      <div style={{ position: 'absolute', left: 120, top: 800, transform: `rotate(-4deg) scale(${0.85 + 0.15 * ramp(frame, cFast - 3, cFast + 6, out3)})`, transformOrigin: '50% 50%', opacity: ramp(frame, cFast - 3, cFast + 5) }}>
        <span style={{ display: 'inline-block', padding: '16px 30px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 44, boxShadow: '0 20px 34px -18px rgba(120,40,20,.6)' }}>fastest-copied</span>
        <div style={{ marginTop: 10, marginLeft: 30, fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600] }}>in our catalogue</div>
      </div>
      {caps([
        { segs: [{ t: 'Parfums de Marly Althaïr:', cue: 'Parfums' }, { t: '23.', big: true, hl: HL.twist, cue: 'twenty-three', br: true }], size: 170 },
        { segs: [{ t: 'The', cue: 'fastest' }, { t: 'fastest-copied', big: true, hl: HL.gold, cue: 'fastest' }, { t: 'in our catalogue.', cue: 'catalogue', br: true }], size: 130 },
      ])}
      <Watermark />
      <Sfx at={cName} src="impact-deep" volume={0.28} />
      <Sfx at={c23} src="counter-run" volume={0.22} dur={Math.round(23 * rate) + 6} />
      <Sfx at={cFast - 2} src="stamp-thud" volume={0.3} />
    </Stage>
  )
}

// ================================================================================================ D: your shelf
const D_IDS = [123526, 107603, 106802, 123467, 98242, 94713, 109081, 98713, 100034]
const D_Y = 1400
const D_H = 250
const D_GAP = 175
const D_TOP = 4
/** each shelf bottle's centre x, floor and height (the Lineup layout) */
const dPos = (i: number) => {
  const back = i < D_TOP
  const n = back ? D_TOP : D_IDS.length - D_TOP
  const j = back ? i : i - D_TOP
  const hh = back ? D_H * 0.86 : D_H
  return { x: 540 + (j - (n - 1) / 2) * D_GAP * (hh / D_H), floor: back ? D_Y - D_H * 1.1 : D_Y, h: hh }
}
const D_BRANDS: [string, number, string][] = [['French', 5, 'French Avenue'], ['Lattafa', 4, 'Lattafa'], ['Afnan', 6, 'Afnan']]

/** the scanner passing over the shelf, tagging every bottle "twin" as it goes */
function DScan({ cTwin, tagsOut = 0 }: { cTwin: number; tagsOut?: number }) {
  const frame = useCurrentFrame()
  const sweep = (frame - cTwin) / 18
  return (
    <>
      {sweep > 0 && sweep < 1.15 && (
        <div style={{ position: 'absolute', left: lerp(60, 1020, sweep) - 9, top: 820, width: 18, height: 640, borderRadius: 999, background: `linear-gradient(180deg, transparent, ${ember[300]}, #fff3e0, ${ember[300]}, transparent)`,
          boxShadow: `0 0 40px 14px ${ember[200]}`, opacity: 0.9 * (1 - ramp(sweep, 1, 1.15)) }} />
      )}
      {D_IDS.map((id, i) => {
        const b = dPos(i)
        const at = cTwin + ((b.x - 60) / 960) * 18
        return <div key={id} style={{ opacity: 1 - tagsOut }}><Pill x={b.x} y={b.floor - b.h - 46} at={at} tone="ember" w={150}>twin</Pill></div>
      })}
    </>
  )
}

function DHook() {
  const frame = useCurrentFrame()
  const cs = D_BRANDS.map(([w], k) => useCue(w, 30 + k * 20)) // eslint-disable-line react-hooks/rules-of-hooks
  const cTwin = useCue('twin', 100)
  const cThis = useCue('this', 120)
  const k = cs.filter((c) => frame >= c).length - 1
  const on = k >= 0 && frame < cTwin - 2
  const [, idx, label] = D_BRANDS[Math.max(0, k)]
  const lift = on ? ramp(frame, cs[k], cs[k] + 6, out3) : 0
  const b = dPos(idx)
  const blur = 0
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 }}>
        <Lineup ids={D_IDS} at={-30} y={D_Y} h={D_H} gap={D_GAP} top={D_TOP} focus={on ? idx : undefined} lift={lift} blur={blur} />
      </div>
      <DScan cTwin={cTwin} />
      {on && <Pill x={b.x} y={b.floor - b.h - 70 - lift * 70} at={cs[k]} w={360}>{label}</Pill>}
      {caps([
        { segs: [{ t: 'Got a', cue: 'Got' }, { t: 'vanilla', big: true, hl: HL.amber, cue: 'vanilla' }, { t: 'from…', cue: 'from', br: true }], size: 150 },
        { segs: [{ t: 'French Avenue,', big: true, hl: HL.gold, cue: 'French' }, { t: 'Lattafa,', big: true, hl: HL.gold, cue: 'Lattafa', br: true }, { t: 'Afnan?', big: true, hl: HL.gold, cue: 'Afnan' }], size: 120 },
        { segs: [{ t: 'It might be a', cue: 'might' }, { t: 'twin', big: true, hl: HL.twist, cue: 'twin' }, { t: 'of this bottle.', cue: 'this', br: true }], size: 150 },
      ])}
      <Watermark />
      {cs.map((c, j) => <Sfx key={j} at={c} src="pop" volume={0.25} />)}
      <Sfx at={cTwin} src="whoosh-air" volume={0.22} />
    </Stage>
  )
}

function DSuper() {
  const frame = useCurrentFrame()
  const cName = useCue('Parfums', 4)
  const d = useDrop(Math.min(8, cName + 4), 360, 8)
  const blur = ramp(frame, 0, 10) * 5
  const c27 = useCue('Twenty-seven', 40)
  const c24 = useCue('twenty-four', 70)
  const cUnder = useCue('under', 100)
  return (
    <Stage from="warm" to="neutral" t={0.25}>
      <Lineup ids={D_IDS} at={-30} y={D_Y} h={D_H} gap={D_GAP} top={D_TOP} blur={blur} />
      <DScan cTwin={-100} tagsOut={ramp(frame, 0, 8)} />
      {d.visible && <Bottle id={O} x={540} floor={1500} h={470} lift={d.lift} scaleY={d.scaleY} reflection={0.2} />}
      <Glint id={O} x={540} floor={1500} h={470} at={cName} />
      <DustBurst x={540} y={1150} start={cName} count={170} radius={260} />
      <Chips items={[['27', 'twins', c27], ['24', 'houses', c24], ['< 3', 'years', cUnder]]} />
      {caps([
        { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Althaïr.', big: true, hl: HL.amber, cue: 'Parfums', br: true }], size: 150 },
        { segs: [{ t: '27 twins,', big: true, hl: HL.twist, cue: 'Twenty-seven' }, { t: 'from 24 houses,', cue: 'twenty-four', br: true }, { t: 'in under 3 years.', big: true, hl: HL.gold, cue: 'under', br: true }], size: 130 },
      ])}
      <Watermark />
      <Sfx at={cName} src="impact-deep" volume={0.28} />
      <Sfx at={Math.min(8, cName + 4)} src="glass-set-down" volume={0.4} />
      <Sfx at={c27} src="pop" volume={0.3} />
      <Sfx at={c24} src="pop" volume={0.3} />
      <Sfx at={cUnder} src="pop" volume={0.3} />
    </Stage>
  )
}

// ================================================================================================ E: the ranking
const E_Y = 660
const E_ROW = 130
const E_ROWS = [
  { id: O, label: 'Althaïr', sub: 'Parfums de Marly', value: 27 },
  { id: 68415, label: 'Sauvage Elixir', sub: 'Dior', value: 24 },
  { id: 99254, label: 'Yum Boujee Marshmallow', sub: 'Kayali', value: 21 },
  { id: 84112, label: 'Absolu Aventus', sub: 'Creed', value: 19 },
]
function ERows({ at, reveal, revealAt, dims }: { at: number; reveal: number; revealAt?: number; dims: number[] }) {
  const frame = useCurrentFrame()
  return (
    <>
      {E_ROWS.map((r, i) => {
        const props = { id: r.id, x: 968, floor: E_Y + i * E_ROW + 100, h: 100, reflection: 0, opacity: dims[i] }
        return i === 0 ? <Mystery key={r.id} p={reveal} {...props} /> : <Bottle key={r.id} {...props} />
      })}
      <div style={{ position: 'absolute', inset: 0 }}>
        <RankBars at={at} x={90} y={E_Y} w={860} rowH={E_ROW} rows={E_ROWS.map((r, i) => ({ label: r.label, sub: r.sub, value: r.value, hot: i === 0, hidden: i === 0, revealAt }))} />
      </div>
      {E_ROWS.map((r, i) => dims[i] < 1 && (
        <div key={'d' + i} style={{ position: 'absolute', left: 80, top: E_Y + i * E_ROW - 12, width: 840, height: E_ROW - 4, borderRadius: 18, background: 'rgba(250,246,240,.95)', opacity: 1 - dims[i] }} />
      ))}
    </>
  )
}

function EHook() {
  const frame = useCurrentFrame()
  const cMost = useCue('most', 12)
  const cS = useCue('Sauvage', 90)
  const cK = useCue('Kayali', 130)
  const shake = (c: number) => (frame >= c && frame < c + 8 ? Math.sin((frame - c) * 2.4) * 8 * (1 - (frame - c) / 8) : 0)
  const dims = [1, 1 - 0.55 * ramp(frame, cS, cS + 8), 1 - 0.55 * ramp(frame, cK, cK + 8), 1]
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${shake(cS) + shake(cK)}px)` }}>
        <ERows at={Math.min(cMost - 2, 8)} reveal={0} dims={dims} />
      </div>
      {caps([
        { segs: [{ t: "What's the", cue: "What's" }, { t: 'most-copied perfume', big: true, hl: HL.twist, cue: 'most', br: true }, { t: 'since 2021?', cue: 'since', br: true }], size: 120 },
        { segs: [{ t: 'Not Sauvage Elixir.', big: true, hl: HL.blue, cue: 'Not' }], size: 130 },
        { segs: [{ t: 'Not Kayali.', big: true, hl: HL.rose, cue: 'Not', nth: 2 }], size: 150 },
      ])}
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.3} />
      <Sfx at={Math.min(cMost - 2, 8)} src="counter-run" volume={0.18} dur={4 * 7 + 24} />
      <Sfx at={cS} src="card-swipe" volume={0.25} />
      <Sfx at={cK} src="card-swipe" volume={0.25} />
    </Stage>
  )
}

function ESuper() {
  const frame = useCurrentFrame()
  const cName = useCue('Parfums', 6)
  const c27 = useCue('Twenty-seven', 50)
  const reveal = ramp(frame, cName, cName + 12)
  const d = useDrop(cName + 10, 340, 12)
  return (
    <Stage from="warm" to="neutral" t={0.25}>
      <ERows at={-200} reveal={reveal} revealAt={cName} dims={[1, 0.45, 0.45, 1]} />
      {d.visible && <Bottle id={O} x={540} floor={1530} h={300} lift={d.lift} scaleY={d.scaleY} reflection={0.18} />}
      <DustBurst x={540} y={1380} start={cName + 10} count={160} radius={240} />
      {caps([
        { segs: [{ t: "It's", cue: "It's" }, { t: 'Parfums de Marly Althaïr.', big: true, hl: HL.amber, cue: 'Parfums', br: true }], size: 120 },
        { segs: [{ t: '27 twins,', big: true, hl: HL.twist, cue: 'Twenty-seven' }, { t: 'in under 3 years.', cue: 'under', br: true }], size: 150 },
      ])}
      <Watermark />
      <Sfx at={cName} src="impact-deep" volume={0.28} />
      <Sfx at={cName + 10} src="glass-set-down" volume={0.4} />
      <Sfx at={c27} src="pop" volume={0.3} />
    </Stage>
  )
}

// ================================================================================================ the variants
const INTROS: Record<string, [Beat['Comp'], Beat['Comp']]> = { a: [AHook, ASuper], b: [BHook, BSuper], c: [CHook, CSuper], d: [DHook, DSuper], e: [EHook, ESuper] }
const rest = althair.slice(althair.findIndex((b) => b.id === 'origin'))

export const hookVariants: Record<string, Beat[]> = Object.fromEntries(Object.entries(INTROS).map(([k, [Hook, Super]]) => [k, [
  { id: 'hook', dur: 30, Comp: Hook, vo: HOOKS[k].hook },
  { id: 'super', dur: 30, Comp: Super, enter: 'cut', vo: HOOKS[k].super },
  ...rest,
] as Beat[]]))
