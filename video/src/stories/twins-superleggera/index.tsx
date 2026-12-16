// The most-copied series: Chanel Allure Homme Sport Superleggera (owner's batch, 2026-12-16: best-known dupes). Countdown: the twins people reach for most: views of dupe videos plus rating counts in our catalogue (research picks; owner asked for the best-known dupes).
import data from '../../data/twins-superleggera.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-superleggera/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = ["x-the-dua-brand-his-aspiration-super-light-sport", "x-montagne-parfums-alcantara-supreme", 127591]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Five" }, thisOne: { cue: 'this' }, lines: hookLines(5, "Five", "grapefruit & musk bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Allure" }, twins: { cue: "Five" }, houses: { cue: "five", nth: 2 }, countries: { cue: "four" },
    lines: revealLines("Superleggera", "Allure", 5, "Five", "from 5 houses, in 4 countries.", HL.citrus) },
  peaks: [
    // beat: light
    { id: 'light', framed: true,
      shots: [
        { src: I('original-packshot'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-alternative'), when: { cue: "race", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Superleggera:", cue: "Italian" }, { t: "super light.", big: true, hl: HL.citrus, cue: "super", nth: 2, br: true }], size: 170 },
        { segs: [{ t: "From", cue: "borrowed" }, { t: "race cars.", big: true, hl: HL.twist, cue: "race", br: true }], size: 160 },
      ],
      dust: { cue: "light" },
      sfx: [{ src: 'card-swipe', when: { cue: "race", offset: -3 }, volume: 0.2 }] },
    // beat: son
    { id: 'son', framed: true,
      shots: [
        { src: I('original-premium'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-packshot'), when: { cue: "lighter", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The father:", cue: "father" }, { t: "2004.", big: true, hl: HL.num, cue: "two", br: true }], size: 160 },
        { segs: [{ t: "The son:", cue: "son" }, { t: "lighter.", big: true, hl: HL.citrus, cue: "lighter", br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "lighter", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2024", when: { at: 6 }, perfumer: "Olivier Polge", perfumerAt: { cue: "Olivier" },
    notes: [
      { img: N("grapefruit"), label: "Grapefruit", when: { cue: "grapefruit" } },
      { img: N("musk"), label: "Musk", when: { cue: "musk" } },
    ],
    lines: [
      { segs: [{ t: "Bright grapefruit", big: true, hl: HL.citrus, cue: "bright" }, { t: "over bold musk.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: "x-the-dua-brand-his-aspiration-super-light-sport", name: "His Aspiration", house: "The Dua Brand", place: 3, when: { cue: "Dua" } },
      { id: "x-montagne-parfums-alcantara-supreme", name: "Alcantara Supreme", house: "Montagne", place: 2, when: { cue: "Montagne" } },
      { id: 127591, name: "Ares", house: "Velixir", place: 1, when: { cue: "Velixir" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Velixir" }, { t: "Ares.", big: true, hl: HL.twist, cue: "Ares", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-sup-like.jpg', dupes: 'screens/tw-sup-ui-like.png', scrollTo: 1481, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Ares, easily.", lines: ctaLines() },
})
