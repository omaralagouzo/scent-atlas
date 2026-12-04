// "Behind the Nose, Episode 2: Fragrance Flan" (NOSE-02). Voice first (script.ts). Owner rules of 2026-12-04: visuals
// sit in a safe-zone card (FramedReel) with breathing room, never top to bottom; captions only stress a name, a number
// or a turn (the apps auto-caption the voice); content pace; the comment ask ends the video.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { Lines, type Card } from '../../engine/components/lines'
import { FramedReel, type Shot } from '../../engine/components/photo'
import { Note } from '../../engine/components/props'
import { SeriesCard } from '../../engine/components/series'
import { CommentBox, PhoneMock } from '../../engine/components/showcase'
import { Bottle, Particles, Stage } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], green: '#cfe3cf', blue: '#cfe0ef' }
const C = (f: string) => `clips/flan/${f}.mp4`
const I = (f: string) => `img/flan/${f}`
const H = '@fragranceflan'
const OUTLANDS = 97924

/** One emphasis card: a few words, big, landing on their word (captions don't transcribe). */
const big = (t: string, cue: string, hl = HL.gold, size = 140, nth?: number): Card => ({ segs: [{ t, big: true, hl, cue, nth }], size })
/** A small lead-in + big words. */
const lead = (small: string, smallCue: string, t: string, cue: string, hl = HL.gold, size = 130): Card => ({ segs: [{ t: small, cue: smallCue }, { t, big: true, hl, cue, br: true }], size })

