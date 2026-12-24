// The most-copied series: Parfums de Marly Sedley (viewer request, 2026-12-12). Hot and cold in one see-through bottle, its
// notes, the "Sprite in a bottle" nickname every twin is judged on, then the twins people reach for on a podium (the rest
// tiny above it). Twins = the researched list (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-sedley.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { useCurrentFrame, interpolate } from 'remotion'
import { Fizz3D, NoteTiers3D } from '../../engine/components/glass3d'
import { font } from '../../engine/fonts'
import { sand } from '../../engine/theme'
import { twinsBeats, useAt, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-sedley/${f}.mp4`
// the podium (owner, 2026-12-24): 1 Armaf Valer, 2 "the bujairami" (Loco; Ignite is its other Sedley twin: swap B2), 3 Fragrance
// World's own "Sedley". Every other shown twin sits in the row above (hidden ones only count).
const B2 = { id: 'x-bujairami-loco', name: 'Loco' }
const PODIUM: (number | string)[] = [132262, B2.id, 'x-fragrance-world-sedley-1983-line']
const SHOWN = (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !((data as TwinsData).hidden ?? []).includes(id))
const REST = SHOWN.filter((id) => !PODIUM.includes(id))

// v3 (owner, 2026-12-24): more visuals and 3D, constant motion; all three note layers (the glass pyramid); no price or
// ratings pills on the podium.
function Pyramid() {
  const top = useAt({ cue: 'bergamot', offset: -2 }, 30)
  const heart = useAt({ cue: 'geranium', offset: -2 }, 70)
  const base = useAt({ cue: 'sandalwood', offset: -2 }, 110)
  const two = useAt({ cue: 'Two' }, 4)
  const frame = useCurrentFrame()
  const p = interpolate(frame, [two - 4, two + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const q = interpolate(frame, [top - 6, top + 4], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return (
    <>
    {/* the two perfumers (Firmenich), while the voice says "two perfumers", before the tiers arrive */}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', opacity: p * q, transform: `translateY(${(1 - p) * 24}px)` }}>
      <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: 'rgba(253,250,245,.96)', boxShadow: '0 22px 36px -22px rgba(30,20,10,.55)', fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>Olivier Cresp · Hamid Merati-Kashani</span>
    </div>
    <NoteTiers3D top={620} height={980} tiers={[
      { label: 'TOP', color: '#6fbf8e', at: top, notes: [{ img: 'img/notes/bergamot.jpg', name: 'Bergamot' }, { img: 'img/notes/spearmint.jpg', name: 'Spearmint' }] },
      { label: 'HEART', color: '#a98bd3', at: heart, notes: [{ img: 'img/notes/geranium.jpg', name: 'Geranium' }, { img: 'img/notes/lavender.jpg', name: 'Lavandin' }] },
      { label: 'BASE', color: '#c4925e', at: base, notes: [{ img: 'img/notes/sandalwood.jpg', name: 'Sandalwood' }, { img: 'img/notes/ambroxan.jpg', name: 'Ambrox' }] },
    ]} />
    </>
  )
}
function Fizz() {
  const frame = useCurrentFrame()
  const wall = useAt({ cue: 'every', offset: -2 }, 90)
  const o = interpolate(frame, [wall - 8, wall + 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return o > 0 ? <div style={{ position: 'absolute', inset: 0, opacity: o, transform: `scale(${1 + (1 - o) * 0.08})` }}><Fizz3D at={2} top={640} height={960} /></div> : null
}

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(24, 'Twenty-four', 'blue bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Sedley' }, twins: { cue: 'Twenty' }, houses: { cue: 'twenty', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Sedley', 'Sedley', 24, 'Twenty', 'from 22 houses, in 5+ countries.', HL.blue) },
  peaks: [
    // beat: hotcold
    { id: 'hotcold', framed: true,
      shots: [
        { src: 'img/p/56273.jpg', when: { at: 0 }, contain: true, fill: '#fff', zoom: [1.2, 1.4] },
        { src: C('sd-sun'), when: { cue: 'see', offset: -3 }, credit: '@parfumsdemarly_paris', focus: ['100% 55%', '100% 55%'], zoom: [1.45, 1.5] },
        { src: 'img/notes/bergamot.jpg', when: { cue: 'Warm', offset: -2 }, zoom: [1.05, 1.12] },
        { src: 'img/notes/spearmint.jpg', when: { cue: 'cool', offset: -2 }, zoom: [1.05, 1.12] },
      ],
      pills: [{ text: 'warm citrus · cool spearmint', when: { cue: 'Warm' } }],
      lines: [
        { segs: [{ t: 'Hot and cold,', big: true, hl: HL.twist, cue: 'hot' }, { t: 'in one see-through bottle.', cue: 'see', br: true }], size: 150 },
        { segs: [{ t: 'Warm citrus,', big: true, hl: HL.citrus, cue: 'Warm' }, { t: 'cool spearmint.', big: true, hl: HL.blue, cue: 'cool', br: true }], size: 120 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'see', offset: -3 }, volume: 0.22 }, { src: 'pop', when: { cue: 'cool' }, volume: 0.25 }] },
    // beat: sprite
    { id: 'sprite', scene: Fizz,
      wall: { ids: SHOWN, when: { cue: 'every', offset: -2 }, cols: 6, h: 118, top: 720 },
      pills: [{ text: '“Sprite in a bottle”', when: { cue: 'Sprite' } }],
      lines: [
        { segs: [{ t: 'Its nickname:', cue: 'nickname' }, { t: 'Sprite in a bottle.', big: true, hl: HL.citrus, cue: 'Sprite', br: true }], size: 130 },
        { segs: [{ t: 'Every twin is judged on', cue: 'every' }, { t: 'the fizz.', big: true, hl: HL.twist, cue: 'fizz', br: true }], size: 150 },
      ],
      dust: { cue: 'fizz' },
      sfx: [{ src: 'pop', when: { cue: 'Sprite' }, volume: 0.3 }, { src: 'ticks', when: { cue: 'every', offset: -2 }, volume: 0.2, dur: 20 }] },
  ],
  // beat: origin
  origin: { year: '2019', when: { at: 6 }, scene: Pyramid,
    notes: [{ img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'bergamot' } }, { img: 'img/notes/sandalwood.jpg', label: 'Sandalwood', when: { cue: 'sandalwood' } }],
    lines: [
      { segs: [{ t: 'Built by', cue: 'Two' }, { t: 'two perfumers.', big: true, hl: HL.gold, cue: 'Two', br: true }], size: 140 },
      { segs: [{ t: 'Fresh on top,', big: true, hl: HL.citrus, cue: 'top' }, { t: 'woody at the base.', big: true, hl: HL.smoke, cue: 'ambrox', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-fragrance-world-sedley-1983-line', name: 'Sedley', house: 'Fragrance World', place: 3, when: { cue: 'Fragrance' } },
      { id: B2.id, name: B2.name, house: 'Bujairami', place: 2, when: { cue: 'Bujairami' } },
      { id: 132262, name: 'Valer', house: 'Armaf', place: 1, when: { cue: 'Armaf' } },
    ],
    rest: { ids: REST, when: { cue: 'which', offset: 6 }, h: 60, gap: 10 },
    lines: [
      { segs: [{ t: 'Closest to', cue: 'closest' }, { t: 'the original.', big: true, hl: HL.twist, cue: 'original', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'Armaf' }, { t: 'Valer.', big: true, hl: HL.twist, cue: 'Valer', br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-sedley-like.jpg', dupes: 'screens/tw-sedley-ui-like.png', scrollTo: 1625, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Valer, every time.', lines: ctaLines() },
})
