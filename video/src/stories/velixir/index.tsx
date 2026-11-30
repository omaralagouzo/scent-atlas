// "Velixir: is the hype real?" - voice first (script.ts), reveals land on their words.
// Script structure under test (owner, 2026-11-30): hook -> super hook -> open loop -> body 1 -> rehook -> body 2 ->
// rehook -> body 3 -> payoff. The open loop is three glass panes; the third stays locked until "okay, one more".
// Studio look: light stage, bottles stand as objects (here: Greek gods on marble plinths), no cards around bottles.
// Numbers: src/data/velixir.json (fetch_assets.py --story velixir). Brand / retailer claims are said as claims.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import data from '../../data/velixir.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Source, Watermark } from '../../engine/components/chrome'
import { DustLogo } from '../../engine/components/dust'
import { Lines } from '../../engine/components/lines'
import { FocusRing } from '../../engine/components/objects'
import { ScoreRing } from '../../engine/components/perfume'
import { Laurel, Note, Pane, Plinth, Queue, Reel, ease } from '../../engine/components/props'
import { AccordTag, Bottle, Stage, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, medals, sand, status } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const HL = { gold: '#ecd9a6', twist: ember[200], num: '#e6dccd', blue: '#cfe0f5', green: '#d6ead0' }
const FLOOR = 1330
const byName = (n: string) => data.checks.find((c) => c.velixir.name === n)!
const ICARUS = byName('Icarus')
const PAIRS = [byName('Adonis'), byName('Aphrodite'), byName('Asteria')]
const GODS = data.checks.map((c) => c.velixir)
const N = data.catalog_count.toLocaleString('en-US')

const Num = ({ children, size = 40, color = sand[900], weight = 700 }: { children: React.ReactNode; size?: number; color?: string; weight?: number }) => (
  <span style={{ fontFamily: font.sans, fontWeight: weight, fontSize: size, letterSpacing: '-0.03em', color, fontVariantNumeric: 'tabular-nums' }}>{children}</span>
)

