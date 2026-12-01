// "Baccarat Rouge 540: 250 bottles". Voice first (script.ts), every reveal lands on its word.
// The MODERN STORY ARC (owner, 2026-11-30): no slow start. The bottle is on screen from frame 0 and the first line drops
// in mid-story (70/100); then a stack of small peaks, each with a short release:
// 250 crystal bottles -> EUR 3,000 each -> 540 is a temperature -> "can you make more?" -> sold out in under a month ->
// TikTok -> 54 twins, only one has more -> back into crystal at $28,000 -> smells-like in the app -> comment "Rouge".
// Owner rules (playbook section 1): positive, real bottles standing on the light stage, creator handles only, our ember
// signature, the app + a comment CTA at the end.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/baccarat-rouge.json'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { Lines } from '../../engine/components/lines'
import { FocusRing } from '../../engine/components/objects'
import { Laurel, Plinth } from '../../engine/components/props'
import { CommentBox, Flow, FollowButton, Gauge, GiftBox, PhoneMock, PriceTag, RankBars, Turntable } from '../../engine/components/showcase'
import { Bottle, Particles, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { red: '#f5c4cb', gold: '#f2d6a8', num: '#e6dccd', twist: ember[200] }
const RED = '#b3122b'

const EDP = 33519
const EXTRAIT = 46066
const CRYSTAL = 29224 // the 2014 Baccarat crystal edition
const TWINS = [78476, 63264, 63062, 67940, 89849, 69364, 50024, 70461, 99496, 93072]
const CLIPS = 'clips/baccarat-rouge'
const fmt = (n: number) => n.toLocaleString('en-US')

// ------------------------------------------------------------------------------------------------ 1. hook: 250 bottles
function Hook() {
  const frame = useCurrentFrame()
  const cCopied = useCue('copied', 30)
  const cTwo = useCue('two', 124)
  const gone = ramp(frame, cTwo - 10, cTwo + 6)
  const push = 1 + 0.035 * ramp(frame, 0, 150)
  const xs = [150, 255, 355, 440, 640, 725, 825, 930]
  const COLS = 25
  return (
    <Stage from="warm">
      <div style={{ opacity: 1 - gone, filter: gone > 0 ? `blur(${gone * 14}px)` : undefined, transform: `scale(${push})`, transformOrigin: '540px 1400px' }}>
        {xs.map((x, i) => {
          const s = ramp(frame, cCopied - 6 + (i % 4) * 3, cCopied + 10 + (i % 4) * 3, out3)
          const side = i < 4 ? -1 : 1
          return <Bottle key={i} id={TWINS[i]} x={x + side * (1 - s) * 260} floor={1400} h={300 + (i % 3) * 26} reflection={0.12} blur={1.6} opacity={s * 0.95} />
        })}
        <Bottle id={EDP} x={540} floor={1450} h={620} reflection={0.22} opacity={ramp(frame, 0, 5)} />
      </div>
      {/* 250 crystal bottles, counted into rows */}
      {gone > 0 && Array.from({ length: 250 }, (_, i) => {
        const c = i % COLS
        const r = Math.floor(i / COLS)
        const t0 = cTwo - 4 + i * 0.12
        const p = ramp(frame, t0, t0 + 8, out3)
        if (p <= 0) return null
        const h = 58
        return <Img key={i} src={staticFile(`img/cut/${CRYSTAL}.png`)} style={{ position: 'absolute', left: 92 + c * 36.5 - (h * aspect(CRYSTAL)) / 2 + 14, top: 760 + r * 66 + (1 - p) * -30, width: h * aspect(CRYSTAL), height: h, opacity: p,
          filter: 'drop-shadow(0 4px 4px rgba(60,40,20,.25))' }} />
      })}
      <Particles kind="mist" count={40} seed={3} start={0} area={[100, 700, 980, 1500]} opacity={0.6} />
      <Lines cards={[
        { segs: [{ t: 'One of the most', cue: 'One' }, { t: 'copied perfumes', big: true, hl: HL.red, cue: 'copied', br: true }, { t: 'on earth…', cue: 'on', br: true }], size: 96 },
        { segs: [{ t: 'was only meant to exist in', cue: 'was' }, { t: '250 bottles.', big: true, hl: HL.num, cue: 'two', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={cCopied + 4} src="whoosh-air" volume={0.25} />
      <Sfx at={cTwo - 4} src="ticks" volume={0.35} dur={38} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. crystal, a birthday, EUR 3,000
function Crystal() {
  const frame = useCurrentFrame()
  const cCrystal = useCue('Crystal', 6)
  const cFiftieth = useCue('fiftieth', 86)
  const cThree = useCue('Three', 126)
  const d = useDrop(cCrystal + 6, 340, 12)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <Laurel cx={540} cy={1090} r={290} at={cFiftieth - 6} color="#c4a052" leaves={10} />
      <Plinth x={540} top={1330} w={440} h={240} name="1764 · 2014" nameSize={34} at={0} />
      {d.visible && <Bottle id={CRYSTAL} x={540} floor={1332} h={480} lift={d.lift} scaleY={d.scaleY} reflection={0} opacity={ramp(frame, cCrystal - 6, cCrystal + 2)} />}
      <DustBurst x={540} y={1100} start={cCrystal + 6} count={220} radius={300} />
      <PriceTag x={700} y={880} text="€3,000" at={cThree + 4} size={46} />
      <Lines cards={[
        { segs: [{ t: 'Crystal ones.', big: true, hl: HL.gold, cue: 'Crystal' }], size: 140 },
        { segs: [{ t: "Made for Baccarat's", cue: 'Made' }, { t: '250th birthday.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 110 },
        { segs: [{ t: '€3,000', big: true, hl: HL.num, cue: 'Three' }, { t: 'each.', cue: 'each' }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cCrystal + 6} src="glass-set-down" volume={0.5} />
      <Sfx at={cFiftieth} src="sparkle-chime" volume={0.25} />
      <Sfx at={cThree + 4} src="pop" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. 540 is a temperature
function Degrees() {
  const frame = useCurrentFrame()
  const cNumber = useCue('number', 18)
  const cTemp = useCue('temperature', 78)
  const cAt = useCue('At', 98)
  const cDeg = useCue('degrees', 130)
  const cGold = useCue('gold', 154)
  const cRed = useCue('red', 190)
  const swap = ramp(frame, cTemp - 10, cTemp + 6)
  // the label close-up: the bottle stands tall, the ring finds "540"
  const H = 980
  const W = H * aspect(EDP)
  const left = 540 - W / 2
  const top = 1650 - H
  return (
    <Stage from="neutral" to="warm" t={ramp(frame, cAt, cRed)}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 14}px)` : undefined }}>
        <Bottle id={EDP} x={540} floor={1650} h={H} reflection={0} />
        <FocusRing x={left + W * 0.38} y={top + H * 0.6} w={W * 0.5} h={H * 0.15} at={cNumber + 4} />
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          <Gauge cx={330} cy={1080} r={210} to={540} at={cAt} dur={Math.max(12, cDeg - cAt + 8)} label="furnace" />
          <div style={{ position: 'absolute', left: 640, top: 730, transform: `translateY(${(1 - ramp(frame, cTemp - 4, cTemp + 12, out3)) * 240}px) rotate(4deg)` }}>
            <PhoneMock w={330} video={`${CLIPS}/red-crystal-flame.mp4`} at={cTemp - 4} credit="@maisonfranciskurkdjian" />
          </div>
          <DustBurst x={330} y={1080} start={cGold} count={260} radius={320} />
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: "And that number isn't a", cue: 'And' }, { t: 'code.', big: true, hl: HL.num, cue: 'code' }], size: 140 },
        { segs: [{ t: "It's a", cue: "It's" }, { t: 'temperature.', big: true, hl: HL.twist, cue: 'temperature', br: true }], size: 130 },
        { segs: [{ t: 'At', cue: 'At' }, { t: '540°C,', big: true, hl: HL.num, cue: 'five' }, { t: 'gold turns crystal', cue: 'gold', br: true }, { t: 'red.', big: true, hl: HL.red, cue: 'red' }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cNumber + 4} src="tick" volume={0.4} />
      <Sfx at={cAt} src="riser-soft" volume={0.3} />
      <Sfx at={cRed} src="impact-deep" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. a gift: can you make more?
function Gift() {
  const frame = useCurrentFrame()
  const cGift = useCue('gift', 59)
  const cBeauty = useCue('beauty', 86)
  const cMore = useCue('more', 172)
  const open = cBeauty - 4
  const rise = ramp(frame, open + 6, open + 26, out3)
  return (
    <Stage from="warm">
      {/* "more": ghost copies line up beside the gift */}
      {[0, 1, 2, 3].map((i) => {
        const p = ramp(frame, cMore - 4 + i * 4, cMore + 8 + i * 4, out3)
        return <Bottle key={i} id={CRYSTAL} x={150 + i * 105} floor={1440} h={250} reflection={0} opacity={p * (0.85 - i * 0.12)} lift={(1 - p) * 60} blur={i * 0.6} />
      })}
      <Bottle id={CRYSTAL} x={720} floor={1420} h={380} lift={-150 + rise * 230} reflection={0} shadow={0} opacity={rise > 0 ? 1 : 0} />
      <GiftBox x={720} floor={1440} w={440} h={300} at={cGift} open={open} />
      <DustBurst x={720} y={1060} start={open + 20} count={160} radius={240} />
      <Lines cards={[
        { segs: [{ t: 'Then one bottle went, as a', cue: 'Then' }, { t: 'gift,', big: true, hl: HL.red, cue: 'gift', br: true }], size: 140 },
        { segs: [{ t: 'to the head of beauty at', cue: 'to' }, { t: 'Neiman Marcus.', big: true, hl: HL.num, cue: 'Neiman', br: true }], size: 104 },
        { segs: [{ t: 'Her question:', cue: 'Her' }, { t: 'can you make more?', big: true, hl: HL.twist, cue: 'can', br: true }], size: 86 },
      ]} />
      <Watermark />
      <Sfx at={cGift} src="glass-set-down" volume={0.3} />
      <Sfx at={open} src="card-swipe" volume={0.35} />
      <Sfx at={open + 20} src="shimmer" volume={0.25} />
      <Sfx at={cMore} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. his own square bottle, sold out
function Square() {
  const frame = useCurrentFrame()
  const cPoured = useCue('poured', 71)
  const cSquare = useCue('square', 102)
  const cFirst = useCue('first', 141)
  const cSix = useCue('six', 180)
  const cSold = useCue('sold', 214)
  const cMonth = useCue('month', 250, { nth: 2 })
  const swap = ramp(frame, cFirst - 10, cFirst + 6)
  const d = useDrop(cSquare + 4, 320, 12)
  const months = 6
  const barX = 120
  const barW = 840
  const marker = ramp(frame, cSold - 4, cSold + 26) * 0.7
  return (
    <Stage from="warm" to="neutral" t={swap * 0.4}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        <Plinth x={260} top={1240} w={260} h={220} at={0} />
        <Bottle id={CRYSTAL} x={260} floor={1242} h={320} reflection={0} opacity={ramp(frame, 0, 10)} />
        <Flow x1={300} y1={980} x2={760} y2={1060} at={cPoured} bow={-220} seed={5} color={RED} />
        {d.visible && <Bottle id={EDP} x={760} floor={1380} h={460} lift={d.lift} scaleY={d.scaleY} reflection={0.2} opacity={ramp(frame, cSquare - 8, cSquare)} />}
        <DustBurst x={760} y={1150} start={cSquare + 4} count={200} radius={280} />
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          <div style={{ position: 'absolute', left: 90, top: 1050, width: 900, height: 22, borderRadius: 6, background: 'linear-gradient(180deg, #d9c3a5, #b8996f)', boxShadow: '0 14px 20px -10px rgba(60,40,20,.4)' }} />
          {Array.from({ length: 9 }, (_, i) => {
            const goneAt = cSold + i * 2
            const g = ramp(frame, goneAt, goneAt + 8)
            return <Bottle key={i} id={i % 3 === 1 ? EXTRAIT : EDP} x={150 + i * 97} floor={1052} h={210} reflection={0} opacity={ramp(frame, cFirst - 6 + i, cFirst + 4 + i) * (1 - g)} lift={g * 140} blur={g * 6} />
          })}
          {/* the six-month plan vs. what happened */}
          {Array.from({ length: months }, (_, m) => {
            const lit = ramp(frame, cSix - 6 + m * 3, cSix + 4 + m * 3)
            return (
              <div key={m} style={{ position: 'absolute', left: barX + (m * barW) / months + 4, top: 1200, width: barW / months - 8, height: 54, borderRadius: 12,
                background: m === 0 ? '#fff' : `rgba(255,255,255,${0.35 + lit * 0.5})`, boxShadow: 'inset 0 0 0 2px rgba(143,133,122,.25)' }}>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 64, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 24, color: sand[500], opacity: lit }}>month {m + 1}</div>
              </div>
            )
          })}
          <div style={{ position: 'absolute', left: barX + 4, top: 1200, width: (barW / months - 8) * marker * (1 / 0.7) * 0.7, height: 54, borderRadius: 12, background: `linear-gradient(90deg, ${ember[300]}, ${RED})` }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1350, textAlign: 'center', opacity: ramp(frame, cMonth - 6, cMonth + 6) }}>
            <span style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 999, background: RED, color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 44, letterSpacing: '0.04em' }}>SOLD OUT</span>
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'So the perfumer, Francis Kurkdjian, poured it into his own', cue: 'So', size: 42 }, { t: 'square bottle.', big: true, hl: HL.gold, cue: 'square', br: true }], size: 120 },
        { segs: [{ t: 'The first batch was meant to last', cue: 'first' }, { t: 'six months.', big: true, hl: HL.num, cue: 'six', br: true }], size: 130 },
        { segs: [{ t: 'It sold out in', cue: 'sold' }, { t: 'under a month.', big: true, hl: HL.red, cue: 'under', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cPoured} src="whoosh-air" volume={0.25} />
      <Sfx at={cSquare + 4} src="glass-set-down" volume={0.5} />
      <Sfx at={cSix - 6} src="ticks" volume={0.3} dur={25} />
      <Sfx at={cMonth} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. then TikTok found it
function TikTok() {
  const frame = useCurrentFrame()
  const cTik = useCue('TikTok', 24)
  const s = ramp(frame, 0, 16, out3)
  return (
    <Stage from="neutral">
      <div style={{ position: 'absolute', left: 540 - 215, top: 640, transform: `translateY(${(1 - s) * 400}px) rotate(${(1 - s) * -8}deg)` }}>
        <PhoneMock w={430} video={`${CLIPS}/br-unbox-edp.mp4`} at={0} credit="@briannaancheta" />
      </div>
      <Lines cards={[{ segs: [{ t: 'Then', cue: 'Then' }, { t: 'TikTok found it.', big: true, hl: HL.twist, cue: 'TikTok', br: true }], size: 130 }]} />
      <Watermark />
      <Sfx at={cTik} src="card-swipe" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the way to smell rich: ~600M views
function Rich() {
  const frame = useCurrentFrame()
  const cWay = useCue('way', 24)
  const cRich = useCue('rich', 50)
  const cBy = useCue('By', 82)
  const cSix = useCue('six', 116)
  const out = ramp(frame, cBy - 8, cBy + 10)
  const phones = [
    { v: 'br-unbox-gift.mp4', c: '@jess.judith', x: 230, r: -8, at: 2 },
    { v: 'br-instore-extrait.mp4', c: '@itsfragrancedave', x: 540, r: 0, at: cWay },
    { v: 'br-collection-shelf.mp4', c: '@claracarral', x: 850, r: 8, at: cRich - 6 },
  ]
  const views = Math.round(588500000 * ramp(frame, cSix - 10, cSix + 34, out3))
  return (
    <Stage from="neutral" to="warm" t={out * 0.5}>
      {out < 1 && phones.map((p, i) => {
        const s = ramp(frame, p.at - 10, p.at + 4, out3)
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 150, top: 650, opacity: s * (1 - out), zIndex: i === 1 ? 2 : 1,
            transform: `translateY(${(1 - s) * 260 + out * 500}px) rotate(${p.r * (1 - out)}deg) scale(${(i === 1 ? 1.04 : 0.94) * (0.9 + 0.1 * s)})` }}>
            <PhoneMock w={300} video={`${CLIPS}/${p.v}`} at={p.at - 10} credit={p.c} />
          </div>
        )
      })}
      {out > 0 && (
        <div style={{ opacity: out }}>
          <Bottle id={EXTRAIT} x={540} floor={1480} h={340} reflection={0.2} lift={(1 - out) * 80} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 118, letterSpacing: '-0.05em', color: sand[900],
            fontVariantNumeric: 'tabular-nums', opacity: ramp(frame, cSix - 12, cSix - 4) }}>{fmt(views)}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 980, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 32, color: sand[600], opacity: ramp(frame, cSix + 20, cSix + 32) }}>
            TikTok views in 12 months · 2023
          </div>
          <DustBurst x={540} y={1260} start={cSix + 30} count={180} radius={260} />
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'It became the way to', cue: 'It' }, { t: 'smell rich.', big: true, hl: HL.gold, cue: 'smell', br: true }], size: 140 },
        { segs: [{ t: 'By one count, nearly', cue: 'By' }, { t: '600 million views', big: true, hl: HL.num, cue: 'six', br: true }, { t: 'in a single year.', cue: 'in', br: true }], size: 96 },
      ]} />
      <Watermark />
      <Sfx at={cWay} src="card-swipe" volume={0.3} />
      <Sfx at={cRich - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cSix - 10} src="counter-run" volume={0.3} dur={44} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. 54 twins; only one has more
function Twins({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cOwn = useCue('own', 42)
  const cFifty = useCue('fifty-four', 169)
  const cOnly = useCue('Only', 222)
  const a = ramp(frame, cFifty - 10, cFifty + 4)
  const b = ramp(frame, cOnly - 10, cOnly + 4)
  let ang = 0
  for (let f = 0; f < frame; f++) ang += interpolate(f, [0, cOwn, cOwn + 30, dur], [0.004, 0.006, 0.02, 0.016], clamp)
  const rank = data.ranking.slice(0, 3)
  return (
    <Stage from="warm">
      <div style={{ opacity: 1 - a, filter: a > 0 ? `blur(${a * 12}px)` : undefined }}>
        <Turntable ids={TWINS} cx={540} cy={1260} rx={400} ry={100} h={330} angle={ang} appear={cOwn - 6} />
        <Bottle id={EDP} x={540} floor={1300} h={500} reflection={0.18} opacity={ramp(frame, 0, 8)} />
      </div>
      {a > 0 && b < 1 && (
        <div style={{ opacity: a * (1 - b), filter: b > 0 ? `blur(${b * 10}px)` : undefined }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center' }}>
            <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 210, letterSpacing: '-0.06em', color: RED, fontVariantNumeric: 'tabular-nums' }}>{Math.round(data.twins * ramp(frame, cFifty - 6, cFifty + 16, out3))}</span>
            <span style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 44, color: sand[700], marginLeft: 16 }}>known twins</span>
          </div>
          <Img src={staticFile('screens/br-ui-dupes.png')} style={{ position: 'absolute', left: 120, top: 960, width: 840, borderRadius: 26, boxShadow: '0 30px 50px -28px rgba(60,40,20,.5)',
            opacity: ramp(frame, cFifty + 4, cFifty + 16, out3), transform: `translateY(${(1 - ramp(frame, cFifty + 4, cFifty + 16, out3)) * 50}px)` }} />
        </div>
      )}
      {b > 0 && (
        <div style={{ opacity: b }}>
          <RankBars at={cOnly} y={820} rowH={150} rows={rank.map((r) => ({ label: r.name, sub: r.brand, value: r.twins, hot: r.id === EDP, hidden: r.id !== EDP && r.twins > data.twins }))} />
          <div style={{ position: 'absolute', left: 90, right: 90, top: 1300, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[500], opacity: ramp(frame, cOnly + 24, cOnly + 36) }}>
            most known twins · {fmt(data.catalog_count)} perfumes in Scent Atlas
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'And everyone wanted', cue: 'And' }, { t: 'their own.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 140 },
        { segs: [{ t: `Out of ${fmt(data.catalog_count)} perfumes in our catalogue, it has`, cue: 'Out' }, { t: `${data.twins} known twins.`, big: true, hl: HL.red, cue: 'fifty-four', br: true }], size: 110 },
        { segs: [{ t: 'Only', cue: 'Only' }, { t: 'one perfume', big: true, hl: HL.gold, cue: 'one' }, { t: 'has more.', cue: 'has', nth: 2, br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cOwn} src="whoosh-air" volume={0.25} />
      <Sfx at={cFifty - 6} src="counter-run" volume={0.3} dur={22} />
      <Sfx at={cOnly} src="ticks" volume={0.3} dur={38} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. back into crystal: $28,000
function Circle() {
  const frame = useCurrentFrame()
  const cOrig = useCue('original', 14)
  const cTen = useCue('Ten', 40)
  const cCrystal = useCue('crystal', 92)
  const cFifty = useCue('Fifty-four', 115)
  const cTwenty = useCue('twenty-eight', 174)
  const yr = ramp(frame, cTen, cTen + 14)
  const red = ramp(frame, cCrystal - 4, cCrystal + 18)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <Plinth x={620} top={1320} w={420} h={240} at={0} />
      {/* the year engraved on the plinth rolls from 2014 to 2025 */}
      <div style={{ position: 'absolute', left: 410, width: 420, top: 1372, height: 50, overflow: 'hidden', textAlign: 'center', fontFamily: font.serif, fontSize: 36, letterSpacing: '0.24em', color: 'rgba(120,104,88,.8)' }}>
        <div style={{ transform: `translateY(${-yr * 50}px)` }}><div style={{ height: 50 }}>2014</div><div style={{ height: 50 }}>2025</div></div>
      </div>
      <Bottle id={CRYSTAL} x={620} floor={1322} h={470} reflection={0} tint={RED} tintAmount={red * 0.7} tintBlend="multiply" opacity={ramp(frame, cOrig - 8, cOrig + 2)} />
      <DustBurst x={620} y={1090} start={cCrystal + 6} count={260} radius={320} />
      <div style={{ position: 'absolute', left: 70, top: 760, opacity: ramp(frame, cCrystal - 6, cCrystal + 8, out3), transform: `translateY(${(1 - ramp(frame, cCrystal - 6, cCrystal + 8, out3)) * 200}px) rotate(-5deg)` }}>
        <PhoneMock w={260} video={`${CLIPS}/red-flacons-desk.mp4`} at={cCrystal - 6} credit="@maisonfranciskurkdjian" />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 690, opacity: ramp(frame, cFifty - 4, cFifty + 8, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 40,
          color: sand[900], fontVariantNumeric: 'tabular-nums' }}>54 a year</span>
      </div>
      <PriceTag x={800} y={830} text="$28,000" at={cTwenty} size={48} rot={6} />
      <Lines cards={[
        { segs: [{ t: 'And the', cue: 'And' }, { t: 'original?', big: true, hl: HL.gold, cue: 'original' }], size: 140 },
        { segs: [{ t: 'Ten years later, it went back into', cue: 'Ten' }, { t: 'crystal.', big: true, hl: HL.red, cue: 'crystal', br: true }], size: 140 },
        { segs: [{ t: '54 bottles a year…', cue: 'Fifty-four' }, { t: '$28,000 each.', big: true, hl: HL.num, cue: 'twenty-eight', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cTen} src="tick" volume={0.35} />
      <Sfx at={cCrystal + 6} src="shimmer" volume={0.3} />
      <Sfx at={cTwenty} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. the app: smells like, ranked
function App() {
  const frame = useCurrentFrame()
  const cOpen = useCue('Open', 68)
  const cSmells = useCue('smells', 122, { nth: 2 })
  const cRanked = useCue('ranked', 148)
  const ph = ramp(frame, 0, 18, out3)
  const card = (at: number) => ramp(frame, at - 10, at + 4, out3)
  return (
    <Stage from="warm">
      <div style={{ position: 'absolute', left: 70, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * -6}deg)`, opacity: ph }}>
        <PhoneMock w={450} screen="screens/br-perfume.jpg" stops={[[0, 0], [cSmells - 14, 0], [cSmells + 12, 2770]]} />
      </div>
      <Img src={staticFile('screens/br-ui-head.png')} style={{ position: 'absolute', left: 560, top: 720, width: 470, borderRadius: 20, boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)',
        opacity: card(cOpen + 4), transform: `translateX(${(1 - card(cOpen + 4)) * 60}px)` }} />
      <Img src={staticFile('screens/br-ui-smells.png')} style={{ position: 'absolute', left: 560, top: 980, width: 470, borderRadius: 20, boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)',
        opacity: card(cRanked), transform: `translateX(${(1 - card(cRanked)) * 60}px)` }} />
      <Lines cards={[
        { segs: [{ t: 'Curious which twin', cue: 'Curious' }, { t: 'smells closest?', big: true, hl: HL.red, cue: 'smells', br: true }], size: 120 },
        { segs: [{ t: 'Open it in Scent Atlas, and see what smells like it,', cue: 'Open' }, { t: 'ranked.', big: true, hl: HL.gold, cue: 'ranked', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cOpen + 4} src="tick" volume={0.4} />
      <Sfx at={cRanked} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the ask
function Cta() {
  const cWord = useCue('word', 14)
  const cLink = useCue('link', 64)
  const cFollow = useCue('follow', 88)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Rouge" at={cWord} post={cLink - 8} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Comment the word', cue: 'Comment' }, { t: '“Rouge”', big: true, hl: HL.red, cue: 'Rouge', br: true }, { t: "and we'll send you the link.", cue: 'and', br: true }], size: 140 },
        { segs: [{ t: 'And follow for the', cue: 'follow' }, { t: 'next one.', big: true, hl: HL.twist, cue: 'next', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cLink - 8} src="pop" volume={0.35} />
      <Sfx at={cFollow + 6} src="tick" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ end card
function End() {
  const frame = useCurrentFrame()
  const w = ramp(frame, 32, 48, out3)
  return (
    <Stage from="warm">
      <DustLogo cx={540} cy={820} size={330} start={0} dur={40} />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 1040, opacity: w, transform: `translateY(${(1 - w) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Wordmark size={76} />
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Comment “Rouge” for the link</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 170, Comp: Hook, vo: script.hook },
  { id: 'crystal', dur: 170, Comp: Crystal, enter: 'blur', vo: script.crystal },
  { id: 'degrees', dur: 200, Comp: Degrees, enter: 'blur', vo: script.degrees },
  { id: 'gift', dur: 180, Comp: Gift, enter: 'blur', vo: script.gift },
  { id: 'square', dur: 260, Comp: Square, enter: 'blur', vo: script.square },
  { id: 'tiktok', dur: 55, Comp: TikTok, enter: 'blur', enterDur: 10, vo: script.tiktok },
  { id: 'rich', dur: 190, Comp: Rich, enter: 'blur', vo: script.rich },
  { id: 'twins', dur: 270, Comp: Twins, enter: 'blur', vo: script.twins },
  { id: 'circle', dur: 230, Comp: Circle, enter: 'blur', vo: script.circle },
  { id: 'app', dur: 170, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
