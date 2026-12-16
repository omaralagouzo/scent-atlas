// The most-copied series: Creed Virgin Island Water (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-virgin-island-water.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-virgin-island-water/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [137661, 120605, 139839]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Twenty" }, thisOne: { cue: 'this' }, lines: hookLines(21, "Twenty", "lime & coconut bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Virgin" }, twins: { cue: "Twenty" }, houses: { cue: "nineteen" }, countries: { cue: "houses" },
    lines: revealLines("Virgin Island Water", "Virgin", 21, "Twenty", "from 19 houses.", HL.citrus) },
  peaks: [
    // beat: sail
    { id: 'sail', framed: true,
      shots: [
        { src: I('peak-drake-channel-chart-1848'), when: { at: 0 }, focus: ["45% 55%", "40% 58%"], zoom: [1.1, 1.3] },
        { src: I('creed-viw-coconut-lime'), when: { cue: "sea", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: "the Virgin Islands", when: { cue: "Virgin" } }],
      lines: [
        { segs: [{ t: "It began on a", cue: "began" }, { t: "boat.", big: true, hl: HL.blue, cue: "boat", br: true }], size: 170 },
        { segs: [{ t: "The sea air:", cue: "sea" }, { t: "lime & coconut.", big: true, hl: HL.citrus, cue: "lime", br: true }], size: 140 },
      ],
      dust: { cue: "boat" },
      sfx: [{ src: 'card-swipe', when: { cue: "sea", offset: -3 }, volume: 0.2 }] },
    // beat: flask
    { id: 'flask', framed: true,
      shots: [
        { src: I('creed-viw-bottle-2025'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('creed-viw-bottle-white'), when: { cue: "blue", offset: -3 }, focus: ["50% 60%", "50% 62%"], zoom: [1.4, 1.5] },
      ],
      lines: [
        { segs: [{ t: "Shaped like a", cue: "shaped" }, { t: "hip flask.", big: true, hl: HL.gold, cue: "hip", br: true }], size: 170 },
        { segs: [{ t: "Blue for the", cue: "blue" }, { t: "Caribbean sea.", big: true, hl: HL.blue, cue: "Caribbean", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "blue", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2007", when: { at: 6 }, perfumer: "Olivier & Erwin Creed", perfumerAt: { cue: "Olivier" },
    notes: [
      { img: N("lime"), label: "Lime", when: { cue: "lime" } },
      { img: N("coconut"), label: "Coconut", when: { cue: "coconut" } },
    ],
    lines: [
      { segs: [{ t: "Zesty lime", big: true, hl: HL.citrus, cue: "zesty" }, { t: "over creamy coconut.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 137661, name: "Ibiza", house: "Bujairami", place: 3, when: { cue: "Bujairami" } },
      { id: 120605, name: "Aquatica", house: "Rayhaan", place: 2, when: { cue: "Rayhaan" } },
      { id: 139839, name: "Imperium", house: "Mykonos", place: 1, when: { cue: "Mykonos" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Mykonos" }, { t: "Imperium.", big: true, hl: HL.twist, cue: "Imperium", br: true }], size: 160 },
      { segs: [{ t: "~$60 vs ~$490.", big: true, hl: HL.num, cue: "against" }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-viw-like.jpg', dupes: 'screens/tw-viw-ui-like.png', scrollTo: 1479, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Imperium, easily.", lines: ctaLines() },
})
