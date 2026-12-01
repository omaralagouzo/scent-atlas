// "The most-copied perfume on earth" (NUMBERS-07). Voice first (script.ts); every reveal lands on its word.
// Modern story arc (rules 11-12): the bottle and "82" from frame 0, then peaks every few seconds: the answer to the
// Baccarat video's cliffhanger (the frosted #1 sharpens into Aventus) -> 43 houses on the globe -> 2010, pineapple and
// smoke -> batch hunting -> over a third of Creed's sales, a reported EUR 3.5bn -> the twin with more ratings ->
// a MID-VIDEO comment prompt (original or twin?) with an instant rehook -> a twin every year since 2013 -> payoff ->
// the app's twins list -> a topic CTA (the twin you think smells closest).
// Counting sounds run exactly as long as their animation (Sfx `dur`, owner 2026-12-01).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/most-copied.json'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { Plinth } from '../../engine/components/props'
import { CommentBox, Donut, FollowButton, MiniStacks, PhoneMock, PriceTag, RankBars, Turntable } from '../../engine/components/showcase'
import { Bottle, Particles, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { silver: '#dfe3e6', gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], smoke: '#d9d4cc' }
const fmt = (n: number) => n.toLocaleString('en-US')

const AV = 9828
const CDN = 34696
const TWINS = [34696, 68271, 50122, 72842, 40405, 27352, 45687, 41963] // real Aventus twins (perfume_dupes)
const CLIPS = 'clips/most-copied'
const PARIS: [number, number] = [48.86, 2.35]
const COUNTRY: Record<string, [number, number]> = {
  UAE: [25.2, 55.27], UK: [51.5, -0.13], Spain: [40.42, -3.7], Brazil: [-23.55, -46.63], USA: [40.71, -74], Pakistan: [24.86, 67.0],
  France: [43.3, 5.37], Italy: [45.46, 9.19], Poland: [52.23, 21.01], 'Arabia saudi': [24.71, 46.68], India: [19.08, 72.88],
}

