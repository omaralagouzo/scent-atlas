// "Behind the Nose, Episode 1: Jeremy Fragrance" (NOSE-01). Voice first (script.ts). Positive, fragrance career only.
// Modern arc (rules 11-12): his own bottle and the blind-buy number from frame 0 -> EUR 25k goal, EUR 780k raised ->
// the series opener (SeriesCard, Episode 1) -> the boy band -> the store moment (an ember route to America, bottles
// with question marks) -> first review 2014 (Le Male vs 1 Million) -> the award and ten push-ups -> TikTok, "POWER"
// in our ember dust, his numbers -> the twist: Alberto Morillas made his bottle -> payoff -> the app -> the only
// comment ask, at the end (rule 13).
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { DustWords } from '../../engine/components/dusttext'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { Plinth } from '../../engine/components/props'
import { SeriesCard } from '../../engine/components/series'
import { CommentBox, FollowButton, PhoneMock } from '../../engine/components/showcase'
import { Bottle, Particles, Stage, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], ink: '#dcd8d3' }
const fmt = (n: number) => n.toLocaleString('en-US')
const OFFICE = 55166
const BACKERS = 5955
const CLIPS = 'clips/jeremy-fragrance'
const GERMANY: [number, number] = [53.14, 8.21] // Oldenburg
const USA: [number, number] = [40.71, -74.0]

