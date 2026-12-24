// The most-copied series: Louis Vuitton Météore (the LV line, 2026-12-14). French for meteor ("a name of power and light"),
// bottle number six of the men's line (the five of 2018 drop in as real bottles, then Météore), mandarin against three
// peppers, ingredients from four continents, then the twins people reach for on a podium (the other 10 tiny above it).
// Velixir's twin is "Velixir's version", its plaque blurred (playbook rule 2). Template in ../twins; sources in script.ts.
import data from '../../data/twins-meteore.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-meteore/${f}.jpg`
const PODIUM: (number | string)[] = [119252, 'x-maison-des-parfums-mirabilia', 'x-velixir-met']
// the men's line of 2018 (L'Immensité, Orage, Nouveau Monde, Sur la Route, Au Hasard), then Météore
const LINE = [49751, 49752, 49753, 49754, 49756]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Thirteen' }, thisOne: { cue: 'this' }, lines: hookLines(13, 'Thirteen', 'ice blue bottle', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'Vuitton' }, twins: { cue: 'Thirteen' }, houses: { cue: 'twelve' }, countries: { cue: 'four' },
    lines: revealLines('Météore', 'Vuitton', 13, 'Thirteen', 'from 12 houses, in 4+ countries.', HL.twist) },
  peaks: [
    // beat: name
    { id: 'name', framed: true,
      shots: [
        { src: I('beam'), when: { at: 0 }, focus: ['50% 55%', '50% 52%'], zoom: [1.02, 1.1] },
        { src: I('hero'), when: { cue: 'power', offset: -3 }, focus: ['50% 50%', '51% 50%'], zoom: [1.04, 1.12] },
      ],
      pills: [{ text: 'French for "meteor"', when: { cue: 'French' } }, { text: '"a name of power and light"', when: { cue: 'calls' } }],
      lines: [
        { segs: [{ t: 'French for', cue: 'French' }, { t: 'meteor.', big: true, hl: HL.blue, cue: 'meteor', br: true }], size: 170 },
        { segs: [{ t: 'A name of', cue: 'calls' }, { t: 'power and light.', big: true, hl: HL.twist, cue: 'power', br: true }], size: 130 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'meteor' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'power', offset: -3 }, volume: 0.2 }] },
    // beat: sixth
    { id: 'sixth',
      bottles: [
        ...LINE.map((id, i) => ({ id, x: 540 + (i - 2.5) * 152, h: 300, when: { at: 4 + i * 5 } })),
        { id: 62251, x: 540 + 2.5 * 152, h: 360, when: { cue: 'six' }, label: 'No. 6' },
      ],
      pills: [{ text: "Louis Vuitton's men's line", when: { cue: 'men' } }],
      lines: [
        { segs: [{ t: 'Out in', cue: 'came' }, { t: '2020.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 170 },
        { segs: [{ t: 'Bottle number', cue: 'bottle' }, { t: 'six.', big: true, hl: HL.twist, cue: 'six', br: true }], size: 170 },
      ],
      sfx: [...LINE.map((_, i) => ({ src: 'glass-set-down', when: { at: 10 + i * 5 }, volume: 0.14 })), { src: 'glass-set-down', when: { cue: 'six', offset: 6 }, volume: 0.3 }] },
    // beat: world
    { id: 'world', framed: true,
      shots: [
        { src: I('ingredients'), when: { at: 0 }, focus: ['50% 45%', '50% 50%'], zoom: [1.02, 1.12] },
        { src: 'img/notes/vetiver.jpg', when: { cue: 'vetiver', offset: -3 }, zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Italy · Tunisia · Guatemala · Indonesia', when: { cue: 'continents' } }, { text: 'distilled to take the smoke out', when: { cue: 'distilled' } }],
      lines: [
        { segs: [{ t: 'Ingredients from', cue: 'ingredients' }, { t: 'four continents.', big: true, hl: HL.gold, cue: 'four', br: true }], size: 130 },
        { segs: [{ t: 'Even the vetiver:', cue: 'vetiver' }, { t: 'no smoke.', big: true, hl: HL.twist, cue: 'smoke', br: true }], size: 160 },
      ],
      dust: { cue: 'smoke' },
      sfx: [{ src: 'pop', when: { cue: 'four' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'vetiver', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2020', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/blood-mandarin.jpg', label: 'Mandarin', when: { cue: 'mandarin' } }, { img: 'img/notes/pink-pepper.jpg', label: 'Three peppers', when: { cue: 'three' } }],
    lines: [
      { segs: [{ t: 'Built on', cue: 'built' }, { t: 'mandarin,', big: true, hl: HL.gold, cue: 'mandarin', br: true }], size: 160 },
      { segs: [{ t: 'against', cue: 'against' }, { t: 'three peppers.', big: true, hl: HL.twist, cue: 'three', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-velixir-met', name: "Velixir's version", house: 'Velixir', place: 3, when: { cue: 'Velixir' } },
      { id: 'x-maison-des-parfums-mirabilia', name: 'Mirabilia', house: 'Maison des Parfums', place: 2, when: { cue: 'Mirabilia' } },
      { id: 119252, name: 'Shiyaaka Snow', house: 'Khadlaj', place: 1, when: { cue: 'Khadlaj' } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'TikTok' }, h: 66, gap: 18 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Khadlaj" }, { t: "Shiyaaka Snow.", big: true, hl: HL.twist, cue: "Shiyaaka", br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-met-like.jpg', dupes: 'screens/tw-met-ui-like.png', scrollTo: 1577, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Shiyaaka Snow, easily.', lines: ctaLines() },
})
