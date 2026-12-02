// "What musk really is" (owner brief 2026-12-02): modelled on a reference video's idea and hook, and "a lot more visual":
// full-screen internet photos (ImageReel / FullBleed, a new shot every 1-2 s, cut on the words), captions on frosted
// plates, the Scent Atlas logo as a chip in the corner. Our signature stays: MUSK in ember dust, an ember Silk Road
// route on the light globe, dust bursts on the reveals, the giant carbon ring drawn bond by bond, our catalogue data.
// Modern arc, stacked peaks, no mid-video comment prompt (rule 13). Photo credits go in the post caption (rule 9).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/musk.json'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { DustWords } from '../../engine/components/dusttext'
import { LightGlobe } from '../../engine/components/globe'
import { Lines } from '../../engine/components/lines'
import { FullBleed, ImageReel } from '../../engine/components/photo'
import { Note } from '../../engine/components/props'
import { CommentBox, FollowButton, PhoneMock, RankBars } from '../../engine/components/showcase'
import { Stage } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { musk: '#efe9e1', gold: '#f2d6a8', num: '#e6dccd', twist: ember[200] }
const fmt = (n: number) => n.toLocaleString('en-US')
const I = (f: string) => `img/musk/${f}`
const SHAMPOO_FOCUS: [string, string] = ['50% 50%', '50% 50%']
const H = (f: string) => `img/musk/h/${f}`

/** A stamp slammed onto a photo at `at`. */
function Stamp({ text, at, x = 540, y = 1180, rot = -8, color = ember[600], size = 74 }: { text: string; at: number; x?: number; y?: number; rot?: number; color?: string; size?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 2, at + 4)
  if (p <= 0) return null
  const s = interpolate(frame, [at - 2, at + 4, at + 10], [2.2, 0.92, 1], clamp)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: p, transform: `translateX(${x - 540}px) scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ display: 'inline-block', padding: '16px 36px', borderRadius: 16, border: `7px solid ${color}`, color, background: 'rgba(255,255,255,.88)', fontFamily: font.sans, fontWeight: 800, fontSize: size,
        letterSpacing: '0.05em', boxShadow: '0 20px 40px -20px rgba(0,0,0,.45)' }}>{text}</span>
    </div>
  )
}

/** A frosted fact pill over a photo. */
function Pill({ children, at, top = 1380 }: { children: React.ReactNode; at: number; top?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 4, at + 8, out3)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + 0.1 * p})` }}>
      <span style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 999, background: 'rgba(253,250,245,.92)', boxShadow: '0 24px 40px -22px rgba(30,20,10,.55)', fontFamily: font.sans,
        fontWeight: 700, fontSize: 40, color: sand[900], fontVariantNumeric: 'tabular-nums' }}>{children}</span>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook({ dur }: { dur: number }) {
  const cIdea = useCue('idea', 42)
  const cMusk = useCue('musk', 64)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: I('perfume-spray-1.jpg'), at: 0, focus: ['50% 40%', '50% 45%'], zoom: [1.08, 1.16] },
        { src: I('note-musk.jpg'), at: cIdea, zoom: [1.1, 1.25] },
      ]} />
      <DustWords keys={[{ at: cMusk, text: 'MUSK' }]} cx={540} cy={1180} size={260} weight={800} maxWidth={940} step={3} morph={12} scatter={420} />
      <Lines plate cards={[{ segs: [{ t: 'Most people have no idea what', cue: 'Most' }, { t: 'musk', big: true, hl: HL.twist, cue: 'musk', br: true }, { t: 'actually is.', cue: 'actually', br: true }], size: 150 }]} />
      <Watermark chip />
      <Sfx at={2} src="perfume-spray" volume={0.35} dur={22} />
      <Sfx at={cMusk} src="shimmer" volume={0.3} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 2. not this Musk