/** The backers as a grid of dots (each dot = 10 people), counted in from `at` over `dur`. */
function Backers({ at, dur, x = 120, y = 1330, cols = 40 }: { at: number; dur: number; x?: number; y?: number; cols?: number }) {
  const frame = useCurrentFrame()
  const n = Math.round(BACKERS / 10)
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const t0 = at + (i / n) * dur
        const p = interpolate(frame, [t0, t0 + 4], [0, 1], clamp)
        if (p <= 0) return null
        return <div key={i} style={{ position: 'absolute', left: x + (i % cols) * 21.5, top: y + Math.floor(i / cols) * 13, width: 10, height: 10, borderRadius: 99, background: i % 7 === 0 ? ember[400] : sand[500], opacity: p * 0.9 }} />
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook: six thousand strangers, blind
function Hook() {
  const frame = useCurrentFrame()
  const cSix = useCue('Six', 14)
  const cBefore = useCue('before', 102)
  const count = Math.round(BACKERS * ramp(frame, cSix, cSix + 40, out3))
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <Bottle id={OFFICE} x={540} floor={1240} h={560} reflection={0.18} opacity={ramp(frame, 0, 5)} />
      <Backers at={cSix} dur={40} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 34, color: sand[700], fontVariantNumeric: 'tabular-nums', opacity: ramp(frame, cSix, cSix + 8) }}>
        {fmt(count)} backers · none had smelled it
      </div>
      <Lines cards={[
        { segs: [{ t: '6,000 strangers', big: true, hl: HL.num, cue: 'Six' }, { t: 'paid for this perfume…', cue: 'paid', br: true }], size: 150 },
        { segs: [{ t: 'before a single one of them had', cue: 'before' }, { t: 'smelled it.', big: true, hl: HL.twist, cue: 'smelled', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={cSix} src="ticks" volume={0.25} dur={40} />
      <Sfx at={cBefore} src="impact-deep" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. EUR 25k goal, EUR 780k raised
function Raised() {
  const frame = useCurrentFrame()
  const cGoal = useCue('goal', 12)
  const cRaised = useCue('raised', 96)
  const run = ramp(frame, cRaised - 4, cRaised + 40, out3)
  const raised = Math.round(780149 * run)
  const x0 = 120
  const W = 840
  const goalX = x0 + W * (25000 / 780149)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 130, letterSpacing: '-0.05em', color: sand[900], fontVariantNumeric: 'tabular-nums',
        opacity: ramp(frame, cRaised - 8, cRaised) }}>€{fmt(raised)}</div>
      <div style={{ position: 'absolute', left: x0, width: W, top: 920, height: 30, borderRadius: 15, background: sand[200], opacity: ramp(frame, cGoal - 6, cGoal + 4) }} />
      <div style={{ position: 'absolute', left: x0, width: Math.max(goalX - x0, W * run), top: 920, height: 30, borderRadius: 15, background: `linear-gradient(90deg, ${ember[300]}, ${ember[600]})`,
        opacity: ramp(frame, cGoal - 6, cGoal + 4) }} />
      <div style={{ position: 'absolute', left: goalX - 2, top: 900, width: 4, height: 70, background: sand[900], opacity: ramp(frame, cGoal, cGoal + 8) }} />
      <div style={{ position: 'absolute', left: goalX - 60, top: 980, width: 220, fontFamily: font.sans, fontWeight: 650, fontSize: 28, color: sand[700], opacity: ramp(frame, cGoal, cGoal + 8) }}>goal €25,000</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', opacity: ramp(frame, cRaised + 36, cRaised + 46, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 40, fontVariantNumeric: 'tabular-nums' }}>3,121% funded · Kickstarter, 2019</span>
      </div>
      <div style={{ position: 'absolute', left: 380, top: 1140, transform: `rotate(3deg) translateY(${(1 - ramp(frame, 0, 14, out3)) * 300}px)` }}>
        <PhoneMock w={320} video={`${CLIPS}/jf-office-factory.mp4`} at={0} credit="@jeremyfragrance" />
      </div>
      <Lines cards={[
        { segs: [{ t: 'The goal was', cue: 'The' }, { t: '€25,000.', big: true, hl: HL.num, cue: 'twenty-five' }], size: 150 },
        { segs: [{ t: 'It raised', cue: 'It' }, { t: '€780,000.', big: true, hl: HL.twist, cue: 'seven' }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cRaised - 4} src="counter-run" volume={0.3} dur={44} />
      <Sfx at={cRaised + 40} src="stamp-thud" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. the series opener
function Series() {
  const frame = useCurrentFrame()
  const cBehind = useCue('Behind', 22)
  const cJeremy = useCue('Jeremy', 168)
  const ph = ramp(frame, cJeremy - 22, cJeremy - 4, out3)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <Particles kind="mist" count={40} seed={6} start={0} area={[100, 700, 980, 1400]} opacity={0.6} />
      <SeriesCard name="Behind the Nose" episode={1} at={cBehind + 6} hold={Math.max(60, cJeremy - cBehind - 30)} tagline="the people behind the fragrance internet" />
      <div style={{ position: 'absolute', left: 540 - 190, top: 640, opacity: ph, transform: `translateY(${(1 - ph) * 300}px)` }}>
        <PhoneMock w={380} video={`${CLIPS}/jf-first-tiktok.mp4`} at={cJeremy - 22} credit="@jeremyfragrance" />
      </div>
      <Lines cards={[
        { segs: [{ t: 'This is', cue: 'This' }, { t: 'Behind the Nose:', big: true, hl: HL.gold, cue: 'Behind', br: true }, { t: 'the people who made fragrance a conversation.', cue: 'the', nth: 2, br: true }], size: 120 },
        { segs: [{ t: 'Episode one:', cue: 'Episode' }, { t: 'Jeremy Fragrance.', big: true, hl: HL.twist, cue: 'Jeremy', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cBehind + 6} src="riser-soft" volume={0.25} dur={30} fade={10} />
      <Sfx at={cJeremy} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. the boy band
function Boyband() {
  const frame = useCurrentFrame()
  const cWilliams = useCue('Williams', 60)
  const cPart = useCue('Part', 136)
  const sleeve = ramp(frame, 0, 14, out3) // on stage from the first frame; the name lands on its word
  const disc = ramp(frame, cPart - 6, cPart + 14, out3)
  return (
    <Stage from="warm">
      {/* a record sleeve, the disc slides out */}
      <div style={{ position: 'absolute', left: 250 + disc * 180, top: 760, width: 420, height: 420, borderRadius: '50%', opacity: sleeve,
        background: 'radial-gradient(circle, #f3e1c2 0 16%, #1b1714 17% 19%, #2a2420 20% 60%, #151210 61% 100%)', boxShadow: '0 30px 40px -24px rgba(30,20,10,.5)', transform: `rotate(${frame * 2}deg)` }} />
      <div style={{ position: 'absolute', left: 200, top: 740, width: 460, height: 460, borderRadius: 10, opacity: sleeve, transform: `translateY(${(1 - sleeve) * 80}px) rotate(-3deg)`,
        background: `linear-gradient(150deg, ${ember[200]}, #fff7ef 55%, ${sand[200]})`, boxShadow: '0 40px 60px -30px rgba(60,40,20,.5)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 34 }}>
        <div style={{ fontFamily: font.sans, fontWeight: 800, fontSize: 64, letterSpacing: '-0.03em', color: sand[900], opacity: ramp(frame, cPart - 4, cPart + 6) }}>PART SIX</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[700] }}>feat. Jeremy Williams · 2008</div>
      </div>
      <Particles kind="notes" count={26} seed={14} start={cWilliams} area={[120, 640, 980, 1400]} />
      <Lines cards={[
        { segs: [{ t: 'Before fragrance, he was', cue: 'Before' }, { t: 'Jeremy Williams,', big: true, hl: HL.gold, cue: 'Jeremy', br: true }], size: 130 },
        { segs: [{ t: 'a singer in a German boy band called', cue: 'a' }, { t: 'Part Six.', big: true, hl: HL.twist, cue: 'Part', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cWilliams} src="card-swipe" volume={0.3} />
      <Sfx at={cPart + 6} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. the store moment: what am I supposed to smell like?
function Spark({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cAmerica = useCue('America', 62)
  const cIdea = useCue('idea', 158)
  const q = ramp(frame, cIdea - 12, cIdea + 4)
  const BOTTLES = [3747, 430, 31861, 50757, 17, 9828]
  return (
    <Stage from="neutral" to="warm" t={q * 0.4}>
      <div style={{ position: 'absolute', left: 0, top: 560, opacity: 1 - q, filter: q > 0 ? `blur(${q * 10}px)` : undefined }}>
        <LightGlobe width={1080} height={1000} views={[{ at: 0, lat: 45, lon: 5, dist: 3.6 }, { at: dur, lat: 42, lon: -30, dist: 4.0 }]}
          pins={[{ lat: GERMANY[0], lon: GERMANY[1], at: 4, label: 'Oldenburg', big: true }, { lat: USA[0], lon: USA[1], at: cAmerica, label: 'America' }]}
          routes={[{ from: GERMANY, to: USA, at: 8, dur: cAmerica - 8, lift: 0.35 }]} />
      </div>
      {q > 0 && (
        <div style={{ opacity: q }}>
          {BOTTLES.map((id, i) => {
            const x = 150 + i * 156
            const p = ramp(frame, cIdea - 10 + i * 3, cIdea + 4 + i * 3, out3)
            return (
              <div key={id}>
                <Bottle id={id} x={x} floor={1300} h={250} reflection={0.12} opacity={p} lift={(1 - p) * 120} />
                <div style={{ position: 'absolute', left: x - 30, top: 960 + Math.sin(frame * 0.12 + i) * 8, width: 60, height: 60, borderRadius: 99, background: '#fff', opacity: p,
                  boxShadow: '0 12px 20px -12px rgba(60,40,20,.5)', textAlign: 'center', fontFamily: font.sans, fontWeight: 800, fontSize: 40, lineHeight: '60px', color: ember[600] }}>?</div>
              </div>
            )
          })}
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'Then, in an Abercrombie store in', cue: 'Then' }, { t: 'America,', big: true, hl: HL.gold, cue: 'America' }, { t: 'one thought stopped him.', cue: 'one', br: true }], size: 130 },
        { segs: [{ t: 'He had', cue: 'He' }, { t: 'no idea', big: true, hl: HL.twist, cue: 'no' }, { t: 'what he was supposed to smell like.', cue: 'what', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={8} src="whoosh-air" volume={0.25} />
      <Sfx at={cIdea - 10} src="ticks" volume={0.22} dur={26} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. first review, 2014: Le Male vs 1 Million
function First() {
  const frame = useCurrentFrame()
  const cTwenty = useCue('twenty', 22)
  const cLe = useCue('Le', 104)
  const cOne = useCue('One', 134)
  const a = useDrop(cLe + 2, 320, 12)
  const b = useDrop(cOne + 2, 320, 12)
  const vs = ramp(frame, cOne + 4, cOne + 14, out3)
  return (
    <Stage from="warm" split>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: ramp(frame, cTwenty - 4, cTwenty + 8, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>▶ his first video · June 2014</span>
      </div>
      <Plinth x={290} top={1260} w={330} h={200} at={0} />
      <Plinth x={790} top={1260} w={330} h={200} at={0} />
      {/* both bottles wait as ghosts on their plinths, then land sharp on their words */}
      {!a.visible && <Bottle id={430} x={290} floor={1262} h={400} reflection={0} opacity={0.25 * ramp(frame, 0, 10)} blur={5} />}
      {!b.visible && <Bottle id={3747} x={790} floor={1262} h={300} reflection={0} opacity={0.25 * ramp(frame, 0, 10)} blur={5} />}
      {a.visible && <Bottle id={430} x={290} floor={1262} h={400} lift={a.lift} scaleY={a.scaleY} reflection={0} />}
      {b.visible && <Bottle id={3747} x={790} floor={1262} h={300} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
      <div style={{ position: 'absolute', left: 540 - 60, top: 1040, width: 120, height: 120, borderRadius: 99, background: ember[500], color: '#fff', textAlign: 'center', lineHeight: '120px',
        fontFamily: font.sans, fontWeight: 800, fontSize: 48, opacity: vs, transform: `scale(${0.6 + 0.4 * vs})` }}>VS</div>
      <Lines cards={[
        { segs: [{ t: 'So in 2014, he filmed his', cue: 'So' }, { t: 'first review:', big: true, hl: HL.num, cue: 'first', br: true }], size: 140 },
        { segs: [{ t: 'Le Male,', big: true, hl: '#cfe0ef', cue: 'Le' }, { t: 'against', cue: 'against' }, { t: 'One Million.', big: true, hl: HL.gold, cue: 'One', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cLe + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cOne + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cOne + 6} src="stamp-thud" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the award, and ten one-handed push-ups
function Award() {
  const frame = useCurrentFrame()
  const cLincoln = useCue('Lincoln', 48)
  const cAward = useCue('award', 118)
  const cTen = useCue('ten', 171)
  const n = Math.min(10, Math.floor(interpolate(frame, [cTen - 2, cTen + 24], [0, 10], clamp)))
  const plaque = ramp(frame, 0, 14, out3)
  const win = ramp(frame, cAward - 4, cAward + 8, out3)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ position: 'absolute', left: 140, width: 800, top: 720, padding: '34px 30px', borderRadius: 24, opacity: plaque, transform: `translateY(${(1 - plaque) * 40}px)`,
        background: 'linear-gradient(160deg, #fffaf1, #f3e6cf)', boxShadow: '0 40px 60px -34px rgba(60,40,20,.45), inset 0 0 0 2px #e4c98e', textAlign: 'center' }}>
        <div style={{ fontFamily: font.serif, fontSize: 54, color: '#7a5a22' }}>The Fragrance Foundation Awards</div>
        <div style={{ marginTop: 8, fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[600] }}>Consumer Choice · Vlog · New York, 2018</div>
        <div style={{ marginTop: 16, display: 'inline-block', padding: '8px 22px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 28, letterSpacing: '0.06em',
          opacity: win, transform: `scale(${0.7 + 0.3 * win})` }}>WINNER</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[600], opacity: ramp(frame, cLincoln, cLincoln + 10) }}>Lincoln Center</div>
      <div style={{ position: 'absolute', left: 140, width: 800, top: 1150, display: 'flex', justifyContent: 'center', gap: 14 }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ width: 66, height: 66, borderRadius: 99, background: i < n ? ember[500] : 'rgba(255,255,255,.8)', boxShadow: 'inset 0 0 0 2px rgba(143,133,122,.3)', color: '#fff',
            textAlign: 'center', lineHeight: '66px', fontFamily: font.sans, fontWeight: 750, fontSize: 28, fontVariantNumeric: 'tabular-nums', transform: `scale(${i < n ? 1 : 0.8})`, opacity: ramp(frame, cTen - 10, cTen) }}>{i < n ? i + 1 : ''}</div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[800], opacity: ramp(frame, cTen + 24, cTen + 34) }}>one-handed push-ups, on stage</div>
      <DustBurst x={540} y={880} start={cAward} count={200} radius={320} />
      <Lines cards={[
        { segs: [{ t: 'Four years later, at Lincoln Center, he won a', cue: 'Four' }, { t: 'Fragrance Foundation award…', big: true, hl: HL.gold, cue: 'Fragrance', br: true }], size: 100 },
        { segs: [{ t: 'and dropped for', cue: 'and' }, { t: 'ten one-handed push-ups', big: true, hl: HL.twist, cue: 'ten', br: true }, { t: 'on stage.', cue: 'stage', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Sfx at={cAward} src="sparkle-chime" volume={0.3} />
      <Sfx at={cTen - 2} src="ticks" volume={0.25} dur={26} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. TikTok, POWER, the numbers today
function Power() {
  const frame = useCurrentFrame()
  const cTik = useCue('TikTok', 20)
  const cPower = useCue('Power', 82)
  const cToday = useCue('Today', 136)
  const cBillion = useCue('half', 220)
  const out = ramp(frame, cPower - 10, cPower + 2)
  const phones = [
    { v: 'jf-energy-power.mp4', x: 230, r: -8, at: cTik - 6 },
    { v: 'jf-1million-face.mp4', x: 540, r: 0, at: cTik + 2 },
    { v: 'jf-thumbs-up.mp4', x: 850, r: 8, at: cTik + 10 },
  ]
  const stat = (at: number) => ramp(frame, at - 4, at + 8, out3)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      {out < 1 && phones.map((p, i) => {
        const s = ramp(frame, p.at - 8, p.at + 6, out3)
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 150, top: 660, opacity: s * (1 - out), zIndex: i === 1 ? 2 : 1, filter: out > 0 ? `blur(${out * 10}px)` : undefined,
            transform: `translateY(${(1 - s) * 260}px) rotate(${p.r}deg) scale(${i === 1 ? 1.04 : 0.94})` }}>
            <PhoneMock w={300} video={`${CLIPS}/${p.v}`} at={p.at - 8} credit="@jeremyfragrance" />
          </div>
        )
      })}
      <DustWords keys={[{ at: cPower, text: 'POWER!' }, { at: cToday - 4, text: null }]} cx={540} cy={980} size={230} weight={800} maxWidth={940} step={3} morph={12} scatter={420} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        {[[`9.9M`, 'TikTok followers', cToday + 12], ['494M', 'YouTube views', cBillion + 6]].map(([n, l, at]) => (
          <span key={String(l)} style={{ padding: '18px 34px', borderRadius: 26, background: '#fff', boxShadow: '0 24px 40px -24px rgba(60,40,20,.45)', opacity: stat(Number(at)), transform: `scale(${0.85 + 0.15 * stat(Number(at))})` }}>
            <b style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 80, color: ember[600], letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{n}</b>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 32, color: sand[600], marginLeft: 14 }}>{l}</span>
          </span>
        ))}
      </div>
      <Lines cards={[
        { segs: [{ t: 'Then', cue: 'Then' }, { t: 'TikTok found him.', big: true, hl: HL.twist, cue: 'TikTok', br: true }], size: 130 },
        { segs: [{ t: 'One word,', cue: 'One' }, { t: 'Power,', big: true, hl: HL.gold, cue: 'Power' }, { t: 'became a meme.', cue: 'became', br: true }], size: 150 },
        { segs: [{ t: 'Today: almost', cue: 'Today' }, { t: '10 million followers,', big: true, hl: HL.num, cue: 'ten', br: true }, { t: 'and nearly half a billion views on YouTube.', cue: 'and', br: true }], size: 110 },
      ]} />
      <Watermark />
      <Sfx at={cTik - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cPower} src="impact-deep" volume={0.4} />
      <Sfx at={cToday + 12} src="pop" volume={0.3} />
      <Sfx at={cBillion + 6} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. the twist: Alberto Morillas made it
function Morillas() {
  const frame = useCurrentFrame()
  const cMorillas = useCue('Alberto', 94)
  const cCK = useCue('CK', 158)
  const cAcqua = useCue('Acqua', 186)
  const a = useDrop(cCK + 2, 300, 12)
  const b = useDrop(cAcqua + 2, 300, 12)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <Plinth x={540} top={1260} w={720} h={220} name="Alberto Morillas" nameSize={34} at={cMorillas - 8} />
      <Bottle id={OFFICE} x={540} floor={1262} h={420} reflection={0} opacity={ramp(frame, 0, 8)} />
      {a.visible && <Bottle id={276} x={290} floor={1262} h={300} lift={a.lift} scaleY={a.scaleY} reflection={0} />}
      {b.visible && <Bottle id={410} x={790} floor={1262} h={300} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
      <DustBurst x={540} y={1060} start={cMorillas} count={220} radius={300} />
      <Lines cards={[
        { segs: [{ t: 'And the perfume those strangers paid for? It was made by', cue: 'And' }, { t: 'Alberto Morillas,', big: true, hl: HL.gold, cue: 'Alberto', br: true }], size: 110 },
        { segs: [{ t: 'the perfumer behind', cue: 'the', nth: 2 }, { t: 'CK One', big: true, hl: HL.ink, cue: 'CK', br: true }, { t: 'and', cue: 'and', nth: 2 }, { t: 'Acqua di Giò.', big: true, hl: '#cfe0ef', cue: 'Acqua' }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cMorillas} src="shimmer" volume={0.3} />
      <Sfx at={cCK + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cAcqua + 2} src="glass-set-down" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. payoff: a bottle six thousand people bought blind
function Payoff() {
  const frame = useCurrentFrame()
  const cBottle = useCue('bottle', 51)
  return (
    <Stage from="warm">
      <Bottle id={OFFICE} x={540} floor={1240} h={520} reflection={0.18} opacity={ramp(frame, 0, 8)} />
      <Backers at={cBottle - 6} dur={30} />
      <DustBurst x={540} y={1000} start={cBottle + 4} count={300} radius={420} />
      <Lines cards={[
        { segs: [{ t: 'From a', cue: 'From' }, { t: 'boy band…', big: true, hl: HL.num, cue: 'boy' }, { t: 'to a bottle', cue: 'to', br: true }, { t: '6,000 people bought blind.', big: true, hl: HL.twist, cue: 'six', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cBottle - 6} src="ticks" volume={0.22} dur={30} />
      <Sfx at={cBottle + 4} src="sparkle-chime" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the app
function App() {
  const frame = useCurrentFrame()
  const cSmells = useCue('smells', 126, { nth: 2 })
  const ph = ramp(frame, 0, 18, out3)
  return (
    <Stage from="warm">
      <Bottle id={OFFICE} x={230} floor={1480} h={400} reflection={0.2} opacity={ramp(frame, 0, 10)} />
      <div style={{ position: 'absolute', left: 460, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={470} screen="screens/jf-perfume.jpg" stops={[[0, 0], [cSmells - 12, 0], [cSmells + 12, 2770]]} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'Curious what it', cue: 'Curious' }, { t: 'smells like?', big: true, hl: HL.gold, cue: 'smells' }], size: 130 },
        { segs: [{ t: 'Open Office for Men in Scent Atlas, and see what', cue: 'Open' }, { t: 'smells closest.', big: true, hl: HL.twist, cue: 'smells', nth: 2, br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cSmells + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the ask (the only comment prompt)
function Cta() {
  const cComment = useCue('Comment', 74)
  const cFollow = useCue('follow', 110)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Episode 2: Gents Scents!" at={cComment} post={cComment + 34} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Which fragrance creator should be', cue: 'Which' }, { t: 'episode two?', big: true, hl: HL.gold, cue: 'episode', br: true }], size: 140 },
        { segs: [{ t: 'Comment their name.', big: true, hl: HL.twist, cue: 'Comment' }, { t: 'And follow for the next episode.', cue: 'And', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cComment + 34} src="pop" volume={0.35} />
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Behind the Nose · who's next?</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 180, Comp: Hook, vo: script.hook },
  { id: 'raised', dur: 190, Comp: Raised, enter: 'blur', vo: script.raised },
  { id: 'series', dur: 220, Comp: Series, enter: 'blur', vo: script.series },
  { id: 'boyband', dur: 180, Comp: Boyband, enter: 'blur', vo: script.boyband },
  { id: 'spark', dur: 230, Comp: Spark, enter: 'blur', vo: script.spark },
  { id: 'first', dur: 180, Comp: First, enter: 'blur', vo: script.first },
  { id: 'award', dur: 250, Comp: Award, enter: 'blur', vo: script.award },
  { id: 'power', dur: 290, Comp: Power, enter: 'blur', vo: script.power },
  { id: 'morillas', dur: 230, Comp: Morillas, enter: 'blur', vo: script.morillas },
  { id: 'payoff', dur: 150, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'app', dur: 170, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 160, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
