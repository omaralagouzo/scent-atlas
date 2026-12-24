// The most-copied series: Parfums de Marly Sedley (viewer request, 2026-12-12). Hot and cold in one see-through bottle, its
// notes, the "Sprite in a bottle" nickname every twin is judged on, then the twins people reach for on a podium (the rest
// tiny above it). Twins = the researched list (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-sedley.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { useCurrentFrame, interpolate } from 'remotion'
import { Fizz3D, NoteTiers3D } from '../../engine/components/glass3d'
import { twinsBeats, useAt, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-sedley/${f}.mp4`
const REST = [86345, 'x-fragrance-world-sedley-1983-line', 'x-mijou-fragrances-scent-8', 'x-bujairami-ignite', 'x-fragrenza-sedrano', 'x-lunar-co-sedlair-formerly-medley']

// v3 (owner, 2026-12-24): more visuals and 3D, constant motion; all three note layers (the glass pyramid); no price or
// ratings pills on the podium.
function Pyramid() {
  const top = useAt({ cue: 'bergamot', offset: -2 }, 30)
  const heart = useAt({ cue: 'geranium', offset: -2 }, 70)
  const base = useAt({ cue: 'sandalwood', offset: -2 }, 110)
  return (
    <NoteTiers3D top={620} height={980} tiers={[
      { label: 'TOP', color: '#6fbf8e', at: top, notes: [{ img: 'img/notes/bergamot.jpg', name: 'Bergamot' }, { img: 'img/notes/spearmint.jpg', name: 'Spearmint' }] },
      { label: 'HEART', color: '#a98bd3', at: heart, notes: [{ img: 'img/notes/geranium.jpg', name: 'Geranium' }, { img: 'img/notes/lavender.jpg', name: 'Lavandin' }] },
      { label: 'BASE', color: '#c4925e', at: base, notes: [{ img: 'img/notes/sandalwood.jpg', name: 'Sandalwood' }, { img: 'img/notes/ambroxan.jpg', name: 'Ambrox' }] },
    ]} />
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
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'blue bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Sedley' }, twins: { cue: 'Nine' }, houses: { cue: 'eight' }, countries: { cue: 'three' },
    lines: revealLines('Sedley', 'Sedley', 9, 'Nine', 'from 8 houses, in 3+ countries.', HL.blue) },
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
      wall: { ids: [82727, 132262, 114244, ...REST], when: { cue: 'every', offset: -2 }, cols: 5, h: 150, top: 760 },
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
      { id: 114244, name: "Posh Sirius", house: 'Fragrance World', place: 3, when: { cue: "Fragrance" } },
      { id: 132262, name: "Valer", house: 'Armaf', place: 2, when: { cue: "Armaf" } },
      { id: 82727, name: "Maahir Legacy", house: 'Lattafa', place: 1, when: { cue: "Lattafa" } },
    ],
    rest: { ids: REST, when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Lattafa" }, { t: "Maahir Legacy.", big: true, hl: HL.twist, cue: "Maahir", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-sedley-like.jpg', dupes: 'screens/tw-sedley-ui-like.png', scrollTo: 1625, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Maahir Legacy, every time.', lines: ctaLines() },
})
