// The most-copied series: Montale Arabians Tonka (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-arabians-tonka.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-arabians-tonka/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [102407, 120559, 103346]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Fifteen" }, thisOne: { cue: 'this' }, lines: hookLines(15, "Fifteen", "tonka & oud bottle", HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Arabians" }, twins: { cue: "Fifteen" }, houses: { cue: "fifteen", nth: 2 }, countries: { cue: "four" },
    lines: revealLines("Arabians Tonka", "Arabians", 15, "Fifteen", "from 15 houses, in 4 countries.", HL.amber) },
  peaks: [
    // beat: horse
    { id: 'horse', framed: true,
      shots: [
        { src: I('at-bottle-white'), when: { at: 0 }, focus: ["50% 55%", "52% 60%"], zoom: [1.0, 1.6] },
        { src: I('mt-desert'), when: { cue: "tribute", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "That gold", cue: "gold" }, { t: "horse.", big: true, hl: HL.gold, cue: "horse", br: true }], size: 170 },
        { segs: [{ t: "A tribute to the", cue: "tribute" }, { t: "Arabian horse.", big: true, hl: HL.amber, cue: "Arabian", nth: 2, br: true }], size: 150 },
      ],
      dust: { cue: "horse" },
      sfx: [{ src: 'card-swipe', when: { cue: "tribute", offset: -3 }, volume: 0.2 }] },
    // beat: metal
    { id: 'metal', framed: true,
      shots: [
        { src: I('at-bottle-transparent'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('mt-sand-emblem'), when: { cue: "Montale", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "Montale says", when: { cue: "Montale" } }],
      lines: [
        { segs: [{ t: "The bottle?", cue: "bottle" }, { t: "Aluminium.", big: true, hl: HL.blue, cue: "aluminium", br: true }], size: 170 },
        { segs: [{ t: "It keeps", cue: "keeps" }, { t: "the light out.", big: true, hl: HL.twist, cue: "light", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "Montale", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2019", when: { at: 6 },
    notes: [
      { img: N("tonka-bean"), label: "Tonka", when: { cue: "tonka" } },
      { img: N("oud"), label: "Oud", when: { cue: "oud" } },
    ],
    lines: [
      { segs: [{ t: "Sweet tonka", big: true, hl: HL.amber, cue: "sweet" }, { t: "over smoky oud.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 102407, name: "Karus Secret Musk", house: "Khadlaj", place: 3, when: { cue: "Khadlaj" } },
      { id: 120559, name: "Hikaya", house: "Maison Asrar", place: 2, when: { cue: "Maison" } },
      { id: 103346, name: "Momento", house: "Riiffs", place: 1, when: { cue: "Riiffs" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Riiffs" }, { t: "Momento.", big: true, hl: HL.twist, cue: "Momento", br: true }], size: 160 },
      { segs: [{ t: "~$40 vs ~$150.", big: true, hl: HL.num, cue: "against" }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-art-like.jpg', dupes: 'screens/tw-art-ui-like.png', scrollTo: 1543, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Momento, easily.", lines: ctaLines() },
})
