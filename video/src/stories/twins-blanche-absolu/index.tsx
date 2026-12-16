// The most-copied series: Byredo Blanche Absolu (owner's top-3 batch (Byredo's Absolu line), 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-blanche-absolu.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-blanche-absolu/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = ["x-maison-alhambra-lattafa-afterglow-snowlight", 137662, "x-velixir-parfums-ether-extrait-de-parfum"]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [59.33, 18.07],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Five" }, thisOne: { cue: 'this' }, lines: hookLines(5, "Five", "clean white musk bottle", HL.blue) },
  // beat: reveal
  reveal: { name: { cue: "Blanche" }, twins: { cue: "Five" }, houses: { cue: "five", nth: 2 }, countries: { cue: "five", nth: 3 },
    lines: revealLines("Blanche Absolu", "Blanche", 5, "Five", "from 5 houses, in 5 countries.", HL.blue) },
  peaks: [
    // beat: white
    { id: 'white', framed: true,
      shots: [
        { src: I('blanche-2009-edp-packshot'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('ba-bottle-packshot'), when: { cue: "person", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Built around", cue: "built" }, { t: "the colour white.", big: true, hl: HL.blue, cue: "white", br: true }], size: 160 },
        { segs: [{ t: "Made with", cue: "made" }, { t: "one person in mind.", big: true, hl: HL.twist, cue: "person", br: true }], size: 150 },
      ],
      dust: { cue: "white" },
      sfx: [{ src: 'card-swipe', when: { cue: "person", offset: -3 }, volume: 0.2 }] },
    // beat: cap
    { id: 'cap', framed: true,
      shots: [
        { src: I('blanche-2009-edp-packshot'), when: { at: 0 }, focus: ["50% 25%", "50% 20%"], zoom: [1.3, 1.5] },
        { src: I('ba-bottle-cap-closeup'), when: { cue: "charred", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The new", cue: "glossy" }, { t: "cap.", big: true, hl: HL.twist, cue: "cap", br: true }], size: 170 },
        { segs: [{ t: "Inspired by", cue: "inspired" }, { t: "charred wood.", big: true, hl: HL.amber, cue: "charred", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "charred", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2025", when: { at: 6 },
    notes: [
      { img: N("aldehydes"), label: "Aldehydes", when: { cue: "aldehydes" } },
      { img: N("musk"), label: "Musk", when: { cue: "musk" } },
    ],
    lines: [
      { segs: [{ t: "Sparkling aldehydes", big: true, hl: HL.blue, cue: "sparkling" }, { t: "over warm musk.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: "x-maison-alhambra-lattafa-afterglow-snowlight", name: "Afterglow Snowlight", house: "Maison Alhambra", place: 3, when: { cue: "Maison" } },
      { id: 137662, name: "Too Damn Clean", house: "Bujairami", place: 2, when: { cue: "Bujairami" } },
      { id: "x-velixir-parfums-ether-extrait-de-parfum", name: "Ether", house: "Velixir", place: 1, when: { cue: "Velixir" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Velixir" }, { t: "Ether.", big: true, hl: HL.twist, cue: "Ether", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-bla2-like.jpg', dupes: 'screens/tw-bla2-ui-like.png', scrollTo: 1464, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Ether, easily.", lines: ctaLines() },
})
