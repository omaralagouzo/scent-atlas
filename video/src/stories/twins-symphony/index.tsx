// The most-copied series: Louis Vuitton Symphony (the LV line, 2026-12-14). Frank Gehry's aluminium flower cap (his first
// perfume bottle, at 92), his "Oh! … Ah!" brief, Cavallier's three notes (no pyramid), the 50 Murano-glass flowers at
// EUR 5,000, then the twins people reach for on a podium (the other 13 tiny above it). Velixir's twin is "Velixir's version"
// with its plaque blurred (playbook rule 2). LV has no Symphony TikTok: the metal shots are from its Les Extraits film for
// Myriad (no label in any window). Template in ../twins; sources in script.ts.
import data from '../../data/twins-symphony.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-symphony/${f}.mp4`
const I = (f: string) => `img/twins-symphony/${f}.jpg`
const PODIUM: (number | string)[] = [86385, 123003, 139183]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Seventeen' }, thisOne: { cue: 'this' }, lines: hookLines(17, 'Seventeen', 'metal flower', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'Symphony' }, twins: { cue: 'Seventeen' }, houses: { cue: 'fifteen' }, countries: { cue: 'five' },
    lines: revealLines('Symphony', 'Symphony', 17, 'Seventeen', 'from 15 houses, in 5+ countries.', HL.twist) },
  peaks: [
    // beat: cap
    { id: 'cap', framed: true,
      shots: [
        { src: 'img/p/68357.jpg', when: { at: 0 }, contain: true, fill: '#fff', focus: ['50% 22%', '50% 26%'], zoom: [1.5, 1.62] },
        { src: C('molten'), when: { cue: 'first', offset: -3 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
      ],
      pills: [{ text: "Frank Gehry's first perfume bottle", when: { cue: 'first' } }],
      lines: [
        { segs: [{ t: 'One sheet of', cue: 'one' }, { t: 'aluminium.', big: true, hl: HL.gold, cue: 'sheet', br: true }], size: 150 },
        { segs: [{ t: 'Sculpted by', cue: 'sculpted' }, { t: 'Frank Gehry.', big: true, hl: HL.twist, cue: 'Frank', br: true }], size: 150 },
        { segs: [{ t: 'His first perfume bottle, at', cue: 'first' }, { t: '92.', big: true, hl: HL.num, cue: 'ninety', br: true }], size: 170 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Frank' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'first', offset: -3 }, volume: 0.2 }] },
    // beat: oh
    { id: 'oh', framed: true,
      shots: [
        { src: I('dezeen-five'), when: { at: 0 }, focus: ['61% 50%', '62% 50%'], zoom: [1.0, 1.08] },
        { src: C('sphere'), when: { cue: 'smell', offset: -3 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
      ],
      lines: [
        { segs: [{ t: 'When you look at it:', cue: 'look' }, { t: '"Oh!"', big: true, hl: HL.twist, cue: 'Oh', br: true }], size: 170 },
        { segs: [{ t: 'When you smell it:', cue: 'smell' }, { t: '"Ah!"', big: true, hl: HL.gold, cue: 'Ah', br: true }], size: 170 },
      ],
      dust: { cue: 'Ah' },
      sfx: [{ src: 'pop', when: { cue: 'Oh' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'smell', offset: -3 }, volume: 0.2 }] },
    // beat: murano
    { id: 'murano', framed: true,
      shots: [
        { src: I('murano-cap'), when: { at: 0 }, focus: ['50% 50%', '50% 48%'], zoom: [1.0, 1.08] },
        { src: I('murano-dunes'), when: { cue: 'Fifty', offset: -3 }, focus: ['46% 50%', '46% 46%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Murano Art Edition, 2022', when: { cue: 'Murano' } }, { text: '50 bottles · €5,000 each', when: { cue: 'Fifty' } }],
      lines: [
        { segs: [{ t: 'Hand blown', cue: 'hand' }, { t: 'Murano glass.', big: true, hl: HL.twist, cue: 'Murano', br: true }], size: 150 },
        { segs: [{ t: '50 bottles,', cue: 'Fifty' }, { t: '€5,000 each.', big: true, hl: HL.num, cue: 'thousand', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Murano' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'Fifty', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2021', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'grapefruit' } }, { img: 'img/notes/ginger.jpg', label: 'Ginger', when: { cue: 'ginger' } }],
    lines: [
      { segs: [{ t: 'No pyramid.', big: true, hl: HL.twist, cue: 'pyramid' }, { t: 'Just three notes:', cue: 'three', br: true }], size: 140 },
      { segs: [{ t: 'Grapefruit, ginger,', big: true, hl: HL.gold, cue: 'grapefruit' }, { t: 'and bergamot.', cue: 'bergamot', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 86385, name: "Melody", house: 'The Dua Brand', place: 3, when: { cue: "Dua" } },
      { id: 123003, name: "Psycho", house: 'Bujairami', place: 2, when: { cue: "Bujairami" } },
      { id: 139183, name: "Reflection Elixir", house: 'Mykonos', place: 1, when: { cue: "Mykonos" } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'which', offset: 6 }, h: 62, gap: 16 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Mykonos" }, { t: "Reflection Elixir.", big: true, hl: HL.twist, cue: "Reflection", br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-sy-like.jpg', dupes: 'screens/tw-sy-ui-like.png', scrollTo: 1185, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Reflection Elixir, easily.', lines: ctaLines() },
})
