// The most-copied series: Louis Vuitton Pacific Chill (the LV line, 2026-12-14). Born at breakfast (a detox juice at the
// Beverly Hills Hotel), Cavallier's notes, his "Erewhon smoothie" line, Alex Israel's painting in the glass, then the twins
// people reach for on a podium (the other 19 tiny above it). Twins = the researched list (twins.json). Template in ../twins;
// sources in script.ts.
import data from '../../data/twins-pacific-chill.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-pacific-chill/${f}.mp4`
const PODIUM = [103352, 106835, 109709]

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(22, 'Twenty', 'blue-green bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Pacific' }, twins: { cue: 'Twenty' }, houses: { cue: 'twenty', nth: 1 }, countries: { cue: 'four' },
    lines: revealLines('Pacific Chill', 'Pacific', 22, 'Twenty', 'from 21 houses, in 4 countries.', HL.blue) },
  peaks: [
    // beat: juice
    { id: 'juice', framed: true,
      shots: [
        { src: C('juice'), when: { at: 0 }, credit: '@louisvuitton', focus: ['50% 12%', '50% 12%'], zoom: [1.62, 1.7] },
        { src: C('fruit'), when: { cue: 'drank', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'a detox juice · Beverly Hills Hotel', when: { cue: 'Beverly' } }],
      lines: [
        { segs: [{ t: 'Born at', cue: 'born' }, { t: 'breakfast.', big: true, hl: HL.citrus, cue: 'breakfast', br: true }], size: 150 },
        { segs: [{ t: 'and decided to', cue: 'decided' }, { t: 'bottle it.', big: true, hl: HL.twist, cue: 'bottle', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'drank', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Beverly' }, volume: 0.26 }] },
    // beat: smoothie
    { id: 'smoothie', framed: true,
      shots: [{ src: C('kiwi'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.0, 1.08] }],
      lines: [
        { segs: [{ t: 'His own words:', cue: 'own' }, { t: '“an Erewhon smoothie.”', big: true, hl: HL.citrus, cue: 'Erewhon', br: true }], size: 110 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Erewhon' }, volume: 0.28 }] },
    // beat: painting
    { id: 'painting', framed: true,
      shots: [
        { src: C('rock'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('trunk'), when: { cue: 'painting', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
        { src: C('hills'), when: { cue: 'green', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: "Alex Israel's painting", when: { cue: 'painting' } }, { text: 'his favourite hike', when: { cue: 'hike' } }],
      lines: [
        { segs: [{ t: 'That', cue: 'that' }, { t: 'blue-to-green glass?', big: true, hl: HL.blue, cue: 'blue', br: true }], size: 120 },
        { segs: [{ t: 'Where the', cue: 'where' }, { t: 'hills meet the sea.', big: true, hl: HL.blue, cue: 'hills', br: true }], size: 120 },
      ],
      dust: { cue: 'sea' },
      sfx: [{ src: 'card-swipe', when: { cue: 'painting', offset: -3 }, volume: 0.2 }, { src: 'card-swipe', when: { cue: 'green', offset: -3 }, volume: 0.18 }] },
  ],
  // beat: origin
  origin: { year: '2023', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/blackcurrant.jpg', label: 'Blackcurrant', when: { cue: 'blackcurrant' } }, { img: 'img/notes/carrot-seeds.jpg', label: 'Carrot seed', when: { cue: 'carrot' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Cavallier.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Blackcurrant and mint,', big: true, hl: HL.blue, cue: 'blackcurrant' }, { t: 'over carrot seed.', big: true, hl: HL.amber, cue: 'carrot', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 109709, name: 'Pacific Aura', house: 'Rayhaan', place: 3, when: { cue: 'Rayhaan' } },
      { id: 106835, name: 'Rare Reef', house: 'Afnan', place: 2, when: { cue: 'Afnan' } },
      { id: 103352, name: 'Jean Lowe Vibe', house: 'Maison Alhambra', place: 1, when: { cue: 'Maison' } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id as number)), when: { cue: 'which', offset: 6 }, h: 58, gap: 12 },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'closest', br: true }], size: 150 },
      { segs: [{ t: 'Number one: a review past', cue: 'review' }, { t: 'a million views.', big: true, hl: HL.num, cue: 'million', br: true }], size: 120 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-pacific-like.jpg', dupes: 'screens/tw-pacific-ui-like.png', scrollTo: 1532, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Jean Lowe Vibe, easily.', lines: ctaLines() },
})
