// The most-copied series: Louis Vuitton L'Immensité (the LV line, 2026-12-14). Louis Vuitton's first men's collection and
// the name (the vastness), Cavallier's three notes, the Ambroxan overdose (Sauvage's molecule), the 2023 Yayoi Kusama dots,
// then the twins people reach for on a podium (the other 11 tiny above it). Template in ../twins; sources in script.ts.
import data from '../../data/twins-limmensite.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-limmensite/${f}.mp4`
const I = (f: string) => `img/twins-limmensite/${f}.jpg`
const PODIUM: (number | string)[] = [83666, 139834, 87044]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Fourteen' }, thisOne: { cue: 'this' }, lines: hookLines(14, 'Fourteen', 'bottle of ginger', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'Limmens' }, twins: { cue: 'Fourteen' }, houses: { cue: 'thirteen' }, countries: { cue: 'three' },
    lines: revealLines("L'Immensité", 'Limmens', 14, 'Fourteen', 'from 13 houses, in 3+ countries.', HL.twist) },
  peaks: [
    // beat: vast
    { id: 'vast', framed: true,
      shots: [
        { src: C('rock'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('foam'), when: { cue: 'name', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: "Louis Vuitton's first men's collection", when: { cue: 'first' } }, { text: "L'Immensité = the vastness", when: { cue: 'vastness' } }],
      lines: [
        { segs: [{ t: "Louis Vuitton's first", cue: 'first' }, { t: "men's collection.", big: true, hl: HL.gold, cue: 'men', br: true }], size: 130 },
        { segs: [{ t: 'A horizon that', cue: 'horizon' }, { t: 'never ends.', big: true, hl: HL.twist, cue: 'never', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'men' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'name', offset: -3 }, volume: 0.2 }] },
    // beat: ambroxan
    { id: 'ambroxan', framed: true,
      shots: [
        { src: I('IMMENSITE_INGREDIENTS'), when: { at: 0 }, focus: ['50% 45%', '50% 50%'], zoom: [1.04, 1.12] },
        { src: I('IMMENSITE'), when: { cue: 'Ambroxan', offset: -3 }, focus: ['50% 50%', '50% 50%'], zoom: [1.06, 1.14] },
      ],
      pills: [{ text: 'an overdose of Ambroxan', when: { cue: 'overdose' } }, { text: 'the molecule behind Sauvage', when: { cue: 'Sauvage' } }],
      lines: [
        { segs: [{ t: 'An overdose of', cue: 'overdose' }, { t: 'Ambroxan.', big: true, hl: HL.amber, cue: 'Ambroxan', br: true }], size: 150 },
        { segs: [{ t: 'The same one behind', cue: 'same' }, { t: 'Sauvage.', big: true, hl: HL.twist, cue: 'Sauvage', br: true }], size: 150 },
      ],
      dust: { cue: 'Sauvage' },
      sfx: [{ src: 'pop', when: { cue: 'Ambroxan' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'Ambroxan', offset: -3 }, volume: 0.2 }] },
    // beat: kusama
    { id: 'kusama', framed: true,
      shots: [
        { src: I('kusama006'), when: { at: 0 }, contain: true, fill: '#fff', zoom: [0.94, 1.04] },
      ],
      pills: [{ text: 'one of just 3 in Yayoi Kusama dots', when: { cue: 'three', nth: 2 } }],
      lines: [
        { segs: [{ t: 'In', cue: 'twenty' }, { t: '2023,', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 160 },
        { segs: [{ t: 'One of just', cue: 'just' }, { t: 'three.', big: true, hl: HL.num, cue: 'three', nth: 2, br: true }], size: 160 },
        { segs: [{ t: 'Covered in', cue: 'covered' }, { t: "Yayoi Kusama's dots.", big: true, hl: HL.twist, cue: 'Yayoi', br: true }], size: 120 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'three', nth: 2 }, volume: 0.26 }, { src: 'sparkle-chime', when: { cue: 'dots' }, volume: 0.18 }] },
  ],
  // beat: origin
  origin: { year: '2018', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/ginger.jpg', label: 'Ginger', when: { cue: 'ginger' } }, { img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'grapefruit' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Cavallier.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Ginger, grapefruit,', big: true, hl: HL.twist, cue: 'ginger' }, { t: 'and amber.', cue: 'amber', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 87044, name: "Immense", house: 'ALT.', place: 3, when: { cue: "ALT" } },
      { id: 139834, name: "Next Level", house: 'Bujairami', place: 2, when: { cue: "Bujairami" } },
      { id: 83666, name: "Jean Lowe Immortal", house: 'Maison Alhambra', place: 1, when: { cue: "Maison" } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'which', offset: 6 }, h: 66, gap: 18 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Maison" }, { t: "Jean Lowe Immortal.", big: true, hl: HL.twist, cue: "Jean", br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-im-like.jpg', dupes: 'screens/tw-im-ui-like.png', scrollTo: 1438, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Jean Lowe Immortal, easily.', lines: ctaLines() },
})
