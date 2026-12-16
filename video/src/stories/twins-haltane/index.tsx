// The most-copied series: Parfums de Marly Haltane (owner's batch, 2026-12-16: best-known dupes). Countdown: the twins people reach for most: views of dupe videos plus rating counts in our catalogue (research picks; owner asked for the best-known dupes).
import data from '../../data/twins-haltane.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-haltane/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [98712, 101173, 92657]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Fourteen" }, thisOne: { cue: 'this' }, lines: hookLines(14, "Fourteen", "praline & oud bottle", HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Haltane" }, twins: { cue: "Fourteen" }, houses: { cue: "thirteen" }, countries: { cue: "houses" },
    lines: revealLines("Haltane", "Haltane", 14, "Fourteen", "from 13 houses.", HL.amber) },
  peaks: [
    // beat: horses
    { id: 'horses', framed: true,
      shots: [
        { src: I('original-bottle-125'), when: { at: 0 }, focus: ["50% 45%", "50% 42%"], zoom: [1.0, 1.5] },
        { src: I('peak-marly-horse-louvre'), when: { cue: "tribute", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Those", cue: "rearing" }, { t: "horses.", big: true, hl: HL.gold, cue: "horses", br: true }], size: 170 },
        { segs: [{ t: "A tribute to", cue: "tribute" }, { t: "the Marly horses.", big: true, hl: HL.amber, cue: "horses", nth: 2, br: true }], size: 150 },
      ],
      dust: { cue: "tribute" },
      sfx: [{ src: 'card-swipe', when: { cue: "tribute", offset: -3 }, volume: 0.2 }] },
    // beat: trade
    { id: 'trade', framed: true,
      shots: [
        { src: I('original-pack3'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-pack4'), when: { cue: "hides", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "the house says", when: { cue: "house" } }],
      lines: [
        { segs: [{ t: "Oud, along the", cue: "along" }, { t: "trade routes.", big: true, hl: HL.amber, cue: "trade", br: true }], size: 160 },
        { segs: [{ t: "Hidden under", cue: "hides" }, { t: "praline.", big: true, hl: HL.gold, cue: "praline", br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "hides", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2021", when: { at: 6 },
    notes: [
      { img: N("praline"), label: "Praline", when: { cue: "praline" } },
      { img: N("oud"), label: "Oud", when: { cue: "oud" } },
    ],
    lines: [
      { segs: [{ t: "A praline heart", big: true, hl: HL.gold, cue: "praline" }, { t: "then dark oud.", cue: "then", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 98712, name: "Feroce", house: "Armaf", place: 3, when: { cue: "Armaf" } },
      { id: 101173, name: "Haydan", house: "French Avenue", place: 2, when: { cue: "French" } },
      { id: 92657, name: "Detour Eco", house: "Al Haramain", place: 1, when: { cue: "Al" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Al" }, { t: "Detour Eco.", big: true, hl: HL.twist, cue: "Detour", br: true }], size: 160 },
      { segs: [{ t: "~$20 vs ~$300.", big: true, hl: HL.num, cue: "against" }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-hal2-like.jpg', dupes: 'screens/tw-hal2-ui-like.png', scrollTo: 1464, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Detour Eco, easily.", lines: ctaLines() },
})
