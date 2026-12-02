// "Chanel No 5: sample number five" (ICON-01). Voice first (script.ts); reveals land on their words.
// The performing pattern (owner, 2026-12-02): a hugely popular bottle, a data-backed surprise, stacked peaks.
// Modern arc (rules 11-12): the bottle from frame 0 and five sample vials -> the only pre-1984 perfume among our 200
// most-rated (a dot timeline) -> two rows of samples, she picks 5 -> the aldehyde molecule -> one in three perfumes by
// the 1960s (decade bars) -> a thousand jasmine flowers -> the twist: she owned 10% -> 2% in 1947 -> Monroe's answer
// -> the Guinness record -> payoff -> the app -> the only comment ask (rule 13: never mid-video).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/chanel-no5.json'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { Lines } from '../../engine/components/lines'
import { Molecule, Note, Plinth, Vial } from '../../engine/components/props'
import { CommentBox, Donut, FollowButton, PhoneMock, Turntable } from '../../engine/components/showcase'
import { Bottle, Particles, Stage } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], white: '#ece7df' }
const fmt = (n: number) => n.toLocaleString('en-US')
const NO5 = 28711
const EDP = 40069
const MODERN = [485, 707, 75805, 1018, 210, 1825, 31861, 33519, 9828, 611]
const CLIPS = 'clips/chanel-no5'

