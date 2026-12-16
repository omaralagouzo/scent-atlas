// The most-copied series: YSL MYSLF L'Absolu (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-myslf-labsolu.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-myslf-labsolu/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [112207, 132362, 139182]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Fourteen" }, thisOne: { cue: 'this' }, lines: hookLines(14, "Fourteen", "ginger & orange blossom bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Myself" }, twins: { cue: "Fourteen" }, houses: { cue: "fourteen", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("MYSLF L'Absolu", "Myself", 14, "Fourteen", "from 14 houses.", HL.citrus) },
  peaks: [
    // beat: mirror
    { id: 'mirror', framed: true,
      shots: [
        { src: I('original-labsolu-100ml'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-silver-mirror-bottle'), when: { cue: "mirror", offset: -3 }, zoom: [1.2, 1.3] },
      ],
      lines: [
        { segs: [{ t: "Same tall", cue: "tall" }, { t: "bottle.", big: true, hl: HL.blue, cue: "bottle", br: true }], size: 160 },
        { segs: [{ t: "A dark silver", cue: "silver" }, { t: "mirror finish.", big: true, hl: HL.gold, cue: "mirror", br: true }], size: 150 },
      ],
      dust: { cue: "mirror" },
      sfx: [{ src: 'card-swipe', when: { cue: "mirror", offset: -3 }, volume: 0.2 }] },
    // beat: light
    { id: 'light', framed: true,
      shots: [
        { src: I('peak-ginger-ingredients'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('still-packshot-ingredients-800'), when: { cue: "sparkling", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Infused with", cue: "infuse" }, { t: "light.", big: true, hl: HL.gold, cue: "light", br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "sparkling", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2025", when: { at: 6 }, perfumer: "Andrier, Raynaud & Maisondieu", perfumerAt: { cue: "same" },
    notes: [
      { img: N("ginger"), label: "Ginger", when: { cue: "ginger" } },
      { img: N("orange-blossom"), label: "Orange blossom", when: { cue: "orange" } },
    ],
    lines: [
      { segs: [{ t: "Sparkling ginger", big: true, hl: HL.citrus, cue: "sparkling" }, { t: "over orange blossom.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 112207, name: "Nitro Elixir", house: "Dumont", place: 3, when: { cue: "Dumont" } },
      { id: 132362, name: "Modhesh Noble", house: "Zimaya", place: 2, when: { cue: "Zimaya" } },
      { id: 139182, name: "Conquer", house: "Mykonos", place: 1, when: { cue: "Mykonos" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Mykonos" }, { t: "Conquer.", big: true, hl: HL.twist, cue: "Conquer", br: true }], size: 160 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-msa-like.jpg', dupes: 'screens/tw-msa-ui-like.png', scrollTo: 1464, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Conquer, easily.", lines: ctaLines() },
})
