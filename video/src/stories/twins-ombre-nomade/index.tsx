// The most-copied series: Louis Vuitton Ombre Nomade (viewer request, 2026-12-12). LV's first oud (found on a family-run
// plantation in Bangladesh), Jacques Cavallier's notes, his "five showers" boast, then the twins people reach for on a
// podium (the rest tiny above it). Twins = the researched list (twins.json). v2: + French Avenue's new Shadow (2026) at #1. Template in ../twins; sources in script.ts.
import data from '../../data/twins-ombre-nomade.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-ombre-nomade/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eight' }, thisOne: { cue: 'this' }, lines: hookLines(8, 'Eight', 'dark bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Ombre' }, twins: { cue: 'Eight' }, houses: { cue: 'seven' }, countries: { cue: 'two' },
    lines: revealLines('Ombre Nomade', 'Ombre', 8, 'Eight', 'from 7 houses, in 2 countries.', HL.amber) },
  peaks: [
    // beat: oud
    { id: 'oud', framed: true,
      shots: [
        { src: C('on-unbox'), when: { at: 0 }, credit: '@colognecollection' },
        { src: 'img/notes/agarwood.jpg', when: { cue: 'plantation', offset: -4 }, zoom: [1.04, 1.14] },
      ],
      pills: [{ text: 'a family-run plantation · Bangladesh', when: { cue: 'Bangladesh' } }],
      lines: [
        { segs: [{ t: "Louis Vuitton's", cue: 'Louis' }, { t: 'first oud.', big: true, hl: HL.amber, cue: 'first', br: true }], size: 150 },
        { segs: [{ t: 'Found in', cue: 'found' }, { t: 'Bangladesh.', big: true, hl: HL.gold, cue: 'Bangladesh', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'plantation', offset: -4 }, volume: 0.22 }, { src: 'stamp-thud', when: { cue: 'Bangladesh' }, volume: 0.25 }] },
    // beat: showers
    { id: 'showers',
      bottles: [{ id: 49755, x: 540, h: 500, when: { at: 0 }, label: 'Ombre Nomade · 2018' }],
      pills: [{ text: '5 showers', when: { cue: 'five' } }],
      lines: [
        { segs: [{ t: 'His own words:', cue: 'boast' }, { t: '“It crosses five showers.”', big: true, hl: HL.twist, cue: 'crosses', br: true }], size: 120 },
      ],
      dust: { cue: 'showers' },
      sfx: [{ src: 'pop', when: { cue: 'five' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2018', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/raspberry.jpg', label: 'Raspberry', when: { cue: 'raspberry' } }, { img: 'img/notes/oud.jpg', label: 'Oud', when: { cue: 'oud' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Cavallier.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Raspberry and saffron,', big: true, hl: HL.rose, cue: 'raspberry' }, { t: 'over oud.', big: true, hl: HL.amber, cue: 'oud', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 82816, name: 'Al Qiam Gold', house: 'Lattafa', place: 3, when: { cue: 'Lattafa' } },
      { id: 95137, name: 'Jean Lowe Noir', house: 'Maison Alhambra', place: 2, when: { cue: 'Maison' } },
      { id: 'x-french-avenue-les-extraits-absolus-shadow', name: 'Les Extraits Absolus Shadow', house: 'French Avenue', place: 1, when: { cue: 'French' }, tag: 'new · 2026' },
    ],
    rest: { ids: [115059, 122808, 87054, 86340, 92987], when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'closest', br: true }], size: 150 },
      { segs: [{ t: 'Number one,', cue: 'brand' }, { t: 'brand new.', big: true, hl: HL.twist, cue: 'brand', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ombre-like.jpg', dupes: 'screens/tw-ombre-ui-like.png', scrollTo: 1342, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'The new Shadow, no contest.', lines: ctaLines() },
})
