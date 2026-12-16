// The most-copied series: Azzaro The Most Wanted (owner's batch, 2026-12-16: best-known dupes). Countdown: the twins people reach for most: views of dupe videos plus rating counts in our catalogue (research picks; owner asked for the best-known dupes).
import data from '../../data/twins-the-most-wanted.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-the-most-wanted/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [82788, 130798, 101124]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Fifteen" }, thisOne: { cue: 'this' }, lines: hookLines(15, "Fifteen", "cardamom & toffee bottle", HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Most" }, twins: { cue: "Fifteen" }, houses: { cue: "twelve" }, countries: { cue: "five" },
    lines: revealLines("The Most Wanted", "Most", 15, "Fifteen", "from 12 houses, in 5 countries.", HL.amber) },
  peaks: [
    // beat: rated
    { id: 'rated', framed: true,
      shots: [
        { src: I('original-bottle'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-bottle'), when: { cue: "ahead", offset: -3 }, focus: ["50% 25%", "50% 20%"], zoom: [1.3, 1.45] },
      ],
      lines: [
        { segs: [{ t: "Over", cue: "over" }, { t: "12,000 ratings.", big: true, hl: HL.num, cue: "twelve", br: true }], size: 160 },
        { segs: [{ t: "Ahead of", cue: "ahead" }, { t: "Chrome.", big: true, hl: HL.blue, cue: "Chrome", br: true }], size: 160 },
      ],
      dust: { cue: "twelve" },
      sfx: [{ src: 'card-swipe', when: { cue: "ahead", offset: -3 }, volume: 0.2 }] },
    // beat: barrel
    { id: 'barrel', framed: true,
      shots: [
        { src: I('original-bottle'), when: { at: 0 }, focus: ["50% 50%", "50% 55%"], zoom: [1.1, 1.25] },
      ],
      lines: [
        { segs: [{ t: "The", cue: "barrel" }, { t: "barrel bottle.", big: true, hl: HL.gold, cue: "barrel", br: true }], size: 170 },
      ],
      sfx: [] },
  ],
  // beat: origin
  origin: { year: "2021", when: { at: 6 },
    notes: [
      { img: N("cardamom"), label: "Cardamom", when: { cue: "cardamom" } },
      { img: N("toffee"), label: "Toffee", when: { cue: "toffee" } },
    ],
    lines: [
      { segs: [{ t: "Just", cue: "just" }, { t: "three notes.", big: true, hl: HL.num, cue: "three", br: true }], size: 160 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 82788, name: "Ansaam Silver", house: "Lattafa", place: 3, when: { cue: "Lattafa" } },
      { id: 130798, name: "Wolf", house: "Rayhaan", place: 2, when: { cue: "Rayhaan" } },
      { id: 101124, name: "Asad Bourbon", house: "Lattafa", place: 1, when: { cue: "Lattafa", nth: 2 } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Lattafa", nth: 2 }, { t: "Asad Bourbon.", big: true, hl: HL.twist, cue: "Asad", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-tmw-like.jpg', dupes: 'screens/tw-tmw-ui-like.png', scrollTo: 1449, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Asad Bourbon, easily.", lines: ctaLines() },
})
