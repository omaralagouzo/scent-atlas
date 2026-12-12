// The most-copied series: Rabanne Invictus Victory Elixir (viewer request, 2026-12-12; its own episode, not twins-invictus).
// The trophy bottle ("unconquered", a golden V), its three perfumers and notes, the coconut and pineapple people smell that
// aren't in the notes, then the twins people reach for on a podium (the rest tiny above it). Twins = the researched list
// (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-victory-elixir.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-victory-elixir/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eight' }, thisOne: { cue: 'this' }, lines: hookLines(8, 'Eight', 'trophy', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Invictus' }, twins: { cue: 'Eight' }, houses: { cue: 'six' }, countries: { cue: 'one' },
    lines: revealLines('Invictus Victory Elixir', 'Invictus', 8, 'Eight', 'from 6 houses, all in 1 country.', HL.blue) },
  peaks: [
    // beat: trophy
    { id: 'trophy', framed: true,
      shots: [
        { src: I('ve-pack.jpg'), when: { at: 0 }, contain: true, fill: '#f3f3f3', zoom: [0.95, 1.02] },
        { src: I('ve-water.jpg'), when: { cue: 'black', offset: -4 }, focus: ['30% 50%', '34% 50%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Invictus = unconquered', when: { cue: 'unconquered' } }],
      lines: [
        { segs: [{ t: 'Invictus means', cue: 'means' }, { t: 'unconquered.', big: true, hl: HL.blue, cue: 'unconquered', br: true }], size: 150 },
        { segs: [{ t: 'A golden V', big: true, hl: HL.gold, cue: 'golden' }, { t: 'for victory.', cue: 'victory', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'black', offset: -4 }, volume: 0.22 }, { src: 'sparkle-chime', when: { cue: 'golden' }, volume: 0.2 }] },
    // beat: coconut
    { id: 'coconut',
      bottles: [{ id: 78575, x: 540, h: 500, when: { at: 0 }, label: 'Victory Elixir · 2023' }],
      pills: [{ text: 'coconut? pineapple? not in the notes', when: { cue: 'Neither' } }],
      lines: [
        { segs: [{ t: 'People smell', cue: 'people' }, { t: 'coconut and pineapple.', big: true, hl: HL.citrus, cue: 'coconut', br: true }], size: 120 },
        { segs: [{ t: 'Neither is', cue: 'Neither' }, { t: 'in the notes.', big: true, hl: HL.twist, cue: 'notes', br: true }], size: 150 },
      ],
      dust: { cue: 'Neither' },
      sfx: [{ src: 'pop', when: { cue: 'pineapple' }, volume: 0.25 }, { src: 'stamp-thud', when: { cue: 'Neither' }, volume: 0.25 }] },
  ],
  // beat: origin
  origin: { year: '2023', when: { at: 6 },
    notes: [{ img: 'img/notes/lavender.jpg', label: 'Lavender', when: { cue: 'lavender' } }, { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } }],
    lines: [
      { segs: [{ t: 'Built by', cue: 'Three' }, { t: 'three perfumers.', big: true, hl: HL.gold, cue: 'Three', br: true }], size: 140 },
      { segs: [{ t: 'Lavender and cardamom,', big: true, hl: HL.blue, cue: 'lavender' }, { t: 'incense and vanilla.', big: true, hl: HL.amber, cue: 'incense', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 95178, name: 'Just Azraq', house: 'Fragrance World', place: 3, when: { cue: 'Fragrance' } },
      { id: 88215, name: 'The Pride Admiral', house: 'Armaf', place: 2, when: { cue: 'Armaf' } },
      { id: 90407, name: 'Tag Him Uomo Rosso', house: 'Armaf', place: 1, when: { cue: 'Armaf', nth: 2 }, tag: 'about $25' },
    ],
    rest: { ids: [101992, 96981, 113816, 'x-khadlaj-epoque-artistique', 'x-my-perfumes-mpf-wicked-elixir'], when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 150 },
      { segs: [{ t: 'Number one:', cue: 'Armaf', nth: 2 }, { t: 'about $25.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-vicel-like.jpg', dupes: 'screens/tw-vicel-ui-like.png', scrollTo: 1452, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Tag Him Uomo Rosso, no question.', lines: ctaLines() },
})
