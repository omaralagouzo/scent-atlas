// "Which Aromatix should you get?" (owner brief 2026-12-05: the whole line, occasions + prominent notes, Neeb as the
// twist, fragrance-specific rehooks, "the last one will surprise you", "100x better": cutouts, drawn frame-by-frame
// animation, a cartoon Neeb with his real head). Voice first (script.ts). Layout: captions only emphasise (a name, a
// quote, a turn); a progress rail of all ten bottles; three note photos with hand-drawn arrows; the bottle slides in
// across the table; Neeb's own clip on one side, cartoon Neeb on the other, mouthing his quotes; a drawn occasion card.
// The comment ask is the last frame (no end card).
import { AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/aromatix.json'
import { Watermark } from '../../engine/components/chrome'
import { CartoonGuy, Doodle, ICONS, INK, OccasionCard, SpeechBubble, type Pose, type Prim } from '../../engine/components/doodle'
import { DustBurst } from '../../engine/components/dust'
import { Lineup } from '../../engine/components/lineup'
import { Lines, type Card } from '../../engine/components/lines'
import { CommentBox, PhoneMock, PriceTag, RankBars } from '../../engine/components/showcase'
import { Bottle, Stage, aspect } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], mint: '#cfe7d6', blue: '#cfe0ef' }
const N = (s: string) => `img/notes/${s}.jpg`
const CL = (s: string) => `clips/aromatix/${s}.mp4`
const HEAD = 'img/aromatix/neeb-cut-1.png'
const TALK: [string, string] = ['img/aromatix/neeb-cut-2.png', 'img/aromatix/neeb-cut-3.png']
const NEEB = '@aromatix.neeb'

/** the ten, in the order the video walks them (the surprise last); tint = the bottle's colour */
const LINE = [
  { key: 'carnal', id: 99331, tint: '#b3261e' }, { key: 'taboo', id: 99330, tint: '#8a4b2a' }, { key: 'xandal', id: 104625, tint: '#c9b48a' },
  { key: 'sunkissed', id: 117530, tint: '#2fb38a' }, { key: 'forbidden', id: 117531, tint: '#f4a21a' }, { key: 'teasme', id: 117532, tint: '#f0a98c' },
  { key: 'naughty', id: 122285, tint: '#7a4a1e' }, { key: 'magnetiq', id: 117529, tint: '#38a6d9' }, { key: 'frostbite', id: 123532, tint: '#4f7f8c' },
  { key: 'platine', id: 106068, tint: '#9fd3b4' },
] as const
const IDS = LINE.map((l) => l.id)

/** an emphasis caption: a few words, big, on their word (captions don't transcribe) */
const big = (t: string, cue: string, hl = HL.gold, size = 150, nth?: number): Card => ({ segs: [{ t, big: true, hl, cue, nth }], size })
const lead = (small: string, smallCue: string, t: string, cue: string, hl = HL.gold, size = 130): Card => ({ segs: [{ t: small, cue: smallCue }, { t, big: true, hl, cue, br: true }], size })

const QMARK: Prim[] = [
  { t: 'poly', pts: [[60, 70], [70, 34], [104, 18], [140, 30], [150, 62], [132, 92], [104, 108], [100, 140]], w: 14, color: ember[500] },
  { t: 'circle', c: [100, 176], r: 9, fill: ember[500], w: 10, color: ember[500] },
]
const ARROW = (a: [number, number], b: [number, number]): Prim[] => {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const h1: [number, number] = [b[0] - 22 * Math.cos(ang - 0.5), b[1] - 22 * Math.sin(ang - 0.5)]
  const h2: [number, number] = [b[0] - 22 * Math.cos(ang + 0.5), b[1] - 22 * Math.sin(ang + 0.5)]
  const mid: [number, number] = [(a[0] + b[0]) / 2 + 10, (a[1] + b[1]) / 2 - 14]
  return [{ t: 'poly', pts: [a, mid, b], w: 5 }, { t: 'poly', pts: [h1, b, h2], w: 5 }]
}

