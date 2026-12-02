// "Behind the Nose, Episode 1: Jeremy Fragrance" (NOSE-01), v4 on the owner's notes (2026-12-02): open on HIM (his
// own dance clip, full screen, his name in the first words), a visual aid on every story beat (the band's video
// stills, the Abercrombie store, his 2014 review, the award night), a "power, power, POWER" montage in his own voice,
// his TikTok profile with the counts, his taste (his #1, Aventus, clones, his one rule), then his own perfume as a late
// peak (Morillas, ~6,000 blind buyers, EUR 25k -> 780k) and "curious what it smells like?" in the app. Content pace
// (rule 15), no mid-video comment prompt (rule 13). Clip handles on screen; photo credits in the post caption.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { DustWords } from '../../engine/components/dusttext'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { ClipCredit, FullBleed, FullClip, ImageReel } from '../../engine/components/photo'
import { Note, Plinth } from '../../engine/components/props'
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
const THE_ONE = 31909
const AVENTUS = 9828
const CDNI = 34696
const FIERCE = 3508
const ADG = 410
const BACKERS = 5955
const CLIPS = 'clips/jeremy-fragrance'
const IMG = 'img/jeremy-fragrance'
const C = (f: string) => `${CLIPS}/${f}.mp4`
const GERMANY: [number, number] = [53.14, 8.21] // Oldenburg
const HAWAII: [number, number] = [21.31, -157.86]
const HANDLE = '@jeremyfragrance'