// ------------------------------------------------------------------------------------------------ 1. hook: 82 perfumes, one bottle
function Hook() {
  const frame = useCurrentFrame()
  const c82 = useCue('Eighty-two', 10)
  const cPerf = useCue('perfumes', 30)
  const cThis = useCue('this', 102)
  const N = data.twins
  const COLS = 14
  const fillStart = cPerf - 6
  const fillDur = Math.round(N * 0.85)
  const count = Math.round(N * ramp(frame, c82, c82 + 16, out3))
  const focus = ramp(frame, cThis - 6, cThis + 8)
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      {Array.from({ length: N }, (_, i) => {
        const c = i % COLS
        const r = Math.floor(i / COLS)
        const id = TWINS[(i * 5 + r) % TWINS.length]
        const t0 = fillStart + i * 0.85
        const p = ramp(frame, t0, t0 + 8, out3)
        if (p <= 0) return null
        const h = 78
        return <Img key={i} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: 92 + c * 64 - (h * aspect(id)) / 2 + 20, top: 640 + r * 92 + (1 - p) * -40, width: h * aspect(id), height: h,
          opacity: p * (1 - focus * 0.55), filter: `drop-shadow(0 5px 5px rgba(60,40,20,.22)) blur(${focus * 2.5}px)` }} />
      })}
      <Bottle id={AV} x={540} floor={1500} h={560} reflection={0.2} opacity={ramp(frame, 0, 5)} lift={(1 - focus) * 0} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 64, color: sand[900], fontVariantNumeric: 'tabular-nums',
        opacity: ramp(frame, c82 - 4, c82 + 4) }}>{count} <span style={{ fontSize: 34, fontWeight: 600, color: sand[600] }}>twins</span></div>
      <Lines cards={[
        { segs: [{ t: '82 perfumes…', big: true, hl: HL.num, cue: 'Eighty-two' }], size: 128 },
        { segs: [{ t: 'all trying to smell like', cue: 'all' }, { t: 'this one bottle.', big: true, hl: HL.silver, cue: 'this', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={c82} src="counter-run" volume={0.3} dur={16} />
      <Sfx at={fillStart} src="ticks" volume={0.25} dur={fillDur + 8} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. the answer: the frosted #1 is Aventus
function Answer() {
  const frame = useCurrentFrame()
  const cAsked = useCue('asked', 38)
  const cAventus = useCue('Aventus', 186)
  const d = useDrop(cAventus + 4, 340, 12)
  const rows = data.ranking.slice(0, 5).map((r) => ({ label: r.name, sub: r.brand, value: r.twins, hot: r.id === AV ? frame >= cAventus : r.id === 33519 && frame < cAventus,
    hidden: r.id === AV, revealAt: r.id === AV ? cAventus : undefined }))
  return (
    <Stage from="warm">
      <RankBars at={cAsked - 6} y={700} rowH={130} rows={rows} />
      {/* the callback: last video's bottle holds the stage until the answer lands */}
      <Bottle id={33519} x={860} floor={1500} h={330} reflection={0.18} opacity={ramp(frame, 0, 8) * (1 - ramp(frame, cAventus - 10, cAventus))} blur={ramp(frame, cAventus - 10, cAventus) * 8} />
      {d.visible && <Bottle id={AV} x={860} floor={1500} h={330} lift={d.lift} scaleY={d.scaleY} reflection={0.18} />}
      <DustBurst x={420} y={730} start={cAventus + 2} count={240} radius={300} />
      <Lines cards={[
        { segs: [{ t: 'Last time, we asked which perfume has more twins than', cue: 'Last' }, { t: 'Baccarat Rouge.', big: true, hl: HL.twist, cue: 'Baccarat', br: true }], size: 110 },
        { segs: [{ t: "Here's the answer:", cue: "Here's" }, { t: 'Creed Aventus.', big: true, hl: HL.silver, cue: 'Creed', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cAsked} src="ticks" volume={0.25} dur={52} />
      <Sfx at={cAventus} src="impact-deep" volume={0.35} />
      <Sfx at={cAventus + 4} src="glass-set-down" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. 82 of them, from 43 houses, 11 countries
function Count({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cCat = useCue('catalogue', 32)
  const c82 = useCue('Eighty-two', 149)
  const cHouses = useCue('forty-three', 184)
  const countries = Object.entries(data.by_country) as [string, number][]
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <div style={{ position: 'absolute', left: 0, top: 560 }}>
        <LightGlobe width={1080} height={1020} views={[{ at: 0, lat: 30, lon: 10, dist: 3.6 }, { at: dur, lat: 22, lon: 20, dist: 4.4 }]}
          pins={[{ lat: PARIS[0], lon: PARIS[1], at: 4, label: 'Creed · Aventus', big: true },
            ...countries.slice(0, 6).map(([c, n], i) => ({ lat: COUNTRY[c][0], lon: COUNTRY[c][1], at: c82 - 10 + i * 5, label: `${c} ${n}` }))]}
          routes={countries.filter(([c]) => COUNTRY[c] && c !== 'France').map(([c], i) => ({ from: PARIS, to: COUNTRY[c], at: cCat + i * 6, dur: 24, lift: 0.3 }))} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1490, display: 'flex', justifyContent: 'center', gap: 18 }}>
        {[[`${data.twins}`, 'twins', c82], [`${data.twin_houses}`, 'houses', cHouses], [`${data.twin_countries}`, 'countries', cHouses + 10]].map(([n, l, at]) => (
          <span key={String(l)} style={{ padding: '16px 28px', borderRadius: 24, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', opacity: ramp(frame, Number(at) - 4, Number(at) + 8, out3),
            transform: `translateY(${(1 - ramp(frame, Number(at) - 4, Number(at) + 8, out3)) * 30}px)` }}>
            <b style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 52, color: ember[600], fontVariantNumeric: 'tabular-nums' }}>{n}</b>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], marginLeft: 10 }}>{l}</span>
          </span>
        ))}
      </div>
      <Lines cards={[
        { segs: [{ t: 'Nothing in our catalogue of', cue: 'Nothing' }, { t: `${fmt(data.catalog_count)} perfumes`, big: true, hl: HL.num, cue: 'hundred', br: true }, { t: 'has more twins.', cue: 'has', br: true }], size: 110 },
        { segs: [{ t: '82 of them,', big: true, hl: HL.twist, cue: 'Eighty-two' }, { t: 'from 43 houses.', big: true, hl: HL.gold, cue: 'from', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cCat} src="whoosh-air" volume={0.25} />
      <Sfx at={c82 - 10} src="ticks" volume={0.25} dur={30} />
      <Sfx at={cHouses} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. 2010, a 250th anniversary, pineapple and smoke
function Origin() {
  const frame = useCurrentFrame()
  const cTen = useCue('ten', 34)
  const cFiftieth = useCue('fiftieth', 85)
  const cPine = useCue('Pineapple', 126)
  const cSmoke = useCue('smoke', 168)
  const d = useDrop(cTen + 2, 320, 12)
  const pine = ramp(frame, cPine - 8, cPine + 6, out3)
  const birch = ramp(frame, cSmoke - 8, cSmoke + 6, out3)
  return (
    <Stage from="neutral" to="warm" t={birch * 0.5}>
      <Plinth x={540} top={1300} w={400} h={240} name="2010" nameSize={40} at={0} />
      {d.visible && <Bottle id={AV} x={540} floor={1302} h={470} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: ramp(frame, cFiftieth - 4, cFiftieth + 8, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 38, color: sand[900] }}>Creed · 250 years</span>
      </div>
      <Img src={staticFile('img/cut/note-pineapple.png')} style={{ position: 'absolute', left: 60, top: 880 + (1 - pine) * 80, width: 300, opacity: pine, transform: `rotate(${-8 + Math.sin(frame * 0.05) * 2}deg)`,
        filter: 'drop-shadow(0 20px 20px rgba(60,40,20,.3))' }} />
      <Img src={staticFile('img/cut/note-birch.png')} style={{ position: 'absolute', left: 800, top: 940 + (1 - birch) * 80, height: 380, opacity: birch, transform: 'rotate(6deg)',
        filter: 'drop-shadow(0 20px 20px rgba(60,40,20,.3))' }} />
      <Particles kind="mist" count={60} seed={21} start={cSmoke - 4} area={[600, 760, 1040, 1320]} rise={1.3} opacity={0.9} />
      <DustBurst x={540} y={1080} start={cTen + 2} count={180} radius={260} />
      <Lines cards={[
        { segs: [{ t: "It launched in 2010, for Creed's", cue: 'It' }, { t: '250th anniversary.', big: true, hl: HL.gold, cue: 'two', br: true }], size: 98 },
        { segs: [{ t: 'Pineapple on top…', big: true, hl: '#f6e7a4', cue: 'Pineapple' }, { t: 'and smoke underneath.', big: true, hl: HL.smoke, cue: 'smoke', br: true }], size: 86 },
      ]} />
      <Watermark />
      <Sfx at={cTen + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cPine} src="pop" volume={0.3} />
      <Sfx at={cSmoke} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. batches: smokier or fruitier; fans hunt the codes
function Batches() {
  const frame = useCurrentFrame()
  const cBatch = useCue('batch', 42)
  const cSmokier = useCue('smokier', 98)
  const cHunt = useCue('hunt', 158)
  const cResell = useCue('resell', 224)
  const swap = ramp(frame, cHunt - 10, cHunt + 6)
  const dots = [0.2, 0.75, 0.45, 0.9, 0.3]
  return (
    <Stage from="warm" to="neutral" t={swap * 0.3}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        {dots.map((v, i) => {
          const x = 150 + i * 195
          const p = ramp(frame, cBatch - 6 + i * 4, cBatch + 6 + i * 4, out3)
          const slide = ramp(frame, cSmokier - 4 + i * 3, cSmokier + 14 + i * 3)
          return (
            <div key={i}>
              <Bottle id={AV} x={x} floor={1240} h={300} reflection={0.12} opacity={p} lift={(1 - p) * 120} />
              <div style={{ position: 'absolute', left: x - 80, top: 1290, width: 160, opacity: slide }}>
                <div style={{ height: 10, borderRadius: 5, background: `linear-gradient(90deg, #8a8178, ${sand[200]}, #f2c75c)` }} />
                <div style={{ position: 'absolute', top: -9, left: 160 * (0.5 + (v - 0.5) * slide) - 14, width: 28, height: 28, borderRadius: 99, background: '#fff', border: `4px solid ${ember[500]}` }} />
                <div style={{ marginTop: 18, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 24, color: sand[500], fontVariantNumeric: 'tabular-nums' }}>batch {i + 1}</div>
              </div>
            </div>
          )
        })}
        <div style={{ position: 'absolute', left: 90, right: 90, top: 1400, display: 'flex', justifyContent: 'space-between', fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[600], opacity: ramp(frame, cSmokier, cSmokier + 10) }}>
          <span>← smokier</span><span>fruitier →</span>
        </div>
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          <div style={{ position: 'absolute', left: 90, top: 700, transform: `rotate(-5deg) translateY(${(1 - swap) * 200}px)` }}>
            <PhoneMock w={380} video={`${CLIPS}/aventus-batch-row.mp4`} at={cHunt - 10} credit="@smelllikepat" />
          </div>
          <div style={{ position: 'absolute', left: 590, top: 760, transform: `rotate(5deg) translateY(${(1 - ramp(frame, cResell - 16, cResell, out3)) * 300}px)`, opacity: ramp(frame, cResell - 16, cResell - 6) }}>
            <PhoneMock w={380} video={`${CLIPS}/aventus-hulk-batch.mp4`} at={cResell - 16} credit="@jackaroofragranceguru" />
          </div>
          <PriceTag x={830} y={700} text="early batch ↑" at={cResell + 6} size={38} rot={10} />
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'Fans say every batch smells a little different,', cue: 'Fans' }, { t: 'smokier or fruitier.', big: true, hl: HL.smoke, cue: 'smokier', br: true }], size: 104 },
        { segs: [{ t: 'They hunt the codes, and the best early bottles', cue: 'They' }, { t: 'resell for far more', big: true, hl: HL.gold, cue: 'resell', br: true }, { t: 'than new ones.', cue: 'than', br: true }], size: 90 },
      ]} />
      <Watermark />
      <Sfx at={cBatch} src="glass-set-down" volume={0.35} />
      <Sfx at={cSmokier - 4} src="ticks" volume={0.25} dur={30} />
      <Sfx at={cHunt - 10} src="card-swipe" volume={0.3} />
      <Sfx at={cResell + 6} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. over a third of Creed's sales; a reported EUR 3.5bn
function Money() {
  const frame = useCurrentFrame()
  const cThird = useCue('third', 90)
  const cThen = useCue('Then', 140)
  const cThree = useCue('three', 205)
  const swap = ramp(frame, cThen - 8, cThen + 8)
  const bn = 3.5 * ramp(frame, cThree - 8, cThree + 22, out3)
  return (
    <Stage from="neutral" to="warm" t={swap * 0.4}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        {/* the bottle holds the stage, then the share ring takes over */}
        <Bottle id={AV} x={540} floor={1400} h={480} reflection={0.2} opacity={ramp(frame, 0, 8) * (1 - ramp(frame, cThird - 10, cThird - 2))} blur={ramp(frame, cThird - 10, cThird - 2) * 10} />
        <Donut cx={540} cy={1060} r={250} value={0.38} at={cThird - 6} dur={26} label="of Creed's sales · 2020" />
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          <Bottle id={AV} x={540} floor={1480} h={400} reflection={0.2} lift={(1 - swap) * 60} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 170, letterSpacing: '-0.05em', color: sand[900],
            fontVariantNumeric: 'tabular-nums', opacity: ramp(frame, cThree - 10, cThree - 2) }}>€{bn.toFixed(1)}<span style={{ fontSize: 80 }}>bn</span></div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 32, color: sand[600], opacity: ramp(frame, cThree + 18, cThree + 28) }}>reported price · Kering, 2023</div>
          <DustBurst x={540} y={1250} start={cThree + 22} count={220} radius={300} />
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'In 2020, Aventus alone was', cue: 'In' }, { t: 'over a third', big: true, hl: HL.num, cue: 'over', br: true }, { t: "of Creed's sales.", cue: 'of', br: true }], size: 140 },
        { segs: [{ t: 'Then Creed sold, for a reported', cue: 'Then' }, { t: '€3.5 billion.', big: true, hl: HL.gold, cue: 'three', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cThird - 6} src="ticks" volume={0.25} dur={26} />
      <Sfx at={cThree - 8} src="counter-run" volume={0.3} dur={30} />
      <Sfx at={cThree + 22} src="stamp-thud" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the twist: the twin has more ratings
function Twist() {
  const frame = useCurrentFrame()
  const cTwist = useCue('twist', 26)
  const cTwin = useCue('twin', 74)
  const cRatings = useCue('ratings', 158)
  const cItself = useCue('itself', 211)
  const d = useDrop(cTwin + 4, 340, 12)
  const run = ramp(frame, cRatings - 6, cRatings + 30, out3)
  const win = ramp(frame, cItself - 4, cItself + 8, out3)
  const col = (x: number, id: number, votes: number, label: string, hot: boolean) => (
    <div style={{ position: 'absolute', left: x - 200, width: 400, top: 1340, textAlign: 'center', opacity: ramp(frame, cRatings - 8, cRatings + 2) }}>
      <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 72, letterSpacing: '-0.04em', color: hot && win > 0.5 ? ember[600] : sand[900], fontVariantNumeric: 'tabular-nums' }}>{fmt(Math.round(votes * run))}</div>
      <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600] }}>ratings · {label}</div>
    </div>
  )
  return (
    <Stage from="warm" split>
      <Plinth x={300} top={1150} w={330} h={170} at={0} />
      <Bottle id={AV} x={300} floor={1152} h={390} reflection={0} opacity={ramp(frame, 0, 8)} />
      <Plinth x={780} top={1150} w={330} h={170} at={cTwin - 6} />
      {d.visible && <Bottle id={CDN} x={780} floor={1152} h={390} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
      {col(300, AV, data.ratings.aventus, 'Aventus', false)}
      {col(780, CDN, data.ratings.club_de_nuit_intense_man, 'Club de Nuit', true)}
      <div style={{ position: 'absolute', left: 640, top: 690, opacity: win, transform: `scale(${0.8 + 0.2 * win}) rotate(-4deg)` }}>
        <span style={{ display: 'inline-block', padding: '12px 26px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 36, fontVariantNumeric: 'tabular-nums' }}>
          +{fmt(data.ratings.club_de_nuit_intense_man - data.ratings.aventus)}
        </span>
      </div>
      <DustBurst x={780} y={950} start={cItself} count={200} radius={260} />
      <Lines cards={[
        { segs: [{ t: "But here's the", cue: 'But' }, { t: 'twist.', big: true, hl: HL.twist, cue: 'twist' }], size: 150 },
        { segs: [{ t: 'Its most famous twin,', cue: 'Its' }, { t: 'Club de Nuit', big: true, hl: HL.silver, cue: 'Club', br: true }, { t: 'Intense Man,', big: true, hl: HL.silver, cue: 'Intense', br: true }], size: 110 },
        { segs: [{ t: 'now has more ratings in our catalogue than', cue: 'now' }, { t: 'Aventus itself.', big: true, hl: HL.gold, cue: 'Aventus', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cTwin + 4} src="glass-set-down" volume={0.45} />
      <Sfx at={cRatings - 6} src="counter-run" volume={0.3} dur={36} />
      <Sfx at={cItself} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. MID-VIDEO comment prompt: original or twin?
function Poll() {
  const frame = useCurrentFrame()
  const cOrig = useCue('original', 40)
  const cTwin = useCue('twin', 64)
  const cComment = useCue('Comment', 86)
  const chip = (x: number, label: string, at: number) => {
    const p = ramp(frame, at - 6, at + 6, out3)
    return (
      <div style={{ position: 'absolute', left: x - 150, width: 300, top: 1110, textAlign: 'center', opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
        <span style={{ display: 'inline-block', padding: '14px 34px', borderRadius: 999, background: '#fff', boxShadow: `0 20px 34px -22px rgba(60,40,20,.5), inset 0 0 0 3px ${ember[300]}`, fontFamily: font.sans, fontWeight: 750, fontSize: 40, color: sand[900] }}>{label}</span>
      </div>
    )
  }
  return (
    <Stage from="warm" split>
      <Bottle id={AV} x={300} floor={1080} h={360} reflection={0.15} opacity={ramp(frame, cOrig - 8, cOrig)} />
      <Bottle id={CDN} x={780} floor={1080} h={360} reflection={0.15} opacity={ramp(frame, cTwin - 8, cTwin)} />
      {chip(300, 'Original', cOrig)}
      {chip(780, 'Twin', cTwin)}
      <CommentBox x={90} y={1240} w={900} word="Twin. No shame." at={cComment} post={cComment + 40} handle="@you" />
      <Lines cards={[
        { segs: [{ t: 'So be honest:', cue: 'So' }, { t: 'original, or twin?', big: true, hl: HL.twist, cue: 'original', br: true }], size: 98 },
        { segs: [{ t: 'Comment which one is', cue: 'Comment' }, { t: 'on your shelf.', big: true, hl: HL.gold, cue: 'your', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cOrig} src="pop" volume={0.3} />
      <Sfx at={cTwin} src="pop" volume={0.3} />
      <Sfx at={cComment + 40} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. a new twin every year since 2013
function Yearly() {
  const frame = useCurrentFrame()
  const cNever = useCue('never', 38)
  const cEvery = useCue('every', 150)
  const years = Object.keys(data.per_year).filter((y) => Number(y) <= 2025)
  const heights = years.map((y) => (data.per_year as Record<string, number>)[y])
  const build = (years.length - 1) * 4 + Math.max(...heights) * 1.2 + 10
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <MiniStacks ids={TWINS} heights={heights} at={cNever - 4} x={110} floor={1420} gap={71} bh={58} labels={years.map((y) => `'${y.slice(2)}`)} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: ramp(frame, cEvery - 4, cEvery + 8, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>new Aventus twins, by year</span>
      </div>
      <Lines cards={[
        { segs: [{ t: 'Because the copying', cue: 'Because' }, { t: 'never stopped.', big: true, hl: HL.twist, cue: 'never', br: true }], size: 118 },
        { segs: [{ t: 'Since 2013, a new one', cue: 'Since' }, { t: 'every single year.', big: true, hl: HL.num, cue: 'every', br: true }], size: 96 },
      ]} />
      <Watermark />
      <Sfx at={cNever} src="whoosh-air" volume={0.25} />
      <Sfx at={cNever - 4} src="ticks" volume={0.25} dur={build} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. payoff
function Payoff({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cSame = useCue('same', 96)
  let ang = 0
  for (let f = 0; f < frame; f++) ang += interpolate(f, [0, 30, dur], [0.01, 0.02, 0.016], clamp)
  return (
    <Stage from="warm">
      <Turntable ids={TWINS} cx={540} cy={1260} rx={400} ry={100} h={320} angle={ang} appear={0} />
      <Bottle id={AV} x={540} floor={1300} h={520} reflection={0.18} />
      <DustBurst x={540} y={1050} start={cSame} count={300} radius={420} />
      <Lines cards={[
        { segs: [{ t: '82 twins later…', big: true, hl: HL.num, cue: 'Eighty-two' }, { t: "they're all still chasing", cue: "they're", br: true }, { t: 'the same bottle.', big: true, hl: HL.silver, cue: 'the', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cSame} src="sparkle-chime" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the app: all 82, ranked by confidence
function App() {
  const frame = useCurrentFrame()
  const cAll = useCue('all', 70)
  const cRanked = useCue('ranked', 104)
  const ph = ramp(frame, 0, 18, out3)
  const card = ramp(frame, cRanked - 10, cRanked + 4, out3)
  return (
    <Stage from="warm">
      <div style={{ position: 'absolute', left: 80, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * -6}deg)`, opacity: ph }}>
        <PhoneMock w={450} screen="screens/av-perfume.jpg" stops={[[0, 0], [cAll - 14, 0], [cAll + 12, 4370]]} />
      </div>
      <Img src={staticFile('screens/av-ui-dupes.png')} style={{ position: 'absolute', left: 520, top: 900, width: 520, borderRadius: 22, boxShadow: '0 30px 50px -28px rgba(60,40,20,.5)', opacity: card,
        transform: `translateX(${(1 - card) * 60}px)` }} />
      <Lines cards={[
        { segs: [{ t: 'Open Aventus in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
        { segs: [{ t: 'and see all 82, ranked by', cue: 'and' }, { t: 'how sure we are.', big: true, hl: HL.gold, cue: 'how', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Sfx at={cRanked} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the ask (topic CTA)
function Cta() {
  const cComment = useCue('comment', 14)
  const cClosest = useCue('closest', 70)
  const cFollow = useCue('follow', 95)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Club de Nuit, easy." at={cComment + 4} post={cClosest + 6} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Then comment the twin you think', cue: 'Then' }, { t: 'smells closest.', big: true, hl: HL.silver, cue: 'smells', br: true }], size: 108 },
        { segs: [{ t: 'And follow for the', cue: 'follow' }, { t: 'next one.', big: true, hl: HL.twist, cue: 'next', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cClosest + 6} src="pop" volume={0.35} />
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Which twin smells closest? Comment it</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 140, Comp: Hook, vo: script.hook },
  { id: 'answer', dur: 220, Comp: Answer, enter: 'blur', vo: script.answer },
  { id: 'count', dur: 230, Comp: Count, enter: 'blur', vo: script.count },
  { id: 'origin', dur: 210, Comp: Origin, enter: 'blur', vo: script.origin },
  { id: 'batches', dur: 290, Comp: Batches, enter: 'blur', vo: script.batches },
  { id: 'money', dur: 270, Comp: Money, enter: 'blur', vo: script.money },
  { id: 'twist', dur: 240, Comp: Twist, enter: 'blur', vo: script.twist },
  { id: 'poll', dur: 140, Comp: Poll, enter: 'blur', vo: script.poll },
  { id: 'yearly', dur: 200, Comp: Yearly, enter: 'blur', enterDur: 10, vo: script.yearly },
  { id: 'payoff', dur: 130, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'app', dur: 160, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 130, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
