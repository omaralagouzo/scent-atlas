// "The sugar era" - perfume turned into dessert. Voice first (script.ts); every reveal lands on its spoken word.
// Look (owner, 2026-11-29): light backgrounds only, bottles stand as real objects on a studio stage (cut out, own
// shadow / reflection / depth of field), no cheap motion. Structure and pacing from the competitor study: hook with a
// named bottle -> stat -> "so who changed?" pivot -> one-number beats -> reframe -> product as proof -> judgment question.
// Every number: src/data/sugar-era.json (scripts/fetch_assets.py --story sugar-era).
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import data from '../../data/sugar-era.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Source, Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { Lines } from '../../engine/components/lines'
import { AccordTubes, Blotter, FillGrid, FocusRing } from '../../engine/components/objects'
import { AccordTag, Bottle, Particles, Stage, useDrop } from '../../engine/components/studio'
import { SugarGrid, SugarMacro, SugarStacks } from '../../engine/components/sugar3d'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const C = data.accord_colors as Record<string, string>
// marker colours: an accord's own colour (lightened) when the word is that accord
const HL = {
  sea: '#bfe0f2', vanilla: '#f2d999', sweet: '#f7bcd3', woody: '#dcc2a5', caramel: '#ecc690', num: '#e6dccd', twist: ember[200],
}
const [INV, INV_EL] = [data.pairs[0].original, data.pairs[0].flanker]
const [ONE_M, ONE_M_EL] = [data.pairs[1].original, data.pairs[1].flanker]
const [LE_MALE, LE_MALE_EL] = [data.pairs[2].original, data.pairs[2].flanker]
const year = (y: number) => data.by_year.find((r) => r.year === y)!
const SRC_POP = `Scent Atlas catalogue · launches with ${data.min_ratings}+ ratings · "sweet" = strongest accord is sweet, vanilla, caramel, honey or chocolate`
const FLOOR = 1330

