// The most-copied series: Kilian Angels' Share on the Rocks (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-angels-share-on-the-rocks.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-angels-share-on-the-rocks/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [140284, 120872, "x-riiffs-veloce"]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Thirteen" }, thisOne: { cue: 'this' }, lines: hookLines(13, "Thirteen", "cognac on ice bottle", HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Angels" }, twins: { cue: "Thirteen" }, houses: { cue: "thirteen", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("On the Rocks", "Angels", 13, "Thirteen", "from 13 houses.", HL.amber) },
  peaks: [
    // beat: ice
    { id: 'ice', framed: true,
      shots: [
        { src: I('asotr-ice-cubes-citrus'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('asotr-ice-tongs'), when: { cue: "bottled", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "They drank it", cue: "drank" }, { t: "neat.", big: true, hl: HL.amber, cue: "neat", br: true }], size: 170 },
        { segs: [{ t: "He drinks it", cue: "drinks" }, { t: "on ice.", big: true, hl: HL.blue, cue: "ice", br: true }], size: 170 },
      ],
      dust: { cue: "ice" },
      sfx: [{ src: 'card-swipe', when: { cue: "bottled", offset: -3 }, volume: 0.2 }] },
    // beat: frost
    { id: 'frost', framed: true,
      shots: [
        { src: I('asotr-bottle-white'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('asotr-frost-closeup'), when: { cue: "frosted", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The bottle:", cue: "bottle" }, { t: "frosted.", big: true, hl: HL.blue, cue: "frosted", br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "frosted", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2025", when: { at: 6 }, perfumer: "Benoist Lapouza", perfumerAt: { cue: "Benoist" },
    notes: [
      { img: N("cognac"), label: "Cognac", when: { cue: "cognac" } },
      { img: N("bitter-orange"), label: "Bitter orange", when: { cue: "bitter" } },
    ],
    lines: [
      { segs: [{ t: "Cognac", big: true, hl: HL.amber, cue: "cognac" }, { t: "over ice-cold orange.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 140284, name: "On the Rocks", house: "Bidaya", place: 3, when: { cue: "Bidaya" } },
      { id: 120872, name: "Obsidian", house: "French Avenue", place: 2, when: { cue: "French" } },
      { id: "x-riiffs-veloce", name: "Veloce", house: "Riiffs", place: 1, when: { cue: "Riiffs" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Riiffs" }, { t: "Veloce.", big: true, hl: HL.twist, cue: "Veloce", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-asr-like.jpg', dupes: 'screens/tw-asr-ui-like.png', scrollTo: 1654, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Veloce, easily.", lines: ctaLines() },
})
