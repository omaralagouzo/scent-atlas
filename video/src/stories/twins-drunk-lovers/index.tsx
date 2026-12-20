// The most-copied series: BORNTOSTANDOUT Drunk Lovers (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original. v3 (owner, 2026-12-20): the twins people reach for most: 1 Mahd Al Dhahab Extrait, 2 Mahd Al Dhahab, 3 Wing Man; the Drunk Lovers cut-out re-made from the brand photo (whole bottle).
import data from '../../data/twins-drunk-lovers.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-drunk-lovers/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [139788, 107083, "x-arabiyat-prestige-mahd-al-dhahab-extrait"]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [37.57, 126.98],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Thirteen" }, thisOne: { cue: 'this' }, lines: hookLines(13, "Thirteen", "brandy & berries bottle", HL.rose) },
  // beat: reveal
  reveal: { name: { cue: "Drunk" }, twins: { cue: "Thirteen" }, houses: { cue: "twelve" }, countries: { cue: "houses" },
    lines: revealLines("Drunk Lovers", "Drunk", 13, "Thirteen", "from 12 houses.", HL.rose) },
  peaks: [
    // beat: korea
    { id: 'korea', framed: true,
      shots: [
        { src: I('dl-official-100ml-red'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('dl-official-solo-purple'), when: { cue: "reportedly", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "From a", cue: "comes" }, { t: "Korean brand.", big: true, hl: HL.rose, cue: "Korean", br: true }], size: 160 },
        { segs: [{ t: "Reportedly its", cue: "reportedly" }, { t: "US best seller.", big: true, hl: HL.gold, cue: "best", br: true }], size: 150 },
      ],
      dust: { cue: "Korean" },
      sfx: [{ src: 'card-swipe', when: { cue: "reportedly", offset: -3 }, volume: 0.2 }] },
    // beat: layton
    { id: 'layton', framed: true,
      shots: [
        { src: I('hamid-merati-kashani-lab'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('pdm-layton-bottle'), when: { cue: "Layton", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The same perfumer", cue: "perfumer" }, { t: "made Layton.", big: true, hl: HL.blue, cue: "Layton", br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "Layton", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2023", when: { at: 6 }, perfumer: "Hamid Merati-Kashani", perfumerAt: { cue: "Hamid" },
    notes: [
      { img: N("cognac"), label: "Brandy", when: { cue: "brandy" } },
      { img: N("red-berries"), label: "Red berries", when: { cue: "berries" } },
    ],
    lines: [
      { segs: [{ t: "Brandy & red berries", big: true, hl: HL.rose, cue: "brandy" }, { t: "over warm amber.", cue: "amber", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 139788, name: "Wing Man", house: "Steffi", place: 3, when: { cue: "Steffi" } },
      { id: 107083, name: "Mahd Al Dhahab", house: "Arabiyat Prestige", place: 2, when: { cue: "Arabiyat" } },
      { id: "x-arabiyat-prestige-mahd-al-dhahab-extrait", name: "Mahd Al Dhahab Extrait", house: "Arabiyat Prestige", place: 1, when: { cue: "Arabiyat", nth: 2 } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Arabiyat", nth: 2 }, { t: "Mahd Al Dhahab Extrait.", big: true, hl: HL.twist, cue: "Extrait", br: true }], size: 130 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-drl-like.jpg', dupes: 'screens/tw-drl-ui-like.png', scrollTo: 1701, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Mahd Al Dhahab Extrait, easily.", lines: ctaLines() },
})
