// The most-copied series: Nishane Hacivat (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-hacivat.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-hacivat/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [68271, 100547, 139841]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [41.01, 28.98],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Twenty" }, thisOne: { cue: 'this' }, lines: hookLines(26, "Twenty", "pineapple & moss bottle", HL.green) },
  // beat: reveal
  reveal: { name: { cue: "Hacivat" }, twins: { cue: "Twenty" }, houses: { cue: "twenty", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("Hacivat", "Hacivat", 26, "Twenty", "from 22 houses.", HL.green) },
  peaks: [
    // beat: puppet
    { id: 'puppet', framed: true,
      shots: [
        { src: I('kh-shadow-screen-performance'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('kh-puppets-karagoz-hacivat'), when: { cue: "painted", offset: -3 }, focus: ["72% 50%", "74% 48%"], zoom: [1.2, 1.3] },
      ],
      lines: [
        { segs: [{ t: "Named after a", cue: "named" }, { t: "shadow puppet.", big: true, hl: HL.amber, cue: "shadow", br: true }], size: 160 },
        { segs: [{ t: "Lit behind", cue: "lit" }, { t: "a screen.", big: true, hl: HL.gold, cue: "screen", br: true }], size: 160 },
      ],
      dust: { cue: "shadow" },
      sfx: [{ src: 'card-swipe', when: { cue: "painted", offset: -3 }, volume: 0.2 }] },
    // beat: mark
    { id: 'mark', framed: true,
      shots: [
        { src: I('ni-hacivat-bark-wide'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('ni-hacivat-bottle'), when: { cue: "Istanbul", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Nishane:", cue: "means" }, { t: "a mark.", big: true, hl: HL.twist, cue: "mark", br: true }], size: 170 },
        { segs: [{ t: "Istanbul's first", cue: "Istanbul" }, { t: "niche house.", big: true, hl: HL.gold, cue: "niche", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "Istanbul", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2017", when: { at: 6 }, perfumer: "Jorge Lee", perfumerAt: { cue: "Jorge" },
    notes: [
      { img: N("pineapple"), label: "Pineapple", when: { cue: "pineapple" } },
      { img: N("oakmoss"), label: "Oakmoss", when: { cue: "oakmoss" } },
    ],
    lines: [
      { segs: [{ t: "Juicy pineapple", big: true, hl: HL.citrus, cue: "juicy" }, { t: "over dry oakmoss.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 68271, name: "Supremacy Not Only Intense", house: "Afnan", place: 3, when: { cue: "Afnan" } },
      { id: 100547, name: "Cullinan Diamond Iris", house: "Ibraheem Al Qurashi", place: 2, when: { cue: "Ibraheem" } },
      { id: 139841, name: "Inferno", house: "Mykonos", place: 1, when: { cue: "Mykonos" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Mykonos" }, { t: "Inferno.", big: true, hl: HL.twist, cue: "Inferno", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-hac-like.jpg', dupes: 'screens/tw-hac-ui-like.png', scrollTo: 1449, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Inferno, easily.", lines: ctaLines() },
})
