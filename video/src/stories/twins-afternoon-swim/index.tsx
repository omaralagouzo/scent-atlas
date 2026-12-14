// The most-copied series: Louis Vuitton Afternoon Swim (the LV line, 2026-12-14). A rare Sicilian orange, Cavallier's notes,
// the "Cologne Perfume" he named, Alex Israel's waves and the 66 surf wagons, then the twins people reach for on a podium
// (the other 18 tiny above it). Velixir's twin is "Velixir's version" with its plaque blurred (playbook rule 2). Twins = the
// researched list (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-afternoon-swim.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-afternoon-swim/${f}.mp4`
const VELIXIR = 'x-velixir-velixir-s-version'
const PODIUM: (number | string)[] = [100480, VELIXIR, 114211]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(21, 'Twenty', 'pool-blue bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Afternoon' }, twins: { cue: 'Twenty' }, houses: { cue: 'twenty', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Afternoon Swim', 'Afternoon', 21, 'Twenty', 'from 20 houses, in 5 countries.', HL.blue) },
  peaks: [
    // beat: orange
    { id: 'orange', framed: true,
      shots: [
        { src: C('hood'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('pool'), when: { cue: 'Louis', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'a rare Sicilian orange', when: { cue: 'Sicilian' } }],
      lines: [
        { segs: [{ t: 'It starts with', cue: 'starts' }, { t: 'a Sicilian orange.', big: true, hl: HL.citrus, cue: 'Sicilian', br: true }], size: 130 },
        { segs: [{ t: 'In their words:', cue: 'calls' }, { t: '“an explosion of vitamins.”', big: true, hl: HL.citrus, cue: 'explosion', br: true }], size: 110 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Sicilian' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'Louis', offset: -3 }, volume: 0.2 }] },
    // beat: colognes
    { id: 'colognes',
      bottles: [{ id: 53947, x: 540, h: 640, when: { at: 0 }, label: 'Afternoon Swim · 2019' }],
      pills: [{ text: 'a “Cologne Perfume”', when: { cue: 'Cologne' } }, { text: 'fresh, and made to last', when: { cue: 'Fresh' } }],
      lines: [
        { segs: [{ t: 'He gave it', cue: 'gave' }, { t: 'a new name.', big: true, hl: HL.twist, cue: 'new', br: true }], size: 150 },
        { segs: [{ t: 'a', cue: 'name' }, { t: 'Cologne Perfume.', big: true, hl: HL.blue, cue: 'Cologne', br: true }], size: 140 },
      ],
      dust: { cue: 'last' },
      sfx: [{ src: 'pop', when: { cue: 'Cologne' }, volume: 0.26 }] },
    // beat: wave
    { id: 'wave', framed: true,
      shots: [
        { src: C('wave'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
        { src: C('wagon'), when: { cue: 'rode', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: "Alex Israel's waves", when: { cue: 'Alex' } }, { text: '66 made · $11,700', when: { cue: 'sixty' } }],
      lines: [
        { segs: [{ t: 'The box?', cue: 'box' }, { t: 'A painting of waves.', big: true, hl: HL.blue, cue: 'painting', br: true }], size: 120 },
        { segs: [{ t: 'Then a tiny', cue: 'tiny' }, { t: 'surf wagon.', big: true, hl: HL.twist, cue: 'surf', br: true }], size: 140 },
        { segs: [{ t: 'Only 66 made,', cue: 'only' }, { t: '$11,700.', big: true, hl: HL.num, cue: 'eleven', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'rode', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'sixty' }, volume: 0.26 }] },
  ],
  // beat: origin
  origin: { year: '2019', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/orange.jpg', label: 'Orange', when: { cue: 'orange' } }, { img: 'img/notes/ginger.jpg', label: 'Ginger', when: { cue: 'ginger' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Cavallier.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Orange and mandarin,', big: true, hl: HL.citrus, cue: 'orange' }, { t: 'over ginger.', big: true, hl: HL.amber, cue: 'ginger', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 114211, name: 'Adonis Icarus', house: 'Rayhaan', place: 3, when: { cue: 'Rayhaan' } },
      { id: VELIXIR, name: "Velixir's version", house: 'Velixir', place: 2, when: { cue: 'Velixir' } },
      { id: 100480, name: 'Jean Lowe Azure', house: 'Maison Alhambra', place: 1, when: { cue: 'Maison' } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'which', offset: 6 }, h: 60, gap: 14 },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'closest', br: true }], size: 150 },
      { segs: [{ t: 'Number one: a video past', cue: 'video' }, { t: 'a million views.', big: true, hl: HL.num, cue: 'million', br: true }], size: 120 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-aswim-like.jpg', dupes: 'screens/tw-aswim-ui-like.png', scrollTo: 1279, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Jean Lowe Azure, easily.', lines: ctaLines() },
})