/** A photo on a white card (a still from a video, a cover), with a small label under it, sliding in at `at`. */
function Framed({ src, x, y, w, ar = 16 / 9, at, rot = 0, label, play }: { src: string; x: number; y: number; w: number; ar?: number; at: number; rot?: number; label?: string; play?: boolean }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 6, at + 8, out3)
  if (p <= 0) return null
  const h = w / ar
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * 120}px) rotate(${rot * p}deg)` }}>
      <div style={{ position: 'relative', padding: 12, borderRadius: 22, background: '#fff', boxShadow: '0 40px 60px -32px rgba(40,25,10,.55), 0 10px 20px -12px rgba(40,25,10,.35)' }}>
        <Img src={staticFile(src)} style={{ display: 'block', width: w - 24, height: h - 24, objectFit: 'cover', borderRadius: 12 }} />
        {play && <div style={{ position: 'absolute', left: 30, bottom: 30, padding: '6px 16px', borderRadius: 999, background: 'rgba(0,0,0,.6)', color: '#fff', fontFamily: font.sans, fontWeight: 700, fontSize: 24 }}>▶ YouTube</div>}
      </div>
      {label && <div style={{ marginTop: 14, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[800] }}>{label}</div>}
    </div>
  )
}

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

// ------------------------------------------------------------------------------------------------ 1. hook: him, dancing; his name
function Hook({ dur }: { dur: number }) {
  const cJeremy = useCue('Jeremy', 17)
  const cMillions = useCue('Millions', 54)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: C('jf-dance-1'), at: 0, credit: HANDLE, zoom: [1.0, 1.06] },
        { src: C('jf-dance-3'), at: cMillions - 4, credit: HANDLE, zoom: [1.04, 1.1] },
      ]} />
      <Lines plate cards={[
        { segs: [{ t: 'This is', cue: 'This' }, { t: 'Jeremy Fragrance.', big: true, hl: HL.twist, cue: 'Jeremy', br: true }], size: 140 },
        { segs: [{ t: 'Millions of people let this man decide', cue: 'Millions' }, { t: 'what they smell like.', big: true, hl: HL.gold, cue: 'what', br: true }], size: 120 },
      ]} />
      <Watermark chip />
      <Sfx at={cJeremy} src="impact-deep" volume={0.3} />
      <Sfx at={cMillions - 4} src="whoosh-air" volume={0.25} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 2. the series opener
function Series() {
  const frame = useCurrentFrame()
  const cBehind = useCue('Behind', 17)
  const cJeremy = useCue('Jeremy', 142)
  const ph = ramp(frame, cJeremy - 22, cJeremy - 4, out3)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <Particles kind="mist" count={40} seed={6} start={0} area={[100, 700, 980, 1400]} opacity={0.6} />
      <SeriesCard name="Behind the Nose" episode={1} at={cBehind + 4} hold={Math.max(50, cJeremy - cBehind - 28)} tagline="the people behind the fragrance internet" />
      <div style={{ position: 'absolute', left: 540 - 190, top: 640, opacity: ph, transform: `translateY(${(1 - ph) * 300}px)` }}>
        <PhoneMock w={380} video={C('jf-dance-2')} at={cJeremy - 22} credit={HANDLE} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'This is', cue: 'This' }, { t: 'Behind the Nose:', big: true, hl: HL.gold, cue: 'Behind', br: true }, { t: 'the people who made fragrance a conversation.', cue: 'people', br: true }], size: 120 },
        { segs: [{ t: 'Episode one:', cue: 'Episode' }, { t: 'Jeremy Fragrance.', big: true, hl: HL.twist, cue: 'Jeremy', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cBehind + 4} src="riser-soft" volume={0.25} dur={30} fade={10} />
      <Sfx at={cJeremy} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. the boy band (visual aid: their videos)
function Boyband() {
  const frame = useCurrentFrame()
  const cWilliams = useCue('Jeremy', 47)
  const cPart = useCue('Part', 121)
  const sleeve = ramp(frame, cPart - 12, cPart + 2, out3)
  const disc = ramp(frame, cPart, cPart + 18, out3)
  return (
    <Stage from="warm">
      <Particles kind="notes" count={22} seed={14} start={cWilliams} area={[120, 640, 980, 1500]} />
      <Framed src={`${IMG}/jf-band-allofme_thumb.jpg`} x={110} y={640} w={860} at={0} rot={-2} label={'as Jeremy Williams · "All of Me", 2011'} play />
      {/* the band's single as a sleeve: the disc slides out on "Part Six" */}
      <div style={{ position: 'absolute', left: 380 + disc * 170, top: 1120, width: 380, height: 380, borderRadius: '50%', opacity: sleeve,
        background: 'radial-gradient(circle, #f3e1c2 0 16%, #1b1714 17% 19%, #2a2420 20% 60%, #151210 61% 100%)', boxShadow: '0 30px 40px -24px rgba(30,20,10,.5)', transform: `rotate(${frame * 2}deg)` }} />
      <div style={{ position: 'absolute', left: 330, top: 1100, width: 420, height: 420, borderRadius: 10, opacity: sleeve, transform: `translateY(${(1 - sleeve) * 120}px) rotate(3deg)`,
        background: `linear-gradient(150deg, ${ember[200]}, #fff7ef 55%, ${sand[200]})`, boxShadow: '0 40px 60px -30px rgba(60,40,20,.5)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 30 }}>
        <div style={{ fontFamily: font.sans, fontWeight: 800, fontSize: 64, letterSpacing: '-0.03em', color: sand[900] }}>PART SIX</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[700] }}>"Showtime" · 2009</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 24, color: sand[600] }}>with Jeremy Williams</div>
      </div>
      <Lines plate cards={[
        { segs: [{ t: 'Before fragrance, he was', cue: 'Before' }, { t: 'Jeremy Williams,', big: true, hl: HL.gold, cue: 'Jeremy', br: true }], size: 130 },
        { segs: [{ t: 'a singer in a German boy band called', cue: 'singer' }, { t: 'Part Six.', big: true, hl: HL.twist, cue: 'Part', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cWilliams} src="card-swipe" volume={0.3} />
      <Sfx at={cPart - 8} src="card-swipe" volume={0.3} />
      <Sfx at={cPart + 4} src="whoosh-air" volume={0.2} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. Hawaii, an Abercrombie & Fitch store, Fierce
function Spark({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cHawaii = useCue('Hawaii', 39)
  const cAberc = useCue('Abercrombie', 75)
  const cFierce = useCue('Fierce', 150)
  const cLove = useCue('love', 227)
  const drop = useDrop(cFierce + 2, 340, 12)
  const store = frame >= cAberc - 6 && frame < cFierce + 2
  return (
    <AbsoluteFill style={{ background: '#fbf8f3' }}>
      {frame < cAberc + 4 && (
        <Stage from="neutral" to="warm" t={0.3}>
          <div style={{ position: 'absolute', left: 0, top: 560 }}>
            <LightGlobe width={1080} height={1000} views={[{ at: 0, lat: 45, lon: 5, dist: 3.8 }, { at: cHawaii + 20, lat: 32, lon: -110, dist: 4.4 }]}
              pins={[{ lat: GERMANY[0], lon: GERMANY[1], at: 2, label: 'Oldenburg', big: true }, { lat: HAWAII[0], lon: HAWAII[1], at: cHawaii, label: 'Hawaii' }]}
              routes={[{ from: GERMANY, to: HAWAII, at: 4, dur: cHawaii - 4, lift: 0.45 }]} />
          </div>
        </Stage>
      )}
      {store && <FullBleed src={`${IMG}/af_nyc_urizzato.jpg`} from={cAberc - 6} to={cFierce + 2} focus={['50% 60%', '50% 52%']} zoom={[1.05, 1.18]} fadeIn={6} />}
      {frame >= cFierce - 4 && (
        <Stage from="neutral" to="warm" t={0.5} style={{ opacity: ramp(frame, cFierce - 4, cFierce + 2) }}>
          <Particles kind="mist" count={46} seed={9} start={cFierce} area={[200, 700, 880, 1300]} opacity={0.7} />
          {drop.visible && <Bottle id={FIERCE} x={540} floor={1400} h={560} lift={drop.lift} scaleY={drop.scaleY} reflection={0.16} />}
          <DustBurst x={540} y={1100} start={cLove} count={220} radius={360} />
        </Stage>
      )}
      <Lines plate cards={[
        { segs: [{ t: 'Then, on a trip to', cue: 'Then' }, { t: 'Hawaii,', big: true, hl: HL.gold, cue: 'Hawaii' }, { t: 'he walked into an Abercrombie & Fitch store, sprayed with its perfume,', cue: 'he', br: true }, { t: 'Fierce.', big: true, hl: HL.twist, cue: 'Fierce', br: true }], size: 120 },
        { segs: [{ t: 'That, he says, is where he', cue: 'That' }, { t: 'fell in love with fragrance.', big: true, hl: HL.gold, cue: 'fell', br: true }], size: 110 },
      ]} />
      <Watermark chip />
      <Sfx at={4} src="whoosh-air" volume={0.25} />
      <Sfx at={cAberc - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cFierce + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cFierce + 4} src="perfume-spray" volume={0.3} dur={20} />
      <Sfx at={cLove} src="sparkle-chime" volume={0.25} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 5. first review, 2014 (visual aid: the video)
function First() {
  const frame = useCurrentFrame()
  const cLe = useCue('Le', 88)
  const cOne = useCue('One', 113)
  const a = useDrop(cLe + 2, 320, 12)
  const b = useDrop(cOne + 2, 320, 12)
  const vs = ramp(frame, cOne + 4, cOne + 14, out3)
  return (
    <Stage from="warm" split>
      <Framed src={`${IMG}/jf-early-1_yt2014_thumb.jpg`} x={150} y={600} w={780} at={0} rot={-1.5} label="his first video · YouTube, June 2014" play />
      <Plinth x={290} top={1440} w={300} h={170} at={0} />
      <Plinth x={790} top={1440} w={300} h={170} at={0} />
      {a.visible && <Bottle id={430} x={290} floor={1442} h={300} lift={a.lift} scaleY={a.scaleY} reflection={0} />}
      {b.visible && <Bottle id={3747} x={790} floor={1442} h={230} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
      <div style={{ position: 'absolute', left: 540 - 54, top: 1290, width: 108, height: 108, borderRadius: 99, background: ember[500], color: '#fff', textAlign: 'center', lineHeight: '108px',
        fontFamily: font.sans, fontWeight: 800, fontSize: 44, opacity: vs, transform: `scale(${0.6 + 0.4 * vs})` }}>VS</div>
      <Lines cards={[
        { segs: [{ t: 'So in 2014, he filmed his', cue: 'So' }, { t: 'first review:', big: true, hl: HL.num, cue: 'first', br: true }], size: 140 },
        { segs: [{ t: 'Le Male,', big: true, hl: '#cfe0ef', cue: 'Le' }, { t: 'against', cue: 'against' }, { t: 'One Million.', big: true, hl: HL.gold, cue: 'One', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={2} src="card-swipe" volume={0.3} />
      <Sfx at={cLe + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cOne + 2} src="glass-set-down" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. the award, and ten one-handed push-ups (visual aid: the night)
function Award() {
  const frame = useCurrentFrame()
  const cAward = useCue('award', 106)
  const cTen = useCue('ten', 142)
  const n = Math.min(10, Math.floor(interpolate(frame, [cTen - 2, cTen + 22], [0, 10], clamp)))
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <Framed src={`${IMG}/jf-fifi-yt_thumb_award.jpg`} x={110} y={620} w={860} at={0} rot={-1.5} label="Fragrance Foundation Awards · New York, 2018" />
      <Framed src={`${IMG}/jf-fifi-yt_hq3_pushups.jpg`} x={330} y={1060} w={620} ar={4 / 3} at={cTen - 8} rot={3} />
      <div style={{ position: 'absolute', left: 90, width: 900, top: 1560, display: 'flex', justifyContent: 'center', gap: 12, opacity: ramp(frame, cTen - 8, cTen) }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ width: 62, height: 62, borderRadius: 99, background: i < n ? ember[500] : 'rgba(255,255,255,.85)', boxShadow: 'inset 0 0 0 2px rgba(143,133,122,.3)', color: '#fff',
            textAlign: 'center', lineHeight: '62px', fontFamily: font.sans, fontWeight: 750, fontSize: 26, fontVariantNumeric: 'tabular-nums', transform: `scale(${i < n ? 1 : 0.8})` }}>{i < n ? i + 1 : ''}</div>
        ))}
      </div>
      <DustBurst x={540} y={860} start={cAward} count={200} radius={320} />
      <Lines plate cards={[
        { segs: [{ t: 'Four years later, at Lincoln Center, he won a', cue: 'Four' }, { t: 'Fragrance Foundation award,', big: true, hl: HL.gold, cue: 'Fragrance', br: true }], size: 100 },
        { segs: [{ t: 'and dropped for', cue: 'and' }, { t: 'ten one-handed push-ups', big: true, hl: HL.twist, cue: 'ten', br: true }, { t: 'on stage.', cue: 'stage', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Sfx at={cAward} src="sparkle-chime" volume={0.3} />
      <Sfx at={cTen - 2} src="ticks" volume={0.25} dur={24} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. TikTok found him; "and one word…"
function Power1() {
  const frame = useCurrentFrame()
  const cTik = useCue('TikTok', 17)
  const cOne = useCue('one', 56)
  const phones = [
    { v: 'jf-energy-power', x: 230, r: -8, at: cTik - 6 },
    { v: 'jf-1million-face', x: 540, r: 0, at: cTik + 2 },
    { v: 'jf-thumbs-up', x: 850, r: 8, at: cTik + 10 },
  ]
  const push = ramp(frame, cOne, cOne + 20)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      {phones.map((p, i) => {
        const s = ramp(frame, p.at - 8, p.at + 6, out3)
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 150, top: 660, opacity: s, zIndex: i === 1 ? 2 : 1,
            transform: `translateY(${(1 - s) * 260}px) rotate(${p.r}deg) scale(${(i === 1 ? 1.04 : 0.94) * (1 + push * 0.12)})` }}>
            <PhoneMock w={300} video={C(p.v)} at={p.at - 8} credit={HANDLE} />
          </div>
        )
      })}
      <Lines cards={[
        { segs: [{ t: 'Then', cue: 'Then' }, { t: 'TikTok found him.', big: true, hl: HL.twist, cue: 'TikTok', br: true }], size: 130 },
        { segs: [{ t: 'And', cue: 'And' }, { t: 'one word…', big: true, hl: HL.gold, cue: 'one', br: true }], size: 160 },
      ]} />
      <Watermark />
      <Sfx at={cTik - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cOne} src="riser-soft" volume={0.25} dur={22} fade={6} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. the montage: power, power, power, power, POWER! (his own voice)
const HITS = [
  { v: 'jf-power-2', at: 0, len: 16, zoom: [1.0, 1.04], focus: '50% 45%' },
  { v: 'jf-power-3', at: 16, len: 14, zoom: [1.0, 1.04], focus: '50% 45%' },
  { v: 'jf-power-2', at: 30, len: 16, zoom: [1.3, 1.36], focus: '50% 38%' },
  { v: 'jf-power-3', at: 46, len: 14, zoom: [1.35, 1.4], focus: '50% 38%' },
  { v: 'jf-power-1', at: 60, len: 27, zoom: [1.62, 1.72], focus: '50% 50%' }, // letterboxed source: zoom past the bars
] as const
export const MONTAGE = 87
function Montage() {
  const frame = useCurrentFrame()
  return (
    <AbsoluteFill style={{ background: '#1b1a19' }}>
      {HITS.map((h, i) => (
        <FullClip key={i} src={C(h.v)} from={h.at} to={h.at + h.len} zoom={[h.zoom[0], h.zoom[1]]} focus={[h.focus, h.focus]} volume={i === HITS.length - 1 ? 0.5 : 0.6} grade={0} />
      ))}
      {HITS.map((h, i) => {
        const p = interpolate(frame, [h.at, h.at + 3, h.at + h.len - 2, h.at + h.len], [0, 1, 1, 0], clamp)
        const s = interpolate(frame, [h.at, h.at + 4], [1.5, 1], clamp)
        const last = i === HITS.length - 1
        return p > 0 ? (
          <div key={'t' + i} style={{ position: 'absolute', left: 0, right: 0, top: last ? 1180 : 1240, textAlign: 'center', opacity: p, transform: `scale(${s}) rotate(${i % 2 ? 3 : -3}deg)` }}>
            <span style={{ fontFamily: font.sans, fontWeight: 800, fontSize: last ? 200 : 140, letterSpacing: '-0.03em', color: '#fff', WebkitTextStroke: `4px ${ember[600]}`,
              textShadow: '0 12px 30px rgba(0,0,0,.45)' }}>POWER{last ? '!' : ''}</span>
          </div>
        ) : null
      })}
      <ClipCredit credit={HANDLE} />
      <Watermark chip />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 9. a meme; his page today
function Power2() {
  const frame = useCurrentFrame()
  const cMeme = useCue('meme', 19)
  const cToday = useCue('Today', 39)
  const cTen = useCue('ten', 71)
  const cTwo = useCue('two', 118)
  const card = ramp(frame, cToday - 6, cToday + 10, out3)
  const W = 960
  const k = W / 983
  const ring = (at: number, x: number, w: number) => {
    const p = ramp(frame, at - 4, at + 6, out3)
    return <div style={{ position: 'absolute', left: x * k - 10, top: 222 * k, width: w * k + 20, height: 62 * k, borderRadius: 18, border: `5px solid ${ember[500]}`, opacity: p, transform: `scale(${1.3 - 0.3 * p})` }} />
  }
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <DustWords keys={[{ at: 0, text: 'POWER!' }, { at: cToday - 8, text: null }]} cx={540} cy={1000} size={230} weight={800} maxWidth={940} step={3} morph={10} scatter={420} />
      <div style={{ position: 'absolute', left: 60, top: 700, width: W, opacity: card, transform: `translateY(${(1 - card) * 200}px)` }}>
        <div style={{ position: 'relative', borderRadius: 34, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 80px -40px rgba(60,40,20,.5)' }}>
          <Img src={staticFile(`${IMG}/tiktok-profile.png`)} style={{ display: 'block', width: W }} />
          {ring(cTen, 440, 210)}
          {ring(cTwo, 666, 200)}
        </div>
        <div style={{ marginTop: 18, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600] }}>TikTok · 2 December 2026</div>
      </div>
      <Lines cards={[
        { segs: [{ t: 'Became a meme.', big: true, hl: HL.gold, cue: 'Became' }], size: 150 },
        { segs: [{ t: 'Today: almost', cue: 'Today' }, { t: '10 million followers,', big: true, hl: HL.num, cue: 'ten', br: true }, { t: 'and over', cue: 'and' }, { t: '200 million likes.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 110 },
      ]} />
      <Watermark />
      <Sfx at={cMeme} src="impact-deep" volume={0.3} />
      <Sfx at={cToday - 6} src="card-swipe" volume={0.3} />
      <Sfx at={cTen} src="pop" volume={0.3} />
      <Sfx at={cTwo} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. what he wears: his #1, and Aventus
function Taste1() {
  const frame = useCurrentFrame()
  const cDolce = useCue('Dolce', 134)
  const cCreed = useCue('Creed', 190)
  const cCool = useCue('Cool', 217)
  const a = useDrop(cDolce + 2, 320, 12)
  const b = useDrop(cCreed + 2, 320, 12)
  const ph = ramp(frame, 0, 14, out3) * (1 - ramp(frame, cDolce - 10, cDolce))
  const tag = (at: number, x: number, t: string) => {
    const p = ramp(frame, at + 6, at + 16, out3)
    return <div style={{ position: 'absolute', left: x - 130, width: 260, top: 1430, textAlign: 'center', opacity: p }}>
      <span style={{ display: 'inline-block', padding: '8px 20px', borderRadius: 999, background: '#fff', boxShadow: '0 14px 24px -16px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 28, color: sand[900] }}>{t}</span>
    </div>
  }
  return (
    <Stage from="warm">
      {ph > 0 && (
        <div style={{ position: 'absolute', left: 540 - 175, top: 640, opacity: ph, transform: `translateY(${(1 - ramp(frame, 0, 14, out3)) * 240}px)` }}>
          <PhoneMock w={350} video={C('jf-early-2')} at={0} credit={HANDLE} />
        </div>
      )}
      <Plinth x={290} top={1260} w={330} h={150} at={cDolce - 8} />
      <Plinth x={790} top={1260} w={330} h={150} at={cCreed - 8} />
      {a.visible && <Bottle id={THE_ONE} x={290} floor={1262} h={360} lift={a.lift} scaleY={a.scaleY} reflection={0} />}
      {b.visible && <Bottle id={AVENTUS} x={790} floor={1262} h={360} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
      {tag(cDolce, 290, '#1 of all time')}
      {tag(cCreed, 790, 'Creed Aventus')}
      <Note x={150} y={640} w={780} rot={-2} at={cCool} quote="Cool 100 years ago, and cool in 100 years." by="Jeremy Fragrance on Aventus, 2021" />
      <Lines cards={[
        { segs: [{ t: 'So what does he', cue: 'So' }, { t: 'actually wear?', big: true, hl: HL.gold, cue: 'actually', br: true }], size: 140 },
        { segs: [{ t: 'His all-time number one, besides his own brand:', cue: 'His' }, { t: 'D&G The One.', big: true, hl: HL.twist, cue: 'Dolce', br: true }], size: 130 },
        { segs: [{ t: 'And', cue: 'And', nth: 2 }, { t: 'Creed Aventus?', big: true, hl: HL.num, cue: 'Creed', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cDolce + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cCreed + 2} src="glass-set-down" volume={0.45} />
      <Sfx at={cCool} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. clones, and his one rule
function Taste2() {
  const frame = useCurrentFrame()
  const cClones = useCue('Clones', 6)
  const cOriginal = useCue('original', 77)
  const cRule = useCue('rule', 138)
  const cNever = useCue('never', 181)
  const off = ramp(frame, cRule - 6, cRule + 6)
  const b = useDrop(cClones + 8, 300, 12)
  const crown = ramp(frame, cOriginal - 2, cOriginal + 8, out3)
  const sim = ramp(frame, cClones + 14, cClones + 24, out3)
  return (
    <Stage from="warm" to="neutral" t={off * 0.4}>
      <div style={{ opacity: 1 - off, filter: off > 0 ? `blur(${off * 8}px)` : undefined }}>
        <Plinth x={290} top={1300} w={330} h={150} at={0} />
        <Plinth x={790} top={1300} w={330} h={150} at={0} />
        <Bottle id={AVENTUS} x={290} floor={1302} h={380} reflection={0} opacity={ramp(frame, 0, 8)} />
        {b.visible && <Bottle id={CDNI} x={790} floor={1302} h={380} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
        <div style={{ position: 'absolute', left: 540 - 50, top: 1060, width: 100, height: 100, borderRadius: 99, background: '#fff', boxShadow: '0 16px 30px -18px rgba(60,40,20,.5)', textAlign: 'center', lineHeight: '100px',
          fontFamily: font.sans, fontWeight: 800, fontSize: 54, color: sand[800], opacity: sim, transform: `scale(${0.6 + 0.4 * sim})` }}>≈</div>
        <div style={{ position: 'absolute', left: 290 - 150, width: 300, top: 790, textAlign: 'center', opacity: crown, transform: `translateY(${(1 - crown) * -40}px)` }}>
          <span style={{ display: 'inline-block', padding: '10px 24px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 30, letterSpacing: '0.04em' }}>ORIGINAL</span>
        </div>
        <div style={{ position: 'absolute', left: 790 - 150, width: 300, top: 1470, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 28, color: sand[700], opacity: sim }}>a clone, ~$30</div>
        <div style={{ position: 'absolute', left: 290 - 150, width: 300, top: 1470, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 28, color: sand[700], opacity: sim }}>Creed, ~$300</div>
      </div>
      <DustWords keys={[{ at: cNever - 2, text: 'NEVER TOO STRONG' }]} cx={540} cy={1060} size={150} weight={800} maxWidth={900} step={3} morph={12} scatter={420} />
      <Lines cards={[
        { segs: [{ t: 'Clones?', big: true, hl: HL.gold, cue: 'Clones' }, { t: 'He reviews them, but says the', cue: 'He', br: true }, { t: 'original deserves the credit.', big: true, hl: HL.twist, cue: 'original', br: true }], size: 110 },
        { segs: [{ t: 'And his one rule:', cue: 'And' }, { t: 'a fragrance can never be too strong.', big: true, hl: HL.gold, cue: 'fragrance', br: true }], size: 110 },
      ]} />
      <Watermark />
      <Sfx at={cClones + 10} src="glass-set-down" volume={0.4} />
      <Sfx at={cOriginal} src="stamp-thud" volume={0.3} />
      <Sfx at={cNever - 2} src="impact-deep" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. then he made his own: Office for Men, by Alberto Morillas
function Office({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cAlberto = useCue('Alberto', 77)
  const cAcqua = useCue('Acqua', 133)
  const stage = ramp(frame, cAlberto - 8, cAlberto)
  const b = useDrop(cAcqua + 2, 300, 12)
  return (
    <AbsoluteFill style={{ background: '#fbf8f3' }}>
      {stage < 1 && <FullClip src={C('jf-office-1')} from={0} to={cAlberto} zoom={[1.0, 1.08]} credit={HANDLE} />}
      {stage > 0 && (
        <Stage from="neutral" to="warm" t={0.3} style={{ opacity: stage }}>
          <Plinth x={540} top={1300} w={720} h={200} name="Alberto Morillas" nameSize={34} at={cAlberto - 6} />
          <Bottle id={OFFICE} x={430} floor={1302} h={400} reflection={0} />
          {b.visible && <Bottle id={ADG} x={700} floor={1302} h={300} lift={b.lift} scaleY={b.scaleY} reflection={0} />}
          <DustBurst x={540} y={1080} start={cAlberto} count={220} radius={300} />
        </Stage>
      )}
      <Lines plate cards={[
        { segs: [{ t: 'Then he made his own:', cue: 'Then' }, { t: 'Office for Men,', big: true, hl: HL.twist, cue: 'Office', br: true }], size: 130 },
        { segs: [{ t: 'by', cue: 'by' }, { t: 'Alberto Morillas,', big: true, hl: HL.gold, cue: 'Alberto' }, { t: 'the perfumer behind', cue: 'perfumer', br: true }, { t: 'Acqua di Giò.', big: true, hl: '#cfe0ef', cue: 'Acqua', br: true }], size: 110 },
      ]} />
      <Watermark chip />
      <Sfx at={cAlberto} src="shimmer" volume={0.3} />
      <Sfx at={cAcqua + 2} src="glass-set-down" volume={0.45} />
      {dur < 0 && null}
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 13. ~6,000 bought it blind; EUR 25k goal, EUR 780k raised
function Raised() {
  const frame = useCurrentFrame()
  const cSix = useCue('six', 19)
  const cGoal = useCue('goal', 92)
  const cRaised = useCue('raised', 160)
  const count = Math.round(BACKERS * ramp(frame, cSix, cSix + 34, out3))
  const run = ramp(frame, cRaised - 4, cRaised + 40, out3)
  const raised = Math.round(780149 * run)
  const x0 = 120
  const W = 840
  const goalX = x0 + W * (25000 / 780149)
  const bar = ramp(frame, cGoal - 6, cGoal + 4)
  return (
    <Stage from="warm" to="neutral" t={0.3}>
      <Bottle id={OFFICE} x={540} floor={1240} h={300} reflection={0.16} opacity={ramp(frame, 0, 8) * (1 - bar)} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 120, letterSpacing: '-0.05em', color: sand[900], fontVariantNumeric: 'tabular-nums',
        opacity: ramp(frame, cRaised - 8, cRaised) }}>€{fmt(raised)}</div>
      <div style={{ position: 'absolute', left: x0, width: W, top: 900, height: 30, borderRadius: 15, background: sand[200], opacity: bar }} />
      <div style={{ position: 'absolute', left: x0, width: Math.max(goalX - x0, W * run), top: 900, height: 30, borderRadius: 15, background: `linear-gradient(90deg, ${ember[300]}, ${ember[600]})`, opacity: bar }} />
      <div style={{ position: 'absolute', left: goalX - 2, top: 880, width: 4, height: 70, background: sand[900], opacity: bar }} />
      <div style={{ position: 'absolute', left: goalX - 60, top: 960, width: 240, fontFamily: font.sans, fontWeight: 650, fontSize: 28, color: sand[700], opacity: bar }}>goal €25,000</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', opacity: ramp(frame, cRaised + 36, cRaised + 46, out3) }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 40, fontVariantNumeric: 'tabular-nums' }}>3,121% funded · Kickstarter, 2019</span>
      </div>
      <Backers at={cSix} dur={34} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 34, color: sand[700], fontVariantNumeric: 'tabular-nums', opacity: ramp(frame, cSix, cSix + 8) }}>
        {fmt(count)} backers · none had smelled it
      </div>
      <Lines cards={[
        { segs: [{ t: 'Almost', cue: 'Almost' }, { t: '6,000 people', big: true, hl: HL.num, cue: 'six' }, { t: 'bought it blind.', cue: 'bought', br: true }], size: 140 },
        { segs: [{ t: 'The goal was', cue: 'The' }, { t: '€25,000.', big: true, hl: HL.num, cue: 'twenty-five' }], size: 150 },
        { segs: [{ t: 'It raised', cue: 'It', nth: 2 }, { t: '€780,000.', big: true, hl: HL.twist, cue: 'seven' }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cSix} src="ticks" volume={0.22} dur={34} />
      <Sfx at={cRaised - 4} src="counter-run" volume={0.3} dur={44} />
      <Sfx at={cRaised + 40} src="stamp-thud" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 14. the app: go smell it
function App() {
  const frame = useCurrentFrame()
  const cSmells = useCue('smells', 110, { nth: 2 })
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

// ------------------------------------------------------------------------------------------------ 15. the ask (the only comment prompt)
function Cta() {
  const cComment = useCue('Comment', 65)
  const cFollow = useCue('follow', 98)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Episode 2: Gents Scents!" at={cComment} post={cComment + 30} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Which fragrance creator should be', cue: 'Which' }, { t: 'episode two?', big: true, hl: HL.gold, cue: 'episode', br: true }], size: 140 },
        { segs: [{ t: 'Comment their name.', big: true, hl: HL.twist, cue: 'Comment' }, { t: 'And follow for the next episode.', cue: 'And', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cComment + 30} src="pop" volume={0.35} />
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

// beats with a line are fitted to it (dur 30 = "as long as the voice", rule 15)
export const beats: Beat[] = [
  { id: 'hook', dur: 30, Comp: Hook, vo: script.hook },
  { id: 'series', dur: 30, Comp: Series, enter: 'blur', enterDur: 10, vo: script.series },
  { id: 'boyband', dur: 30, Comp: Boyband, enter: 'blur', enterDur: 10, vo: script.boyband },
  { id: 'spark', dur: 30, Comp: Spark, enter: 'blur', enterDur: 10, vo: script.spark },
  { id: 'first', dur: 30, Comp: First, enter: 'blur', enterDur: 10, vo: script.first },
  { id: 'award', dur: 30, Comp: Award, enter: 'blur', enterDur: 10, vo: script.award },
  { id: 'power1', dur: 30, Comp: Power1, enter: 'blur', enterDur: 10, vo: script.power1 },
  { id: 'montage', dur: MONTAGE, Comp: Montage, enter: 'cut' },
  { id: 'power2', dur: 30, Comp: Power2, enter: 'cut', vo: script.power2 },
  { id: 'taste1', dur: 30, Comp: Taste1, enter: 'blur', enterDur: 10, vo: script.taste1 },
  { id: 'taste2', dur: 30, Comp: Taste2, enter: 'blur', enterDur: 10, vo: script.taste2 },
  { id: 'office', dur: 30, Comp: Office, enter: 'blur', enterDur: 10, vo: script.office },
  { id: 'raised', dur: 30, Comp: Raised, enter: 'blur', enterDur: 10, vo: script.raised },
  { id: 'app', dur: 30, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 30, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
