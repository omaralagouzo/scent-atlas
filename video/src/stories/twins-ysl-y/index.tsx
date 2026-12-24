// The most-copied series: Yves Saint Laurent Y Eau de Parfum. The new episode shape (owner, 2026-12-08): the original's
// story first (the 1964 name, the 2017 letter, the 2018 Eau de Parfum, its face), then the twins people reach for most on
// a podium; no ratings twist. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-ysl-y.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-ysl-y/${f}.mp4`
const I = (f: string) => `img/twins-ysl-y/${f}`
const TOP: [string, string] = ['50% 0%', '50% 0%'] // hides the clips' burned-in caption (~73% down)

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Fourteen' }, thisOne: { cue: 'this' }, lines: hookLines(14, 'Fourteen', 'blue bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Yves' }, twins: { cue: 'Fourteen' }, houses: { cue: 'eleven' }, countries: { cue: 'countries', offset: -8 },
    lines: revealLines('Y Eau de Parfum', 'Yves', 14, 'Fourteen', 'from 11 houses, in 4 countries.', HL.blue) },
  peaks: [
    // beat: first
    { id: 'first', framed: true,
      shots: [
        { src: I('y-1966-ysl.jpg'), when: { at: 0 }, focus: ['50% 30%', '50% 35%'], zoom: [1.0, 1.06] },
        { src: I('y-sketch.jpg'), when: { cue: 'very', offset: -6 }, focus: ['50% 40%', '50% 40%'], zoom: [1.0, 1.05] },
        { src: I('y-1964-box.jpg'), when: { cue: 'nineteen', offset: -4 }, contain: true, fill: '#fff', zoom: [0.96, 1.02] },
      ],
      pills: [{ text: 'Y · 1964 · the first YSL perfume', when: { cue: 'nineteen' } }],
      lines: [
        { segs: [{ t: 'The name is', cue: 'name' }, { t: 'older than you think.', big: true, hl: HL.twist, cue: 'older', br: true }], size: 120 },
        { segs: [{ t: 'His very', cue: 'very' }, { t: 'first perfume.', big: true, hl: HL.gold, cue: 'first' }, { t: '1964.', big: true, hl: HL.num, cue: 'nineteen', br: true }], size: 130 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'very', offset: -6 }, volume: 0.22 }, { src: 'stamp-thud', when: { cue: 'nineteen' }, volume: 0.3 }] },
    // beat: letter
    { id: 'letter', framed: true,
      shots: [
        { src: C('yy-chrome'), when: { at: 0 }, focus: TOP, zoom: [1.0, 1.06], credit: '@yslbeauty' },
        { src: C('yy-pair'), when: { cue: 'back', offset: -4 }, focus: TOP, zoom: [1.0, 1.05], credit: '@yslbeauty' },
        { src: I('y-2018-pack.jpg'), when: { cue: 'question', offset: -6 }, focus: ['32% 50%', '30% 50%'], zoom: [1.0, 1.05] },
        { src: C('yy-spray'), when: { cue: 'you', offset: -4 }, zoom: [1.0, 1.05], credit: '@yslbeauty' },
      ],
      lines: [
        { segs: [{ t: '2017:', big: true, hl: HL.num, cue: 'twenty' }, { t: 'back, for men.', big: true, hl: HL.blue, cue: 'back', br: true }], size: 130 },
        { segs: [{ t: 'Y is Yves.', big: true, hl: HL.blue, cue: 'Yves' }, { t: 'The question.', big: true, hl: HL.smoke, cue: 'question', br: true }, { t: 'You.', big: true, hl: HL.twist, cue: 'you', br: true }], size: 100 },
      ],
      dust: { cue: 'you' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'back', offset: -4 }, volume: 0.2 }, { src: 'sparkle-chime', when: { cue: 'you' }, volume: 0.2 }] },
    // beat: face
    { id: 'face', framed: true,
      shots: [
        { src: C('yy-lenny'), when: { at: 0 }, focus: TOP, zoom: [1.0, 1.05], credit: '@yslbeauty' },
        { src: I('y-lenny-film.jpg'), when: { cue: 'became', offset: -6 }, focus: ['50% 40%', '50% 40%'], zoom: [1.0, 1.06] },
        { src: I('y-edp-pack.png'), when: { cue: 'most', offset: -6 }, contain: true, fill: '#eef1f5', zoom: [0.86, 0.92] },
      ],
      pills: [{ text: "#5 most-rated men's perfume", when: { cue: 'whole' } }],
      lines: [
        { segs: [{ t: 'Its face:', cue: 'With' }, { t: 'Lenny Kravitz.', big: true, hl: HL.blue, cue: 'Lenny', br: true }], size: 130 },
        { segs: [{ t: 'The 5th most-rated', big: true, hl: HL.twist, cue: 'fifth' }, { t: "men's perfume in our catalogue.", cue: 'men', br: true }], size: 120 },
      ],
      dust: { cue: 'whole' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'whole' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2018', when: { cue: 'year' }, perfumer: 'Dominique Ropion', perfumerAt: { cue: 'Dominique' },
    notes: [{ img: 'img/notes/apple.jpg', label: 'Apple', when: { cue: 'Apple' } }, { img: 'img/notes/ginger.jpg', label: 'Ginger', when: { cue: 'ginger' } }],
    lines: [
      { segs: [{ t: 'A year later:', cue: 'year' }, { t: 'the Eau de Parfum.', big: true, hl: HL.blue, cue: 'Dominique', br: true }], size: 120 },
      { segs: [{ t: 'Apple and ginger on top,', big: true, hl: HL.citrus, cue: 'Apple' }, { t: 'warm amberwood underneath.', big: true, hl: HL.amber, cue: 'warm', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 83061, name: 'Yeah!', house: 'Maison Alhambra', place: 3, when: { cue: 'Yeah' } },
      { id: 83133, name: 'Odyssey Mega', house: 'Armaf', place: 2, when: { cue: 'Odyssey' } },
      { id: 70465, name: 'Fakhar Black', house: 'Lattafa', place: 1, when: { cue: 'Fakhar' } },
    ],
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Lattafa" }, { t: "Fakhar Black.", big: true, hl: HL.twist, cue: "Fakhar", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-yy-perfume.jpg', dupes: 'screens/tw-yy-ui-dupes.png', scrollTo: 4250, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Y', 14) },
  // beat: cta
  cta: { ...ctaCues, text: 'Fakhar Black, easily.', lines: ctaLines() },
})