function Elon({ dur }: { dur: number }) {
  const cMusk = useCue('Musk', 62)
  return (
    <AbsoluteFill>
      <FullBleed src={H('elon_musk_portrait_royal_society_2018.jpg')} from={0} to={dur} focus={['50% 25%', '50% 28%']} zoom={[1.02, 1.1]} />
      <Stamp text="WRONG MUSK" at={cMusk + 2} y={1300} />
      <Lines plate cards={[{ segs: [{ t: 'And no,', cue: 'And' }, { t: 'not this Musk.', big: true, hl: HL.twist, cue: 'not', br: true }], size: 140 }]} />
      <Watermark chip />
      <Sfx at={cMusk + 2} src="stamp-thud" volume={0.5} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 3. clean laundry? the opposite
function Clean({ dur }: { dur: number }) {
  const cLaundry = useCue('laundry', 66)
  const cOpposite = useCue('opposite', 138)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: I('laundry-line-2.jpg'), at: 0, focus: ['40% 50%', '50% 50%'] },
        { src: I('white-towels-1.jpg'), at: cLaundry, zoom: [1.06, 1.14] },
        { src: I('musk-pod-1.jpg'), at: cOpposite - 4, focus: ['45% 55%', '45% 50%'], zoom: [1.15, 1.3] },
      ]} />
      <DustBurst x={540} y={1100} start={cOpposite} count={200} radius={320} />
      <Lines plate cards={[
        { segs: [{ t: 'You think it smells like', cue: 'You' }, { t: 'clean laundry.', big: true, hl: HL.musk, cue: 'clean', br: true }], size: 130 },
        { segs: [{ t: 'It started as the', cue: 'started' }, { t: 'exact opposite.', big: true, hl: HL.twist, cue: 'exact', br: true }], size: 130 },
      ]} />
      <Watermark chip />
      <Sfx at={cOpposite - 4} src="impact-deep" volume={0.35} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 4. a deer, with fangs
function Deer({ dur }: { dur: number }) {
  const cDeer = useCue('deer', 62)
  const cFangs = useCue('fangs', 170)
  const cA = useCue('deer', 142, { nth: 2 }) - 6
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: I('himalaya-1.jpg'), at: 0, focus: ['50% 30%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('musk-deer-6.jpg'), at: cDeer - 4, focus: ['60% 50%', '64% 50%'], zoom: [1.05, 1.15] },
        { src: I('musk-deer-1.jpg'), at: cA, focus: ['45% 45%', '42% 62%'], zoom: [1.05, 1.45] },
      ]} />
      <Lines plate cards={[
        { segs: [{ t: 'Real musk came from a', cue: 'Real' }, { t: 'small deer,', big: true, hl: HL.num, cue: 'small', br: true }, { t: 'high in the mountains of Asia.', cue: 'high', br: true }], size: 140 },
        { segs: [{ t: 'A deer', cue: 'deer', nth: 2 }, { t: 'with fangs.', big: true, hl: HL.twist, cue: 'with', br: true }], size: 150 },
      ]} />
      <Watermark chip />
      <Sfx at={cDeer - 4} src="whoosh-air" volume={0.25} />
      <Sfx at={cFangs} src="stamp-thud" volume={0.35} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 5. the pod: 25 g; 40+ males per kilo
function Pod({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cPod = useCue('pod', 60)
  const cKilo = useCue('kilo', 132)
  const cForty = useCue('forty', 166)
  const n = Math.min(40, Math.floor(interpolate(frame, [cKilo, cForty + 10], [0, 40], clamp)))
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: I('musk-deer-3.jpg'), at: 0, focus: ['45% 50%', '48% 50%'] },
        { src: I('musk-pod-2.jpg'), at: cPod - 4, contain: true, zoom: [1.0, 1.08] },
      ]} />
      <Pill at={cPod + 30} top={1240}>≈ 25 g of musk per pod</Pill>
      {/* 1 kg / ~25 g = 40 pods: 40 males per kilo, counted in */}
      <div style={{ position: 'absolute', left: 120, right: 120, top: 1360, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, opacity: ramp(frame, cKilo - 6, cKilo) }}>
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i} style={{ width: 30, height: 30, borderRadius: 99, background: i < n ? ember[500] : 'rgba(253,250,245,.7)', boxShadow: '0 4px 10px -4px rgba(0,0,0,.4)' }} />
        ))}
      </div>
      <Pill at={cForty + 12} top={1560}>1 kilo = 40+ male deer</Pill>
      <Lines plate cards={[
        { segs: [{ t: 'Only the males carry it, in a', cue: 'Only' }, { t: 'pod of about 25 grams.', big: true, hl: HL.num, cue: 'pod', br: true }], size: 120 },
        { segs: [{ t: 'One kilo took', cue: 'One' }, { t: 'more than forty', big: true, hl: HL.twist, cue: 'more', br: true }, { t: 'of them.', cue: 'of', nth: 2, br: true }], size: 130 },
      ]} />
      <Watermark chip />
      <Sfx at={cKilo} src="ticks" volume={0.25} dur={cForty + 10 - cKilo} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 6. worth more than gold
