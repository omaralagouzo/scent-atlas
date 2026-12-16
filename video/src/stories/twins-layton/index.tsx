// The most-copied series: Parfums de Marly Layton (v2, owner's top 3, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-layton.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-layton/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const C = (f: string) => `clips/twins-layton/${f}.mp4`
const PODIUM: (number | string)[] = [119178, 78001, 121374]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Thirty" }, thisOne: { cue: 'this' }, lines: hookLines(37, "Thirty", "apple & lavender bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Layton" }, twins: { cue: "Thirty" }, houses: { cue: "thirty", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("Layton", "Layton", 37, "Thirty", "from 34 houses.", HL.citrus) },
  peaks: [
    // beat: dandy
    { id: 'dandy', framed: true,
      shots: [
        { src: C('ly-film-dandies'), when: { at: 0 }, credit: "Parfums de Marly", zoom: [1.0, 1.06] },
        { src: C('ly-film-bottle'), when: { cue: "spirit", offset: -3 }, credit: "Parfums de Marly", zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "the house says", when: { cue: "house" } }],
      lines: [
        { segs: [{ t: "18th-century", cue: "eighteenth" }, { t: "gentlemen of taste.", big: true, hl: HL.gold, cue: "gentlemen", br: true }], size: 150 },
        { segs: [{ t: "The French", cue: "French" }, { t: "dandy.", big: true, hl: HL.twist, cue: "dandy", br: true }], size: 170 },
      ],
      dust: { cue: "dandy" },
      sfx: [{ src: 'card-swipe', when: { cue: "spirit", offset: -3 }, volume: 0.2 }] },
    // beat: rank
    { id: 'rank', framed: true,
      shots: [
        { src: C('ly-pdm-1'), when: { at: 0 }, credit: "@parfumsdemarly_paris", zoom: [1.0, 1.06] },
        { src: C('ly-pdm-2'), when: { cue: "eighth", offset: -3 }, credit: "@parfumsdemarly_paris", zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "A house born in", cue: "born" }, { t: "2009.", big: true, hl: HL.num, cue: "two", br: true }], size: 160 },
        { segs: [{ t: "The 8th most-rated", cue: "eighth" }, { t: "unisex perfume.", big: true, hl: HL.twist, cue: "unisex", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "eighth", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2016", when: { at: 6 }, perfumer: "Hamid Merati-Kashani", perfumerAt: { cue: "Hamid" },
    notes: [
      { img: N("apple"), label: "Apple", when: { cue: "apple" } },
      { img: N("lavender"), label: "Lavender", when: { cue: "lavender" } },
    ],
    lines: [
      { segs: [{ t: "Crisp apple,", big: true, hl: HL.green, cue: "crisp" }, { t: "then lavender.", cue: "lavender", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 119178, name: "Azure Velvet", house: "Khadlaj", place: 3, when: { cue: "Khadlaj" } },
      { id: 78001, name: "Royal Bleu", house: "Orientica", place: 2, when: { cue: "Orientica" } },
      { id: 121374, name: "King Enable", house: "Assaf", place: 1, when: { cue: "Assaf" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Assaf" }, { t: "King Enable.", big: true, hl: HL.twist, cue: "King", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ly2-like.jpg', dupes: 'screens/tw-ly2-ui-like.png', scrollTo: 1538, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "King Enable, easily.", lines: ctaLines() },
})
