// The most-copied series: Jean Paul Gaultier Le Male Le Parfum (owner's batch, 2026-12-16: best-known dupes). Countdown: the twins people reach for most: views of dupe videos plus rating counts in our catalogue (research picks; owner asked for the best-known dupes). v3 (owner, 2026-12-20): ranked by YouTube clone comparison reviews: 1 John Gustav, 2 Glacier Le Noir, 3 Ajmal Vibe.
import data from '../../data/twins-le-male-le-parfum.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-le-male-le-parfum/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [78109, 93646, 118835]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Fourteen" }, thisOne: { cue: 'this' }, lines: hookLines(14, "Fourteen", "cardamom & iris bottle", HL.blue) },
  // beat: reveal
  reveal: { name: { cue: "Male" }, twins: { cue: "Fourteen" }, houses: { cue: "twelve" }, countries: { cue: "five" },
    lines: revealLines("Le Male Le Parfum", "Male", 14, "Fourteen", "from 12 houses, in 5 countries.", HL.blue) },
  peaks: [
    // beat: rated
    { id: 'rated', framed: true,
      shots: [
        { src: I('original-bottle'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-bottle'), when: { cue: "launched", offset: -3 }, focus: ["50% 35%", "50% 30%"], zoom: [1.4, 1.5] },
      ],
      lines: [
        { segs: [{ t: "Nearly", cue: "nearly" }, { t: "29,000 ratings.", big: true, hl: HL.num, cue: "twenty", br: true }], size: 150 },
        { segs: [{ t: "No 2020 launch", cue: "launched" }, { t: "has more.", big: true, hl: HL.twist, cue: "more", br: true }], size: 150 },
      ],
      dust: { cue: "ratings" },
      sfx: [{ src: 'card-swipe', when: { cue: "launched", offset: -3 }, volume: 0.2 }] },
    // beat: torso
    { id: 'torso', framed: true,
      shots: [
        { src: I('peak-le-male-1995-sailor-torso'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-le-male-1995-tin-can'), when: { cue: "tin", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The first Le Male:", cue: "first" }, { t: "1995.", big: true, hl: HL.num, cue: "nineteen", br: true }], size: 160 },
        { segs: [{ t: "Le Parfum wears", cue: "dressed" }, { t: "black.", big: true, hl: HL.twist, cue: "black", br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "tin", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2020", when: { at: 6 }, perfumer: "Quentin Bisch & Nathalie Gracia-Cetto", perfumerAt: { cue: "Quentin" },
    notes: [
      { img: N("cardamom"), label: "Cardamom", when: { cue: "cardamom" } },
      { img: N("iris"), label: "Iris", when: { cue: "iris" } },
    ],
    lines: [
      { segs: [{ t: "Hot cardamom", big: true, hl: HL.amber, cue: "hot" }, { t: "over powdery iris.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { stats: false, picks: [
      { id: 78109, name: "Vibe", house: "Ajmal", place: 3, when: { cue: "Ajmal" } },
      { id: 93646, name: "Glacier Le Noir", house: "Maison Alhambra", place: 2, when: { cue: "Maison" } },
      { id: 118835, name: "John Gustav", house: "Fragrance World", place: 1, when: { cue: "Fragrance" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Top of the", cue: "win" }, { t: "comparison reviews.", big: true, hl: HL.twist, cue: "comparison", br: true }], size: 150 },
      { segs: [{ t: "Number one:", cue: "Fragrance" }, { t: "John Gustav.", big: true, hl: HL.twist, cue: "John", br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-lmp-like.jpg', dupes: 'screens/tw-lmp-ui-like.png', scrollTo: 1464, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "John Gustav, easily.", lines: ctaLines() },
})