function Gold() {
  const frame = useCurrentFrame()
  const cWorth = useCue('worth', 50)
  const cGold = useCue('gold', 90)
  const bars = [0, 1, 2, 3, 4, 5]
  const tip = ramp(frame, cGold - 6, cGold + 14, out3)
  return (
    <Stage from="warm">
      {/* a balance: the pod outweighs a stack of gold */}
      <div style={{ position: 'absolute', left: 540 - 6, top: 820, width: 12, height: 560, borderRadius: 6, background: 'linear-gradient(90deg, #8a7a66, #c9b79c, #7a6a56)' }} />
      <div style={{ position: 'absolute', left: 140, width: 800, top: 830, height: 14, borderRadius: 7, background: 'linear-gradient(180deg, #c9b79c, #8a7a66)', transform: `rotate(${8 * tip}deg)`, transformOrigin: '50% 50%' }}>
        <div style={{ position: 'absolute', left: -20, top: 14, width: 260, height: 300, transform: `rotate(${-8 * tip}deg)`, transformOrigin: '50% 0' }}>
          {bars.map((b) => {
            const p = ramp(frame, cWorth - 10 + b * 3, cWorth + b * 3, out3)
            return <div key={b} style={{ position: 'absolute', left: 30 + (b % 3) * 66 + (b > 2 ? 33 : 0), top: 230 - (b > 2 ? 52 : 0) - (1 - p) * 60, width: 70, height: 46, opacity: p,
              background: 'linear-gradient(180deg, #ffe7a3, #e2b13c 55%, #b9851d)', clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 0 100%)', boxShadow: '0 6px 10px -4px rgba(90,60,10,.5)' }} />
          })}
        </div>
        <div style={{ position: 'absolute', right: -20, top: 14, width: 260, height: 300, transform: `rotate(${-8 * tip}deg)`, transformOrigin: '50% 0' }}>
          <Img src={staticFile(I('musk-pod-1.jpg'))} style={{ position: 'absolute', left: 40, top: 150, width: 190, height: 130, objectFit: 'cover', borderRadius: '45%', boxShadow: '0 12px 20px -8px rgba(40,20,0,.5)',
            opacity: ramp(frame, 0, 10) }} />
        </div>
      </div>
      <DustBurst x={760} y={1080} start={cGold + 4} count={200} radius={260} />
      <Lines cards={[{ segs: [{ t: 'And for centuries, it was worth', cue: 'And' }, { t: 'more than its weight', big: true, hl: HL.num, cue: 'more', br: true }, { t: 'in gold.', big: true, hl: HL.gold, cue: 'weight', br: true }], size: 130 }]} />
      <Watermark />
      <Sfx at={cGold} src="stamp-thud" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the Silk Road, 313 CE
function Silk({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cSilk = useCue('Silk', 80)
  const cThirty = useCue('thirty-two', 124)
  const globe = ramp(frame, cSilk - 10, cSilk + 4)
  const TIBET: [number, number] = [31.0, 88.0]
  const DUNHUANG: [number, number] = [40.14, 94.66]
  const SAMARKAND: [number, number] = [39.65, 66.96]
  const BAGHDAD: [number, number] = [33.31, 44.36]
  const VENICE: [number, number] = [45.44, 12.33]
  return (
    <AbsoluteFill style={{ background: '#fbf8f3' }}>
      <div style={{ opacity: 1 - globe }}><FullBleed src={H('silk_road_catalan_atlas_caravan_1375.jpg')} from={0} to={cSilk + 6} focus={['45% 60%', '50% 55%']} zoom={[1.1, 1.25]} /></div>
      {globe > 0 && (
        <Stage from="warm" style={{ opacity: globe }}>
          <div style={{ position: 'absolute', left: 0, top: 560 }}>
            <LightGlobe width={1080} height={1040} views={[{ at: cSilk - 10, lat: 34, lon: 80, dist: 3.4 }, { at: dur, lat: 36, lon: 60, dist: 3.9 }]}
              pins={[{ lat: DUNHUANG[0], lon: DUNHUANG[1], at: cSilk, label: 'Dunhuang · c. 313', big: true }, { lat: TIBET[0], lon: TIBET[1], at: cSilk - 4, label: 'Tibet' }, { lat: BAGHDAD[0], lon: BAGHDAD[1], at: cSilk + 30, label: 'Baghdad' }]}
              routes={[{ from: TIBET, to: DUNHUANG, at: cSilk - 6, dur: 18 }, { from: DUNHUANG, to: SAMARKAND, at: cSilk + 8, dur: 22 }, { from: SAMARKAND, to: BAGHDAD, at: cSilk + 26, dur: 20 }, { from: BAGHDAD, to: VENICE, at: cSilk + 42, dur: 22, lift: 0.3 }]} />
          </div>
          <Note x={530} y={1300} w={470} rot={3} at={cThirty + 4} quote="…32 pods of musk." by="a Sogdian merchant's letter, c. 313" />
        </Stage>
      )}
      <Lines plate cards={[{ segs: [{ t: 'Seventeen centuries ago, a merchant on the', cue: 'Seventeen' }, { t: 'Silk Road', big: true, hl: HL.gold, cue: 'Silk', br: true }, { t: 'wrote home about', cue: 'wrote', br: true }, { t: '32 pods of musk.', big: true, hl: HL.twist, cue: 'thirty-two', br: true }], size: 120 }]} />
      <Watermark chip />
      <Sfx at={cSilk - 6} src="whoosh-air" volume={0.3} />
      <Sfx at={cThirty + 4} src="card-swipe" volume={0.3} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 8. Joséphine, Napoleon, Malmaison
function Josephine({ dur }: { dur: number }) {
  const cNap = useCue('Napoleon', 82)
  const cForty = useCue('Forty', 130)
  const cPerfumer = useCue('dressing', 170)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: H('josephine_portrait_gerard_coronation_detail.jpg'), at: 0, focus: ['50% 18%', '50% 26%'], zoom: [1.08, 1.2] },
        { src: H('napoleon_portrait_david_study_tuileries_1812.jpg'), at: cNap - 4, focus: ['50% 20%', '50% 26%'], zoom: [1.1, 1.2] },
        { src: H('malmaison_chateau_facade_photo_vertical.jpg'), at: cForty - 4, focus: ['50% 40%', '50% 50%'], zoom: [1.05, 1.15] },
      ]} />
      <Note x={110} y={1180} w={860} rot={-2} at={cPerfumer + 6} quote="neither scrubbing… nor paint has been able to remove the smell of the good Empress's musk." by="G. W. S. Piesse, The Art of Perfumery, 1862" />
      <Lines plate cards={[
        { segs: [{ t: 'Empress Joséphine filled her rooms with it.', cue: 'Empress' }, { t: 'Napoleon complained.', big: true, hl: HL.num, cue: 'Napoleon', br: true }], size: 110 },
        { segs: [{ t: 'Forty years after she died,', big: true, hl: HL.gold, cue: 'Forty' }, { t: 'her dressing room still smelled of musk.', cue: 'dressing', br: true }], size: 96 },
      ]} />
      <Watermark chip />
      <Sfx at={cNap - 4} src="card-swipe" volume={0.25} />
      <Sfx at={cPerfumer + 6} src="card-swipe" volume={0.3} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 9. protected, 1979
function Protected({ dur }: { dur: number }) {
  const cDeer = useCue('deer', 46)
  const cProt = useCue('protected', 170)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: I('musk-deer-4.jpg'), at: 0, focus: ['45% 50%', '50% 45%'] },
        { src: H('musk_deer_print_buffon_le_musc_handcoloured.jpg'), at: cDeer + 30, contain: true, zoom: [1.0, 1.06] },
      ]} />
      <Stamp text="PROTECTED · 1979" at={cProt} y={1250} rot={-6} size={64} />
      <Lines plate cards={[{ segs: [{ t: 'But it cost so many deer that, by 1979,', cue: 'But' }, { t: 'every musk deer species', big: true, hl: HL.num, cue: 'every', br: true }, { t: 'was protected.', cue: 'was', br: true }], size: 110 }]} />
      <Watermark chip />
      <Sfx at={cProt} src="stamp-thud" volume={0.45} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 10. 1888: an explosive, and the first synthetic musk
function Tnt({ dur }: { dur: number }) {
  const cIn = useCue('eighteen', 90)
  const cExplosive = useCue('explosive', 164)
  const cMusk = useCue('musk', 222)
  return (
    <AbsoluteFill>
      <ImageReel end={dur} shots={[
        { src: H('chemistry_lab_royal_institution_engraving_wellcome.jpg'), at: 0, focus: ['50% 50%', '45% 55%'], zoom: [1.05, 1.18] },
        { src: H('explosives_nobel_dynamite_box_paulilles.jpg'), at: cExplosive - 6, focus: ['45% 55%', '50% 60%'], zoom: [1.1, 1.25] },
        { src: I('note-musk.jpg'), at: cMusk - 6, zoom: [1.1, 1.2] },
      ]} />
      <Stamp text="1888" at={cIn + 10} y={1250} rot={-4} color={sand[900]} size={90} />
      <DustBurst x={540} y={1150} start={cMusk} count={260} radius={380} />
      <Lines plate cards={[
        { segs: [{ t: 'The rescue came from the', cue: 'The' }, { t: 'strangest place.', big: true, hl: HL.twist, cue: 'strangest', br: true }], size: 130 },
        { segs: [{ t: 'In 1888, a chemist chasing a', cue: 'eighteen' }, { t: 'stronger explosive', big: true, hl: HL.num, cue: 'stronger', br: true }, { t: 'made the first', cue: 'made', br: true }, { t: 'synthetic musk instead.', big: true, hl: HL.gold, cue: 'synthetic', br: true }], size: 100 },
      ]} />
      <Watermark chip />
      <Sfx at={cIn + 10} src="stamp-thud" volume={0.35} />
      <Sfx at={cExplosive} src="impact-deep" volume={0.35} />
      <Sfx at={cMusk} src="shimmer" volume={0.3} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the giant ring; a Nobel Prize
function Nobel({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cNobel = useCue('Nobel', 158)
  const cGiant = useCue('giant', 92)
  const ring = ramp(frame, cGiant - 12, cGiant - 2)
  const N = 15
  const R = 230
  const cx = 540
  const cy = 1130
  const pts = Array.from({ length: N }, (_, i) => [cx + R * Math.cos((i / N) * Math.PI * 2 - Math.PI / 2), cy + R * Math.sin((i / N) * Math.PI * 2 - Math.PI / 2)])
  return (
    <AbsoluteFill style={{ background: '#fbf8f3' }}>
      <div style={{ opacity: 1 - ring }}><FullBleed src={H('ruzicka_portrait_eth_pd.jpg')} from={0} to={cGiant} focus={['50% 30%', '50% 36%']} zoom={[1.06, 1.16]} /></div>
      {ring > 0 && (
        <Stage from="neutral" to="warm" t={0.4} style={{ opacity: ring }}>
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            {pts.map((p, i) => {
              const q = pts[(i + 1) % N]
              const t = interpolate(frame, [cGiant + i * 1.6, cGiant + 4 + i * 1.6], [0, 1], clamp)
              return t > 0 ? <line key={i} x1={p[0]} y1={p[1]} x2={p[0] + (q[0] - p[0]) * t} y2={p[1] + (q[1] - p[1]) * t} stroke={sand[800]} strokeWidth={8} strokeLinecap="round" /> : null
            })}
            {/* the ketone: C=O on the top carbon */}
            <g opacity={ramp(frame, cGiant + 28, cGiant + 34)}>
              <line x1={cx - 8} y1={cy - R} x2={cx - 8} y2={cy - R - 80} stroke={ember[500]} strokeWidth={8} strokeLinecap="round" />
              <line x1={cx + 8} y1={cy - R} x2={cx + 8} y2={cy - R - 80} stroke={ember[500]} strokeWidth={8} strokeLinecap="round" />
              <text x={cx - 22} y={cy - R - 92} fontFamily="Geist, sans-serif" fontWeight={800} fontSize={58} fill={ember[500]}>O</text>
            </g>
            <text x={cx} y={cy + 18} textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight={700} fontSize={44} fill={sand[600]} opacity={ramp(frame, cGiant + 30, cGiant + 38)}>15 carbons</text>
          </svg>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', opacity: ramp(frame, cNobel - 4, cNobel + 8, out3) }}>
            <span style={{ display: 'inline-block', padding: '16px 32px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5), inset 0 0 0 3px #e4c98e', fontFamily: font.sans, fontWeight: 750, fontSize: 40, color: '#7a5a22' }}>Nobel Prize in Chemistry · 1939</span>
          </div>
          <DustBurst x={540} y={1130} start={cNobel} count={240} radius={320} />
        </Stage>
      )}
      <Lines plate cards={[
        { segs: [{ t: 'Then another chemist cracked the real molecule:', cue: 'Then' }, { t: 'a giant ring of carbon.', big: true, hl: HL.num, cue: 'giant', br: true }], size: 110 },
        { segs: [{ t: 'He later won a', cue: 'He' }, { t: 'Nobel Prize.', big: true, hl: HL.gold, cue: 'Nobel', br: true }], size: 140 },
      ]} />
      <Watermark chip />
      <Sfx at={cGiant} src="ticks" volume={0.22} dur={28} />
      <Sfx at={cNobel} src="sparkle-chime" volume={0.3} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 12. the payoff: that clean laundry smell is musk
function Laundry({ dur }: { dur: number }) {
  const cShampoo = useCue('shampoo', 84)
  const cSoftener = useCue('fabric', 122)
  const cThat = useCue("That's", 161)
  const cClean = useCue('That', 123) // "That clean laundry smell?"
  return (
    <AbsoluteFill>
      {/* each shot is the word it lands on (owner, 2026-12-02): perfume, shampoo, fabric softener, clean laundry, musk */}
      <ImageReel end={dur} shots={[
        { src: I('perfume-white-1.jpg'), at: 0, zoom: [1.06, 1.14] },
        { src: I('shampoo-1.jpg'), at: cShampoo - 4, focus: SHAMPOO_FOCUS, zoom: [1.04, 1.1] },
        { src: I('softener-1.jpg'), at: cSoftener - 4, focus: ['30% 50%', '32% 55%'], zoom: [1.02, 1.1] },
        { src: I('white-towels-1.jpg'), at: cClean - 4, focus: ['50% 55%', '50% 45%'], zoom: [1.12, 1.2] },
        { src: I('note-musk.jpg'), at: cThat - 4, zoom: [1.1, 1.22] },
      ]} />
      <DustWords keys={[{ at: cThat + 2, text: 'MUSK' }]} cx={540} cy={1180} size={260} weight={800} maxWidth={940} step={3} morph={12} scatter={420} />
      <Lines plate cards={[
        { segs: [{ t: 'Today, synthetic musk is in perfume, shampoo, and your', cue: 'Today' }, { t: 'fabric softener.', big: true, hl: HL.musk, cue: 'fabric', br: true }], size: 120 },
        { segs: [{ t: 'That clean laundry smell?', cue: 'That', nth: 1 }, { t: "That's musk.", big: true, hl: HL.twist, cue: "That's", br: true }], size: 150 },
      ]} />
      <Watermark chip />
      <Sfx at={cThat + 2} src="riser-soft" volume={0.25} dur={20} fade={8} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 13. our data: the most-used note
function Data() {
  const cMost = useCue('most-used', 26)
  const cFifty = useCue('fifty-two', 90)
  const rows = data.top_notes.map((t) => ({ label: t.name, sub: `${fmt(t.perfumes)} perfumes`, value: t.perfumes, hot: t.name === 'Musk' }))
  return (
    <Stage from="warm">
      <RankBars at={cMost} y={700} rowH={96} rows={rows} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600] }}>
        perfumes listing each note · {fmt(data.catalog_count)} in Scent Atlas
      </div>
      <DustBurst x={420} y={730} start={cFifty} count={220} radius={300} />
      <Lines cards={[
        { segs: [{ t: "It's now the", cue: "It's" }, { t: 'most-used note', big: true, hl: HL.twist, cue: 'most-used', br: true }, { t: 'in our catalogue:', cue: 'our', br: true }], size: 130 },
        { segs: [{ t: 'in', cue: 'in', nth: 3 }, { t: '52,432 perfumes.', big: true, hl: HL.num, cue: 'fifty-two' }, { t: 'More than vanilla. More than rose.', cue: 'More', br: true }], size: 120 },
      ]} />
      <Watermark />
      <Sfx at={cMost} src="ticks" volume={0.22} dur={8 * 7 + 24} />
      <Sfx at={cFifty} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 14. the app: the musk note
function App() {
  const frame = useCurrentFrame()
  const cNotes = useCue('notes', 54)
  const cEvery = useCue('every', 92)
  const ph = ramp(frame, 0, 18, out3)
  return (
    <Stage from="warm">
      <Img src={staticFile(I('note-musk.jpg'))} style={{ position: 'absolute', left: 60, top: 1080, width: 340, height: 340, borderRadius: 999, objectFit: 'cover', boxShadow: '0 30px 50px -28px rgba(60,40,20,.5)', opacity: ramp(frame, 0, 10) }} />
      <div style={{ position: 'absolute', left: 460, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={470} screen="screens/musk-note.jpg" stops={[[0, 0], [cEvery - 12, 0], [cEvery + 12, 1150]]} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'Open musk in the', cue: 'Open' }, { t: 'Scent Atlas notes library,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 100 },
        { segs: [{ t: 'and see', cue: 'and' }, { t: 'every perfume', big: true, hl: HL.gold, cue: 'every' }, { t: 'built around it.', cue: 'built', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cNotes} src="tick" volume={0.4} />
      <Sfx at={cEvery + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 15. the ask (the only comment prompt)
function Cta() {
  const cComment = useCue('Comment', 6)
  const cPerfume = useCue('perfume', 46)
  const cFollow = useCue('follow', 78)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Narciso Rodriguez For Her 🤍" at={cComment + 6} post={cPerfume + 14} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Comment your', cue: 'Comment' }, { t: 'favourite musk perfume.', big: true, hl: HL.twist, cue: 'favourite', br: true }], size: 120 },
        { segs: [{ t: 'And follow for the', cue: 'follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cPerfume + 14} src="pop" volume={0.35} />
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
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>What's your favourite musk?</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 30, Comp: Hook, vo: script.hook },
  { id: 'elon', dur: 30, Comp: Elon, enter: 'cut', vo: script.elon },
  { id: 'clean', dur: 30, Comp: Clean, enter: 'cut', vo: script.clean },
  { id: 'deer', dur: 30, Comp: Deer, enter: 'blur', enterDur: 8, vo: script.deer },
  { id: 'pod', dur: 30, Comp: Pod, enter: 'cut', vo: script.pod },
  { id: 'gold', dur: 30, Comp: Gold, enter: 'blur', enterDur: 8, vo: script.gold },
  { id: 'silk', dur: 30, Comp: Silk, enter: 'blur', enterDur: 8, vo: script.silk },
  { id: 'josephine', dur: 30, Comp: Josephine, enter: 'cut', vo: script.josephine },
  { id: 'protected', dur: 30, Comp: Protected, enter: 'cut', vo: script.protected },
  { id: 'tnt', dur: 30, Comp: Tnt, enter: 'cut', vo: script.tnt },
  { id: 'nobel', dur: 30, Comp: Nobel, enter: 'cut', vo: script.nobel },
  { id: 'laundry', dur: 30, Comp: Laundry, enter: 'cut', vo: script.laundry },
  { id: 'data', dur: 30, Comp: Data, enter: 'blur', enterDur: 8, vo: script.data },
  { id: 'app', dur: 30, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 30, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
