// "NBDY: Nobody's nobody". Voice first (script.ts), every reveal lands on its word.
// The MODERN STORY ARC (owner, 2026-11-30): the packaging is on screen from frame 0 and the line drops in mid-story
// (70/100); then stacked peaks with short releases: the cracked cap -> Kintsugi -> "Nobody" had no TikTok in March ->
// six perfumes by June -> a Dubai master perfumer who was a touring guitarist -> 1,300 guests, blocks sold out ->
// Beautyworld Dubai -> the motto pays off -> the pyramid builder -> comment "Nobody".
// Owner rules (playbook section 1): positive, real products as objects on the light stage, creator handles only, our
// ember signature (dust NBDY -> NOBODY, the ember route to Dubai), the app + a comment CTA at the end. Names not said
// or captioned: the Volume II scent named after a myth figure (its bottle is left out too).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { DustWords } from '../../engine/components/dusttext'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { CountryMap } from '../../engine/components/map'
import { ClipCard } from '../../engine/components/media'
import { FocusRing } from '../../engine/components/objects'
import { Guitar, KintsugiBowl } from '../../engine/components/props'
import { CommentBox, FlipDate, FollowButton, PhoneMock } from '../../engine/components/showcase'
import { AccordTag, Bottle, Particles, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const GREEN = '#34d15f'
const HL = { green: '#c8f2d2', gold: '#f2d6a8', num: '#e6dccd', twist: ember[200] }

const B = (s: string) => `nbdy-${s}`
const VOL1 = ['carte-blanche', 'destino-oscura', 'prima-facie', 'qismet', 'bhava', 'zarya'].map(B)
const VOL2 = ['altier-ego', 'dahlea-regia', 'amore-fati'].map(B)
const HERO = B('destino-oscura')
const CLIPS = 'clips/nbdy'
const KL: [number, number] = [3.14, 101.69]
const DUBAI: [number, number] = [25.2, 55.27]

/** NBDY's giant green shopping bag, drawn: rises from below at `at`, slides away at `out`. */
function GreenBag({ x, floor, w = 640, at, out }: { x: number; floor: number; w?: number; at: number; out?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 12, at + 6, out3)
  const q = out !== undefined ? ramp(frame, out, out + 16) : 0
  if (p <= 0 || q >= 1) return null
  const h = w * 0.86
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: floor - h, width: w, height: h, transform: `translate(${-q * 900}px, ${(1 - p) * 700}px) rotate(${-q * 12}deg)` }}>
      <div style={{ position: 'absolute', left: -20, right: -20, top: h - 16, height: 36, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(30,60,30,.35), rgba(30,60,30,0))', filter: 'blur(6px)' }} />
      {/* handles */}
      <div style={{ position: 'absolute', left: w * 0.2, top: -h * 0.2, width: w * 0.22, height: h * 0.34, border: `16px solid ${GREEN}`, borderBottom: 'none', borderRadius: '60px 60px 0 0', filter: 'brightness(.92)' }} />
      <div style={{ position: 'absolute', right: w * 0.2, top: -h * 0.2, width: w * 0.22, height: h * 0.34, border: `16px solid ${GREEN}`, borderBottom: 'none', borderRadius: '60px 60px 0 0', filter: 'brightness(.92)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: '10px 10px 16px 16px', background: `linear-gradient(90deg, #22b84b 0%, ${GREEN} 30%, #5ae27f 55%, ${GREEN} 75%, #1fa845 100%)`,
        boxShadow: 'inset 0 -40px 50px -30px rgba(0,60,20,.35)' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: h * 0.42, textAlign: 'center', fontFamily: font.sans, fontWeight: 800, fontSize: w * 0.16, letterSpacing: '-0.02em', color: '#0d1a10' }}>
          NBDY<sup style={{ fontSize: w * 0.04, verticalAlign: 'top' }}>™</sup>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook: foam, tape, a green bag, gloves
function Hook() {
  const frame = useCurrentFrame()
  const cBlock = useCue('block', 45)
  const cTaped = useCue('taped', 74)
  const cBag = useCue('bag', 136)
  const cOpen = useCue('open', 170)
  const cGloves = useCue('gloves', 201)
  const blockW = 760
  const blockH = blockW / aspect(B('block-closed'))
  const d = useDrop(cBlock + 2, 380, 12)
  const inBox = ramp(frame, cBlock - 8, cBlock + 2)
  const bagOut = cOpen - 6
  const unbox = ramp(frame, bagOut, bagOut + 14)
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <div style={{ opacity: 1 - unbox, filter: unbox > 0 ? `blur(${unbox * 12}px)` : undefined }}>
        {/* the bottle first, then the block lands over it */}
        <Bottle id={HERO} x={540} floor={1450} h={560} reflection={0.2} opacity={(1 - inBox) * ramp(frame, 0, 4)} lift={inBox * -60} blur={inBox * 4} />
        {d.visible && (
          <div style={{ position: 'absolute', left: 540 - blockW / 2, top: 1460 - blockH - d.lift, width: blockW, height: blockH, transform: `scaleY(${d.scaleY}) rotate(${interpolate(frame, [cTaped, cTaped + 4, cTaped + 10], [0, -2, 0], clamp)}deg)`,
            transformOrigin: '50% 100%', filter: 'drop-shadow(0 30px 30px rgba(30,30,30,.35))' }}>
            <Img src={staticFile(`img/cut/${B('block-closed')}.png`)} style={{ width: '100%', height: '100%' }} />
          </div>
        )}
        <GreenBag x={540} floor={1480} w={700} at={cBag} out={bagOut} />
      </div>
      {unbox > 0 && (
        <div style={{ opacity: unbox }}>
          <div style={{ position: 'absolute', left: 120, top: 700, transform: `rotate(-5deg) translateY(${(1 - unbox) * 200}px)` }}>
            <PhoneMock w={380} video={`${CLIPS}/anthology-open.mp4`} at={bagOut} credit="@pakdinsty" />
          </div>
          <div style={{ position: 'absolute', left: 580, top: 760, transform: `rotate(5deg) translateY(${(1 - ramp(frame, cGloves - 12, cGloves + 4, out3)) * 300}px)`, opacity: ramp(frame, cGloves - 12, cGloves) }}>
            <PhoneMock w={380} video={`${CLIPS}/anthology-bottle.mp4`} at={cGloves - 12} credit="@pakdinsty" />
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'This perfume comes in a', cue: 'This' }, { t: 'block of foam,', big: true, hl: HL.num, cue: 'block', br: true }], size: 130 },
        { segs: [{ t: 'taped shut, inside a', cue: 'taped' }, { t: 'giant green bag…', big: true, hl: HL.green, cue: 'giant', br: true }], size: 110 },
        { segs: [{ t: 'and you open it wearing', cue: 'and' }, { t: 'gloves.', big: true, hl: HL.twist, cue: 'gloves', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={2} src="glass-set-down" volume={0.35} />
      <Sfx at={cBlock + 2} src="impact-deep" volume={0.35} />
      <Sfx at={cTaped + 2} src="card-swipe" volume={0.3} />
      <Sfx at={cBag} src="whoosh-air" volume={0.3} />
      <Sfx at={cGloves} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. the cap is cracked, on purpose
function Crack() {
  const frame = useCurrentFrame()
  const cBottle = useCue('bottle', 28)
  const cCracked = useCue('cracked', 70)
  const cEvery = useCue('Every', 96)
  const cPurpose = useCue('purpose', 142)
  const H = 820
  const W = H * aspect(B('qismet'))
  const left = 540 - W / 2
  const top = 1560 - H
  const chip = { x: left + W * 0.06, y: top - 6, w: W * 0.2, h: H * 0.1 }
  const zoom = ramp(frame, cCracked - 10, cCracked + 10)
  const row = ramp(frame, cEvery - 10, cEvery + 4)
  const ids = [...VOL1.slice(0, 4), ...VOL2.slice(0, 2)]
  return (
    <Stage from="warm" to="neutral" t={row * 0.4}>
      <div style={{ opacity: 1 - row, filter: row > 0 ? `blur(${row * 12}px)` : undefined, transform: `scale(${1 + zoom * 0.7})`, transformOrigin: `${chip.x + chip.w / 2}px ${chip.y + chip.h / 2}px` }}>
        <div style={{ position: 'absolute', left: 60, top: 700, opacity: 1 - ramp(frame, cBottle - 6, cBottle + 6), transform: 'rotate(-5deg)' }}>
          <PhoneMock w={330} video={`${CLIPS}/vol2-cube.mp4`} at={0} credit="@pakdinsty" />
        </div>
        <Bottle id={B('qismet')} x={540} floor={1560} h={H} reflection={0} opacity={ramp(frame, cBottle - 8, cBottle + 2)} lift={(1 - ramp(frame, cBottle - 8, cBottle + 4, out3)) * 160} />
        <FocusRing x={chip.x} y={chip.y} w={chip.w} h={chip.h} at={cCracked + 2} r={18} width={3} />
      </div>
      {row > 0 && (
        <div style={{ opacity: row }}>
          {ids.map((id, i) => {
            const x = 145 + i * 158
            const h = 230
            const w = h * aspect(id)
            const p = ramp(frame, cEvery - 6 + i * 3, cEvery + 6 + i * 3, out3)
            return (
              <div key={id}>
                <Bottle id={id} x={x} floor={1320} h={h} reflection={0.15} opacity={p} lift={(1 - p) * 120} />
                <FocusRing x={x - w / 2 + w * 0.03} y={1320 - h - 6} w={w * 0.26} h={h * 0.1} at={cEvery + 8 + i * 3} r={10} width={3} />
              </div>
            )
          })}
          <DustBurst x={540} y={1170} start={cPurpose} count={260} radius={420} />
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'Dig down to the bottle, and the', cue: 'Dig' }, { t: 'cap is cracked.', big: true, hl: HL.twist, cue: 'cap', br: true }], size: 120 },
        { segs: [{ t: 'Every single one.', big: true, hl: HL.num, cue: 'Every' }, { t: 'On purpose.', big: true, hl: HL.gold, cue: 'purpose', br: true }], size: 112 },
      ]} />
      <Watermark />
      <Sfx at={cBottle} src="glass-set-down" volume={0.4} />
      <Sfx at={cCracked + 2} src="tick" volume={0.45} />
      <Sfx at={cEvery - 2} src="ticks" volume={0.3} dur={29} />
      <Sfx at={cPurpose} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. Kintsugi
function Kintsugi() {
  const frame = useCurrentFrame()
  const cKin = useCue('Kintsugi', 38)
  const cGolden = useCue('golden', 98)
  const cOne = useCue('one', 138)
  const cPrec = useCue('precision', 210)
  const slide = ramp(frame, cOne - 10, cOne + 10)
  return (
    <Stage from="neutral" to="warm" t={0.5}>
      <div style={{ transform: `translateX(${-slide * 230}px) scale(${1 - slide * 0.25})`, transformOrigin: '540px 1400px' }}>
        <KintsugiBowl x={540} floor={1400} w={600} at={cGolden - 6} show={-8} />
      </div>
      {slide > 0 && (
        <div style={{ position: 'absolute', left: 600, top: 700, opacity: slide, transform: `translateY(${(1 - slide) * 260}px) rotate(4deg)` }}>
          <PhoneMock w={340} video={`${CLIPS}/cap-macro.mp4`} at={cOne - 10} credit="@nbdyworld" />
        </div>
      )}
      <DustBurst x={540} y={1240} start={cGolden + 14} count={200} radius={320} />
      <DustBurst x={770} y={1050} start={cPrec} count={160} radius={260} seed={8} />
      <Lines cards={[
        { segs: [{ t: 'The idea comes from', cue: 'The' }, { t: 'Kintsugi,', big: true, hl: HL.gold, cue: 'Kintsugi', br: true }], size: 150 },
        { segs: [{ t: 'the Japanese art of', cue: 'the', nth: 2 }, { t: 'golden repair:', big: true, hl: HL.gold, cue: 'golden', br: true }], size: 130 },
        { segs: [{ t: 'one deliberate', cue: 'one' }, { t: 'imperfection,', big: true, hl: HL.twist, cue: 'imperfection', br: true }, { t: 'surrounded by precision.', cue: 'surrounded', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cGolden} src="shimmer" volume={0.3} />
      <Sfx at={cOne - 8} src="card-swipe" volume={0.3} />
      <Sfx at={cPrec} src="sparkle-chime" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. N, B, D, Y = Nobody; no TikTok in March
function Name() {
  const frame = useCurrentFrame()
  const cN = useCue('N', 36)
  const cB = useCue('B', 48, { nth: 2 }) // 1st b-word is 'brand'
  const cD = useCue('D', 62)
  const cY = useCue('Y', 74)
  const cNobody = useCue('Nobody', 128)
  const cMarch = useCue('March', 160)
  const cTik = useCue('TikTok', 201)
  const card = ramp(frame, cMarch - 4, cMarch + 12, out3)
  return (
    <Stage from="warm">
      <DustWords keys={[{ at: cN, text: 'N' }, { at: cB, text: 'NB' }, { at: cD, text: 'NBD' }, { at: cY, text: 'NBDY' }, { at: cNobody, text: 'NOBODY' }, { at: cMarch + 4, text: null }]}
        cx={540} cy={980} size={230} weight={800} maxWidth={960} step={3} morph={10} scatter={420} />
      {card > 0 && (
        <div style={{ position: 'absolute', left: 140, top: 760, width: 800, padding: '44px 40px', borderRadius: 40, background: '#fff', opacity: card, transform: `translateY(${(1 - card) * 60}px) scale(${0.95 + 0.05 * card})`,
          boxShadow: '0 40px 70px -40px rgba(60,40,20,.45), inset 0 0 0 1.5px rgba(143,133,122,.18)', textAlign: 'center' }}>
          <div style={{ width: 150, height: 150, margin: '0 auto', borderRadius: 99, background: sand[100], border: `3px dashed ${sand[300]}` }} />
          <div style={{ marginTop: 22, fontFamily: font.sans, fontWeight: 700, fontSize: 44, color: sand[400] }}>@ · · · · ·</div>
          <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', gap: 60, fontFamily: font.sans, fontVariantNumeric: 'tabular-nums' }}>
            {['Following', 'Followers', 'Likes'].map((k) => (
              <div key={k}><div style={{ fontWeight: 750, fontSize: 56, color: sand[900] }}>0</div><div style={{ fontWeight: 500, fontSize: 26, color: sand[500] }}>{k}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 26, display: 'inline-block', padding: '10px 24px', borderRadius: 999, background: ember[50], color: ember[700], fontFamily: font.sans, fontWeight: 650, fontSize: 28,
            opacity: ramp(frame, cTik, cTik + 10) }}>March 2026</div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'The brand is…', cue: 'The' }], size: 120 },
        { segs: [{ t: 'Say it out loud:', cue: 'Say' }, { t: 'Nobody.', big: true, hl: HL.twist, cue: 'Nobody', br: true }], size: 140 },
        { segs: [{ t: "In March, they didn't even have a", cue: 'In' }, { t: 'TikTok account.', big: true, hl: HL.num, cue: 'TikTok', br: true }], size: 120 },
      ]} />
      <Watermark />
      {[cN, cB, cD, cY].map((c, i) => <Sfx key={i} at={c} src="tick" volume={0.35} />)}
      <Sfx at={cNobody} src="shimmer" volume={0.3} />
      <Sfx at={cMarch} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. six perfumes by June, made for the heat; 80 countries
function Launch({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cJune = useCue('June', 14)
  const cSix = useCue('six', 40)
  const cMalaysia = useCue('Malaysia', 108)
  const cFounder = useCue('founder', 156)
  const cEighty = useCue('eighty', 214)
  const a = ramp(frame, cMalaysia - 10, cMalaysia + 4)
  const b = ramp(frame, cFounder - 10, cFounder + 4)
  const flip = 1 - ramp(frame, cSix - 8, cSix + 2)
  const cities: [number, number][] = [[51.5, -0.13], [25.2, 55.27], [40.71, -74], [35.68, 139.69], [-33.87, 151.2], [-6.2, 106.85], [24.71, 46.68], [41.01, 28.98], [-26.2, 28.05], [48.85, 2.35], [37.57, 126.98], [34.05, -118.24]]
  return (
    <Stage from="warm" to="neutral" t={b * 0.4}>
      {flip > 0 && <div style={{ opacity: flip }}><FlipDate x={340} y={740} at={cJune - 6} from={['25', 'MAR']} to={['27', 'JUN']} city="Malaysia, 2026" /></div>}
      <div style={{ opacity: (1 - a) * (1 - flip), filter: a > 0 ? `blur(${a * 12}px)` : undefined }}>
        {VOL1.map((id, i) => {
          const d = ramp(frame, cSix - 6 + i * 4, cSix + 6 + i * 4, out3)
          return <Bottle key={id} id={id} x={140 + i * 160} floor={1360} h={220} reflection={0.18} lift={(1 - d) * 300} opacity={d} />
        })}
      </div>
      {a > 0 && b < 1 && (
        <div style={{ opacity: a * (1 - b), filter: b > 0 ? `blur(${b * 10}px)` : undefined }}>
          <CountryMap id="458" x={60} y={700} w={960} h={520} drawAt={cMalaysia - 8} pins={[{ lat: KL[0], lon: KL[1], at: cMalaysia, label: 'Kuala Lumpur', side: 'top' }]} />
          <Particles kind="mist" count={50} seed={4} start={cMalaysia} area={[60, 700, 1020, 1300]} rise={1.4} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', opacity: ramp(frame, cMalaysia + 14, cMalaysia + 24) }}>
            <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 650, fontSize: 34, color: sand[800] }}>tested for heat &amp; humidity</span>
          </div>
        </div>
      )}
      {b > 0 && (
        <div style={{ position: 'absolute', left: 0, top: 560, opacity: b }}>
          <LightGlobe width={1080} height={1000} views={[{ at: cFounder - 10, lat: 8, lon: 100, dist: 3.4 }, { at: dur, lat: 22, lon: 60, dist: 4.4 }]}
            pins={[{ lat: KL[0], lon: KL[1], at: cFounder - 6, label: 'Malaysia', big: true }]}
            routes={cities.map((c, i) => ({ from: KL, to: c, at: cFounder + i * 4, dur: 26, lift: 0.3 }))} />
          <div style={{ position: 'absolute', right: 70, top: 720, padding: '20px 30px', borderRadius: 24, background: '#fff', boxShadow: '0 24px 40px -24px rgba(60,40,20,.45)', opacity: ramp(frame, cEighty - 4, cEighty + 8, out3),
            transform: `scale(${0.8 + 0.2 * ramp(frame, cEighty - 4, cEighty + 8, out3)})` }}>
            <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 64, color: ember[600], letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>80</span>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], marginLeft: 10 }}>countries</span>
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'By June,', cue: 'By' }, { t: 'six perfumes,', big: true, hl: HL.num, cue: 'six', br: true }], size: 140 },
        { segs: [{ t: 'made and tested in', cue: 'made' }, { t: 'Malaysia', big: true, hl: HL.green, cue: 'Malaysia' }, { t: 'for the heat.', cue: 'for', br: true }], size: 130 },
        { segs: [{ t: 'Their founder had already built a brand sold in', cue: 'Their' }, { t: '80 countries.', big: true, hl: HL.twist, cue: 'eighty', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cJune - 6} src="card-swipe" volume={0.35} />
      <Sfx at={cSix + 6} src="glass-set-down" volume={0.4} />
      <Sfx at={cFounder + 2} src="whoosh-air" volume={0.3} />
      <Sfx at={cEighty} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. Volume Two: a Dubai master perfumer, a guitarist, Symphony of Notes
function Symphony() {
  const frame = useCurrentFrame()
  const cThree = useCue('Three', 8)
  const cVolume = useCue('Volume', 48)
  const cDubai = useCue('Dubai', 88)
  const cFifty = useCue('fifty', 132)
  const cGuitar = useCue('touring', 211)
  const cSym = useCue('Symphony', 284)
  const date = 1 - ramp(frame, cVolume - 8, cVolume + 2)
  const bottles = ramp(frame, cVolume - 6, cVolume + 4) * (1 - ramp(frame, cDubai - 8, cDubai + 4))
  const cred = ramp(frame, cDubai - 6, cDubai + 6) * (1 - ramp(frame, cGuitar - 12, cGuitar))
  const music = ramp(frame, cGuitar - 10, cGuitar + 4)
  const sym = ramp(frame, cSym - 12, cSym)
  const years = Math.round(interpolate(frame, [cFifty - 4, cFifty + 26], [0, 50], { ...clamp, easing: out3 }))
  const boxW = 640
  const d = useDrop(cSym + 2, 360, 12)
  return (
    <Stage from="neutral" to="warm" t={music * 0.6}>
      {date > 0 && <div style={{ opacity: date }}><FlipDate x={340} y={740} at={cThree + 2} from={['27', 'JUN']} to={['26', 'SEP']} city="Volume Two" /></div>}
      {bottles > 0 && (
        <div style={{ opacity: bottles }}>
          {VOL2.map((id, i) => {
            const p = ramp(frame, cVolume - 4 + i * 4, cVolume + 8 + i * 4, out3)
            return <Bottle key={id} id={id} x={260 + i * 280} floor={1380} h={420} reflection={0.2} lift={(1 - p) * 300} opacity={p} />
          })}
        </div>
      )}
      {cred > 0 && (
        <div style={{ opacity: cred, transform: `translateY(${(1 - cred) * 40}px)` }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: font.sans, fontVariantNumeric: 'tabular-nums' }}>
            <div style={{ fontWeight: 750, fontSize: 300, letterSpacing: '-0.06em', color: sand[900], lineHeight: 1 }}>{years}</div>
            <div style={{ fontWeight: 600, fontSize: 44, color: sand[600] }}>years in perfumery</div>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center' }}>
            <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 650, fontSize: 36, color: sand[800] }}>Master perfumer · Dubai</span>
          </div>
        </div>
      )}
      {music > 0 && (
        <div style={{ opacity: music * (1 - sym * 0.85), filter: sym > 0 ? `blur(${sym * 8}px)` : undefined }}>
          <Guitar cx={540} cy={1180} size={760} at={cGuitar} />
        </div>
      )}
      {music > 0 && <Particles kind="notes" count={34} seed={12} start={cGuitar} area={[80, 620, 1000, 1500]} rise={1.2} />}
      {d.visible && (
        <div style={{ position: 'absolute', left: 540 - boxW / 2, top: 1470 - boxW / aspect(B('symphony-closed')) - d.lift, width: boxW, height: boxW / aspect(B('symphony-closed')),
          transform: `scaleY(${d.scaleY})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 30px 30px rgba(30,30,30,.35))', opacity: sym }}>
          <Img src={staticFile(`img/cut/${B('symphony-closed')}.png`)} style={{ width: '100%', height: '100%' }} />
        </div>
      )}
      <DustBurst x={540} y={1200} start={cSym + 2} count={240} radius={380} />
      <Lines cards={[
        { segs: [{ t: 'Three months later,', cue: 'Three' }, { t: 'Volume Two,', big: true, hl: HL.num, cue: 'Volume', br: true }], size: 140 },
        { segs: [{ t: 'by a Dubai master perfumer with', cue: 'by' }, { t: '50 years', big: true, hl: HL.gold, cue: 'fifty', br: true }, { t: 'in the trade…', cue: 'in', br: true }], size: 140 },
        { segs: [{ t: 'who started out as a', cue: 'who' }, { t: 'touring guitarist.', big: true, hl: HL.twist, cue: 'touring', br: true }], size: 110 },
        { segs: [{ t: 'So they called it', cue: 'So' }, { t: 'Symphony of Notes.', big: true, hl: HL.green, cue: 'Symphony', br: true }], size: 100 },
      ]} />
      <Watermark />
      <Sfx at={cThree + 2} src="card-swipe" volume={0.35} />
      <Sfx at={cVolume + 6} src="glass-set-down" volume={0.4} />
      <Sfx at={cFifty - 4} src="counter-run" volume={0.3} dur={30} />
      <Sfx at={cGuitar} src="riser-soft" volume={0.3} />
      <Sfx at={cSym + 2} src="impact-deep" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. 1,300 guests; the blocks sold out
function Crowd() {
  const frame = useCurrentFrame()
  const cThirteen = useCue('thirteen', 34)
  const cFull = useCue('full-collection', 116)
  const cSold = useCue('Sold', 154)
  const swap = ramp(frame, cFull - 10, cFull + 4)
  const d1 = useDrop(cFull + 4, 340, 12)
  const d2 = useDrop(cFull + 12, 340, 12)
  const w1 = 520
  const w2 = 470
  const h1 = w1 / aspect(B('symphony-open'))
  const h2 = w2 / aspect(B('block-closed'))
  return (
    <Stage from="warm" to="neutral" t={swap * 0.4}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        <div style={{ position: 'absolute', left: 60, top: 740 }}>
          <ClipCard video={`${CLIPS}/launch-crowd.mp4`} at={0} width={960} height={540} credit="@nbdyworld" />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', opacity: ramp(frame, cThirteen - 4, cThirteen + 8, out3) }}>
          <span style={{ display: 'inline-block', padding: '18px 36px', borderRadius: 999, background: '#fff', boxShadow: '0 24px 40px -24px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 750, fontSize: 56,
            color: ember[600], fontVariantNumeric: 'tabular-nums' }}>1,300+ <span style={{ fontWeight: 600, fontSize: 34, color: sand[600] }}>guests</span></span>
        </div>
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          {d1.visible && <Img src={staticFile(`img/cut/${B('symphony-open')}.png`)} style={{ position: 'absolute', left: 300 - w1 / 2, top: 1400 - h1 - d1.lift, width: w1, height: h1, transform: `scaleY(${d1.scaleY})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 26px 26px rgba(30,30,30,.35))' }} />}
          {d2.visible && <Img src={staticFile(`img/cut/${B('block-closed')}.png`)} style={{ position: 'absolute', left: 790 - w2 / 2, top: 1400 - h2 - d2.lift, width: w2, height: h2, transform: `scaleY(${d2.scaleY})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 26px 26px rgba(30,30,30,.35))' }} />}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: ramp(frame, cSold - 2, cSold + 4), transform: `scale(${interpolate(frame, [cSold - 2, cSold + 4, cSold + 10], [2, 0.92, 1], clamp)}) rotate(-6deg)` }}>
            <span style={{ display: 'inline-block', padding: '18px 40px', borderRadius: 16, border: `6px solid ${ember[600]}`, color: ember[600], background: 'rgba(255,255,255,.85)', fontFamily: font.sans, fontWeight: 800, fontSize: 72, letterSpacing: '0.06em' }}>SOLD OUT</span>
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'They say over', cue: 'They' }, { t: '1,300 guests', big: true, hl: HL.num, cue: 'thirteen', br: true }, { t: 'came to that launch.', cue: 'came', br: true }], size: 130 },
        { segs: [{ t: 'And the full-collection blocks?', cue: 'And' }, { t: 'Sold out.', big: true, hl: HL.twist, cue: 'Sold', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cThirteen} src="pop" volume={0.3} />
      <Sfx at={cFull + 4} src="impact-deep" volume={0.3} />
      <Sfx at={cSold + 2} src="stamp-thud" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. bridge: the unboxing travels
function Bridge() {
  const frame = useCurrentFrame()
  const cMal = useCue('Malaysia', 58)
  const phones = [
    { v: 'qawiyaro-sleeve.mp4', c: '@qawiyaro', x: 230, r: -9, at: 0 },
    { v: 'shipper-open.mp4', c: '@scentcapital', x: 540, r: 0, at: 8 },
    { v: 'vol2-bag.mp4', c: '@pakdinsty', x: 850, r: 9, at: 16 },
  ]
  return (
    <Stage from="neutral">
      {phones.map((p, i) => {
        const s = ramp(frame, p.at, p.at + 14, out3)
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 150, top: 660, zIndex: i === 1 ? 2 : 1, opacity: s, transform: `translateY(${(1 - s) * 300}px) rotate(${p.r}deg) scale(${i === 1 ? 1.04 : 0.94})` }}>
            <PhoneMock w={300} video={`${CLIPS}/${p.v}`} at={p.at} credit={p.c} />
          </div>
        )
      })}
      <Lines cards={[{ segs: [{ t: "But the unboxing didn't stay in", cue: 'But' }, { t: 'Malaysia.', big: true, hl: HL.green, cue: 'Malaysia', br: true }], size: 150 }]} />
      <Watermark />
      <Sfx at={2} src="card-swipe" volume={0.3} />
      <Sfx at={cMal} src="whoosh-air" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. Beautyworld Dubai
function Dubai({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cOct = useCue('October', 12)
  const cBW = useCue('Beautyworld', 86)
  const cTwo = useCue('two', 144)
  return (
    <Stage from="neutral" to="warm" t={0.4}>
      <div style={{ position: 'absolute', left: 0, top: 520 }}>
        <LightGlobe width={1080} height={1060} views={[{ at: 0, lat: 6, lon: 100, dist: 3.2 }, { at: cBW + 10, lat: 16, lon: 78, dist: 3.4 }, { at: dur, lat: 18, lon: 77, dist: 3.25 }]}
          pins={[{ lat: KL[0], lon: KL[1], at: 4, label: 'Malaysia', big: true }, { lat: DUBAI[0], lon: DUBAI[1], at: cBW + 4, label: 'Beautyworld Dubai', big: true }]}
          routes={[{ from: KL, to: DUBAI, at: cOct, dur: cBW - cOct, lift: 0.35 }]} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', opacity: ramp(frame, cTwo - 4, cTwo + 8, out3), transform: `scale(${0.85 + 0.15 * ramp(frame, cTwo - 4, cTwo + 8, out3)})` }}>
        <span style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 24, background: '#fff', boxShadow: '0 24px 40px -24px rgba(60,40,20,.45)' }}>
          <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 60, color: ember[600], letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>200+</span>
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: sand[600], marginLeft: 12 }}>fragrance houses</span>
        </span>
      </div>
      <DustBurst x={430} y={1010} start={cBW + 6} count={220} radius={280} />
      <Lines cards={[
        { segs: [{ t: 'By October, the brand called', cue: 'By' }, { t: 'Nobody', big: true, hl: HL.twist, cue: 'Nobody' }, { t: 'was at', cue: 'was', br: true }], size: 130 },
        { segs: [{ t: 'Beautyworld Dubai,', big: true, hl: HL.gold, cue: 'Beautyworld' }, { t: 'among more than', cue: 'among', br: true }, { t: '200+ fragrance houses.', big: true, hl: HL.num, cue: 'two', br: true }], size: 80 },
      ]} />
      <Watermark />
      <Sfx at={cOct} src="whoosh-air" volume={0.3} />
      <Sfx at={cBW + 6} src="shimmer" volume={0.3} />
      <Sfx at={cTwo} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. payoff: Nobody's nobody
function Payoff() {
  const frame = useCurrentFrame()
  const cTurns = useCue('Turns', 8)
  const cNobody = useCue("Nobody's", 88)
  const leap = ramp(frame, cTurns, cTurns + 18, out3)
  const H = 620
  const W = H * aspect(B('symphony-leap'))
  return (
    <Stage from="warm">
      <Img src={staticFile(`img/cut/${B('symphony-leap')}.png`)} style={{ position: 'absolute', left: 540 - W / 2, top: 1520 - H - leap * 30 - Math.sin(frame * 0.08) * 8, width: W, height: H, opacity: leap * (1 - ramp(frame, cNobody - 10, cNobody) * 0.75),
        filter: `drop-shadow(0 40px 30px rgba(30,30,30,.3)) blur(${ramp(frame, cNobody - 10, cNobody) * 6}px)` }} />
      <DustWords keys={[{ at: cNobody, text: "NOBODY'S\nNOBODY" }]} cx={540} cy={1000} size={160} weight={800} maxWidth={960} step={3} morph={16} scatter={460} />
      <Lines cards={[{ segs: [{ t: 'Turns out, their motto was', cue: 'Turns' }, { t: 'right all along.', big: true, hl: HL.gold, cue: 'right', br: true }], size: 120 }]} />
      <Watermark />
      <Sfx at={cNobody} src="riser-soft" volume={0.3} />
      <Sfx at={cNobody + 14} src="sparkle-chime" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the app: its notes into the pyramid builder
function App() {
  const frame = useCurrentFrame()
  const cPut = useCue('Put', 42)
  const cPyr = useCue('pyramid', 86)
  const cClosest = useCue('closest', 136)
  const ph = ramp(frame, 0, 18, out3)
  const notes = [['Bergamot', '#f4e04d'], ['Saffron', '#d9632b'], ['Praline', '#b77b4a'], ['Rose', '#e98bb4'], ['Red Apple', '#d94a4a'], ['Vanilla', '#f2d6a8']] as const
  return (
    <Stage from="warm">
      <Bottle id={HERO} x={230} floor={1480} h={360} reflection={0.2} opacity={ramp(frame, 0, 10)} />
      {notes.map(([n, c], i) => {
        const t0 = cPut + i * 4
        const p = ramp(frame, t0, t0 + 20)
        const x = interpolate(p, [0, 1], [230, 700])
        const y = interpolate(p, [0, 1], [1080 - i * 10, 760 + i * 72]) - Math.sin(p * Math.PI) * 120
        const fade = 1 - ramp(frame, t0 + 18, t0 + 26)
        return <div key={n} style={{ opacity: fade }}><AccordTag name={n} color={c} at={t0 + 2} x={x} y={y} size={30} /></div>
      })}
      <div style={{ position: 'absolute', left: 460, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={470} screen="screens/nbdy-pyramid.jpg" stops={[[0, 110], [cClosest - 14, 110], [cClosest + 12, 1330]]} />
      </div>
      <Lines cards={[
        { segs: [{ t: "Can't get one yet?", big: true, hl: HL.green, cue: "Can't" }], size: 110 },
        { segs: [{ t: 'Put its notes into the Scent Atlas', cue: 'Put' }, { t: 'pyramid builder,', big: true, hl: HL.gold, cue: 'pyramid', br: true }], size: 120 },
        { segs: [{ t: 'and see what', cue: 'and' }, { t: 'smells closest.', big: true, hl: HL.twist, cue: 'smells', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cPut + 2} src="pop" volume={0.3} />
      <Sfx at={cPyr} src="tick" volume={0.4} />
      <Sfx at={cClosest + 12} src="tick" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the ask
function Cta() {
  const cWord = useCue('word', 18)
  const cLink = useCue('link', 74)
  const cFollow = useCue('follow', 104)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Nobody" at={cWord} post={cLink - 8} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Comment the word', cue: 'Comment' }, { t: '“Nobody”', big: true, hl: HL.green, cue: 'Nobody', br: true }, { t: "and we'll send you the link.", cue: 'and', br: true }], size: 140 },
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>Comment “Nobody” for the link</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 220, Comp: Hook, vo: script.hook },
  { id: 'crack', dur: 160, Comp: Crack, enter: 'blur', vo: script.crack },
  { id: 'kintsugi', dur: 220, Comp: Kintsugi, enter: 'blur', vo: script.kintsugi },
  { id: 'name', dur: 230, Comp: Name, enter: 'blur', vo: script.name },
  { id: 'launch', dur: 250, Comp: Launch, enter: 'blur', vo: script.launch },
  { id: 'symphony', dur: 320, Comp: Symphony, enter: 'blur', vo: script.symphony },
  { id: 'crowd', dur: 180, Comp: Crowd, enter: 'blur', vo: script.crowd },
  { id: 'bridge', dur: 80, Comp: Bridge, enter: 'blur', enterDur: 10, vo: script.bridge },
  { id: 'dubai', dur: 190, Comp: Dubai, enter: 'blur', vo: script.dubai },
  { id: 'payoff', dur: 130, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'app', dur: 160, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 130, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