/** the progress rail: all ten bottles small under the captions, the current one up and lit */
function Rail({ index }: { index: number }) {
  const frame = useCurrentFrame()
  const h = 74
  const gap = 84
  return (
    <>
      {IDS.map((id, i) => {
        const cur = i === index
        const lift = cur ? ramp(frame, 0, 10, out3) : 0
        const w = h * aspect(id)
        return <Img key={id} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: 540 + (i - 4.5) * gap - w / 2, top: 600 - lift * 14, width: w, height: h,
          opacity: cur ? 1 : i < index ? 0.55 : 0.28, transform: `scale(${1 + 0.25 * lift})`, filter: cur ? 'drop-shadow(0 8px 10px rgba(40,25,10,.3))' : 'grayscale(.3)' }} />
      })}
      <div style={{ position: 'absolute', left: 540 + (index - 4.5) * gap - 24, top: 690, width: 48, height: 6, borderRadius: 3, background: ember[500] }} />
    </>
  )
}

interface NoteSpec { img: string; label: string; cue: string; nth?: number }
interface OccSpec { icon: keyof typeof ICONS; label: string; cue: string; nth?: number; tone?: 'light' | 'warn'; prefix?: string }
interface BottleSpec {
  index: number; captions: Card[]; notes: NoteSpec[]; occasions: OccSpec[]
  clip?: string; talk?: { from: string; to: string }[]; poses?: { cue: string; nth?: number; pose: Pose }[]; extra?: (t: Record<string, number>) => React.ReactNode
  cues?: { key: string; cue: string; nth?: number }[]
}

/** a time for each named cue (a fixed number of hooks per scene) */
function useCues(list: { key: string; cue: string; nth?: number }[]) {
  const out: Record<string, number> = {}
  // eslint-disable-next-line react-hooks/rules-of-hooks
  for (const c of list) out[c.key] = useCue(c.cue, 0, { nth: c.nth ?? 1 })
  return out
}

function makeBottle(spec: BottleSpec) {
  const L = LINE[spec.index]
  function Scene() {
    const frame = useCurrentFrame()
    const T = useCues([
      ...spec.notes.map((n, i) => ({ key: 'n' + i, cue: n.cue, nth: n.nth })),
      ...spec.occasions.map((o, i) => ({ key: 'o' + i, cue: o.cue, nth: o.nth })),
      ...(spec.talk ?? []).flatMap((t, i) => [{ key: 'tf' + i, cue: t.from }, { key: 'tt' + i, cue: t.to }]),
      ...(spec.poses ?? []).map((p, i) => ({ key: 'p' + i, cue: p.cue, nth: p.nth })),
      ...(spec.cues ?? []),
    ])
    const slide = ramp(frame, 0, 14, out3)
    const noteX = [210, 540, 870]
    return (
      <Stage from="warm" to="neutral" t={0.15}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 45% at 50% 62%, ${L.tint}38, transparent 70%)` }} />
        <Rail index={spec.index} />
        {/* the bottle slides in across the table */}
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - slide) * 760}px) rotate(${(1 - slide) * 6}deg)`, transformOrigin: '50% 70%' }}>
          <Bottle id={L.id} x={540} floor={1330} h={400} reflection={0.2} />
        </div>
        {/* three note photos, each with a hand-drawn arrow to the bottle */}
        {spec.notes.map((n, i) => {
          const at = T['n' + i]
          const p = ramp(frame, at - 6, at + 6, out3)
          if (p <= 0) return null
          const x = noteX[i]
          return (
            <div key={i}>
              <div style={{ position: 'absolute', left: x - 95, top: 730 + (1 - p) * 40, width: 190, textAlign: 'center', opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
                <Img src={staticFile(n.img)} style={{ width: 150, height: 150, borderRadius: 999, objectFit: 'cover', border: '6px solid #fff', boxShadow: '0 20px 30px -18px rgba(40,25,10,.55)' }} />
                <div style={{ marginTop: 4, fontFamily: font.sans, fontWeight: 750, fontSize: 30, color: INK, lineHeight: 1.05 }}>{n.label}</div>
              </div>
              {i !== 1 && <Doodle prims={ARROW([i === 0 ? 70 : 130, 20], [i === 0 ? 150 : 50, 120])} x={x + (i === 0 ? 90 : -90)} y={1010} size={150} at={at + 2} draw={8} seed={i + spec.index * 3} />}
            </div>
          )
        })}
        {spec.clip && (
          <Sequence from={6} durationInFrames={100} layout="none">
            <div style={{ position: 'absolute', left: 790, top: 930, transform: `rotate(6deg) translateY(${(1 - ramp(frame, 6, 18, out3)) * 300}px)`, opacity: 1 - ramp(frame, 96, 106) }}>
              <PhoneMock w={230} video={spec.clip} at={0} credit={NEEB} />
            </div>
          </Sequence>
        )}
        <CartoonGuy head={HEAD} talkHeads={TALK} talk={(spec.talk ?? []).map((_, i) => [T['tf' + i], T['tt' + i] + 8] as [number, number])} x={170} y={1130} scale={0.95} at={4}
          poses={[{ at: 0, pose: 'idle' as Pose }, ...(spec.poses ?? []).map((p, i) => ({ at: T['p' + i], pose: p.pose }))]} shirt={L.tint} />
        {spec.occasions.map((o, i) => {
          const at = T['o' + i]
          const next = spec.occasions[i + 1] ? T['o' + (i + 1)] : 99999
          return frame < next - 2 ? <OccasionCard key={i} icon={o.icon} label={o.label} at={at} y={1450} tone={o.tone} prefix={o.prefix} /> : null
        })}
        {spec.extra?.(T)}
        <Lines cards={spec.captions} />
        <Watermark />
        <Sfx at={1} src="card-swipe" volume={0.35} />
        <Sfx at={13} src="glass-set-down" volume={0.35} />
        {spec.notes.map((_, i) => <Sfx key={'sn' + i} at={T['n' + i]} src="pop" volume={0.25} />)}
        {spec.occasions.map((o, i) => <Sfx key={'so' + i} at={T['o' + i] + 8} src={o.tone === 'warn' ? 'stamp-thud' : 'tick'} volume={o.tone === 'warn' ? 0.35 : 0.4} />)}
      </Stage>
    )
  }
  Scene.displayName = `Bottle_${L.key}`
  return Scene
}