/** 0..1 eased between two frames. */
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const frame = useCurrentFrame()
  const cSea = useCue('sea', 46)
  const cNew = useCue('newest', 86)
  const cEl = useCue('Elixir', 93)
  const cVan = useCue('Vanilla', 122)
  const back = ramp(frame, cNew - 6, cNew + 16)
  const warm = ramp(frame, cNew - 2, cVan + 8)
  const drop = useDrop(cEl + 3, 640)
  return (
    <Stage from="cool" to="warm" t={warm}>
      <Particles kind="mist" count={110} seed={3} end={cNew + 14} area={[0, 480, 1080, 1420]} opacity={1.8} />
      <Particles kind="sugar" count={34} seed={4} start={cVan - 4} area={[60, 520, 1020, 1300]} />
      <Particles kind="vanilla" count={60} seed={5} start={cVan - 4} area={[60, 520, 1020, 1300]} />
      {/* Invictus: hero, slow push-in, then recedes into depth */}
      <Bottle id={INV.id} x={540 - back * 260} floor={FLOOR - back * 40} h={(640 + frame * 0.5) * (1 - back * 0.3)} blur={back * 6} opacity={1 - back * 0.45} reflection={0.22} />
      {drop.visible && <Bottle id={INV_EL.id} x={640} floor={FLOOR + 10} h={720} lift={drop.lift} scaleY={drop.scaleY} reflection={0.24}
        tint="#e2a45a" tintAmount={0.12 * ramp(frame, cVan, cVan + 20)} />}
      <AccordTag name="citrus · marine" color={C.marine} at={cSea + 2} out={cNew - 4} x={540} y={FLOOR + 40} />
      <AccordTag name="vanilla" color={C.vanilla} at={cVan + 2} x={640} y={FLOOR + 50} />
      <Lines cards={[
        { segs: [{ t: 'Invictus used to' }, { t: 'smell like the sea.', big: true, hl: HL.sea, cue: 'smell', br: true }], size: 104 },
        { segs: [{ t: 'Its newest Elixir?', cue: 'Its' }, { t: 'Vanilla.', big: true, hl: HL.vanilla, cue: 'Vanilla', br: true }], size: 170 },
      ]} />
      <Watermark />
      <Sfx at={cNew} src="whoosh-air" volume={0.25} />
      <Sfx at={cEl + 3} src="glass-set-down" volume={0.55} />
      <Sfx at={cVan} src="shimmer" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. not just Invictus
function Others() {
  const frame = useCurrentFrame()
  const cOne = useCue('One', 60)
  const cEl1 = useCue('Elixir', 76)
  const cV1 = useCue('vanilla', 102)
  const cLe = useCue('Le', 127)
  const cEl2 = useCue('Elixir', 141, { nth: 2 })
  const cV2 = useCue('vanilla', 166, { nth: 2 })
  const slide = ramp(frame, 0, 22)
  const d1 = useDrop(cEl1 + 2, 760, 10)
  const d2 = useDrop(cEl2 + 2, 760, 10)
  const gone1 = ramp(frame, cEl1 - 14, cEl1 - 3)
  const gone2 = ramp(frame, cEl2 - 14, cEl2 - 3)
  const in1 = ramp(frame, cOne - 10, cOne + 4, out3)
  const in2 = ramp(frame, cLe - 10, cLe + 4, out3)
  return (
    <Stage from="warm">
      <Particles kind="sugar" count={26} seed={8} area={[40, 520, 1040, 1300]} />
      <Particles kind="vanilla" count={40} seed={9} area={[40, 520, 1040, 1300]} />
      <Bottle id={INV_EL.id} x={540 - slide * 340} floor={FLOOR} h={720 - slide * 200} reflection={0.22} />
      <AccordTag name="vanilla" color={C.vanilla} at={-20} x={540 - slide * 340} y={FLOOR + 40} />
      {/* 1 Million: the original shows up, then lifts away as its Elixir lands */}
      {gone1 < 1 && <Bottle id={ONE_M.id} x={540} floor={FLOOR - gone1 * 60} h={480 * (1 - gone1 * 0.25)} blur={gone1 * 14} opacity={in1 * (1 - gone1)} />}
      <AccordTag name={ONE_M.lead!} color={C[ONE_M.lead!]} at={cOne + 2} out={cEl1 - 4} x={540} y={FLOOR + 40} />
      {d1.visible && <Bottle id={ONE_M_EL.id} x={540} floor={FLOOR} h={520} lift={d1.lift} scaleY={d1.scaleY} />}
      <AccordTag name="vanilla" color={C.vanilla} at={cV1 + 2} x={540} y={FLOOR + 40} />
      {/* Le Male */}
      {gone2 < 1 && <Bottle id={LE_MALE.id} x={870} floor={FLOOR - gone2 * 60} h={500 * (1 - gone2 * 0.25)} blur={gone2 * 14} opacity={in2 * (1 - gone2)} />}
      <AccordTag name={LE_MALE.lead!} color={C[LE_MALE.lead!]} at={cLe + 2} out={cEl2 - 4} x={870} y={FLOOR + 40} />
      {d2.visible && <Bottle id={LE_MALE_EL.id} x={870} floor={FLOOR} h={540} lift={d2.lift} scaleY={d2.scaleY} />}
      <AccordTag name="vanilla" color={C.vanilla} at={cV2 + 2} x={870} y={FLOOR + 40} />
      <Lines cards={[
        { segs: [{ t: "And it's not just" }, { t: 'Invictus.', big: true, cue: 'Invictus', br: true }], size: 120 },
        { segs: [{ t: 'The 1 Million Elixir:', cue: 'The' }, { t: 'vanilla.', big: true, hl: HL.vanilla, cue: 'vanilla', br: true }], size: 130 },
        { segs: [{ t: 'The Le Male Elixir:', cue: 'The', nth: 2 }, { t: 'vanilla too.', big: true, hl: HL.vanilla, cue: 'vanilla', nth: 2, br: true }], size: 130 },
      ]} />
      <Watermark />
      <Source start={cOne}>Strongest accord, Scent Atlas: 1 Million {ONE_M.lead} → Elixir vanilla · Le Male {LE_MALE.lead} → Elixir vanilla</Source>
      <Sfx at={cEl1 + 2} src="glass-set-down" volume={0.5} />
      <Sfx at={cEl2 + 2} src="glass-set-down" volume={0.5} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. one in four
function Stat() {
  const cNine = useCue('nine', 95)
  const cTwenty5 = useCue('twenty-five', 165)
  const cFour = useCue('FOUR', 210)
  const a = year(2015)
  const b = year(2025)
  return (
    <Stage from="neutral">
      <div style={{ position: 'absolute', left: 0, top: 560, width: 1080, height: 900 }}>
        <SugarGrid at={4} flips={[{ at: cNine, count: Math.round(a.pct) }, { at: cFour - 4, count: Math.round(b.pct) }]} width={1080} height={900} dur={260} />
      </div>
      <Legend top={1400} />
      <Lines cards={[
        { segs: [{ t: 'In 2015, about', cue: 'In' }, { t: '1 in 9', big: true, hl: HL.num, cue: 'nine' }, { t: 'popular perfumes smelled sweet first.', cue: 'smelled', br: true }], size: 120 },
        { segs: [{ t: 'In 2025?', cue: 'twenty-five' }, { t: '1 in 4.', big: true, hl: HL.sweet, cue: 'FOUR', br: true }], size: 190 },
      ]} />
      <DustBurst x={540} y={1000} start={cFour} count={260} radius={420} />
      <Watermark />
      <Source start={10}>{SRC_POP} · {a.sweet} of {a.n} (2015) → {b.sweet} of {b.n} (2025)</Source>
      <Sfx at={cNine} src="ticks" volume={0.35} />
      <Sfx at={cTwenty5} src="riser-soft" volume={0.25} />
      <Sfx at={cFour} src="impact-deep" volume={0.5} />
    </Stage>
  )
}

function Legend({ top }: { top: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, 20, 34, out3)
  const cube = (bg: string) => <i style={{ width: 22, height: 22, borderRadius: 5, background: bg, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }} />
  return (
    <div style={{ position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34, opacity: p, fontFamily: font.sans, fontSize: 26, fontWeight: 500, color: sand[600] }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{cube('#fbf7ef')} a popular launch</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{cube('#b46c26')} sweet comes first</span>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ 4. the last two years
function Jump() {
  const cLast = useCue('last', 60)
  const cTwo = useCue('two', 67)
  const cols = data.by_year.filter((r) => r.year >= 2015).map((r, i) => ({
    label: String(r.year), value: r.pct, hot: r.year >= 2024,
    at: r.year === 2024 ? cLast - 6 : r.year === 2025 ? cTwo - 2 : 2 + i * 2.5,
  }))
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ position: 'absolute', left: 0, top: 520, width: 1080, height: 940 }}><SugarStacks cols={cols} width={1080} height={940} dur={110} /></div>
      <Lines cards={[{ segs: [{ t: 'And most of that jump happened in just' }, { t: 'the last two years.', big: true, hl: HL.caramel, cue: 'last', br: true }], size: 104 }]} />
      <Watermark />
      <Source start={6}>{SRC_POP} · one cube = one percentage point</Source>
      <Sfx at={cTwo + 8} src="glass-set-down" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. who changed?
function Pivot({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cUs = useCue('us', 70)
  return (
    <Stage from="neutral" to="warm" t={ramp(frame, 0, dur)}>
      <div style={{ position: 'absolute', left: 0, top: 640, width: 1080, height: 900 }}><SugarMacro width={1080} height={900} melt={ramp(frame, 10, cUs + 10)} /></div>
      <Particles kind="sugar" count={30} seed={12} area={[100, 700, 980, 1400]} />
      <Lines top={330} cards={[{ segs: [{ t: 'So who changed?', cue: 'So', size: 60 }, { t: 'The perfumes,', big: true, cue: 'perfumes', br: true }, { t: 'or us?', big: true, hl: HL.twist, cue: 'us', br: true }], size: 130 }]} />
      <Watermark />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. woody -> sweet
function Lead() {
  const cWoody = useCue('woody', 80)
  const cNow = useCue('Now', 104)
  const cSweet = useCue('sweet', 122)
  const cWoody2 = useCue('woody', 142, { nth: 2 })
  const cVan = useCue('vanilla', 176)
  return (
    <Stage from="neutral">
      <AccordTubes a={data.ranking['2015']} b={data.ranking['2025']} at={cNow - 10} colors={C} yearA={2015} yearB={2025} y={620}
        rings={[{ accord: 'woody', at: cWoody, out: cNow - 6 }, { accord: 'sweet', at: Math.max(cSweet + 4, cNow + 24) }, { accord: 'woody', at: cWoody2 + 6 }, { accord: 'vanilla', at: cVan + 4 }]} />
      <Lines cards={[
        { segs: [{ t: 'Ten years ago, the most common lead accord was', cue: 'Ten', size: 40 }, { t: 'woody.', big: true, hl: HL.woody, cue: 'woody', br: true }], size: 120 },
        { segs: [{ t: "Now it's", cue: 'Now' }, { t: 'sweet,', big: true, hl: HL.sweet, cue: 'sweet' }, { t: 'and woody has fallen behind', cue: 'and', br: true }, { t: 'vanilla.', big: true, hl: HL.vanilla, cue: 'vanilla' }], size: 110 },
      ]} />
      <Watermark />
      <Source start={10}>Scent Atlas catalogue · launches with {data.min_ratings}+ ratings · share with each accord strongest</Source>
      <Sfx at={cNow} src="whoosh-air" volume={0.22} />
      <Sfx at={cWoody2} src="tick" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. men's
function Men() {
  const frame = useCurrentFrame()
  const cMoved = useCue('moved', 36)
  const cMore = useCue('more', 150)
  const cTrip = useCue('tripled', 164)
  const m15 = data.men['2015']
  const m25 = data.men['2025']
  const n15 = Math.round((m15.pct / 100) * 50)
  const n25 = Math.round((m25.pct / 100) * 50)
  const yr = frame < cMore ? '2015' : '2025'
  const yp = ramp(frame, cMore - 4, cMore + 6)
  return (
    <Stage from="neutral" to="warm" t={ramp(frame, cMore, cTrip + 20) * 0.6}>
      <div style={{ position: 'absolute', top: 650, left: 90, display: 'flex', alignItems: 'baseline', gap: 16, opacity: ramp(frame, 10, 22) }}>
        <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 60, letterSpacing: '-0.04em', color: sand[900], fontVariantNumeric: 'tabular-nums', filter: `blur(${Math.sin(yp * Math.PI) * 8}px)` }}>{yr}</span>
        <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 30, color: sand[500] }}>· {frame < cMore ? m15.pct : m25.pct}% of popular men's launches lead sweet</span>
      </div>
      <FillGrid n={50} cols={10} x={90} y={760} w={900} start={6} fills={[{ at: cMoved + 4, count: n15 }, { at: cTrip, count: n25 }]} />
      <Lines cards={[
        { segs: [{ t: "And men's perfume" }, { t: 'moved the most.', big: true, hl: HL.twist, cue: 'moved', br: true }], size: 100 },
        { segs: [{ t: "Men's launches that lead with sweet or vanilla", cue: "Men's", nth: 2 }, { t: 'more than tripled.', big: true, hl: HL.caramel, cue: 'more', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Source start={10}>Scent Atlas catalogue · men's launches with {data.min_ratings}+ ratings: {m15.sweet} of {m15.n} (2015) → {m25.sweet} of {m25.n} (2025) led by a sweet accord</Source>
      <Sfx at={cTrip} src="pop" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. why
function Why() {
  const cFirst = useCue('first', 82)
  const cSec = useCue('seconds', 98, { edge: 'end' })
  const cPaper = useCue('paper', 122)
  const cSweet = useCue('sweet', 160)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <Bottle id={83483} x={250} floor={1210} h={330} blur={6} opacity={0.75} reflection={0.12} />
      <Bottle id={84109} x={420} floor={1190} h={300} blur={8} opacity={0.6} reflection={0.1} />
      <Bottle id={94713} x={930} floor={1200} h={340} blur={7} opacity={0.65} reflection={0.1} />
      <Blotter at={2} spray={cPaper - 4} ringFrom={cFirst - 4} ringTo={cSec + 10} x={720} y={560} h={820} />
      <Particles kind="sugar" count={40} seed={21} start={cSweet - 2} area={[560, 600, 900, 1400]} rise={2.2} />
      <Lines cards={[
        { segs: [{ t: 'It makes', cue: 'It' }, { t: 'sense.', big: true, cue: 'sense' }], size: 110 },
        { segs: [{ t: 'A perfume gets bought in the', cue: 'A' }, { t: 'first 10 seconds,', big: true, hl: HL.num, cue: 'first', br: true }, { t: 'on a paper strip.', cue: 'on', br: true }], size: 104 },
        { segs: [{ t: 'And sweet is the', cue: 'And' }, { t: 'easiest thing to love', big: true, hl: HL.sweet, cue: 'easiest', br: true }, { t: 'in ten seconds.', cue: 'in', nth: 2, br: true }], size: 82 },
      ]} />
      <Watermark />
      <Sfx at={cPaper} src="perfume-spray" volume={0.5} />
      <Sfx at={cFirst} src="ticks" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. proof
function Proof() {
  const frame = useCurrentFrame()
  const cAcc = useCue('accords', 75)
  const cStrong = useCue('strongest', 96)
  const cSugar = useCue('sugar', 155)
  const p = LE_MALE_EL
  const panelIn = ramp(frame, 6, 24, out3)
  const sweetRows = p.accords.map((a, i) => ({ a, i })).filter(({ a }) => ['vanilla', 'sweet', 'honey', 'caramel'].includes(a.name))
  const rowH = 78
  const py = 760
  return (
    <Stage from="warm">
      <Particles kind="sugar" count={26} seed={31} start={cSugar - 2} area={[80, 560, 560, 1300]} />
      <Bottle id={p.id} x={290} floor={FLOOR} h={660 + frame * 0.25} reflection={0.24} tint="#e2a45a" tintAmount={0.1 * ramp(frame, cSugar, cSugar + 16)} />
      {/* the app's accord list, drawn as it is in Scent Atlas: strongest first */}
      <div style={{ position: 'absolute', left: 560, top: py - 150, width: 460, opacity: panelIn, transform: `translateX(${(1 - panelIn) * 40}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <Logo size={44} />
          <span style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 30, letterSpacing: '-0.03em', color: sand[900] }}>Scent Atlas</span>
        </div>
        <div style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 44, letterSpacing: '-0.03em', color: sand[900] }}>{p.name}</div>
        <div style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 26, color: sand[500], marginBottom: 26 }}>{p.brand} · main accords</div>
        {p.accords.map((a, i) => {
          const at = cAcc - 4 + i * 5
          const q = ramp(frame, at, at + 12, out3)
          return (
            <div key={a.name} style={{ position: 'absolute', top: 150 + i * rowH, left: 0, width: 460, display: 'grid', gridTemplateColumns: '170px 1fr 70px', alignItems: 'center', gap: 16,
              opacity: q, transform: `translateY(${(1 - q) * 16}px)` }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: font.sans, fontWeight: 550, fontSize: 33, color: sand[900], letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                <i style={{ width: 16, height: 16, borderRadius: 99, background: C[a.name] ?? sand[400] }} />{a.name}
              </span>
              <div style={{ height: 12, borderRadius: 99, background: sand[100], overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${a.strength * 100 * q}%`, borderRadius: 99, background: C[a.name] ?? sand[400] }} />
              </div>
              <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 24, color: sand[500], textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{Math.round(a.strength * 100 * q)}%</span>
            </div>
          )
        })}
        {sweetRows.map(({ a, i }, k) => <FocusRing key={a.name} x={-16} y={150 + i * rowH - 14} w={492} h={rowH - 6} at={cSugar + k * 3} r={22} />)}
      </div>
      <Lines cards={[
        { segs: [{ t: 'On Scent Atlas, every perfume lists its', cue: 'On' }, { t: 'accords,', big: true, cue: 'accords', br: true }, { t: 'strongest first.', big: true, hl: HL.num, cue: 'strongest' }], size: 96 },
        { segs: [{ t: 'So you can', cue: 'So' }, { t: 'see the sugar', big: true, hl: HL.vanilla, cue: 'see' }, { t: 'before you ever smell it.', cue: 'before', br: true }], size: 104 },
      ]} />
      <Watermark />
      <Sfx at={cStrong} src="ticks" volume={0.25} />
      <Sfx at={cSugar} src="shimmer" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. the question
function Close({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const push = ramp(frame, 0, dur, (t) => t)
  return (
    <Stage from="cool" to="warm" split>
      <Particles kind="mist" count={36} seed={41} area={[0, 600, 520, 1400]} />
      <Particles kind="vanilla" count={40} seed={42} area={[560, 600, 1080, 1400]} />
      <Particles kind="sugar" count={18} seed={43} area={[560, 600, 1080, 1400]} />
      <Bottle id={INV.id} x={300 - push * 20} floor={FLOOR} h={560 + push * 50} reflection={0.22} />
      <Bottle id={INV_EL.id} x={780 + push * 20} floor={FLOOR + 10} h={640 + push * 56} reflection={0.24} />
      <Lines cards={[
        { segs: [{ t: 'So is perfume', cue: 'So' }, { t: 'getting better?', big: true, hl: HL.sea, cue: 'getting', br: true }], size: 120 },
        { segs: [{ t: 'Or just', cue: 'Or' }, { t: 'easier to like?', big: true, hl: HL.vanilla, cue: 'easier', br: true }], size: 120 },
      ]} />
      <Watermark />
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>See the sugar before you smell it.</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 150, Comp: Hook, vo: script.hook },
  { id: 'others', dur: 190, Comp: Others, enter: 'blur', vo: script.others },
  { id: 'stat', dur: 230, Comp: Stat, enter: 'blur', vo: script.stat },
  { id: 'jump', dur: 95, Comp: Jump, enter: 'blur', vo: script.jump },
  { id: 'pivot', dur: 90, Comp: Pivot, enter: 'blur', vo: script.pivot },
  { id: 'lead', dur: 195, Comp: Lead, enter: 'blur', vo: script.lead },
  { id: 'men', dur: 185, Comp: Men, enter: 'blur', vo: script.men },
  { id: 'why', dur: 245, Comp: Why, enter: 'blur', vo: script.why },
  { id: 'proof', dur: 210, Comp: Proof, enter: 'blur', vo: script.proof },
  { id: 'close', dur: 125, Comp: Close, enter: 'blur', vo: script.close },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