/** Rank pill: medal colours for 1-3 only (design system), ink otherwise; misses in the status red. */
function RankPill({ rank, at, x, y, size = 30 }: { rank: number | null; at: number; x: number; y: number; size?: number }) {
  const frame = useCurrentFrame()
  const p = out3(interpolate(frame, [at - 8, at + 2], [0, 1], clamp))
  if (p <= 0) return null
  const bg = rank === null ? status.destructive : rank === 1 ? medals.gold : rank === 2 ? medals.silver : rank === 3 ? medals.bronze : sand[900]
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${0.7 + 0.3 * p})`, opacity: p, padding: `${size * 0.25}px ${size * 0.6}px`, borderRadius: 999, background: bg,
      boxShadow: '0 10px 20px -12px rgba(40,30,20,.5)', whiteSpace: 'nowrap' }}>
      <Num size={size} color="#fff">{rank === null ? '200+' : `#${rank}`}</Num>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const frame = useCurrentFrame()
  const cFor = useCue('for', 108)
  const cGreek = useCue('Greek', 155)
  const cGod = useCue('god', 162)
  const away = ease(frame, cFor - 6, cFor + 10)
  const d = useDrop(cGreek + 2, 340, 10)
  return (
    <Stage from="warm" to="neutral" t={away}>
      <div style={{ opacity: 1 - away, filter: away > 0 ? `blur(${away * 14}px)` : undefined, transform: `scale(${1 + away * 0.06})` }}>
        <Queue at={0} count={13} floor={FLOOR} />
      </div>
      {away > 0 && <Plinth x={540} top={1150} w={300} h={260} name="Icarus" at={cFor} />}
      {d.visible && <Bottle id={ICARUS.velixir.id} x={540} floor={1152} h={560} lift={d.lift} scaleY={d.scaleY} reflection={0} opacity={interpolate(frame, [cGreek - 8, cGreek - 2], [0, 1], clamp)} />}
      <Laurel cx={540} cy={860} r={340} at={cGod} />
      <Lines cards={[
        { segs: [{ t: 'People queued outside a mall in' }, { t: 'Jakarta', big: true, hl: HL.twist, cue: 'Jakarta', br: true }, { t: 'before it even opened...', cue: 'before', br: true }], size: 130 },
        { segs: [{ t: 'for a perfume named after a', cue: 'for' }, { t: 'Greek god.', big: true, hl: HL.gold, cue: 'Greek', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Source start={10}>Velixir launch at Beautyhaul, Grand Indonesia, 30 Apr 2026: queue before opening, one bottle per person (retailer's report)</Source>
      <Sfx at={cFor} src="whoosh-air" volume={0.25} />
      <Sfx at={cGreek + 2} src="glass-set-down" volume={0.55} />
      <Sfx at={cGod + 6} src="sparkle-chime" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. super hook
function SuperHook({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cEngine = useCue('engine', 56)
  const scan = interpolate(frame, [cEngine - 10, cEngine + 26], [-80, 1160], clamp)
  const front = GODS.slice(0, 8)
  const back = GODS.slice(8)
  return (
    <Stage from="neutral">
      {back.map((g, i) => {
        const x = 140 + i * 133
        const at = 4 + i * 2
        const p = out3(interpolate(frame, [at, at + 12], [0, 1], clamp))
        return <Bottle key={g.id} id={g.id} x={x} floor={1120} h={230 * p + 0.01} blur={2.5} opacity={0.85 * p} reflection={0.12} />
      })}
      {front.map((g, i) => {
        const x = 80 + i * 131
        const at = 2 + i * 2
        const p = out3(interpolate(frame, [at, at + 12], [0, 1], clamp))
        const passed = scan > x
        return (
          <div key={g.id}>
            <Bottle id={g.id} x={x} floor={FLOOR} h={300} lift={(1 - p) * 200} opacity={p} reflection={0.2} />
            {passed && <div style={{ position: 'absolute', left: x - 13, top: FLOOR + 30, width: 26, height: 26, borderRadius: 99, background: ember[500], transform: `scale(${Math.min(1, (scan - x) / 60)})` }} />}
          </div>
        )
      })}
      {/* the scan: a soft ember plane sweeping across the shelf */}
      <div style={{ position: 'absolute', left: scan - 60, top: 760, width: 120, height: 680, opacity: scan > -60 && scan < 1140 ? 1 : 0,
        background: `linear-gradient(90deg, transparent, ${ember[300]}55 45%, ${ember[500]} 50%, ${ember[300]}55 55%, transparent)` }} />
      <Lines cards={[
        { segs: [{ t: 'So we ran the whole brand through' }, { t: 'our engine.', big: true, hl: HL.num, cue: 'our', br: true }], size: 130 },
        { segs: [{ t: 'Is the', cue: 'Is' }, { t: 'hype real?', big: true, hl: HL.twist, cue: 'hype' }], size: 150, until: dur },
      ]} />
      <Watermark />
      <Sfx at={cEngine} src="whoosh-air" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. open loop
function Panes({ open3, pulse3 }: { open3?: number; pulse3?: number }) {
  const frame = useCurrentFrame()
  const pulse = pulse3 !== undefined ? Math.sin(Math.min(1, Math.max(0, (frame - pulse3) / 14)) * Math.PI) * 0.06 : 0
  const unlocked = open3 !== undefined && frame >= open3
  return (
    <>
      <Pane x={230} floor={FLOOR} at={4} w={270} h={380}><Num size={110} weight={750}>01</Num></Pane>
      <Pane x={540} floor={FLOOR} at={10} w={270} h={380}><Num size={110} weight={750}>02</Num></Pane>
      <div style={{ transform: `scale(${1 + pulse})`, transformOrigin: '850px 1330px' }}>
        <Pane x={850} floor={FLOOR} at={16} w={270} h={380} locked={!unlocked}><Num size={110} weight={750} color={ember[600]}>03</Num></Pane>
      </div>
    </>
  )
}
function Loop() {
  const cLast = useCue('last', 60)
  return (
    <Stage from="neutral">
      <Panes pulse3={cLast} />
      <Lines cards={[
        { segs: [{ t: 'Three things' }, { t: 'stood out.', big: true, cue: 'stood', br: true }], size: 140 },
        { segs: [{ t: 'The last one,', cue: 'The' }, { t: 'almost nobody', big: true, hl: HL.twist, cue: 'almost', br: true }, { t: 'talks about.', cue: 'talks', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cLast} src="tick" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. body 1: the gods
function Gods() {
  const frame = useCurrentFrame()
  const cIndo = useCue('Indonesia', 90)
  const cIc = useCue('Icarus', 175)
  const cAd = useCue('Adonis', 196)
  const cAp = useCue('Aphrodite', 220)
  const trio = [ICARUS.velixir, PAIRS[0].velixir, PAIRS[1].velixir]
  const cues = [cIc, cAd, cAp]
  const xs = [220, 540, 860]
  const drops = [useDrop(cIc + 2, 360, 10), useDrop(cAd + 2, 360, 10), useDrop(cAp + 2, 360, 10)]
  return (
    <Stage from="neutral" to="warm" t={0.35}>
      {trio.map((g, i) => (
        <div key={g.id}>
          <Plinth x={xs[i]} top={1150} w={250} h={250} name={g.name} at={cues[i] - 14} />
          {drops[i].visible && <Bottle id={g.id} x={xs[i]} floor={1152} h={430} lift={drops[i].lift} scaleY={drops[i].scaleY} reflection={0} opacity={interpolate(frame, [cues[i] - 8, cues[i] - 2], [0, 1], clamp)} />}
        </div>
      ))}
      <AccordTag name="Jakarta, Indonesia · since 2024-25" color={ember[500]} at={cIndo + 2} out={cIc - 10} x={540} y={900} size={34} />
      <Lines cards={[
        { segs: [{ t: "It's", cue: "It's" }, { t: 'Velixir.', big: true, hl: HL.gold, cue: 'Velixir' }], size: 150 },
        { segs: [{ t: 'Barely two years old, from', cue: 'Barely' }, { t: 'Indonesia,', big: true, cue: 'Indonesia', br: true }], size: 130 },
        { segs: [{ t: 'and every scent is a', cue: 'and' }, { t: 'god.', big: true, hl: HL.gold, cue: 'god', br: true }], size: 150 },
      ]} />
      <Watermark />
      {cues.map((c, i) => <Sfx key={i} at={c + 2} src="glass-set-down" volume={0.4} />)}
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. body 1: the catalogue
const SHORT: Record<string, string> = { 'Louis Vuitton': 'LV', 'Jean Paul Gaultier': 'JPG', 'Yves Saint Laurent': 'YSL', 'Parfums de Marly': 'PdM' }
function Catalog() {
  const frame = useCurrentFrame()
  const cPrints = useCue('prints', 42)
  const cLouis = useCue('Louis', 165)
  const rows = data.checks.slice(0, 9)
  const lv = data.checks.filter((c) => c.original.brand === 'Louis Vuitton')
  const page = out3(interpolate(frame, [2, 20], [0, 1], clamp))
  const lvIn = ease(frame, cLouis - 6, cLouis + 14)
  return (
    <Stage from="neutral">
      {/* the brand's own catalogue page */}
      <div style={{ position: 'absolute', left: 110, top: 600, width: 860, padding: '40px 46px', background: '#fffdf8', borderRadius: 8, opacity: page,
        transform: `translateY(${(1 - page) * 60 - lvIn * 110}px) rotate(${-1.5 + (1 - page) * 4}deg) scale(${1 - lvIn * 0.06})`, boxShadow: '0 40px 60px -40px rgba(60,40,20,.45)' }}>
        <div style={{ fontFamily: font.serif, fontSize: 44, letterSpacing: '0.3em', color: sand[800], marginBottom: 22 }}>VELIXIR</div>
        {rows.map((c, i) => {
          const at = cPrints + i * 4
          const p = out3(interpolate(frame, [at, at + 10], [0, 1], clamp))
          const isLv = c.original.brand === 'Louis Vuitton'
          const mark = isLv ? ease(frame, cLouis + i, cLouis + 10 + i) : 0
          return (
            <div key={c.velixir.id} style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '9px 10px', opacity: p, transform: `translateX(${(1 - p) * 24}px)`,
              borderBottom: `1px solid ${sand[100]}` }}>
              <div style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: `${mark * 100}%`, background: HL.twist, borderRadius: 6 }} />
              <span style={{ position: 'relative', fontFamily: font.serif, fontSize: 34, letterSpacing: '0.14em', color: sand[900] }}>{c.velixir.name.toUpperCase()}</span>
              <span style={{ position: 'relative', fontFamily: font.sans, fontWeight: 550, fontSize: 25, color: sand[600] }}>
                inspired by <b style={{ color: sand[900] }}>{SHORT[c.original.brand] ?? c.original.brand} {c.original.name.replace(/^LV /, '')}</b>
              </span>
            </div>
          )
        })}
      </div>
      {/* the Louis Vuitton originals walk on in front */}
      {lv.slice(0, 5).map((c, i) => (
        <Bottle key={c.original.id} id={c.original.id} x={190 + i * 175} floor={1440} h={300} opacity={lvIn} lift={(1 - lvIn) * -40 + (1 - lvIn) * 0} blur={(1 - lvIn) * 8} reflection={0.18}
          style={{ transform: `translateY(${(1 - out3(lvIn)) * 120}px)` }} />
      ))}
      <Lines cards={[
        { segs: [{ t: 'And their own catalogue prints exactly which perfume each god is', cue: 'And', size: 40 }, { t: 'inspired by.', big: true, hl: HL.num, cue: 'inspired', br: true }], size: 116 },
        { segs: [{ t: 'Most often?', cue: 'Most' }, { t: 'Louis Vuitton.', big: true, hl: HL.twist, cue: 'Louis', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Source start={10}>Velixir catalogue (Feb 2026) prints "inspired by" for every scent · Louis Vuitton: {lv.length} of the {data.checked} pairings we checked</Source>
      <Sfx at={cPrints} src="card-swipe" volume={0.35} />
      <Sfx at={cLouis} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. body 1: sold
function Sold() {
  const frame = useCurrentFrame()
  const cTwo = useCue('two', 50)
  const cNine = useCue('nine', 100)
  const cols = 9
  const heights = [3, 4, 5, 6, 8, 9, 11, 12, 14]
  const COLORS = ['#3d6fb0', '#c99a3a', '#d9567f', '#c4573a', '#2f8f8a', '#7b5ab0', '#3f9a55', '#b0402f', '#3aa58f']
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      {Array.from({ length: cols }, (_, c) => (
        <div key={c}>
          {Array.from({ length: heights[c] }, (_, k) => {
            const at = 4 + c * 6 + k * 1.6
            const p = out3(interpolate(frame, [at, at + 9], [0, 1], clamp))
            if (p <= 0) return null
            const x = 120 + c * 105
            const y = FLOOR - 40 - k * 44
            return (
              <svg key={k} viewBox="0 0 30 40" width={44} height={58} style={{ position: 'absolute', left: x - 22, top: y - 58 - (1 - p) * 220, opacity: p }}>
                <rect x="10" y="0" width="10" height="7" rx="1.5" fill="#c9a659" />
                <path d="M6 8 h18 l4 6 v22 a3 3 0 0 1 -3 3 h-20 a3 3 0 0 1 -3 -3 v-22 z" fill={COLORS[(c + k) % COLORS.length]} />
                <path d="M6 8 h18 l4 6 v22 a3 3 0 0 1 -3 3 h-20 a3 3 0 0 1 -3 -3 v-22 z" fill="url(#vx-shine)" />
                <defs><linearGradient id="vx-shine" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
                <rect x="11" y="18" width="8" height="12" rx="1" fill="#e6c773" opacity=".9" />
              </svg>
            )
          })}
          <div style={{ position: 'absolute', left: 120 + c * 105 - 40, width: 80, top: FLOOR + 6, textAlign: 'center', opacity: interpolate(frame, [cNine - 10, cNine], [0, 1], clamp) }}>
            <Num size={24} color={sand[500]} weight={600}>month {c + 1}</Num>
          </div>
        </div>
      ))}
      <AccordTag name="their own claim" color={sand[400]} at={cTwo + 8} x={540} y={FLOOR + 60} size={30} />
      <Lines cards={[{ segs: [{ t: 'They say they sold over', cue: 'They' }, { t: '200,000 bottles', big: true, hl: HL.num, cue: 'two', br: true }, { t: 'in nine months.', cue: 'in', br: true }], size: 120 }]} />
      <Watermark />
      <Source start={10}>Velixir catalogue (Feb 2026): "over 210,000 bottles in 9 months" · brand's claim, not independently verified</Source>
      <Sfx at={cTwo} src="counter-run" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. rehook: are they close?
function Rehook1() {
  const frame = useCurrentFrame()
  const cClose = useCue('close', 72)
  const p = ease(frame, 0, 20)
  const q = out3(interpolate(frame, [cClose - 4, cClose + 8], [0, 1], clamp))
  return (
    <Stage from="warm" to="cool" split>
      <Bottle id={ICARUS.velixir.id} x={-100 + p * 360} floor={FLOOR} h={560} reflection={0.2} />
      <Bottle id={ICARUS.original.id} x={1180 - p * 380} floor={FLOOR} h={600} reflection={0.2} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', opacity: q, transform: `scale(${0.6 + 0.4 * q})` }}>
        <Num size={150} weight={300} color={sand[700]}>≈</Num>
      </div>
      <Lines cards={[{ segs: [{ t: 'Okay.', cue: 'Okay' }, { t: 'But are they actually', cue: 'But', br: true }, { t: 'close?', big: true, hl: HL.twist, cue: 'close', br: true }], size: 170 }]} />
      <Watermark />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. body 2: Icarus
function Icarus() {
  const frame = useCurrentFrame()
  const cOut = useCue('Out', 75)
  const cBlue = useCue('Blue', 205)
  const cExact = useCue('exact', 240)
  const reel = data.reel.slice(0, 40)
  const showPair = ease(frame, cBlue - 2, cBlue + 14)
  const ic = ICARUS
  return (
    <Stage from="neutral" to="cool" t={showPair * 0.5}>
      <Reel names={[...reel, `${ic.original.name} · ${ic.original.brand}`]} land={<>{ic.original.name} <span style={{ color: sand[500], fontWeight: 500 }}>· {ic.original.brand}</span></>}
        badge={<span style={{ padding: '6px 18px', borderRadius: 999, background: medals.gold }}><Num size={34} color="#fff">#1</Num></span>}
        start={cOut} at={cBlue} x={70} y={600} w={940} rowH={86} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', opacity: interpolate(frame, [cOut, cOut + 10], [0, 1], clamp) }}>
        <Num size={28} color={sand[500]} weight={550}>searching {N} perfumes · all houses but Velixir</Num>
      </div>
      <Bottle id={ic.velixir.id} x={260 - showPair * 30} floor={1470} h={340} reflection={0.16} />
      <Bottle id={ic.original.id} x={830} floor={1470} h={360} reflection={0.16} opacity={showPair} lift={(1 - showPair) * 120} blur={(1 - showPair) * 8} />
      <div style={{ position: 'absolute', left: 455, top: 1200, opacity: interpolate(frame, [cExact - 14, cExact - 6], [0, 1], clamp) }}><ScoreRing value={ic.score ?? 0} size={170} start={cExact - 10} dur={22} /></div>
      <Lines cards={[
        { segs: [{ t: 'Their bestseller,', cue: 'Their' }, { t: 'Icarus.', big: true, hl: HL.gold, cue: 'Icarus' }], size: 130 },
        { segs: [{ t: 'Out of', cue: 'Out' }, { t: '140,000 perfumes,', big: true, hl: HL.num, cue: 'hundred' }], size: 118 },
        { segs: [{ t: 'its closest match by notes is', cue: 'its' }, { t: 'Blue Talisman.', big: true, hl: HL.blue, cue: 'Blue', br: true }], size: 118 },
        { segs: [{ t: 'The exact perfume it', cue: 'exact' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies' }], size: 130 },
      ]} />
      <Watermark />
      <Source start={10}>Scent Atlas engine · "smells like" Velixir Icarus, by notes + accords · {N} perfumes, other houses only · score {Math.round((ic.score ?? 0) * 100)}%</Source>
      <Sfx at={cOut} src="counter-run" volume={0.3} />
      <Sfx at={cBlue} src="impact-deep" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. body 2: top five
function Top5() {
  const frame = useCurrentFrame()
  const cues = [useCue('Adonis', 8), useCue('Aphrodite', 34), useCue('Asteria', 62)]
  const cAll = useCue('all', 96)
  const xs = [190, 540, 890]
  return (
    <Stage from="neutral">
      {PAIRS.map((c, i) => {
        const d = useDrop(cues[i] + 2, 340, 10) // eslint-disable-line react-hooks/rules-of-hooks
        return (
          <div key={c.velixir.id}>
            <Bottle id={c.original.id} x={xs[i] + 62} floor={FLOOR - 30} h={330} blur={1.5} opacity={0.9} reflection={0.12} />
            {d.visible && <Bottle id={c.velixir.id} x={xs[i] - 52} floor={FLOOR} h={340} lift={d.lift} scaleY={d.scaleY} reflection={0.18} opacity={interpolate(frame, [cues[i] - 6, cues[i]], [0, 1], clamp)} />}
            <RankPill rank={c.rank} at={cAll + i * 4} x={xs[i]} y={850} size={40} />
            <div style={{ position: 'absolute', left: xs[i] - 160, width: 320, top: FLOOR + 40, textAlign: 'center', opacity: interpolate(frame, [cues[i], cues[i] + 10], [0, 1], clamp) }}>
              <div style={{ fontFamily: font.serif, fontSize: 34, letterSpacing: '0.16em', color: sand[900] }}>{c.velixir.name.toUpperCase()}</div>
              <div style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 24, color: sand[500] }}>for {c.original.name}</div>
            </div>
          </div>
        )
      })}
      <Lines cards={[{ segs: [{ t: 'Adonis, Aphrodite, Asteria:', cue: 'Adonis' }, { t: 'all in the top five', big: true, hl: HL.num, cue: 'all', br: true }, { t: 'for their originals.', cue: 'for', br: true }], size: 112 }]} />
      <Watermark />
      <Source start={10}>Scent Atlas engine · where each original ranks in its Velixir's "smells like" list · {N} perfumes</Source>
      <Sfx at={cAll} src="ticks" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. rehook: one more
function Rehook2() {
  const cOne = useCue('one', 22)
  return (
    <Stage from="neutral">
      <Panes open3={cOne + 2} />
      <Lines cards={[{ segs: [{ t: 'Okay,', cue: 'Okay' }, { t: 'one more.', big: true, hl: HL.twist, cue: 'one' }], size: 150 }]} />
      <Watermark />
      <Sfx at={cOne + 2} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. body 3: misses
function Miss() {
  const frame = useCurrentFrame()
  const cLands = useCue('lands', 32)
  const cFour = useCue('Four', 60)
  const rows = [820, 1080, 1340]
  return (
    <Stage from="neutral">
      {data.checks.map((c, i) => {
        const row = Math.floor(i / 5)
        const col = i % 5
        const x = 150 + col * 195
        const floor = rows[row]
        const miss = c.rank === null
        const k = data.checks.filter((cc, j) => j < i && cc.rank === null).length
        const fallAt = cFour + k * 5
        const fall = miss ? interpolate(frame, [fallAt, fallAt + 16], [0, 1], { ...clamp, easing: (t) => t * t }) : 0
        const appear = out3(interpolate(frame, [2 + i, 14 + i], [0, 1], clamp))
        return (
          <div key={c.velixir.id}>
            <div style={{ position: 'absolute', left: x - 80, width: 160, top: floor, height: 6, borderRadius: 3, background: 'rgba(120,100,80,.18)', opacity: appear }} />
            <Bottle id={c.velixir.id} x={x} floor={floor} h={200} opacity={appear * (1 - fall * 0.85)} blur={fall * 4} reflection={0}
              style={{ transform: `translate(${fall * 60}px, ${fall * fall * 260}px) rotate(${fall * 85}deg)`, transformOrigin: '80% 100%' }} />
            <RankPill rank={c.rank} at={cLands + i * 1.5} x={x} y={floor + 14} size={24} />
          </div>
        )
      })}
      <Lines cards={[
        { segs: [{ t: 'Not every god', cue: 'Not' }, { t: 'lands.', big: true, hl: HL.twist, cue: 'lands' }], size: 150 },
        { segs: [{ t: `${data.outside200} of the ${data.checked}`, big: true, hl: HL.num, cue: 'Four' }, { t: "we checked don't even make our top 200.", cue: 'we', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Source start={10}>Scent Atlas engine · rank of each original in its Velixir's "smells like" list (top 200 shown) · by listed notes + accords</Source>
      {[0, 1, 2, 3].map((k) => <Sfx key={k} at={cFour + k * 5 + 16} src="tick" volume={0.25} />)}
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. body 3: longevity
function Last() {
  const cWhole = useCue('whole', 48)
  const cTen = useCue('ten', 100)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <Note x={90} y={640} rot={-3} at={cWhole} quote="will easily last you the entire work day" by="Fragrantica review · Velixir Uranus" accent={status.success} />
      <Note x={500} y={980} rot={2.5} at={cTen} quote="only lasts 10 mins on me" by="Fragrantica review · Velixir Asteria" accent={status.destructive} w={460} />
      <Lines cards={[
        { segs: [{ t: 'And reviewers say some last', cue: 'And' }, { t: 'the whole work day.', big: true, hl: HL.green, cue: 'whole', br: true }], size: 92 },
        { segs: [{ t: 'Others,', cue: 'Others' }, { t: 'ten minutes.', big: true, hl: HL.twist, cue: 'ten' }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cWhole} src="card-swipe" volume={0.3} />
      <Sfx at={cTen} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 13. payoff
function Payoff() {
  const frame = useCurrentFrame()
  const cScent = useCue('Scent', 92)
  const cClosest = useCue('closest', 172)
  const panel = out3(interpolate(frame, [cScent - 6, cScent + 12], [0, 1], clamp))
  const rowH = 86
  return (
    <Stage from="neutral" to="warm" t={0.25}>
      <Bottle id={ICARUS.velixir.id} x={270} floor={FLOOR} h={560 + frame * 0.2} reflection={0.22} />
      <div style={{ position: 'absolute', left: 520, top: 720, width: 500, opacity: panel, transform: `translateX(${(1 - panel) * 40}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
          <Logo size={44} />
          <span style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 30, letterSpacing: '-0.03em', color: sand[900] }}>Scent Atlas</span>
        </div>
        <div style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 44, letterSpacing: '-0.03em', color: sand[900] }}>Smells like Icarus</div>
        <div style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 24, color: sand[500], marginBottom: 18 }}>other houses · by notes and accords</div>
        {data.icarus_list.map((r, i) => {
          const at = cScent + 6 + i * 4
          const q = out3(interpolate(frame, [at, at + 10], [0, 1], clamp))
          return (
            <div key={r.id} style={{ position: 'absolute', top: 150 + i * rowH, left: 0, width: 500, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: q, transform: `translateY(${(1 - q) * 14}px)` }}>
              <div>
                <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[900], letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 380 }}>{r.name}</div>
                <div style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 22, color: sand[500] }}>{r.brand}</div>
              </div>
              <Num size={32}>{Math.round(r.score * 100)}%</Num>
            </div>
          )
        })}
        <FocusRing x={-14} y={150 - 12} w={528} h={rowH - 6} at={cClosest} r={20} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'So before you buy a god,', cue: 'So' }, { t: 'check the god.', big: true, hl: HL.twist, cue: 'check', br: true }], size: 130 },
        { segs: [{ t: 'Scent Atlas shows what every perfume', cue: 'Scent', size: 42 }, { t: 'really sits closest to.', big: true, hl: HL.num, cue: 'really', br: true }], size: 84 },
      ]} />
      <Watermark />
      <Sfx at={cClosest} src="shimmer" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 14. the question
function Close({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cIns = useCue('inspired', 40)
  const push = interpolate(frame, [0, dur], [0, 1], clamp)
  const tag = out3(interpolate(frame, [cIns - 8, cIns + 6], [0, 1], clamp))
  const swing = Math.sin((frame - cIns) * 0.2) * Math.exp(-Math.max(0, frame - cIns) / 30) * 10
  return (
    <Stage from="warm" to="cool" split>
      <Plinth x={300} top={1180} w={290} h={240} name="Icarus" />
      <Bottle id={ICARUS.velixir.id} x={300} floor={1182} h={470 + push * 30} reflection={0} />
      <Plinth x={790} top={1180} w={290} h={240} name="Blue Talisman" nameSize={24} />
      <Bottle id={ICARUS.original.id} x={790} floor={1182} h={500 + push * 30} reflection={0} />
      {/* the "inspired by" swing tag, hanging off Icarus */}
      <div style={{ position: 'absolute', left: 360, top: 830, opacity: tag, transform: `rotate(${8 + swing}deg) translateY(${(1 - tag) * -40}px)`, transformOrigin: '0 0' }}>
        <svg width={4} height={60} style={{ position: 'absolute', left: 30, top: -60 }}><line x1="2" y1="0" x2="2" y2="60" stroke={sand[400]} strokeWidth="2" /></svg>
        <div style={{ padding: '14px 22px', background: '#fffdf8', borderRadius: 8, boxShadow: '0 16px 26px -16px rgba(60,40,20,.45)', fontFamily: font.sans, fontSize: 24, color: sand[700], whiteSpace: 'nowrap' }}>
          inspired by <b style={{ color: sand[900] }}>Blue Talisman</b>
        </div>
      </div>
      <Lines cards={[
        { segs: [{ t: 'So is printing', cue: 'So' }, { t: '"inspired by"', big: true, hl: HL.gold, cue: 'inspired', br: true }, { t: 'on every bottle', cue: 'on', br: true }, { t: 'honest?', big: true, hl: HL.green, cue: 'honest' }], size: 116 },
        { segs: [{ t: 'Or just very good', cue: 'Or' }, { t: 'marketing?', big: true, hl: HL.twist, cue: 'marketing', br: true }], size: 150 },
      ]} />
      <Watermark />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ end card
function End() {
  const frame = useCurrentFrame()
  const w = out3(interpolate(frame, [32, 48], [0, 1], clamp))
  return (
    <Stage from="warm">
      <DustLogo cx={540} cy={820} size={330} start={0} dur={40} />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 1040, opacity: w, transform: `translateY(${(1 - w) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Wordmark size={76} />
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Check the god before you buy it.</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 150, Comp: Hook, vo: script.hook },
  { id: 'superhook', dur: 100, Comp: SuperHook, enter: 'blur', vo: script.superhook },
  { id: 'loop', dur: 110, Comp: Loop, enter: 'blur', vo: script.loop },
  { id: 'gods', dur: 200, Comp: Gods, enter: 'blur', vo: script.gods },
  { id: 'catalog', dur: 170, Comp: Catalog, enter: 'blur', vo: script.catalog },
  { id: 'sold', dur: 110, Comp: Sold, enter: 'blur', vo: script.sold },
  { id: 'rehook1', dur: 80, Comp: Rehook1, enter: 'blur', enterDur: 10, vo: script.rehook1 },
  { id: 'icarus', dur: 270, Comp: Icarus, enter: 'blur', vo: script.icarus },
  { id: 'top5', dur: 150, Comp: Top5, enter: 'blur', vo: script.top5 },
  { id: 'rehook2', dur: 50, Comp: Rehook2, enter: 'blur', enterDur: 10, vo: script.rehook2 },
  { id: 'miss', dur: 150, Comp: Miss, enter: 'blur', vo: script.miss },
  { id: 'last', dur: 120, Comp: Last, enter: 'blur', vo: script.last },
  { id: 'payoff', dur: 180, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'close', dur: 160, Comp: Close, enter: 'blur', vo: script.close },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
