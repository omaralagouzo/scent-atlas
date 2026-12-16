// The most-copied series: Byredo Mojave Ghost Absolu (owner's top-3 batch (Byredo's Absolu line), 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-mojave-ghost-absolu.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-mojave-ghost-absolu/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [137664, 138578, "x-velixir-orpheus-extrait-de-parfum"]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [59.33, 18.07],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Nine" }, thisOne: { cue: 'this' }, lines: hookLines(9, "Nine", "violet & fruit bottle", HL.rose) },
  // beat: reveal
  reveal: { name: { cue: "Mojave" }, twins: { cue: "Nine" }, houses: { cue: "nine", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("Mojave Ghost Absolu", "Mojave", 9, "Nine", "from 9 houses.", HL.rose) },
  peaks: [
    // beat: first
    { id: 'first', framed: true,
      shots: [
        { src: I('original-absolu-50ml-front'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-absolu-cake-1000'), when: { cue: "first", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Byredo's", cue: "Byredo" }, { t: "US best seller.", big: true, hl: HL.gold, cue: "best", br: true }], size: 160 },
        { segs: [{ t: "The very", cue: "very" }, { t: "first Absolu.", big: true, hl: HL.twist, cue: "first", br: true }], size: 160 },
      ],
      dust: { cue: "first" },
      sfx: [{ src: 'card-swipe', when: { cue: "first", offset: -3 }, volume: 0.2 }] },
    // beat: cap
    { id: 'cap', framed: true,
      shots: [
        { src: I('peak-cap-bottle-crop'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-absolu-stilllife-cake'), when: { cue: "forests", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "A cap like", cue: "cap" }, { t: "burnt wood.", big: true, hl: HL.amber, cue: "burnt", br: true }], size: 170 },
        { segs: [{ t: "From the", cue: "founder" }, { t: "forests.", big: true, hl: HL.green, cue: "forests", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "forests", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2024", when: { at: 6 },
    notes: [
      { img: N("violet"), label: "Violet", when: { cue: "violet" } },
      { img: N("fruits"), label: "Sweet fruit", when: { cue: "fruit" } },
    ],
    lines: [
      { segs: [{ t: "An overdose of", cue: "overdose" }, { t: "powdery violet.", big: true, hl: HL.rose, cue: "powdery", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 137664, name: "Dead Serious", house: "Bujairami", place: 3, when: { cue: "Bujairami" } },
      { id: 138578, name: "Nava Sol", house: "Rayhaan", place: 2, when: { cue: "Rayhaan" } },
      { id: "x-velixir-orpheus-extrait-de-parfum", name: "Orpheus", house: "Velixir", place: 1, when: { cue: "Velixir" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Velixir" }, { t: "Orpheus.", big: true, hl: HL.twist, cue: "Orpheus", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-mga-like.jpg', dupes: 'screens/tw-mga-ui-like.png', scrollTo: 1449, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Orpheus, easily.", lines: ctaLines() },
})
