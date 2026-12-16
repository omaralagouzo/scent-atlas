// The most-copied series: Louis Vuitton LV Lovers (the LV line, 2026-12-13). The name (the LV logo standing in for "Lov"),
// Cavallier and his daughter, galbanum and ginger, the sunlight over Pharrell's first show, the 30-bottle copper edition,
// then the twins people reach for on a podium (the rest tiny above it). Twins = the researched list (twins.json); Velixir's
// twin is its bottle only, printed name blurred (rule 2). Template in ../twins; sources in script.ts.
import data from '../../data/twins-lv-lovers.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-lv-lovers/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eight' }, thisOne: { cue: 'this' }, lines: hookLines(8, 'Eight', 'bottle of sunlight', HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: 'LV' }, twins: { cue: 'Eight' }, houses: { cue: 'eight', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('LV Lovers', 'LV', 8, 'Eight', 'from 8 houses, in 4 countries.', HL.citrus) },
  peaks: [
    // beat: name
    { id: 'name', framed: true,
      shots: [
        { src: C('hands'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('hero'), when: { cue: 'Louis', offset: -4 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'LV + overs', when: { cue: 'letters' } }],
      lines: [
        { segs: [{ t: "Pharrell's", cue: 'Pharrell' }, { t: 'first for LV.', big: true, hl: HL.gold, cue: 'first', br: true }], size: 140 },
        { segs: [{ t: 'The logo spells', cue: 'logo' }, { t: 'Lovers.', big: true, hl: HL.twist, cue: 'Lovers', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Louis', offset: -4 }, volume: 0.22 }, { src: 'pop', when: { cue: 'letters' }, volume: 0.3 }] },
    // beat: sun
    { id: 'sun', framed: true,
      shots: [
        { src: C('sun'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.0, 1.1] },
        { src: C('sky'), when: { cue: 'Paris', offset: -2 }, credit: '@louisvuitton', zoom: [1.02, 1.08] },
        { src: C('spray'), when: { cue: 'spray', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: "Pharrell's first show · Paris", when: { cue: 'show' } }],
      lines: [
        { segs: [{ t: 'Born from', cue: 'idea' }, { t: 'sunlight.', big: true, hl: HL.citrus, cue: 'sunlight', br: true }], size: 150 },
        { segs: [{ t: 'A spray of', cue: 'spray' }, { t: 'sunlight in a bottle.', big: true, hl: HL.citrus, cue: 'sunlight', nth: 2, br: true }], size: 110 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Paris', offset: -2 }, volume: 0.2 }, { src: 'perfume-spray', when: { cue: 'spray' }, volume: 0.3 }] },
    // beat: copper
    { id: 'copper',
      bottles: [{ id: 'lvl-copper', x: 540, h: 640, when: { at: 0 }, label: 'Copper Edition · 2025' }],
      pills: [{ text: '30 bottles', when: { cue: 'thirty' } }, { text: '€5,000 each', when: { cue: 'five' }, top: 1500 }],
      lines: [
        { segs: [{ t: 'Only', cue: 'Only' }, { t: '30 made.', big: true, hl: HL.num, cue: 'thirty', br: true }], size: 150 },
        { segs: [{ t: 'Every mould', cue: 'every' }, { t: 'destroyed.', big: true, hl: HL.twist, cue: 'destroyed', br: true }], size: 150 },
      ],
      dust: { cue: 'destroyed' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'destroyed' }, volume: 0.25 }] },
  ],
  // beat: origin
  origin: { year: '2024', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/galbanum.jpg', label: 'Galbanum', when: { cue: 'galbanum' } }, { img: 'img/notes/ginger.jpg', label: 'Ginger', when: { cue: 'ginger' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Cavallier', big: true, hl: HL.gold, cue: 'Cavallier' }, { t: 'and his daughter.', cue: 'daughter', br: true }], size: 140 },
      { segs: [{ t: 'Galbanum', big: true, hl: HL.citrus, cue: 'galbanum' }, { t: 'and ginger.', big: true, hl: HL.amber, cue: 'ginger', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-bujairami-very-demure', name: "Very Demure", house: 'Bujairami', place: 3, when: { cue: "Bujairami" } },
      { id: 141816, name: "Sunlight Lovers", house: 'The Dua Brand', place: 2, when: { cue: "Dua" } },
      { id: 'x-montagne-parfums-luvrs', name: "Lovers", house: 'Montagne Parfums', place: 1, when: { cue: "Montagne" } },
    ],
    rest: { ids: [107101, 'x-ca-perfume-polished-grove', 'x-alexandria-fragrances-mi-amor', 'x-alt-fragrances-haters', 'x-velixir-velixir'], when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Montagne" }, { t: "Lovers.", big: true, hl: HL.twist, cue: "Lovers", nth: 2, br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/lv-lovers-like.jpg', dupes: 'screens/lv-lovers-ui-like.png', scrollTo: 1452, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'LUVRS, no contest.', lines: ctaLines() },
})
