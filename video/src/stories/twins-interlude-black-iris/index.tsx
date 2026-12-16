// The most-copied series: Amouage Interlude Black Iris (owner's batch, 2026-12-16: best-known dupes). Countdown: the twins people reach for most: views of dupe videos plus rating counts in our catalogue (research picks; owner asked for the best-known dupes).
import data from '../../data/twins-interlude-black-iris.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-interlude-black-iris/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [67787, 91132, 104803]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Seven" }, thisOne: { cue: 'this' }, lines: hookLines(7, "Seven", "iris & smoke bottle", HL.blue) },
  // beat: reveal
  reveal: { name: { cue: "Interlude" }, twins: { cue: "Seven" }, houses: { cue: "seven", nth: 2 }, countries: { cue: "four" },
    lines: revealLines("Interlude Black Iris", "Interlude", 7, "Seven", "from 7 houses, in 4 countries.", HL.blue) },
  peaks: [
    // beat: overpaint
    { id: 'overpaint', framed: true,
      shots: [
        { src: I('peak-interlude-man-2012-bottle'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-bottle'), when: { cue: "painted", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Amouage calls it", cue: "calls" }, { t: "an overpainting.", big: true, hl: HL.twist, cue: "overpainting", br: true }], size: 160 },
        { segs: [{ t: "Iris, painted over", cue: "iris" }, { t: "his own Interlude.", big: true, hl: HL.blue, cue: "Interlude", br: true }], size: 150 },
      ],
      dust: { cue: "overpainting" },
      sfx: [{ src: 'card-swipe', when: { cue: "painted", offset: -3 }, volume: 0.2 }] },
    // beat: valley
    { id: 'valley', framed: true,
      shots: [
        { src: I('peak-wadi-dawkah-frankincense-trees'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-wadi-dawkah-frankincense-trees'), when: { cue: "valley", offset: -3 }, focus: ['50% 50%', '45% 60%'], zoom: [1.12, 1.25] },
      ],
      lines: [
        { segs: [{ t: "Its smoke:", cue: "smoke" }, { t: "frankincense.", big: true, hl: HL.smoke, cue: "frankincense", br: true }], size: 150 },
        { segs: [{ t: "A whole", cue: "whole" }, { t: "valley of trees.", big: true, hl: HL.green, cue: "valley", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "valley", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2020", when: { at: 6 }, perfumer: "Pierre Negrin", perfumerAt: { cue: "Pierre" },
    notes: [
      { img: N("iris"), label: "Iris", when: { cue: "iris" } },
      { img: N("incense"), label: "Frankincense", when: { cue: "frankincense" } },
    ],
    lines: [
      { segs: [{ t: "Powdery iris", big: true, hl: HL.blue, cue: "powdery" }, { t: "over frankincense.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 67787, name: "Aromatic Conflict Black", house: "Alexandria", place: 3, when: { cue: "Alexandria" } },
      { id: 91132, name: "Fresh Iris", house: "Maison Asrar", place: 2, when: { cue: "Maison" } },
      { id: 104803, name: "Valour Night Iris", house: "Fragrance World", place: 1, when: { cue: "Fragrance" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Fragrance" }, { t: "Valour Night Iris.", big: true, hl: HL.twist, cue: "Valour", br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ibi-like.jpg', dupes: 'screens/tw-ibi-ui-like.png', scrollTo: 1622, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Valour Night Iris, easily.", lines: ctaLines() },
})