function Pill({ text, at, top = 1490, tone = 'light' }: { text: string; at: number; top?: number; tone?: 'light' | 'ember' }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 4, at + 8, out3)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.9 + 0.1 * p})` }}>
      <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: tone === 'ember' ? ember[500] : '#fff', color: tone === 'ember' ? '#fff' : sand[900],
        boxShadow: '0 22px 36px -22px rgba(40,25,10,.55)', fontFamily: font.sans, fontWeight: 750, fontSize: 38, fontVariantNumeric: 'tabular-nums' }}>{text}</span>
    </div>
  )
}

function Stamp({ text, at, top = 1180 }: { text: string; at: number; top?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 2, at + 4)
  if (p <= 0) return null
  const s = interpolate(frame, [at - 2, at + 4, at + 10], [2.2, 0.92, 1], clamp)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: p, transform: `scale(${s}) rotate(-7deg)` }}>
      <span style={{ display: 'inline-block', padding: '14px 34px', borderRadius: 16, border: `7px solid ${ember[600]}`, color: ember[600], background: 'rgba(255,255,255,.92)', fontFamily: font.sans,
        fontWeight: 800, fontSize: 84, letterSpacing: '0.05em', boxShadow: '0 20px 40px -20px rgba(0,0,0,.45)' }}>{text}</span>
    </div>
  )
}

/** A stage scene with a framed reel of shots cut on their words. */
function ReelScene({ dur, shots, lines, children }: { dur: number; shots: Shot[]; lines: Card[]; children?: React.ReactNode }) {
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <FramedReel shots={shots} end={dur} at={-12} />
      {children}
      <Lines cards={lines} />
      <Watermark />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook: the slide
function Hook({ dur }: { dur: number }) {
  const cFlan = useCue('Fragrance', 100)
  return (
    <ReelScene dur={dur} lines={[big('Fragrance Flan.', 'Fragrance', HL.twist, 150)]} shots={[
      { src: C('fl-slide-4'), at: 0, credit: H }, { src: C('fl-slide-1'), at: 54, credit: H }, { src: C('fl-slide-5'), at: 108, credit: H }]}>
      <Sfx at={2} src="card-swipe" volume={0.35} />
      <Sfx at={56} src="card-swipe" volume={0.3} />
      <Sfx at={110} src="card-swipe" volume={0.3} />
      <Sfx at={cFlan} src="impact-deep" volume={0.3} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 2. series opener
function Series() {
  const frame = useCurrentFrame()
  const cBehind = useCue('Behind', 19)
  const cFlan = useCue('Fragrance', 83)
  const ph = ramp(frame, cFlan - 16, cFlan - 2, out3)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <Particles kind="mist" count={40} seed={6} start={0} area={[100, 700, 980, 1400]} opacity={0.6} />
      <SeriesCard name="Behind the Nose" episode={2} at={cBehind + 2} hold={Math.max(36, cFlan - cBehind - 26)} tagline="the people behind the fragrance internet" />
      <div style={{ position: 'absolute', left: 540 - 180, top: 640, opacity: ph, transform: `translateY(${(1 - ph) * 300}px)` }}>
        <PhoneMock w={360} video={C('fl-setup-1')} at={cFlan - 16} credit={H} />
      </div>
      <Watermark />
      <Sfx at={cBehind + 2} src="riser-soft" volume={0.25} dur={26} fade={8} />
      <Sfx at={cFlan} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. who he is
function Who({ dur }: { dur: number }) {
  const cBorn = useCue('British-born', 42)
  const cSpring = useCue('spring', 133)
  return (
    <ReelScene dur={dur} lines={[big('Ciaran Flanagan', 'Ciaran', HL.gold, 130), big('spring 2025', 'spring', HL.twist, 150)]} shots={[
      { src: C('fl-talk-4'), at: 0, credit: H }, { src: I('fl-yt-top5-summer-first-longform.jpg'), at: cSpring - 6, focus: ['50% 50%', '55% 50%'], zoom: [1.0, 1.06], credit: 'his first long video · YouTube', platform: '' }]}>
      <Pill text="born in the UK · based in the US" at={cBorn} />
      <Sfx at={cBorn} src="pop" volume={0.3} />
      <Sfx at={cSpring} src="pop" volume={0.3} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 4. six weeks in: NPR
function Npr() {
  const cNpr = useCue('NPR', 40)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <FramedReel shots={[{ src: C('fl-talk-1'), at: 0, credit: H }]} end={200} at={-12} box={{ x: 190, y: 600, w: 700, h: 640 }} />
      <Note x={150} y={1180} w={780} rot={-2} at={cNpr + 4} quote="…spends a lot of his paycheck on fragrances." by="NPR, May 2025" />
      <Lines cards={[big('6 weeks in', 'Six', HL.num, 140), big('NPR', 'NPR', HL.twist, 170)]} />
      <Watermark />
      <Sfx at={cNpr} src="stamp-thud" volume={0.3} />
      <Sfx at={cNpr + 4} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. his formats
function Formats({ dur }: { dur: number }) {
  const cBest = useCue('Best', 79)
  const cIf = useCue('If', 113)
  const cHis = useCue('His', 158, { nth: 2 })
  const cOne = useCue('one', 194)
  return (
    <ReelScene dur={dur} lines={[big('Yes or no', 'Yes', HL.green, 150), big('Best & worst', 'Best', HL.gold, 150), big('If you want to smell like…', 'If', HL.blue, 110), big('1.7M views', 'one', HL.twist, 160)]} shots={[
      { src: I('fl-yt-15-lv-yes-no.jpg'), at: 0, focus: ['50% 50%', '45% 50%'], zoom: [1.0, 1.06], credit: H, platform: 'YouTube' },
      { src: C('fl-slide-3'), at: cBest - 4, credit: H }, { src: C('fl-slide-2'), at: cIf - 4, credit: H }, { src: C('fl-talk-1'), at: cHis - 4, credit: H }]}>
      <Sfx at={cBest - 4} src="card-swipe" volume={0.25} />
      <Sfx at={cIf - 4} src="card-swipe" volume={0.25} />
      <Sfx at={cOne} src="counter-run" volume={0.25} dur={20} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 6. today: his page
function Today() {
  const frame = useCurrentFrame()
  const cFour = useCue('four', 23)
  const cFifteen = useCue('fifteen', 117)
  const cYt = useCue('forty-seven', 176)
  const W = 900
  const k = W / 1030
  const card = (src: string, top: number, at: number, rings: [number, number, number, number, number][]) => {
    const p = ramp(frame, at - 8, at + 6, out3)
    return (
      <div style={{ position: 'absolute', left: 90, top, width: W, opacity: p, transform: `translateY(${(1 - p) * 160}px)` }}>
        <div style={{ position: 'relative', borderRadius: 30, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 70px -36px rgba(60,40,20,.5)' }}>
          <Img src={staticFile(src)} style={{ display: 'block', width: W }} />
          {rings.map(([x, y, w, h, rat], i) => {
            const q = ramp(frame, rat - 4, rat + 6, out3)
            return <div key={i} style={{ position: 'absolute', left: x * k - 8, top: y * k - 6, width: w * k + 16, height: h * k + 12, borderRadius: 16, border: `5px solid ${ember[500]}`, opacity: q, transform: `scale(${1.3 - 0.3 * q})` }} />
          })}
        </div>
      </div>
    )
  }
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      {card(I('fl-tiktok-header.png'), 620, 0, [[486, 228, 240, 48, cFour], [736, 228, 180, 48, cFifteen]])}
      {card(I('fl-youtube-header.png'), 1130, cYt - 14, [[0, 0, 0, 0, 99999]])}
      <Lines cards={[big('435K followers', 'four', HL.num, 140), big('14.9M likes', 'fifteen', HL.twist, 150), big('147K on YouTube', 'forty-seven', HL.gold, 130)]} />
      <Watermark />
      <Sfx at={cFour} src="counter-run" volume={0.25} dur={22} />
      <Sfx at={cFifteen} src="pop" volume={0.3} />
      <Sfx at={cYt - 14} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. his taste: yes / no
function Taste() {
  const frame = useCurrentFrame()
  const at = [useCue('Amber', 29), useCue('gourmands', 42), useCue('Lemony', 75), useCue('lavender', 98)]
  const cNot = useCue('Not', 117)
  const chips: [string, string, boolean][] = [['img/notes/amber.jpg', 'Amber', true], ['img/notes/vanilla.jpg', 'Gourmands', true], ['img/notes/lemon.jpg', 'Lemony citrus', false], ['img/notes/lavender.jpg', 'Lavender', false]]
  return (
    <Stage from="warm">
      {chips.map(([src, label, yes], i) => {
        const p = ramp(frame, at[i] - 8, at[i] + 6, out3)
        const x = i % 2 === 0 ? 150 : 590
        const y = i < 2 ? 640 : 1100
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y + (1 - p) * 60, width: 340, textAlign: 'center', opacity: p }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <Img src={staticFile(src)} style={{ width: 280, height: 280, borderRadius: 999, objectFit: 'cover', border: '8px solid #fff', boxShadow: '0 30px 40px -26px rgba(60,40,20,.55)',
                filter: !yes && frame > at[i] + 6 ? 'grayscale(.6)' : undefined }} />
              <div style={{ position: 'absolute', right: -6, top: -6, width: 86, height: 86, borderRadius: 99, background: yes ? '#3f8f5a' : ember[600], color: '#fff', textAlign: 'center', lineHeight: '86px',
                fontFamily: font.sans, fontWeight: 800, fontSize: 52, transform: `scale(${ramp(frame, at[i] + 2, at[i] + 10, out3)})` }}>{yes ? '✓' : '✕'}</div>
            </div>
            <div style={{ marginTop: 10, fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>{label}</div>
          </div>
        )
      })}
      <Lines cards={[big('His taste', 'His', HL.gold, 150), big('Not for him.', 'Not', HL.twist, 150)]} />
      <Watermark />
      {at.map((a, i) => <Sfx key={i} at={a + 2} src={i < 2 ? 'pop' : 'tick'} volume={0.3} />)}
      <Sfx at={cNot} src="stamp-thud" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. his favourite: Outlands
function Outlands({ dur }: { dur: number }) {
  const cAm = useCue('Amouage', 60)
  const cHe = useCue('He', 96)
  const cNine = useCue('nine', 113)
  return (
    <ReelScene dur={dur} lines={[big('Amouage Outlands', 'Amouage', HL.gold, 130), big('9.9 (repeating)', 'nine', HL.twist, 150)]} shots={[
      { src: C('fl-amwaj-1'), at: 0, credit: H }, { src: I('fl-outlands-bottle.jpg'), at: cAm - 6, zoom: [1.04, 1.12] }, { src: C('fl-amwaj-3'), at: cHe - 4, credit: H }]}>
      <Pill text="his favourite of all time" at={cAm + 6} />
      <Sfx at={cAm} src="shimmer" volume={0.25} />
      <Sfx at={cNine} src="counter-run" volume={0.25} dur={16} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 9. dupes: a twist, not a copy
function Dupes({ dur }: { dur: number }) {
  const cBecause = useCue('Because', 87)
  return (
    <ReelScene dur={dur} lines={[big('A twist > a copy', 'twist', HL.gold, 140), big('Smell fantastic.', 'smell', HL.twist, 150)]} shots={[
      { src: C('fl-talk-3'), at: 0, credit: H }, { src: C('fl-talk-2'), at: 50, credit: H }, { src: C('fl-talk-4'), at: cBecause - 4, credit: H }]}>
      <Sfx at={cBecause} src="sparkle-chime" volume={0.2} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 10. Hawas Boa
function Boa({ dur }: { dur: number }) {
  const cRasasi = useCue('Rasasi', 42)
  const cBoa = useCue('Hawas', 113, { nth: 2 })
  const cOnly = useCue('Only', 146)
  return (
    <ReelScene dur={dur} lines={[big('Rasasi', 'Rasasi', HL.green, 160), big('Hawas Boa', 'Hawas', HL.twist, 160, 2), big('150,000 bottles', 'hundred', HL.num, 140)]} shots={[
      { src: C('fl-rasasi-1'), at: 0, credit: H }, { src: I('fl-boa-lifestyle.jpg'), at: cRasasi - 6, zoom: [1.04, 1.12] }, { src: C('fl-rasasi-3'), at: cBoa - 6, credit: H },
      { src: I('fl-boa-bottle.jpg'), at: cOnly - 4, zoom: [1.02, 1.1] }]}>
      <Pill text="his creative direction · autumn 2026" at={cRasasi + 20} />
      <Sfx at={cRasasi} src="impact-deep" volume={0.3} />
      <Sfx at={cOnly} src="ticks" volume={0.22} dur={24} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 11. about community; sold out
function Community({ dur }: { dur: number }) {
  const cThis = useCue('this', 117, { nth: 2 })
  const cSold = useCue('sold', 220)
  return (
    <ReelScene dur={dur} lines={[lead('his name', 'name', "isn't on the bottle.", 'isn', HL.gold, 120), big('"This was about community."', 'this', HL.twist, 110, 2)]} shots={[
      { src: C('fl-rasasi-2'), at: 0, credit: H }, { src: I('fl-boa-bottle-box.jpg'), at: cThis + 20, zoom: [1.0, 1.08] }, { src: C('fl-rasasi-5'), at: cSold - 34, credit: H }]}>
      <Stamp text="SOLD OUT" at={cSold} />
      <DustBurst x={540} y={1240} start={cSold} count={200} radius={300} />
      <Sfx at={cSold} src="stamp-thud" volume={0.4} />
    </ReelScene>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the app: Outlands costs $475
function App() {
  const frame = useCurrentFrame()
  const cFour = useCue('four', 56)
  const cSmells = useCue('smells', 161)
  const ph = ramp(frame, 0, 16, out3)
  return (
    <Stage from="warm">
      <Bottle id={OUTLANDS} x={240} floor={1480} h={460} reflection={0.18} opacity={ramp(frame, 0, 8)} />
      <div style={{ position: 'absolute', left: 470, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={450} screen="screens/fl-ol-like.jpg" stops={[[0, 0], [cSmells - 12, 0], [cSmells + 12, 1850]]} />
      </div>
      <Pill text="$475 · 100 ml" at={cFour} top={1520} tone="ember" />
      <Lines cards={[big('$475', 'four', HL.twist, 170), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)]} />
      <Watermark />
      <Sfx at={cFour} src="counter-run" volume={0.25} dur={18} />
      <Sfx at={cSmells + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 13. the ask: the last frame of the video
function Cta() {
  const cComment = useCue('Comment', 71)
  return (
    <Stage from="warm">
      <Particles kind="mist" count={30} seed={8} start={0} area={[100, 700, 980, 1400]} opacity={0.5} />
      <CommentBox x={90} y={660} w={900} word="Episode 3: Gents Scents!" at={cComment} post={cComment + 26} handle="@you" />
      <FramedReel shots={[{ src: C('fl-rasasi-5'), at: 0, credit: H }]} end={140} at={-12} box={{ x: 290, y: 960, w: 500, h: 560 }} radius={36} />
      <Lines cards={[big('Episode 3?', 'episode', HL.gold, 160), big('Comment their name.', 'Comment', HL.twist, 140)]} />
      <Watermark />
      <Sfx at={cComment + 26} src="pop" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 30, Comp: Hook, vo: script.hook },
  { id: 'series', dur: 30, Comp: Series, enter: 'blur', enterDur: 8, vo: script.series },
  { id: 'who', dur: 30, Comp: Who, enter: 'blur', enterDur: 8, vo: script.who },
  { id: 'npr', dur: 30, Comp: Npr, enter: 'blur', enterDur: 8, vo: script.npr },
  { id: 'formats', dur: 30, Comp: Formats, enter: 'blur', enterDur: 8, vo: script.formats },
  { id: 'today', dur: 30, Comp: Today, enter: 'blur', enterDur: 8, vo: script.today },
  { id: 'taste', dur: 30, Comp: Taste, enter: 'blur', enterDur: 8, vo: script.taste },
  { id: 'outlands', dur: 30, Comp: Outlands, enter: 'blur', enterDur: 8, vo: script.outlands },
  { id: 'dupes', dur: 30, Comp: Dupes, enter: 'blur', enterDur: 8, vo: script.dupes },
  { id: 'boa', dur: 30, Comp: Boa, enter: 'blur', enterDur: 8, vo: script.boa },
  { id: 'community', dur: 30, Comp: Community, enter: 'blur', enterDur: 8, vo: script.community },
  { id: 'app', dur: 30, Comp: App, enter: 'blur', enterDur: 8, vo: script.app },
  // the last beat holds ~1 s after the ask, then the video ends (no end card)
  { id: 'cta', dur: 130, Comp: Cta, enter: 'blur', enterDur: 8, vo: script.cta },
]
