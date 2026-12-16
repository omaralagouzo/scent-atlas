// The most-copied series: Maison Crivelli Oud Maracujá (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-oud-maracuja.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-oud-maracuja/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [94714, 122804, 103447]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Twenty" }, thisOne: { cue: 'this' }, lines: hookLines(21, "Twenty", "passion fruit & oud bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Oud" }, twins: { cue: "Twenty" }, houses: { cue: "twenty", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("Oud Maracujá", "Oud", 21, "Twenty", "from 21 houses.", HL.citrus) },
  peaks: [
    // beat: twist
    { id: 'twist', framed: true,
      shots: [
        { src: I('om-oud-wood-macro'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('om-oud-burning-in-passion-fruit'), when: { cue: "remembered", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "An oud", cue: "founder" }, { t: "with a twist.", big: true, hl: HL.twist, cue: "twist", br: true }], size: 170 },
        { segs: [{ t: "Maracuja:", cue: "Portuguese" }, { t: "passion fruit.", big: true, hl: HL.citrus, cue: "passion", nth: 2, br: true }], size: 150 },
      ],
      dust: { cue: "twist" },
      sfx: [{ src: 'card-swipe', when: { cue: "remembered", offset: -3 }, volume: 0.2 }] },
    // beat: award
    { id: 'award', framed: true,
      shots: [
        { src: I('om-bottle-plinth'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('om-bottle-glow-smoke'), when: { cue: "best", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "Maison Crivelli says", when: { cue: "says" } }],
      lines: [
        { segs: [{ t: "Voted", cue: "voted" }, { t: "best niche.", big: true, hl: HL.gold, cue: "best", br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "best", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2023", when: { at: 6 }, perfumer: "Jordi Fernández", perfumerAt: { cue: "Jordi" },
    notes: [
      { img: N("passion-fruit"), label: "Passion fruit", when: { cue: "passion" } },
      { img: N("oud"), label: "Oud", when: { cue: "oud" } },
    ],
    lines: [
      { segs: [{ t: "Juicy passion fruit", big: true, hl: HL.citrus, cue: "juicy" }, { t: "against smoky oud.", cue: "against", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 94714, name: "Azzure Aoud", house: "French Avenue", place: 3, when: { cue: "French" } },
      { id: 122804, name: "Fursan Brown", house: "Khadlaj", place: 2, when: { cue: "Khadlaj" } },
      { id: 103447, name: "Exotic Oud", house: "Gulf Orchid", place: 1, when: { cue: "Gulf" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Gulf" }, { t: "Exotic Oud.", big: true, hl: HL.twist, cue: "Exotic", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-oum-like.jpg', dupes: 'screens/tw-oum-ui-like.png', scrollTo: 1543, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Exotic Oud, easily.", lines: ctaLines() },
})
