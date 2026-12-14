// The most-copied series: Louis Vuitton Attrape-Rêves (the LV line, 2026-12-14). The name (a dream catcher, shooting stars),
// Cavallier's notes and the surprise (raw cocoa in a floral), LV's first perfume film (Sam Mendes; no faces), then the twins
// people reach for on a podium (the other 15 tiny above it). Velixir's twin is "Velixir's version" with its plaque blurred,
// and the app capture has the two cards with deity names blurred (playbook rule 2). Template in ../twins; sources in script.ts.
import data from '../../data/twins-attrape-reves.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-attrape-reves/${f}.mp4`
const PODIUM: (number | string)[] = [123640, 'x-qawafi-voyage-nova', 142314]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eighteen' }, thisOne: { cue: 'this' }, lines: hookLines(18, 'Eighteen', 'pink bottle', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'Attrape' }, twins: { cue: 'Eighteen' }, houses: { cue: 'eighteen', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Attrape-Rêves', 'Attrape', 18, 'Eighteen', 'from 18 houses, in 5+ countries.', HL.twist) },
  peaks: [
    // beat: name
    { id: 'name', framed: true,
      shots: [
        { src: C('engrave'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('trunk'), when: { cue: 'perfumer', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Attrape-Rêves = dream catcher', when: { cue: 'dream' } }, { text: 'a burst of shooting stars', when: { cue: 'shooting' } }],
      lines: [
        { segs: [{ t: 'French for', cue: 'French' }, { t: 'dream catcher.', big: true, hl: HL.twist, cue: 'dream', br: true }], size: 140 },
        { segs: [{ t: 'The rush of', cue: 'rush' }, { t: 'shooting stars.', big: true, hl: HL.gold, cue: 'shooting', br: true }], size: 140 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'dream' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'perfumer', offset: -3 }, volume: 0.2 }] },
    // beat: cocoa
    { id: 'cocoa', framed: true,
      shots: [
        { src: C('cocoa'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('case'), when: { cue: 'floral', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'peony + raw cocoa powder', when: { cue: 'Chocolate' } }],
      lines: [
        { segs: [{ t: 'The surprise:', cue: 'Raw' }, { t: 'raw cocoa.', big: true, hl: HL.amber, cue: 'cocoa', br: true }], size: 150 },
        { segs: [{ t: 'Ingredients with', cue: 'ingredients' }, { t: 'no reason to mix.', big: true, hl: HL.twist, cue: 'reason', br: true }], size: 120 },
      ],
      dust: { cue: 'together' },
      sfx: [{ src: 'pop', when: { cue: 'cocoa' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'floral', offset: -3 }, volume: 0.2 }] },
    // beat: film
    { id: 'film', framed: true,
      shots: [
        { src: C('lava'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('hero'), when: { cue: 'directed', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "Louis Vuitton's first perfume film", when: { cue: 'first' } }, { text: 'directed by Sam Mendes', when: { cue: 'Sam' } }],
      lines: [
        { segs: [{ t: "Louis Vuitton's", cue: 'Louis' }, { t: 'first perfume film.', big: true, hl: HL.gold, cue: 'first', br: true }], size: 120 },
        { segs: [{ t: 'Directed by', cue: 'directed' }, { t: 'Sam Mendes.', big: true, hl: HL.twist, cue: 'Sam', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'directed', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Sam' }, volume: 0.26 }] },
  ],
  // beat: origin
  origin: { year: '2018', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/lychee.jpg', label: 'Lychee', when: { cue: 'lychee' } }, { img: 'img/notes/peony.jpg', label: 'Peony', when: { cue: 'peony' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Cavallier.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Lychee and peony,', big: true, hl: HL.twist, cue: 'lychee' }, { t: 'over a surprise.', cue: 'surprise', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 142314, name: 'Woody Lychee', house: 'Dossier', place: 3, when: { cue: 'Dossier' } },
      { id: 'x-qawafi-voyage-nova', name: 'Voyage Nova', house: 'Qawafi', place: 2, when: { cue: 'Qawafi' } },
      { id: 123640, name: 'Divine', house: 'Rayhaan', place: 1, when: { cue: 'Rayhaan' } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'which', offset: 6 }, h: 62, gap: 16 },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'closest', br: true }], size: 150 },
      { segs: [{ t: 'Number one: a side-by-side at', cue: 'side' }, { t: '400K views.', big: true, hl: HL.num, cue: 'four', br: true }], size: 130 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ar-like.jpg', dupes: 'screens/tw-ar-ui-like.png', scrollTo: 1438, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Divine, easily.', lines: ctaLines() },
})
