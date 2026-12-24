// The most-copied series: Amouage Reflection Man (the Amouage run, 2026-12-14). The cap shaped like a khanjar hilt, v5 (owner, 2026-12-24): closest to the original: 1 Bujairami Cascade, 2 Khadlaj Shiyaaka for Men, 3 The Dua Brand Desert Reflection.
// Lucas Sieuzac's neroli and iris (2007), Parfumo's number six men's perfume, then the podium.
import data from '../../data/twins-reflection-man.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-reflection-man/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [86018, 86143, 'x-bujairami-cascade']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'neroli & iris bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Reflection' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('Reflection Man', 'Reflection', 9, 'Nine', 'from 9 houses, in 4 countries.', HL.blue) },
  peaks: [
    // beat: cap
    { id: 'cap', framed: true,
      shots: [
        { src: I('classic-bottle'), when: { at: 0 }, focus: ['50% 30%', '50% 12%'], zoom: [1.0, 1.5] },
        { src: I('peak-khanjar-hilt'), when: { cue: 'khanjar', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'the khanjar', when: { cue: 'khanjar' } }],
      lines: [
        { segs: [{ t: 'Look at the', cue: 'Look' }, { t: 'cap.', big: true, hl: HL.twist, cue: 'cap', br: true }], size: 170 },
        { segs: [{ t: "Oman's", cue: 'Oman' }, { t: 'national symbol.', big: true, hl: HL.gold, cue: 'national', br: true }], size: 130 },
      ],
      dust: { cue: 'national' },
      sfx: [{ src: 'card-swipe', when: { cue: 'khanjar', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'khanjar' }, volume: 0.22 }] },
    // beat: rank
    { id: 'rank', framed: true,
      shots: [
        { src: I('original-bottle-box'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('classic-bottle'), when: { cue: 'number', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Parfumo', when: { cue: 'Parfumo' } }],
      lines: [
        { segs: [{ t: 'Ranked', cue: 'ranks' }, { t: "#6 men's perfume.", big: true, hl: HL.num, cue: 'number', br: true }], size: 130 },
        { segs: [{ t: '~7,000', big: true, hl: HL.num, cue: 'seven' }, { t: 'ratings.', cue: 'ratings', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'number', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2007', when: { at: 6 }, perfumer: 'Lucas Sieuzac', perfumerAt: { cue: 'Lucas' },
    notes: [
      { img: N('neroli'), label: 'Neroli', when: { cue: 'neroli' } },
      { img: N('iris'), label: 'Iris', when: { cue: 'iris' } },
    ],
    lines: [
      { segs: [{ t: 'Neroli & iris.', big: true, hl: HL.blue, cue: 'neroli' }], size: 160 },
      { segs: [{ t: 'Clean', big: true, hl: HL.citrus, cue: 'clean' }, { t: 'and bright.', cue: 'bright', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 86018, name: "Desert Reflection", house: 'The Dua Brand', place: 3, when: { cue: "Dua" } },
      { id: 86143, name: "Shiyaaka for Men", house: 'Khadlaj', place: 2, when: { cue: "Khadlaj" } },
      { id: 'x-bujairami-cascade', name: "Cascade", house: 'Bujairami', place: 1, when: { cue: "Bujairami" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Bujairami" }, { t: "Cascade.", big: true, hl: HL.twist, cue: "Cascade", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ref-like.jpg', dupes: 'screens/tw-ref-ui-like.png', scrollTo: 1444, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Cascade, easily.', lines: ctaLines() },
})
