// The most-copied series: Emporio Armani Stronger With You Intensely. The episode shape (owner, 2026-12-08): the
// original's story first (the 2017 pair, the chestnut line, the 2019 Intensely, its rank), the Khamrah Qahwa question
// settled, then the twins people reach for most on a podium. The twins are the researched list (twins.json), not the
// catalogue's dupe table. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-swy-intensely.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-swy-intensely/${f}.mp4`
const TOP: [string, string] = ['50% 0%', '50% 0%'] // hides the product clip's burned-in caption (~70% down)

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [45.46, 9.19],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Thirteen' }, thisOne: { cue: 'this' }, lines: hookLines(13, 'Thirteen', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Stronger' }, twins: { cue: 'Thirteen' }, houses: { cue: 'thirteen', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('Stronger With You Intensely', 'Stronger', 13, 'Thirteen', 'from 13 houses, in 4 countries.', HL.amber) },
  peaks: [
    // beat: love
    { id: 'love',
      bottles: [
        { id: 52802, x: 540, h: 480, when: { at: 0 }, leave: { cue: 'twenty', offset: -6 } },
        { id: 45258, x: 350, h: 440, when: { cue: 'twenty', offset: 4 }, label: 'Stronger With You · 2017' },
        { id: 45257, x: 730, h: 420, when: { cue: 'partner' }, label: "Because It's You" },
      ],
      lines: [
        { segs: [{ t: 'It started as a', cue: 'started' }, { t: 'love story.', big: true, hl: HL.rose, cue: 'love', br: true }], size: 140 },
        { segs: [{ t: '2017:', big: true, hl: HL.num, cue: 'twenty' }, { t: "the partner to a women's perfume.", cue: 'partner', br: true }], size: 130 },
      ],
      dust: { cue: 'partner' },
      sfx: [{ src: 'glass-set-down', when: { cue: 'twenty', offset: 8 }, volume: 0.35 }, { src: 'glass-set-down', when: { cue: 'partner', offset: 4 }, volume: 0.35 }] },
    // beat: chestnut
    { id: 'chestnut', framed: true,
      shots: [
        { src: C('sw-cap'), when: { at: 0 }, focus: TOP, zoom: [1.0, 1.06], credit: '@armanibeauty' },
        { src: C('sw-bottle'), when: { cue: 'note', offset: -4 }, focus: TOP, zoom: [1.0, 1.05], credit: '@armanibeauty' },
        { src: 'img/notes/chestnut.jpg', when: { cue: 'Chestnut', offset: -6 }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: "92 of 21,091 men's perfumes", when: { cue: 'fewer' } }],
      lines: [
        { segs: [{ t: 'A note fewer than', cue: 'fewer' }, { t: '1 in 200', big: true, hl: HL.num, cue: 'one' }, { t: "men's perfumes use.", cue: 'men', br: true }], size: 140 },
        { segs: [{ t: 'Chestnut.', big: true, hl: HL.amber, cue: 'Chestnut' }], size: 170 },
      ],
      dust: { cue: 'Chestnut' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'note', offset: -4 }, volume: 0.2 }, { src: 'stamp-thud', when: { cue: 'Chestnut' }, volume: 0.3 }] },
    // beat: face
    { id: 'face', framed: true,
      shots: [
        { src: C('sw-stokes'), when: { at: 0 }, focus: ['50% 20%', '50% 20%'], zoom: [1.0, 1.05], credit: '@armanibeauty' },
        { src: C('sw-hero'), when: { cue: 'most', offset: -4 }, zoom: [1.0, 1.05], credit: '@armanibeauty' },
      ],
      pills: [{ text: "#8 most-rated men's perfume", when: { cue: 'eighth' } }],
      lines: [
        { segs: [{ t: 'The 8th most-rated', big: true, hl: HL.twist, cue: 'eighth' }, { t: "men's perfume in our catalogue.", cue: 'men', br: true }], size: 120 },
      ],
      dust: { cue: 'whole' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'eighth' }, volume: 0.3 }] },
    // beat: qahwa
    { id: 'qahwa',
      bottles: [
        { id: 88175, x: 330, h: 400, when: { at: 2 }, label: 'Khamrah Qahwa', leave: { cue: 'Lattafa' } },
        { id: 62615, x: 750, h: 380, when: { cue: 'Angels' }, label: "Kilian Angels' Share", leave: { cue: 'Lattafa' } },
        { id: 101124, x: 540, h: 500, when: { cue: 'Asad' }, label: 'Lattafa Asad Bourbon' },
      ],
      lines: [
        { segs: [{ t: 'Khamrah Qahwa?', big: true, hl: HL.amber, cue: 'Khamrah' }, { t: 'Not a twin.', big: true, hl: HL.twist, cue: 'isn', br: true }], size: 130 },
        { segs: [{ t: 'Its match:', cue: 'Reviewers' }, { t: "Angels' Share.", big: true, hl: HL.gold, cue: 'Angels', br: true }], size: 130 },
        { segs: [{ t: "Lattafa's twin:", cue: 'Lattafa' }, { t: 'Asad Bourbon.', big: true, hl: HL.amber, cue: 'Asad', br: true }], size: 130 },
      ],
      dust: { cue: 'Asad' },
      sfx: [{ src: 'glass-set-down', when: { at: 6 }, volume: 0.3 }, { src: 'stamp-thud', when: { cue: 'isn' }, volume: 0.3 },
        { src: 'glass-set-down', when: { cue: 'Angels', offset: 4 }, volume: 0.3 }, { src: 'whoosh-air', when: { cue: 'Lattafa' }, volume: 0.2 },
        { src: 'glass-set-down', when: { cue: 'Asad', offset: 4 }, volume: 0.4 }] },
  ],
  // beat: origin
  origin: { year: '2019', when: { cue: 'Two' }, perfumer: 'Cécile Matton', perfumerAt: { cue: 'Cecile' },
    notes: [{ img: 'img/notes/pink-pepper.jpg', label: 'Pink pepper', when: { cue: 'Pink' } }, { img: 'img/notes/toffee.jpg', label: 'Toffee', when: { cue: 'toffee' } }],
    lines: [
      { segs: [{ t: 'Two years later:', cue: 'Two' }, { t: 'Intensely.', big: true, hl: HL.amber, cue: 'intense', br: true }], size: 130 },
      { segs: [{ t: 'Pink pepper on top,', big: true, hl: HL.rose, cue: 'Pink' }, { t: 'toffee and vanilla underneath.', big: true, hl: HL.amber, cue: 'toffee', br: true }], size: 100 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-riiffs-wonder-of-you-pour-homme', name: 'Wonder of You', house: 'Riiffs', place: 3, when: { cue: 'Riiffs' }, tag: 'under $35' },
      { id: 126929, name: 'Proud of You Intense', house: 'Fragrance World', place: 2, when: { cue: 'Proud' }, tag: 'under £25' },
      { id: 120258, name: 'Your Touch Intense', house: 'Maison Alhambra', place: 1, when: { cue: 'Your' }, tag: 'under $30' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'All three under', cue: 'under' }, { t: '$40.', big: true, hl: HL.num, cue: 'forty' }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-swyi-like.jpg', dupes: 'screens/tw-swyi-ui-like.png', scrollTo: 1560, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Your Touch Intense, easily.', lines: ctaLines() },
})