// ------------------------------------------------------------------------------------------------ 1. hook: the blurred line
function Hook() {
  const cA = useCue('Aromatix', 35)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <Lineup ids={IDS} at={-40} y={1380} h={260} gap={160} blur={12} top={4} />
      <Doodle prims={QMARK} x={540} y={980} size={300} at={2} draw={14} amp={3} seed={4} />
      <Lines cards={[big('Aromatix?', 'Aromatix', HL.gold, 170)]} />
      <Watermark />
      <Sfx at={2} src="whoosh-air" volume={0.3} />
      <Sfx at={cA} src="impact-deep" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. "you might think we mean Neeb"
function Neeb() {
  const frame = useCurrentFrame()
  const cNeeb = useCue('Neeb', 31)
  const cAx = useCue('Aromatix', 78)
  const tag = ramp(frame, cAx - 4, cAx + 8, out3)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <Lineup ids={IDS} at={-40} y={1380} h={260} gap={160} blur={16} top={4} />
      <AbsoluteFill style={{ background: 'rgba(251,248,243,.45)' }} />
      <CartoonGuy head={HEAD} x={540} y={1060} scale={2.1} at={cNeeb - 6} poses={[{ at: 0, pose: 'wave' }]} shirt={ember[300]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', opacity: tag, transform: `rotate(-3deg) scale(${0.8 + 0.2 * tag})` }}>
        <span style={{ display: 'inline-block', padding: '14px 34px', borderRadius: 999, background: INK, color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 44 }}>{NEEB}</span>
      </div>
      <Lines cards={[big('Neeb?', 'Neeb', HL.gold, 170)]} />
      <Watermark />
      <Sfx at={cNeeb - 6} src="pop" volume={0.4} />
      <Sfx at={cAx} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. it's his own line
function Line() {
  const frame = useCurrentFrame()
  const cOwn = useCue('own', 50)
  const cFrench = useCue('French', 95)
  const cBottles = useCue('bottles', 168)
  const cSixty = useCue('sixty', 194)
  const sharp = ramp(frame, cOwn - 4, cOwn + 16)
  const pill = ramp(frame, cFrench - 4, cFrench + 8, out3)
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <Lineup ids={IDS} at={-40} y={1400} h={260} gap={160} blur={16 * (1 - sharp)} top={4} />
      <CartoonGuy head={HEAD} x={540} y={790} scale={1.15} at={0} poses={[{ at: 0, pose: 'wave' }, { at: cOwn, pose: 'present' }]} shirt={ember[300]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', opacity: pill, transform: `translateY(${(1 - pill) * 30}px)` }}>
        <span style={{ display: 'inline-block', padding: '12px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 750, fontSize: 36, color: INK, letterSpacing: '0.06em' }}>AROMATIX × FRENCH AVENUE</span>
      </div>
      <PriceTag x={880} y={880} text="≈ $60 each" at={cSixty} size={40} rot={8} />
      <DustBurst x={540} y={1250} start={cOwn + 6} count={240} radius={420} />
      <Lines cards={[big('his own line', 'own', HL.twist, 160), big('these bottles', 'these', HL.gold, 150)]} />
      <Watermark />
      <Sfx at={cOwn} src="shimmer" volume={0.3} />
      <Sfx at={cBottles} src="glass-set-down" volume={0.3} />
      <Sfx at={cSixty} src="pop" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. which one? the last one will surprise you
function Which() {
  const frame = useCurrentFrame()
  const cWhich = useCue('which', 17)
  const cLast = useCue('last', 135)
  const hide = ramp(frame, cLast - 6, cLast + 4)
  // the last bottle on the shelf (Platine Blanc) goes dark: the mystery
  const lastX = 540 + (5 - (6 - 1) / 2) * 160
  return (
    <Stage from="warm" to="neutral" t={0.2}>
      <Lineup ids={IDS} at={-40} y={1400} h={260} gap={160} top={4} />
      <div style={{ position: 'absolute', left: lastX - 90, top: 1120, width: 180, height: 290, borderRadius: 20, background: `rgba(43,38,34,${0.85 * hide})`, filter: 'blur(6px)' }} />
      {hide > 0.3 && <Doodle prims={QMARK} x={lastX} y={1250} size={170} at={cLast} draw={10} seed={9} />}
      <CartoonGuy head={HEAD} x={300} y={830} scale={1.1} at={0} poses={[{ at: 0, pose: 'shrug' }, { at: cLast - 4, pose: 'point-right' }]} shirt={ember[300]} />
      <SpeechBubble x={470} y={660} w={540} at={cLast} text="the last one will surprise you" size={40} />
      <Lines cards={[big('Which one?', 'which', HL.gold, 170)]} />
      <Watermark />
      <Sfx at={cWhich} src="tick" volume={0.4} />
      <Sfx at={cLast} src="riser-soft" volume={0.25} dur={30} fade={8} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ the ten
const Carnal = makeBottle({ index: 0, clip: CL('an-neeb-1'),
  captions: [big('Carnal Desire', 'Carnal', HL.twist, 150), big('never at the gym', 'never', HL.gold, 140)],
  notes: [{ img: N('raspberry'), label: 'Raspberry', cue: 'raspberry' }, { img: N('cotton-candy'), label: 'Cotton candy', cue: 'cotton' }, { img: N('oud'), label: 'Oud', cue: 'oud' }],
  occasions: [{ icon: 'cold', label: 'cold-weather nights', cue: 'special' }, { icon: 'gym', label: 'the gym', cue: 'never', tone: 'warn', prefix: 'never at' }],
  poses: [{ cue: 'never', pose: 'shrug' }] })

const Taboo = makeBottle({ index: 1, clip: CL('an-neeb-8'),
  captions: [big('Royal Taboo', 'Royal', HL.gold, 150), lead('his', 'his', '"compliment magnet"', 'compliment', HL.twist, 120), lead('he compares it to', 'He', 'Creed Centaurus', 'Creed', HL.num, 130)],
  notes: [{ img: N('cardamom'), label: 'Cardamom', cue: 'cardamom' }, { img: N('tobacco'), label: 'Tobacco', cue: 'tobacco' }, { img: N('vanilla'), label: 'Vanilla', cue: 'vanilla' }],
  occasions: [{ icon: 'date', label: 'autumn date nights', cue: 'Autumn' }],
  talk: [{ from: 'compliment', to: 'magnet' }], poses: [{ cue: 'compliment', pose: 'thumbs' }] })

const Xandal = makeBottle({ index: 2, clip: CL('an-neeb-3'),
  captions: [big('X Xandal', 'Ex', HL.gold, 160), big('Too sweet?', 'Too', HL.twist, 160)],
  notes: [{ img: N('vanilla'), label: 'Vanilla', cue: 'vanilla' }, { img: N('rum'), label: 'Rum', cue: 'rum' }, { img: N('chocolate'), label: 'Chocolate truffle', cue: 'chocolate' }],
  occasions: [{ icon: 'cold', label: 'winter nights out', cue: 'Winter' }, { icon: 'sun', label: 'next: summer', cue: 'summer', prefix: 'coming up' }],
  poses: [{ cue: 'Too', pose: 'shrug' }, { cue: 'next', pose: 'point-right' }] })

const SunKissed = makeBottle({ index: 3, clip: CL('an-neeb-4'),
  captions: [big('Sun Kissed', 'Sun', HL.gold, 160), big('every vacation', 'every', HL.mint, 150)],
  notes: [{ img: N('pomelo'), label: 'Pomelo', cue: 'pomelo' }, { img: N('bitter-orange'), label: 'Bitter orange', cue: 'bitter' }, { img: N('aperol'), label: 'Spritz accord', cue: 'spritz' }],
  occasions: [{ icon: 'sun', label: 'every vacation', cue: 'every', prefix: 'he packs it for' }],
  poses: [{ cue: 'He', pose: 'thumbs' }] })

const Forbidden = makeBottle({ index: 4,
  captions: [big('Forbidden Fruit', 'Forbidden', HL.twist, 150), { segs: [{ t: 'in his words', cue: 'In' }, { t: '"fruit bubblegum"', big: true, hl: HL.gold, cue: 'fruit', nth: 2, br: true }], size: 130 }],
  notes: [{ img: N('red-apple'), label: 'Red apple', cue: 'red' }, { img: N('peach'), label: 'Peach', cue: 'peach' }, { img: N('amber'), label: 'Amber vanilla', cue: 'amber' }],
  occasions: [{ icon: 'cocktail', label: 'luxury yacht vibes', cue: 'luxury', prefix: 'in his words' }],
  talk: [{ from: 'words', to: 'vibes' }], poses: [{ cue: 'In', pose: 'present' }] })

const TeasMe = makeBottle({ index: 5,
  captions: [big('Teas Me', 'Teas', HL.mint, 170), big('(yes, like tea)', 'Yes', HL.num, 120)],
  notes: [{ img: N('black-tea'), label: 'Black tea', cue: 'Black' }, { img: N('ginger'), label: 'Ginger', cue: 'ginger' }, { img: N('lime'), label: 'Lime', cue: 'lime' }],
  occasions: [{ icon: 'crown', label: 'rich man vibes', cue: 'Rich', prefix: 'in his words' }],
  talk: [{ from: 'Rich', to: 'it.' }], poses: [{ cue: 'Rich', pose: 'present' }] })

const Naughty = makeBottle({ index: 6, clip: CL('an-neeb-7'),
  captions: [big('Naughty Dates', 'Naughty', HL.twist, 150), big('a dessert', 'dessert', HL.gold, 150), big("the 3 he'd wear every day", 'Now', HL.mint, 120)],
  notes: [{ img: N('dates'), label: 'Dates', cue: 'dates', nth: 2 }, { img: N('caramel'), label: 'Caramel', cue: 'caramel' }, { img: N('coffee'), label: 'Coffee', cue: 'coffee' }],
  occasions: [{ icon: 'heart', label: 'a Dubai date pudding', cue: 'pudding', prefix: 'inspired by' }, { icon: 'daily', label: 'the everyday three', cue: 'Now', prefix: 'coming up' }],
  poses: [{ cue: 'Now', pose: 'point-right' }] })

const Magnetiq = makeBottle({ index: 7, clip: CL('an-neeb-5'),
  captions: [big('Magnetiq', 'Magnetiq', HL.blue, 170), lead('his', 'His', '"perfect everyday"', 'perfect', HL.gold, 130)],
  notes: [{ img: N('clean-notes'), label: 'Fresh laundry', cue: 'fresh' }, { img: N('lavender'), label: 'Lavender', cue: 'lavender' }, { img: N('iris'), label: 'Iris', cue: 'iris' }],
  occasions: [{ icon: 'daily', label: 'gym · office · date', cue: 'gym', prefix: 'every day:' }],
  talk: [{ from: 'His', to: 'everyday' }], poses: [{ cue: 'His', pose: 'thumbs' }] })

const Frostbite = makeBottle({ index: 8, clip: CL('an-frost-1'),
  captions: [big('Frostbite', 'Frostbite', HL.blue, 170), lead('in his words', 'Like', '"a fresh haircut"', 'fresh', HL.mint, 130), lead('out of 5,500 bottles', 'Out', 'his top 5 of all time', 'top', HL.twist, 120)],
  notes: [{ img: N('mango'), label: 'Mango', cue: 'mango' }, { img: N('blueberry'), label: 'Blueberry', cue: 'blueberry' }, { img: N('lavender'), label: 'Lavender', cue: 'lavender' }],
  occasions: [{ icon: 'office', label: 'school · the office', cue: 'school' }, { icon: 'crown', label: 'his top 5, ever', cue: 'top', prefix: 'of 5,500 bottles' }],
  talk: [{ from: 'Like', to: 'haircut' }], poses: [{ cue: 'Like', pose: 'thumbs' }, { cue: 'top', pose: 'present' }],
  cues: [{ key: 'top', cue: 'top' }],
  extra: (T) => <Doodle prims={ICONS.crown} x={170} y={880} size={130} at={T.top} draw={10} seed={11} /> })

// ------------------------------------------------------------------------------------------------ 10. the surprise: Platine Blanc
const Phase1 = makeBottle({ index: 9, clip: CL('an-spray-1'), captions: [],
  notes: [{ img: N('mint'), label: 'Mint', cue: 'mint' }, { img: N('lime'), label: 'Lime', cue: 'lime' }, { img: N('tonic-water'), label: 'Tonic', cue: 'tonic' }],
  occasions: [{ icon: 'cocktail', label: 'the beach · the gym', cue: 'beach' }] })
function Platine({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const T = useCues([{ key: 'mint', cue: 'mint' }, { key: 'lime', cue: 'lime' }, { key: 'tonic', cue: 'tonic' }, { key: 'beach', cue: 'beach' }, { key: 'perf', cue: 'credited' },
    { key: 'neeb', cue: 'Neeb' }, { key: 'high', cue: 'highest-rated' }, { key: 'last', cue: 'last' }])
  const P = LINE[9]
  const phase2 = ramp(frame, T.perf - 8, T.perf + 4)
  const phase3 = ramp(frame, T.high - 8, T.high + 4)
  const rows = [...data.line].sort((a, b) => b.rating - a.rating).map((r) => ({ label: r.name, sub: `${r.votes.toLocaleString('en-US')} ratings`, value: r.rating, hot: r.name === 'Platine Blanc' }))
  return (
    <AbsoluteFill>
      <div style={{ opacity: 1 - phase2, filter: phase2 > 0 ? `blur(${phase2 * 10}px)` : undefined }}><Phase1 /></div>
      {phase2 > 0 && (
        <Stage from="warm" to="neutral" t={0.3} style={{ opacity: phase2 }}>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 45% at 50% 62%, ${P.tint}44, transparent 70%)` }} />
          <div style={{ opacity: 1 - phase3, filter: phase3 > 0 ? `blur(${phase3 * 10}px)` : undefined }}>
            <Bottle id={P.id} x={720} floor={1380} h={480} reflection={0.2} />
            <CartoonGuy head={HEAD} x={300} y={1060} scale={1.5} at={T.perf - 6} poses={[{ at: 0, pose: 'shrug' }, { at: T.neeb, pose: 'thumbs' }]} shirt={P.tint} />
            <Doodle prims={ICONS.crown} x={300} y={690} size={170} at={T.neeb} draw={10} seed={21} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', opacity: ramp(frame, T.neeb - 2, T.neeb + 8, out3), transform: `rotate(-3deg) scale(${interpolate(frame, [T.neeb - 2, T.neeb + 4, T.neeb + 10], [1.6, 0.95, 1], clamp)})` }}>
              <span style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 18, border: `6px solid ${ember[600]}`, background: '#fff', fontFamily: font.sans, fontWeight: 800, fontSize: 44, color: ember[600] }}>PERFUMER: MUNEEB ALWAZEER</span>
            </div>
            <DustBurst x={540} y={1100} start={T.neeb} count={260} radius={420} />
          </div>
          {phase3 > 0 && (
            <div style={{ opacity: phase3 }}>
              <RankBars at={T.high - 6} y={720} rowH={78} rows={rows} max={4.45} base={3.5} decimals={2} />
            </div>
          )}
        </Stage>
      )}
      <Lines cards={[big('Platine Blanc', 'Platine', HL.mint, 160), big('a virgin mojito', 'virgin', HL.mint, 150), big('Neeb himself.', 'Neeb', HL.twist, 170), lead('the', 'highest-rated', 'highest-rated Aromatix', 'highest-rated', HL.gold, 120)]} />
      <Watermark />
      <Sfx at={T.perf} src="riser-soft" volume={0.25} dur={36} fade={8} />
      <Sfx at={T.neeb} src="stamp-thud" volume={0.4} />
      <Sfx at={T.high - 6} src="ticks" volume={0.22} dur={30} />
      <Sfx at={T.high + 24} src="sparkle-chime" volume={0.3} />
      {dur < 0 && null}
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ the app
function App() {
  const frame = useCurrentFrame()
  const cScent = useCue('Scent', 30)
  const cSmells = useCue('smells', 88)
  const ph = ramp(frame, 0, 16, out3)
  return (
    <Stage from="warm">
      <Lineup ids={IDS} at={-40} y={1520} h={150} gap={104} top={4} />
      <div style={{ position: 'absolute', left: 540 - 225, top: 600, transform: `translateY(${(1 - ph) * 200}px)`, opacity: ph }}>
        <PhoneMock w={450} screen="screens/ax-pb-like.jpg" stops={[[0, 0], [cSmells - 12, 0], [cSmells + 12, 1450]]} />
      </div>
      <Lines cards={[lead('all 10 in', 'All', 'Scent Atlas', 'Scent', HL.twist, 150)]} />
      <Watermark />
      <Sfx at={cScent} src="pop" volume={0.3} />
      <Sfx at={cSmells + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ the ask: the last frame
function Cta() {
  const cBuy = useCue('buy', 54)
  const cComment = useCue('Comment', 77)
  return (
    <Stage from="warm">
      <Lineup ids={IDS} at={-40} y={1440} h={240} gap={175} top={4} />
      <CommentBox x={90} y={700} w={900} word="Frostbite. Blind buy, no regrets." at={cBuy} post={cComment + 14} handle="@you" />
      <Lines cards={[big('which would you buy blind?', 'which', HL.gold, 120), big('Comment it.', 'Comment', HL.twist, 170)]} />
      <Watermark />
      <Sfx at={cComment + 14} src="pop" volume={0.35} />
    </Stage>
  )
}

const b = (id: string, Comp: Beat['Comp'], enter: Beat['enter'] = 'blur', dur = 30): Beat => ({ id, dur, Comp, enter, enterDur: 8, vo: script[id] })
export const beats: Beat[] = [
  { id: 'hook', dur: 30, Comp: Hook, vo: script.hook },
  b('neeb', Neeb, 'cut'),
  b('line', Line),
  b('which', Which),
  b('carnal', Carnal, 'cut'), b('taboo', Taboo, 'cut'), b('xandal', Xandal, 'cut'), b('sunkissed', SunKissed, 'cut'), b('forbidden', Forbidden, 'cut'),
  b('teasme', TeasMe, 'cut'), b('naughty', Naughty, 'cut'), b('magnetiq', Magnetiq, 'cut'), b('frostbite', Frostbite, 'cut'),
  b('platine', Platine, 'cut'),
  b('app', App),
  // the last beat holds ~1 s after the ask, then the video ends (no end card)
  b('cta', Cta, 'blur', 125),
]
