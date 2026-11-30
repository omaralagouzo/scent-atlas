// "Velixir: the scent route, reversed" (v2). Voice first (script.ts), every reveal lands on its word.
// Owner rules (skill 0b): positive, no deity / myth names, no text-only scenes, real products, real bridges, our
// signature in our colours, no source lines (creator handles only), and the app + a comment CTA at the end.
// Arc: the world sailed to Indonesia for scent (Manhattan for Run, nutmeg, patchouli) -> the bottles were signed
// elsewhere -> two brothers in Jakarta start Velixir -> launch day -> 200k bottles, 172 stores -> creators worldwide
// -> the route runs the other way -> put yours on your display wall, add friends -> comment "Velixir".
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { CountryMap } from '../../engine/components/map'
import { Plinth, Queue } from '../../engine/components/props'
import { CommentBox, Droplets, FlipDate, Flow, FollowButton, MiniStacks, PhoneMock, Treaty, Turntable } from '../../engine/components/showcase'
import { Bottle, Particles, Stage, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { gold: '#f2d6a8', nutmeg: '#e9c9a0', twist: ember[200], num: '#e6dccd', leaf: '#d3e6c6' }

// the real bottles: Velixir's jewel-cut range, and Paris-signed designer bottles for contrast
const VX = [127589, 127600, 127592, 127606, 127608, 127598, 127596, 127593, 127605, 127609, 127599, 127607, 127603, 127604, 127601]
const HERO = 127589 // the bestseller
const PARIS = [84224, 43871, 51016, 81642]
const RUN: [number, number] = [-5.55, 129.69]
const JAKARTA: [number, number] = [-6.2, 106.85]
const MANHATTAN: [number, number] = [40.71, -74.0]
const LISBON: [number, number] = [38.72, -9.14]
const AMSTERDAM: [number, number] = [52.37, 4.9]
const LONDON: [number, number] = [51.5, -0.13]

// ------------------------------------------------------------------------------------------------ 1. Manhattan for an island
function Hook() {
  const cGave = useCue('gave', 63)
  const cMan = useCue('Manhattan', 72)
  const cIsland = useCue('island', 136)
  const cIndo = useCue('Indonesia', 150)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ position: 'absolute', left: 0, top: 470 }}>
        <LightGlobe width={1080} height={1080}
          views={[{ at: 0, lat: 28, lon: -60, dist: 4.4 }, { at: cMan + 6, lat: 22, lon: -40, dist: 4.6 }, { at: cIndo + 8, lat: -2, lon: 125, dist: 3.6 }]}
          pins={[{ lat: MANHATTAN[0], lon: MANHATTAN[1], at: 6, label: 'Manhattan', dim: cMan + 10, big: true }, { lat: RUN[0], lon: RUN[1], at: cIsland, label: 'Run · Banda Islands', big: true }]}
          routes={[{ from: MANHATTAN, to: RUN, at: cMan + 8, dur: cIndo - cMan, lift: 0.5 }]} />
      </div>
      <Treaty x={600} y={1290} w={400} at={cGave - 20} seal={cGave + 4} title="Treaty of Breda" year="1667" rot={4} />
      <Lines cards={[
        { segs: [{ t: 'In 1667, the Dutch gave up', cue: 'In' }, { t: 'Manhattan…', big: true, hl: HL.twist, cue: 'Manhattan', br: true }], size: 140 },
        { segs: [{ t: 'to keep one tiny island in', cue: 'to' }, { t: 'Indonesia.', big: true, hl: HL.gold, cue: 'Indonesia', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cGave + 4} src="stamp-thud" volume={0.45} />
      <Sfx at={cMan + 8} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. nutmeg
function Nutmeg() {
  const frame = useCurrentFrame()
  const cNut = useCue('Nutmeg', 62)
  const cSailed = useCue('sailed', 138)
  const big = ramp(frame, cNut - 8, cNut + 6, out3)
  const shrink = ramp(frame, cSailed - 30, cSailed - 6)
  // nutmeg: big hero, then it shrinks onto the Banda pin of the map
  const nx = 700 + (930 - 700) * shrink
  const ny = 1180 + (1028 - 1180) * shrink
  const nh = 460 * big * (1 - shrink * 0.8)
  return (
    <Stage from="warm">
      <CountryMap id="360" x={40} y={760} w={1000} h={460} drawAt={2}
        pins={[{ lat: RUN[0], lon: RUN[1], at: 10, label: 'Banda Islands', side: 'top' }]} />
      {/* the ships come in: Lisbon, Amsterdam, London */}
      <Flow x1={-60} y1={820} x2={930} y2={1010} at={cSailed - 10} bow={-260} seed={1} />
      <Flow x1={-60} y1={1050} x2={930} y2={1010} at={cSailed - 4} bow={-120} seed={2} />
      <Flow x1={-60} y1={1300} x2={930} y2={1010} at={cSailed + 2} bow={40} seed={3} />
      {[['from Lisbon', 790], ['from Amsterdam', 1020], ['from London', 1270]].map(([t, yy], i) => (
        <div key={t} style={{ position: 'absolute', left: 40, top: Number(yy) - 70, opacity: ramp(frame, cSailed - 6 + i * 6, cSailed + 6 + i * 6), fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600],
          padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,.85)' }}>{t}</div>
      ))}
      {nh > 2 && (
        <div style={{ position: 'absolute', left: nx - nh * 0.6, top: ny - nh, width: nh * 1.19, height: nh, filter: 'drop-shadow(0 30px 30px rgba(60,40,20,.35))' }}>
          <Img src={staticFile('img/cut/nutmeg.png')} style={{ width: '100%', height: '100%' }} />
        </div>
      )}
      <Particles kind="vanilla" count={50} seed={7} start={cNut - 4} area={[300, 700, 1080, 1300]} />
      <Lines cards={[
        { segs: [{ t: 'Because of what grew there.', cue: 'Because' }, { t: 'Nutmeg.', big: true, hl: HL.nutmeg, cue: 'Nutmeg', br: true }], size: 170 },
        { segs: [{ t: 'For centuries, the world sailed to Indonesia for its', cue: 'For' }, { t: 'scents.', big: true, hl: HL.twist, cue: 'scents', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cNut} src="glass-set-down" volume={0.35} />
      <Sfx at={cSailed} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. patchouli
function Patchouli() {
  const frame = useCurrentFrame()
  const cNinety = useCue('ninety', 56)
  const leaf = ramp(frame, 0, 20, out3)
  const sway = Math.sin(frame * 0.05) * 3
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <div style={{ position: 'absolute', left: 60, top: 760, width: 460, height: 450, opacity: leaf, transform: `translateY(${(1 - leaf) * 60}px) rotate(${sway - 6}deg)`,
        filter: 'drop-shadow(0 30px 30px rgba(40,70,30,.25))' }}>
        <Img src={staticFile('img/cut/patchouli.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      <Droplets n={10} fill={9} at={cNinety} x={530} y={760} cols={5} size={110} gapX={92} gapY={170} />
      <Flow x1={360} y1={980} x2={560} y2={830} at={cNinety - 6} bow={-80} count={20} color="#b07a2e" line={false} seed={9} />
      <Lines cards={[
        { segs: [{ t: 'It still', cue: 'It' }, { t: 'does.', big: true, cue: 'does' }], size: 160 },
        { segs: [{ t: 'Around', cue: 'Around' }, { t: '90%', big: true, hl: HL.num, cue: 'ninety' }, { t: "of the world's patchouli oil comes from Indonesia.", cue: 'of', br: true }], size: 180 },
      ]} />
      <Watermark />
      <Sfx at={cNinety} src="ticks" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. signed elsewhere -> Velixir
function Signed() {
  const frame = useCurrentFrame()
  const cSigned = useCue('signed', 46)
  const cUntil = useCue('Until', 84)
  const cJak = useCue('Jakarta', 114)
  const cVx = useCue('Velixir', 146)
  const turn = ramp(frame, cUntil - 4, cUntil + 14)
  const d = useDrop(cVx + 2, 320, 10)
  return (
    <Stage from="neutral" to="warm" t={turn * 0.7}>
      {/* source: Indonesian raw materials */}
      <div style={{ position: 'absolute', left: 70, top: 900, width: 230, height: 230, opacity: ramp(frame, 0, 14) * (1 - turn * 0.4) }}>
        <Img src={staticFile('img/cut/patchouli.png')} style={{ position: 'absolute', left: 0, top: 0, width: 170, height: 166 }} />
        <Img src={staticFile('img/cut/nutmeg.png')} style={{ position: 'absolute', left: 80, top: 90, width: 150, height: 126, filter: 'drop-shadow(0 12px 12px rgba(60,40,20,.3))' }} />
      </div>
      <div style={{ position: 'absolute', left: 90, top: 1150, fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[800], opacity: ramp(frame, 6, 18) }}>Indonesia</div>
      {/* to Paris */}
      <Flow x1={300} y1={1000} x2={800} y2={1100} at={6} end={cUntil} bow={-220} seed={11} color={sand[500]} />
      <div style={{ opacity: 1 - turn * 0.75, filter: turn > 0 ? `blur(${turn * 6}px)` : undefined, transform: `translateX(${turn * 60}px) scale(${1 - turn * 0.15})`, transformOrigin: '820px 1300px' }}>
        <Plinth x={820} top={1260} w={360} h={200} name="Paris" nameSize={34} at={2} />
        {PARIS.map((id, i) => <Bottle key={id} id={id} x={700 + i * 80} floor={1262} h={250 + (i % 2) * 30} reflection={0} opacity={ramp(frame, 4 + i * 3, 16 + i * 3)} />)}
      </div>
      {/* the new route: to Jakarta */}
      <Flow x1={300} y1={1000} x2={520} y2={1230} at={cUntil + 4} bow={-160} seed={12} />
      {frame > cJak - 8 && <div style={{ position: 'absolute', left: 380, top: 1290, width: 280, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[900], opacity: ramp(frame, cJak - 8, cJak + 4) }}>Jakarta</div>}
      {d.visible && <Bottle id={HERO} x={520} floor={1262} h={420} lift={d.lift} scaleY={d.scaleY} opacity={ramp(frame, cVx - 6, cVx)} reflection={0.2} />}
      <DustBurst x={520} y={1050} start={cVx + 2} count={240} radius={300} />
      <Lines cards={[
        { segs: [{ t: 'But the bottles were always', cue: 'But' }, { t: 'signed somewhere else.', big: true, hl: HL.num, cue: 'signed', br: true }], size: 84 },
        { segs: [{ t: 'Until two brothers in Jakarta started', cue: 'Until' }, { t: 'Velixir.', big: true, hl: HL.gold, cue: 'Velixir', br: true }], size: 160 },
      ]} />
      <Watermark />
      <Sfx at={cVx + 2} src="glass-set-down" volume={0.5} />
      <Sfx at={cVx + 2} src="shimmer" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. the mission: one bottle, a spectrum
function Mission({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cSpec = useCue('spectrum', 170)
  // integrate the speed so the turn never jumps
  let ang = 0
  for (let f = 0; f < frame; f++) ang += interpolate(f, [0, cSpec - 10, cSpec + 20, dur], [0.006, 0.009, 0.03, 0.02], clamp)
  return (
    <Stage from="warm">
      <Turntable ids={VX} cx={540} cy={1180} rx={390} ry={110} h={400} angle={ang} appear={2} />
      <DustBurst x={540} y={1000} start={cSpec} count={200} radius={380} />
      <Lines cards={[
        { segs: [{ t: 'Their mission: bring Indonesian perfume to the', cue: 'Their', size: 42 }, { t: 'world stage,', big: true, hl: HL.twist, cue: 'world', br: true }], size: 130 },
        { segs: [{ t: 'in one faceted bottle, and a whole', cue: 'one' }, { t: 'spectrum of colours.', big: true, hl: HL.gold, cue: 'spectrum', br: true }], size: 88 },
      ]} />
      <Watermark />
      <Sfx at={cSpec} src="sparkle-chime" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. launch day
function Launch() {
  const cLaunch = useCue('launch', 24)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <FlipDate x={340} y={720} at={cLaunch - 6} from={['29', 'APR']} to={['30', 'APR']} city="Jakarta, 2026" />
      <Lines cards={[{ segs: [{ t: 'Then came', cue: 'Then' }, { t: 'launch day.', big: true, hl: HL.twist, cue: 'launch' }], size: 140 }]} />
      <Watermark />
      <Sfx at={cLaunch} src="card-swipe" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the queue, one each, sold out
function QueueScene() {
  const frame = useCurrentFrame()
  const cOne = useCue('One', 80)
  const cBest = useCue('bestseller', 112)
  const cSold = useCue('sold', 140)
  const a = ramp(frame, cOne - 8, cOne + 4) // queue -> one bottle
  const b = ramp(frame, cBest - 8, cBest + 4) // one bottle -> shelf selling out
  const shelf = VX.slice(0, 10)
  return (
    <Stage from="neutral">
      <div style={{ opacity: 1 - a, filter: a > 0 ? `blur(${a * 12}px)` : undefined }}><Queue at={0} count={13} floor={1330} /></div>
      {a > 0 && b < 1 && (
        <div style={{ opacity: a * (1 - b), filter: b > 0 ? `blur(${b * 10}px)` : undefined }}>
          <Bottle id={HERO} x={540} floor={1330} h={540} reflection={0.22} lift={(1 - out3(a)) * 120} />
          <div style={{ position: 'absolute', left: 640, top: 900, transform: `rotate(${8 + Math.sin(frame * 0.2) * 4}deg)`, transformOrigin: '0 0', opacity: a }}>
            <svg width={4} height={70} style={{ position: 'absolute', left: 30, top: -70 }}><line x1="2" y1="0" x2="2" y2="70" stroke={sand[400]} strokeWidth="2" /></svg>
            <div style={{ padding: '16px 26px', borderRadius: 10, background: '#fffdf8', boxShadow: '0 16px 26px -16px rgba(60,40,20,.45)', fontFamily: font.sans, fontWeight: 650, fontSize: 34, color: sand[900], whiteSpace: 'nowrap' }}>1 per person</div>
          </div>
        </div>
      )}
      {b > 0 && (
        <div style={{ opacity: b }}>
          <div style={{ position: 'absolute', left: 90, top: 1150, width: 900, height: 22, borderRadius: 6, background: 'linear-gradient(180deg, #d9c3a5, #b8996f)', boxShadow: '0 14px 20px -10px rgba(60,40,20,.4)' }} />
          {shelf.map((id, i) => {
            const goneAt = cSold - 4 + i * 2.2
            const g = ramp(frame, goneAt, goneAt + 8)
            return <Bottle key={id} id={id} x={140 + i * 88} floor={1152} h={240} reflection={0} opacity={1 - g} lift={g * 140} blur={g * 6} />
          })}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', opacity: ramp(frame, cSold + 20, cSold + 30) }}>
            <span style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 44, letterSpacing: '0.04em' }}>SOLD OUT</span>
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'People queued before the', cue: 'People' }, { t: 'mall even opened.', big: true, hl: HL.num, cue: 'mall', br: true }], size: 96 },
        { segs: [{ t: 'One bottle each.', big: true, hl: HL.twist, cue: 'One' }], size: 120 },
        { segs: [{ t: 'Their bestseller nearly', cue: 'Their' }, { t: 'sold out in minutes.', big: true, hl: HL.gold, cue: 'sold', br: true }], size: 94 },
      ]} />
      <Watermark />
      <Sfx at={cOne} src="glass-set-down" volume={0.45} />
      <Sfx at={cSold + 20} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. 200k bottles, 172 stores
function Sold() {
  const frame = useCurrentFrame()
  const cTwo = useCue('two', 34)
  const cThrough = useCue('through', 120)
  const cStores = useCue('stores', 160)
  const swap = ramp(frame, cThrough - 10, cThrough + 6)
  const count = Math.round(200000 * ramp(frame, cTwo - 4, cTwo + 40, out3))
  const months = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  return (
    <Stage from="neutral" to="warm" t={0.35}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        <MiniStacks ids={VX} heights={[2, 3, 3, 4, 5, 5, 6, 7, 8]} at={cTwo - 6} x={130} floor={1420} gap={102} bh={96} labels={months.map((m) => `month ${m}`)} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 120, letterSpacing: '-0.05em', color: sand[900], fontVariantNumeric: 'tabular-nums',
          opacity: ramp(frame, cTwo - 6, cTwo + 4) }}>{count.toLocaleString('en-US')}+</div>
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          <CountryMap id="360" x={40} y={640} w={1000} h={440} drawAt={cThrough - 8}
            pins={[{ lat: JAKARTA[0], lon: JAKARTA[1], at: cThrough, label: 'Jakarta', side: 'left' }]}
            swarm={{ from: 0, at: cStores - 10, n: 172, grid: [178, 1180, 24, 30], dur: 36 }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 34, color: sand[700], opacity: ramp(frame, cStores + 20, cStores + 32) }}>172 stores across Indonesia</div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'They say over', cue: 'They' }, { t: '200,000 bottles', big: true, hl: HL.num, cue: 'two', br: true }, { t: 'sold in nine months,', cue: 'sold', br: true }], size: 112 },
        { segs: [{ t: 'through', cue: 'through' }, { t: '172 stores', big: true, hl: HL.twist, cue: 'seventy-two', br: true }, { t: 'across Indonesia.', cue: 'across', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cTwo} src="counter-run" volume={0.3} />
      <Sfx at={cStores} src="ticks" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. bridge
function Bridge({ dur }: { dur: number }) {
  const cJak = useCue('Jakarta', 48)
  return (
    <Stage from="warm">
      <div style={{ position: 'absolute', left: 0, top: 470 }}>
        <LightGlobe width={1080} height={1080} views={[{ at: 0, lat: -6, lon: 107, dist: 2.3 }, { at: dur, lat: 5, lon: 80, dist: 3.9 }]}
          pins={[{ lat: JAKARTA[0], lon: JAKARTA[1], at: 2, label: 'Jakarta', big: true }]}
          routes={[{ from: JAKARTA, to: [1.35, 103.82], at: cJak - 6, dur: 20 }, { from: JAKARTA, to: [3.14, 101.69], at: cJak - 2, dur: 22 }]} />
      </div>
      <Lines cards={[{ segs: [{ t: "But the queue didn't stay in", cue: 'But' }, { t: 'Jakarta.', big: true, hl: HL.twist, cue: 'Jakarta', br: true }], size: 160 }]} />
      <Watermark />
      <Sfx at={cJak} src="whoosh-air" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. creators, the world
function World() {
  const frame = useCurrentFrame()
  const cCre = useCue('Creators', 4)
  const cUnbox = useCue('unboxing', 56)
  const cToday = useCue('Today', 88)
  const cTen = useCue('ten', 140)
  const out = ramp(frame, cToday - 8, cToday + 10)
  const phones = [
    { v: 'clips/velixir/ecco-open.mp4', c: '@eccolognes0', x: 170, r: -10, at: cCre },
    { v: 'clips/velixir/toga-unbox.mp4', c: '@fragrantoga', x: 410, r: -3, at: cCre + 8 },
    { v: 'clips/velixir/fragsonly-us.mp4', c: '@fragsonly', x: 660, r: 4, at: cUnbox - 6 },
    { v: 'clips/velixir/ecco-spray.mp4', c: '@eccolognes0', x: 900, r: 11, at: cUnbox + 2 },
  ]
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      {out > 0 && (
        <div style={{ position: 'absolute', left: 0, top: 520, opacity: out }}>
          <LightGlobe width={1080} height={1000} views={[{ at: cToday - 8, lat: 10, lon: 100, dist: 3.9 }, { at: cTen + 30, lat: 25, lon: 30, dist: 4.4 }]}
            pins={[{ lat: JAKARTA[0], lon: JAKARTA[1], at: cToday - 4, label: 'Jakarta', big: true }, { lat: LONDON[0], lon: LONDON[1], at: cToday + 24, label: 'UK' },
              { lat: 40.71, lon: -74, at: cToday + 34, label: 'US' }]}
            routes={[{ from: JAKARTA, to: LONDON, at: cToday, dur: 28 }, { from: JAKARTA, to: [40.71, -74], at: cToday + 8, dur: 30, lift: 0.4 }, { from: JAKARTA, to: [1.35, 103.82], at: cToday - 4, dur: 14 }]} />
          <div style={{ position: 'absolute', right: 70, top: 840, padding: '20px 30px', borderRadius: 24, background: '#fff', boxShadow: '0 24px 40px -24px rgba(60,40,20,.45)', opacity: ramp(frame, cTen - 4, cTen + 8, out3),
            transform: `scale(${0.8 + 0.2 * ramp(frame, cTen - 4, cTen + 8, out3)})` }}>
            <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 64, color: ember[600], letterSpacing: '-0.04em' }}>10+</span>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], marginLeft: 10 }}>countries</span>
          </div>
        </div>
      )}
      {out < 1 && phones.map((p, i) => {
        const s = ramp(frame, p.at - 10, p.at + 4, out3)
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 150, top: 640, transform: `translateY(${(1 - s) * 260 + out * 500}px) rotate(${p.r * (1 - out)}deg) scale(${0.9 + 0.1 * s})`, opacity: s * (1 - out), zIndex: i }}>
            <PhoneMock w={300} video={p.v} at={p.at - 10} credit={p.c} />
          </div>
        )
      })}
      <Lines cards={[
        { segs: [{ t: 'Creators around the world started', cue: 'Creators' }, { t: 'unboxing them.', big: true, hl: HL.num, cue: 'unboxing', br: true }], size: 116 },
        { segs: [{ t: 'Today, the brand reaches more than', cue: 'Today' }, { t: '10 countries.', big: true, hl: HL.twist, cue: 'ten', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cCre} src="card-swipe" volume={0.3} />
      <Sfx at={cUnbox - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cTen} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the route, reversed
function Reversed() {
  const cNut = useCue('nutmeg', 80)
  const cIndo = useCue("Indonesia's", 105)
  const cBack = useCue('back', 156)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <div style={{ position: 'absolute', left: 0, top: 480 }}>
        <LightGlobe width={1080} height={1060} views={[{ at: 0, lat: 22, lon: 55, dist: 4.1 }, { at: cBack + 20, lat: 15, lon: 70, dist: 4.3 }]}
          pins={[{ lat: RUN[0], lon: RUN[1], at: 2 }, { lat: JAKARTA[0], lon: JAKARTA[1], at: cIndo - 6, big: true, label: 'Indonesia' }]}
          routes={[
            { from: LISBON, to: RUN, at: 2, dur: 26, out: cIndo - 10 }, { from: AMSTERDAM, to: RUN, at: 8, dur: 26, out: cIndo - 8 }, { from: LONDON, to: RUN, at: 14, dur: 26, out: cIndo - 6 },
            { from: JAKARTA, to: LONDON, at: cIndo + 4, dur: 30 }, { from: JAKARTA, to: AMSTERDAM, at: cIndo + 10, dur: 30 }, { from: JAKARTA, to: LISBON, at: cIndo + 16, dur: 30 },
            { from: JAKARTA, to: [40.71, -74], at: cIndo + 22, dur: 34, lift: 0.45 },
          ]} />
      </div>
      <DustBurst x={760} y={1080} start={cBack - 4} count={320} radius={420} />
      <Lines cards={[
        { segs: [{ t: 'Three and a half centuries after the world sailed in for', cue: 'Three', size: 42 }, { t: 'nutmeg,', big: true, hl: HL.nutmeg, cue: 'nutmeg', br: true }], size: 130 },
        { segs: [{ t: "Indonesia's scent is", cue: "Indonesia's" }, { t: 'sailing back out.', big: true, hl: HL.twist, cue: 'sailing', br: true }], size: 104 },
      ]} />
      <Watermark />
      <Sfx at={cIndo + 4} src="riser-soft" volume={0.3} />
      <Sfx at={cBack} src="impact-deep" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the app: your display wall + friends
function App() {
  const frame = useCurrentFrame()
  const cDisplay = useCue('display', 54)
  const cAdd = useCue('add', 96)
  const cCompare = useCue('compare', 124)
  const ph = ramp(frame, 0, 18, out3)
  const card = (at: number) => ramp(frame, at - 10, at + 4, out3)
  return (
    <Stage from="warm">
      <div style={{ position: 'absolute', left: 300, top: 560, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * -6}deg)`, opacity: ph }}>
        <PhoneMock w={500} screen="screens/vx-wall.jpg" stops={[[0, 0], [cDisplay - 10, 0], [cDisplay + 14, 145]]} />
      </div>
      {/* real pieces of the app, floating beside the phone */}
      <Img src={staticFile('screens/vx-ui-wallhead.png')} style={{ position: 'absolute', left: 30, top: 1290, width: 640, borderRadius: 20, boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)',
        opacity: card(cDisplay + 6), transform: `translateY(${(1 - card(cDisplay + 6)) * 40}px)` }} />
      <Img src={staticFile('screens/vx-ui-findpeople.png')} style={{ position: 'absolute', left: 40, top: 760, width: 300, borderRadius: 20, boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)',
        opacity: card(cAdd), transform: `translateX(${(1 - card(cAdd)) * -60}px) scale(${interpolate(frame, [cAdd + 8, cAdd + 12, cAdd + 18], [1, 0.92, 1], clamp)})` }} />
      <Img src={staticFile('screens/vx-ui-friendrow.png')} style={{ position: 'absolute', left: 30, top: 900, width: 620, borderRadius: 24, boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)',
        opacity: card(cAdd + 16), transform: `translateX(${(1 - card(cAdd + 16)) * -60}px)` }} />
      <Turntable ids={[127606, 127598, 127592]} cx={880} cy={1500} rx={90} ry={22} h={150} angle={frame * 0.02} appear={cCompare - 8} />
      <Lines cards={[
        { segs: [{ t: 'Own a Velixir? Put it on your', cue: 'Own' }, { t: 'display wall', big: true, hl: HL.twist, cue: 'display', br: true }, { t: 'in Scent Atlas,', cue: 'in', br: true }], size: 120 },
        { segs: [{ t: 'add your friends, and', cue: 'add' }, { t: 'compare shelves.', big: true, hl: HL.gold, cue: 'compare', br: true }], size: 104 },
      ]} />
      <Watermark />
      <Sfx at={cAdd + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 13. the ask
function Cta() {
  const cWord = useCue('word', 14)
  const cLink = useCue('link', 70)
  const cFollow = useCue('follow', 96)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Velixir" at={cWord} post={cLink - 8} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Comment the word', cue: 'Comment' }, { t: '“Velixir”', big: true, hl: HL.gold, cue: 'Velixir', br: true }, { t: "and we'll send you the link.", cue: 'and', br: true }], size: 140 },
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Comment “Velixir” for the link</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 150, Comp: Hook, vo: script.hook },
  { id: 'nutmeg', dur: 170, Comp: Nutmeg, enter: 'blur', vo: script.nutmeg },
  { id: 'patchouli', dur: 140, Comp: Patchouli, enter: 'blur', vo: script.patchouli },
  { id: 'signed', dur: 160, Comp: Signed, enter: 'blur', vo: script.signed },
  { id: 'mission', dur: 190, Comp: Mission, enter: 'blur', vo: script.mission },
  { id: 'launch', dur: 50, Comp: Launch, enter: 'blur', enterDur: 10, vo: script.launch },
  { id: 'queue', dur: 170, Comp: QueueScene, enter: 'blur', vo: script.queue },
  { id: 'sold', dur: 200, Comp: Sold, enter: 'blur', vo: script.sold },
  { id: 'bridge', dur: 70, Comp: Bridge, enter: 'blur', enterDur: 10, vo: script.bridge },
  { id: 'world', dur: 160, Comp: World, enter: 'blur', vo: script.world },
  { id: 'reversed', dur: 170, Comp: Reversed, enter: 'blur', vo: script.reversed },
  { id: 'app', dur: 150, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