// ------------------------------------------------------------------------------------------------ 1. hook: sample number five
function Hook() {
  const frame = useCurrentFrame()
  const cStarted = useCue('started', 82)
  const cFive = useCue('five', 120)
  const pick = ramp(frame, cFive - 4, cFive + 10, out3)
  return (
    <Stage from="warm">
      <Bottle id={NO5} x={540} floor={1240} h={560} reflection={0.2} opacity={ramp(frame, 0, 5)} />
      {[1, 2, 3, 4, 5].map((n, i) => (
        <Vial key={n} x={220 + i * 160} floor={1500} h={200} label={String(n)} at={cStarted + i * 3} pick={n === 5 ? pick : 0} dim={n === 5 ? 0 : pick} />
      ))}
      <DustBurst x={860} y={1300} start={cFive + 4} count={200} radius={240} />
      <Lines cards={[
        { segs: [{ t: 'The most famous perfume', cue: 'The' }, { t: 'in the world…', big: true, hl: HL.gold, cue: 'in', br: true }], size: 140 },
        { segs: [{ t: 'started as', cue: 'started' }, { t: 'sample No. 5.', big: true, hl: HL.twist, cue: 'sample', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={cStarted} src="ticks" volume={0.22} dur={16} />
      <Sfx at={cFive + 4} src="shimmer" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. the oldest of the 200 most-rated
function Oldest() {
  const frame = useCurrentFrame()
  const cEvery = useCue('every', 98)
  const cThis = useCue('This', 184)
  const cTwenty = useCue('Nineteen', 207, { nth: 2 })
  const x0 = 110
  const x1 = 970
  const X = (y: number) => x0 + ((y - 1920) / (2026 - 1920)) * (x1 - x0)
  const years = (data.top200_years as (number | null)[]).filter((y): y is number => !!y).sort((a, b) => a - b)
  const stack: Record<number, number> = {}
  const dots = years.map((y, i) => ({ y, i, k: (stack[y] = (stack[y] ?? 0) + 1) - 1 }))
  const fillDur = 40
  const no5 = ramp(frame, cThis - 4, cThis + 10, out3)
  const base = 1300
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      {/* the axis */}
      <div style={{ position: 'absolute', left: x0, width: x1 - x0, top: base + 14, height: 4, borderRadius: 2, background: sand[300], opacity: ramp(frame, 0, 10) }} />
      {[1921, 1950, 1984, 2025].map((y) => (
        <div key={y} style={{ position: 'absolute', left: X(y) - 60, width: 120, top: base + 30, textAlign: 'center', fontFamily: font.sans, fontWeight: y === 1921 || y === 1984 ? 750 : 600, fontSize: 30,
          color: y === 1921 ? ember[600] : sand[600], fontVariantNumeric: 'tabular-nums', opacity: y === 1921 ? no5 : ramp(frame, 4, 14) }}>{y}</div>
      ))}
      {dots.map((d) => {
        if (d.y === 1921) return null
        const t0 = 4 + (d.i / dots.length) * (cEvery - 4 + fillDur * 0.5)
        const p = ramp(frame, t0, t0 + 6, out3)
        return <div key={d.i} style={{ position: 'absolute', left: X(d.y) - 7, top: base - 16 - d.k * 17 - (1 - p) * 30, width: 14, height: 14, borderRadius: 99, background: sand[500], opacity: p * 0.85 }} />
      })}
      {/* No 5, alone in 1921 */}
      <div style={{ position: 'absolute', left: X(1921) - 13, top: base - 20, width: 26, height: 26, borderRadius: 99, background: ember[500], opacity: no5, transform: `scale(${0.6 + 0.4 * no5})` }} />
      <Bottle id={NO5} x={X(1921) + 40} floor={base - 40} h={300 * no5 + 0.1} reflection={0} opacity={no5} />
      <div style={{ position: 'absolute', left: X(1921) + 20, width: X(1984) - X(1921) - 40, top: base + 82, opacity: ramp(frame, cTwenty + 6, cTwenty + 18), textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 30, color: ember[600] }}>
        ← {data.gap_years} years →
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', opacity: ramp(frame, cEvery, cEvery + 12), fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[600] }}>
        the 200 most-rated perfumes in Scent Atlas, by launch year
      </div>
      <Lines cards={[
        { segs: [{ t: 'Of the 200 most-rated perfumes in our catalogue,', cue: 'Of' }, { t: 'every other one', big: true, hl: HL.num, cue: 'every', br: true }, { t: 'was born after 1984.', cue: 'was', br: true }], size: 120 },
        { segs: [{ t: 'This one?', cue: 'This' }, { t: '1921.', big: true, hl: HL.twist, cue: 'Nineteen', nth: 2 }], size: 160 },
      ]} />
      <Watermark />
      <Sfx at={4} src="ticks" volume={0.2} dur={cEvery + Math.round(fillDur * 0.5)} />
      <Sfx at={cThis} src="impact-deep" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. two rows of samples; she picks 5
function Sample() {
  const frame = useCurrentFrame()
  const cRows = useCue('rows', 94)
  const cFive = useCue('five', 152)
  const cName = useCue('name', 188)
  const pick = ramp(frame, cFive - 4, cFive + 10, out3)
  const rowA = ['1', '2', '3', '4', '5']
  const rowB = ['20', '21', '22', '23', '24']
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      {rowB.map((n, i) => <Vial key={n} x={230 + i * 155} floor={960} h={170} label={n} at={cRows + 4 + i * 2} dim={pick} />)}
      {rowA.map((n, i) => <Vial key={n} x={230 + i * 155} floor={1180} h={170} label={n} at={cRows - 4 + i * 2} pick={n === '5' ? pick : 0} dim={n === '5' ? 0 : pick} />)}
      <Plinth x={540} top={1400} w={420} h={200} name="Ernest Beaux · 1921" nameSize={28} at={0} />
      <Bottle id={NO5} x={540} floor={1402} h={190} reflection={0} opacity={ramp(frame, 0, 8)} />
      <DustBurst x={850} y={1080} start={cFive + 2} count={180} radius={220} />
      <Lines cards={[
        { segs: [{ t: 'The perfumer, Ernest Beaux, showed Coco Chanel', cue: 'The' }, { t: 'two rows of samples.', big: true, hl: HL.num, cue: 'two', br: true }], size: 110 },
        { segs: [{ t: 'She picked', cue: 'She' }, { t: 'number five,', big: true, hl: HL.twist, cue: 'number' }, { t: 'and kept the name.', cue: 'and', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cRows - 4} src="ticks" volume={0.22} dur={20} />
      <Sfx at={cFive + 2} src="pop" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. aldehydes: a lab-made molecule
function Aldehydes() {
  const frame = useCurrentFrame()
  const cLab = useCue('lab-made', 40)
  const cAld = useCue('aldehydes', 85)
  const cBold = useCue('bold', 149)
  const pill = ramp(frame, cAld - 4, cAld + 8, out3)
  return (
    <Stage from="warm" to="cool" t={0.25}>
      <Molecule x={170} y={900} n={10} bond={78} at={cLab - 6} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1020, textAlign: 'center', opacity: pill, transform: `translateY(${(1 - pill) * 20}px)` }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: `0 20px 34px -22px rgba(60,40,20,.5), inset 0 0 0 3px ${ember[300]}`, fontFamily: font.sans, fontWeight: 750, fontSize: 44, color: sand[900] }}>aldehyde</span>
      </div>
      <Bottle id={NO5} x={540} floor={1500} h={330} reflection={0.18} opacity={ramp(frame, 0, 8)} />
      <Particles kind="mist" count={60} seed={7} start={cBold - 6} area={[250, 1050, 830, 1480]} rise={1.4} />
      <DustBurst x={540} y={1250} start={cBold} count={200} radius={260} />
      <Lines cards={[
        { segs: [{ t: 'Its secret was a', cue: 'Its' }, { t: 'lab-made molecule:', big: true, hl: HL.white, cue: 'lab-made', br: true }], size: 120 },
        { segs: [{ t: 'aldehydes,', big: true, hl: HL.twist, cue: 'aldehydes' }, { t: 'used in a dose that was', cue: 'used', br: true }, { t: 'bold for its time.', big: true, hl: HL.gold, cue: 'bold', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cLab - 6} src="ticks" volume={0.22} dur={26} />
      <Sfx at={cAld} src="pop" volume={0.3} />
      <Sfx at={cBold} src="perfume-spray" volume={0.3} dur={24} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. one in three by the 1960s
function Third() {
  const frame = useCurrentFrame()
  const cFollowed = useCue('followed', 30)
  const cOne = useCue('one', 100)
  const dec = Object.entries(data.aldehydes_by_decade) as [string, { share: number }][]
  const max = 0.36
  const bw = 58
  const gap = 12
  const x0 = (1080 - dec.length * (bw + gap) + gap) / 2
  const base = 1380
  const H = 520
  const growDur = 36
  return (
    <Stage from="cool" to="neutral" t={0.4}>
      {dec.map(([d, v], i) => {
        const g = ramp(frame, cFollowed + i * (growDur / dec.length), cFollowed + i * (growDur / dec.length) + 12, out3)
        const h = (v.share / max) * H * g
        const hot = d === '1960'
        const no5 = d === '1920'
        return (
          <div key={d}>
            <div style={{ position: 'absolute', left: x0 + i * (bw + gap), width: bw, top: base - h, height: h, borderRadius: '10px 10px 4px 4px',
              background: hot ? `linear-gradient(180deg, ${ember[400]}, ${ember[600]})` : no5 ? '#e6c77d' : sand[300] }} />
            <div style={{ position: 'absolute', left: x0 + i * (bw + gap) - 10, width: bw + 20, top: base + 12, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 22, color: sand[500],
              fontVariantNumeric: 'tabular-nums' }}>{`'${d.slice(2)}s`}</div>
            {(hot || d === '2020') && (
              <div style={{ position: 'absolute', left: x0 + i * (bw + gap) - 40, width: bw + 80, top: base - h - 56, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 34,
                color: hot ? ember[600] : sand[700], fontVariantNumeric: 'tabular-nums', opacity: ramp(frame, hot ? cOne - 4 : cOne + 10, hot ? cOne + 6 : cOne + 20) }}>{(v.share * 100).toFixed(hot ? 0 : 1)}%</div>
            )}
            {no5 && <div style={{ position: 'absolute', left: x0 + i * (bw + gap) - 30, width: bw + 60, top: base - h - 50, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 24, color: '#a07a22', opacity: g }}>No 5</div>}
          </div>
        )
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], opacity: ramp(frame, cFollowed, cFollowed + 12) }}>
        share of each decade's perfumes listing aldehydes · Scent Atlas
      </div>
      <Lines cards={[
        { segs: [{ t: 'And perfume', cue: 'And' }, { t: 'followed.', big: true, hl: HL.num, cue: 'followed' }], size: 150 },
        { segs: [{ t: 'By the 1960s,', cue: 'By' }, { t: 'one in three', big: true, hl: HL.twist, cue: 'one', br: true }, { t: 'new perfumes in our catalogue had aldehydes.', cue: 'new', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cFollowed} src="ticks" volume={0.25} dur={growDur + 12} />
      <Sfx at={cOne} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. a thousand jasmine flowers
function Jasmine() {
  const frame = useCurrentFrame()
  const cGrasse = useCue('Grasse', 48)
  const cThousand = useCue('thousand', 146)
  const cDawn = useCue('picked', 190)
  const N = 1000
  const COLS = 50
  const fill = 34
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ position: 'absolute', left: 90, top: 640, transform: `rotate(-4deg) translateY(${(1 - ramp(frame, 0, 14, out3)) * 240}px)` }}>
        <PhoneMock w={310} video={`${CLIPS}/jasmine-picking-cna.mp4`} at={0} credit="@channelnewsasia" />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 700, transform: `rotate(4deg) translateY(${(1 - ramp(frame, cGrasse - 10, cGrasse + 4, out3)) * 300}px)`, opacity: ramp(frame, cGrasse - 10, cGrasse) }}>
        <PhoneMock w={310} video={`${CLIPS}/no5-icon-jasmine-bottle.mp4`} at={cGrasse - 10} credit="@chanel.beauty" />
      </div>
      <Bottle id={NO5} x={540} floor={1250} h={260} reflection={0} opacity={ramp(frame, 0, 10)} />
      {/* a thousand flowers, counted in */}
      {Array.from({ length: N }, (_, i) => {
        const t0 = cThousand - 8 + (i / N) * fill
        const p = interpolate(frame, [t0, t0 + 4], [0, 1], clamp)
        if (p <= 0) return null
        const c = i % COLS
        const r = Math.floor(i / COLS)
        return <div key={i} style={{ position: 'absolute', left: 92 + c * 18, top: 1310 + r * 11, width: 9, height: 9, borderRadius: 99, background: '#fffdf6', boxShadow: '0 0 0 1px rgba(200,180,120,.6)', opacity: p }} />
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[700], opacity: ramp(frame, cThousand + fill - 8, cThousand + fill + 2) }}>
        ≈ {fmt(N)} jasmine flowers · one 30 ml bottle (Chanel)
      </div>
      <Lines cards={[
        { segs: [{ t: 'Its heart still grows near', cue: 'Its' }, { t: 'Grasse.', big: true, hl: HL.white, cue: 'Grasse' }], size: 150 },
        { segs: [{ t: 'Chanel says one small bottle holds about', cue: 'Chanel' }, { t: 'a thousand jasmine flowers,', big: true, hl: HL.gold, cue: 'a', br: true }, { t: 'picked by hand at dawn.', cue: 'picked', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Sfx at={cGrasse - 10} src="card-swipe" volume={0.3} />
      <Sfx at={cThousand - 8} src="ticks" volume={0.25} dur={fill + 4} />
      <Sfx at={cDawn} src="shimmer" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the twist: she owned ten percent
function Twist() {
  const frame = useCurrentFrame()
  const cTwist = useCue('twist', 26)
  const cTen = useCue('ten', 120)
  return (
    <Stage from="warm" to="neutral" t={ramp(frame, cTen - 10, cTen + 10) * 0.3}>
      <Bottle id={NO5} x={290} floor={1450} h={460} reflection={0.2} opacity={ramp(frame, 0, 8)} />
      <Donut cx={730} cy={1080} r={200} value={0.1} at={cTen - 4} dur={20} label="Coco Chanel's share, 1924" />
      <DustBurst x={730} y={1080} start={cTen + 16} count={160} radius={240} />
      <Lines cards={[
        { segs: [{ t: "But here's the", cue: 'But' }, { t: 'twist.', big: true, hl: HL.twist, cue: 'twist' }], size: 150 },
        { segs: [{ t: 'The woman whose name is on the bottle owned', cue: 'woman' }, { t: 'just 10% of it.', big: true, hl: HL.gold, cue: 'just', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cTwist} src="impact-deep" volume={0.3} />
      <Sfx at={cTen - 4} src="ticks" volume={0.22} dur={20} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. 1924 -> 1947: two percent of its sales
function Settled() {
  const frame = useCurrentFrame()
  const cOver = useCue('over', 48)
  const cIn = useCue('In', 96)
  const cTwo = useCue('two', 154)
  const run = ramp(frame, cOver - 6, cOver + 26)
  const x0 = 140
  const x1 = 940
  const pill = ramp(frame, cTwo - 4, cTwo + 8, out3)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ position: 'absolute', left: x0, width: x1 - x0, top: 1000, height: 18, borderRadius: 9, background: sand[200] }} />
      <div style={{ position: 'absolute', left: x0, width: (x1 - x0) * run, top: 1000, height: 18, borderRadius: 9, background: `linear-gradient(90deg, ${ember[300]}, ${ember[600]})` }} />
      {[[1924, x0], [1947, x1]].map(([y, x]) => (
        <div key={y} style={{ position: 'absolute', left: Number(x) - 70, width: 140, top: 1040, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 40, color: y === 1947 ? ember[600] : sand[800],
          fontVariantNumeric: 'tabular-nums', opacity: y === 1947 ? ramp(frame, cIn - 4, cIn + 6) : 1 }}>{y}</div>
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 32, color: sand[600], opacity: ramp(frame, cOver, cOver + 10) }}>23 years</div>
      <Bottle id={NO5} x={540} floor={1480} h={300} reflection={0.15} opacity={ramp(frame, 0, 8)} />
      <div style={{ position: 'absolute', left: 620, top: 1260, opacity: pill, transform: `scale(${0.8 + 0.2 * pill}) rotate(-4deg)` }}>
        <span style={{ display: 'inline-block', padding: '14px 28px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 40, fontVariantNumeric: 'tabular-nums' }}>2% of its sales</span>
      </div>
      <Lines cards={[
        { segs: [{ t: 'She fought for more for', cue: 'She' }, { t: 'over 20 years.', big: true, hl: HL.num, cue: 'over', br: true }], size: 140 },
        { segs: [{ t: 'In 1947, she settled for', cue: 'In' }, { t: '2% of its sales.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cOver - 6} src="ticks" volume={0.22} dur={32} />
      <Sfx at={cTwo} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. Monroe's answer
function Monroe() {
  const frame = useCurrentFrame()
  const cBed = useCue('bed', 76)
  const cAnswer = useCue('answer', 101)
  const moon = ramp(frame, 0, 16, out3)
  return (
    <Stage from="cool" to="warm" t={ramp(frame, cAnswer - 10, cAnswer + 20) * 0.5}>
      {/* a crescent moon on the wall, a nightstand, the bottle */}
      <svg width={180} height={180} style={{ position: 'absolute', left: 800, top: 650, opacity: moon }}>
        <circle cx="90" cy="90" r="70" fill="#f3e6c4" />
        <circle cx="122" cy="72" r="64" fill="#f1ece4" />
      </svg>
      <div style={{ position: 'absolute', left: 300, width: 480, top: 1300, height: 34, borderRadius: 8, background: 'linear-gradient(180deg, #d9c3a5, #b8996f)', boxShadow: '0 16px 24px -12px rgba(60,40,20,.4)', opacity: ramp(frame, 0, 10) }} />
      <div style={{ position: 'absolute', left: 330, width: 420, top: 1334, height: 200, background: 'linear-gradient(90deg, #e8dccb, #f6efe5 50%, #e2d4c0)', opacity: ramp(frame, 0, 10) }} />
      <Bottle id={NO5} x={540} floor={1302} h={340} reflection={0} opacity={ramp(frame, 0, 8)} />
      <Note x={90} y={700} w={560} rot={-3} at={cAnswer + 4} quote="Chanel No 5." by="Marilyn Monroe, asked what she wore to bed" />
      <Particles kind="mist" count={40} seed={5} start={cBed} area={[300, 900, 780, 1300]} rise={0.8} opacity={0.7} />
      <Lines cards={[
        { segs: [{ t: 'Then Marilyn Monroe was asked what she', cue: 'Then' }, { t: 'wore to bed.', big: true, hl: HL.white, cue: 'wore', br: true }], size: 130 },
        { segs: [{ t: 'Her answer:', cue: 'Her' }, { t: 'Chanel No 5.', big: true, hl: HL.gold, cue: 'Chanel', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cAnswer + 4} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. the Guinness record
function Guinness() {
  const frame = useCurrentFrame()
  const cFilm = useCue('film', 58)
  const cGuinness = useCue('Guinness', 82)
  const cMost = useCue('most', 114)
  const run = ramp(frame, cMost - 6, cMost + 26, out3)
  const ph = ramp(frame, cFilm - 12, cFilm + 2, out3)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <div style={{ position: 'absolute', left: 90, top: 680, opacity: ph, transform: `rotate(-4deg) translateY(${(1 - ph) * 260}px)` }}>
        <PhoneMock w={330} video={`${CLIPS}/no5-edp-snow.mp4`} at={cFilm - 12} credit="@chanel.beauty" />
      </div>
      <Bottle id={EDP} x={790} floor={1100} h={300} reflection={0.15} opacity={ramp(frame, 0, 8)} />
      <div style={{ position: 'absolute', left: 520, width: 520, top: 1170, textAlign: 'center', opacity: ramp(frame, cMost - 8, cMost) }}>
        <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 76, letterSpacing: '-0.04em', color: sand[900], fontVariantNumeric: 'tabular-nums' }}>${fmt(Math.round(33000000 * run))}</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 26, color: sand[600] }}>the 2004 No 5 film · Guinness World Records</div>
      </div>
      <div style={{ position: 'absolute', left: 560, top: 1340, opacity: ramp(frame, cGuinness - 4, cGuinness + 8, out3) }}>
        <span style={{ display: 'inline-block', padding: '12px 24px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 30, color: sand[900] }}>most expensive TV commercial</span>
      </div>
      <DustBurst x={790} y={1240} start={cMost + 26} count={200} radius={260} />
      <Lines cards={[
        { segs: [{ t: 'And in 2004, its film became what Guinness lists as', cue: 'And' }, { t: 'the most expensive', big: true, hl: HL.gold, cue: 'most', br: true }, { t: 'TV commercial ever.', big: true, hl: HL.twist, cue: 'TV', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cFilm - 12} src="card-swipe" volume={0.3} />
      <Sfx at={cMost - 6} src="counter-run" volume={0.3} dur={32} />
      <Sfx at={cMost + 26} src="stamp-thud" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. payoff: still among the most-rated
function Payoff({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cStill = useCue('still', 90)
  let ang = 0
  for (let f = 0; f < frame; f++) ang += interpolate(f, [0, cStill, cStill + 30, dur], [0.006, 0.01, 0.02, 0.016], clamp)
  return (
    <Stage from="warm">
      <Turntable ids={MODERN} cx={540} cy={1260} rx={400} ry={100} h={300} angle={ang} appear={cStill - 10} />
      <Bottle id={NO5} x={540} floor={1300} h={480} reflection={0.18} opacity={ramp(frame, 0, 8)} />
      <DustBurst x={540} y={1060} start={cStill + 4} count={300} radius={420} />
      <Lines cards={[
        { segs: [{ t: '105 years later,', big: true, hl: HL.num, cue: 'A' }, { t: 'sample number five still sits among the', cue: 'sample', br: true }, { t: 'most-rated perfumes on earth.', big: true, hl: HL.gold, cue: 'most-rated', br: true }], size: 110 },
      ]} />
      <Watermark />
      <Sfx at={cStill + 4} src="sparkle-chime" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the app
function App() {
  const frame = useCurrentFrame()
  const cModern = useCue('modern', 68)
  const ph = ramp(frame, 0, 18, out3)
  return (
    <Stage from="warm">
      <Bottle id={NO5} x={230} floor={1480} h={380} reflection={0.2} opacity={ramp(frame, 0, 10)} />
      <div style={{ position: 'absolute', left: 460, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={470} screen="screens/no5-perfume.jpg" stops={[[0, 0], [cModern - 12, 0], [cModern + 12, 2940]]} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }, { t: 'and see which', cue: 'and', br: true }, { t: 'modern perfumes smell closest.', big: true, hl: HL.gold, cue: 'modern' }], size: 110 },
      ]} />
      <Watermark />
      <Sfx at={cModern + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 13. the ask (the only comment prompt)
function Cta() {
  const cComment = useCue('Comment', 8)
  const cShelf = useCue('shelf', 61)
  const cFollow = useCue('follow', 86)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="My grandmother's No 5 ✨" at={cComment + 6} post={cShelf + 10} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Comment the', cue: 'Comment' }, { t: 'oldest perfume', big: true, hl: HL.gold, cue: 'oldest', br: true }, { t: 'on your shelf.', cue: 'on', br: true }], size: 140 },
        { segs: [{ t: 'And follow for the', cue: 'follow' }, { t: 'next one.', big: true, hl: HL.twist, cue: 'next', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cShelf + 10} src="pop" volume={0.35} />
      <Sfx at={cFollow + 6} src="tick" volume={0.45} />
    </Stage>
  )
}

function End() {
  const frame = useCurrentFrame()
  const w = ramp(frame, 32, 48, out3)
  return (
    <Stage from="warm">
      <DustLogo cx={540} cy={820} size={330} start={0} dur={40} />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 1040, opacity: w, transform: `translateY(${(1 - w) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Wordmark size={76} />
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>What's the oldest perfume on your shelf?</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 150, Comp: Hook, vo: script.hook },
  { id: 'oldest', dur: 250, Comp: Oldest, enter: 'blur', vo: script.oldest },
  { id: 'sample', dur: 210, Comp: Sample, enter: 'blur', vo: script.sample },
  { id: 'aldehydes', dur: 190, Comp: Aldehydes, enter: 'blur', vo: script.aldehydes },
  { id: 'third', dur: 200, Comp: Third, enter: 'blur', vo: script.third },
  { id: 'jasmine', dur: 250, Comp: Jasmine, enter: 'blur', vo: script.jasmine },
  { id: 'twist', dur: 160, Comp: Twist, enter: 'blur', vo: script.twist },
  { id: 'settled', dur: 210, Comp: Settled, enter: 'blur', vo: script.settled },
  { id: 'monroe', dur: 170, Comp: Monroe, enter: 'blur', vo: script.monroe },
  { id: 'guinness', dur: 200, Comp: Guinness, enter: 'blur', vo: script.guinness },
  { id: 'payoff', dur: 190, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'app', dur: 130, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 130, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
