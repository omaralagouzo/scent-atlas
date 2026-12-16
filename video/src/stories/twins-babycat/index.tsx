// The most-copied series: YSL Babycat (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-babycat.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-babycat/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [95174, "x-bujairami-loose-ends-extrait", 99060]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Nineteen" }, thisOne: { cue: 'this' }, lines: hookLines(19, "Nineteen", "vanilla & leather bottle", HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Babycat" }, twins: { cue: "Nineteen" }, houses: { cue: "sixteen" }, countries: { cue: "houses" },
    lines: revealLines("Babycat", "Babycat", 19, "Nineteen", "from 16 houses.", HL.amber) },
  peaks: [
    // beat: leopard
    { id: 'leopard', framed: true,
      shots: [
        { src: I('vam-ysl-leopard-dress-1986-2020MN0678'), when: { at: 0 }, zoom: [1.0, 1.08] },
        { src: I('vam-ysl-leopard-dress-1986-2020MN0679'), when: { cue: "silk", offset: -3 }, focus: ["50% 35%", "50% 30%"], zoom: [1.3, 1.4] },
      ],
      lines: [
        { segs: [{ t: "Named after the", cue: "named" }, { t: "leopard print.", big: true, hl: HL.amber, cue: "leopard", br: true }], size: 160 },
        { segs: [{ t: "The house says:", cue: "house" }, { t: "a silk dress.", big: true, hl: HL.twist, cue: "silk", br: true }], size: 150 },
      ],
      dust: { cue: "leopard" },
      sfx: [{ src: 'card-swipe', when: { cue: "silk", offset: -3 }, volume: 0.2 }] },
    // beat: leather
    { id: 'leather', framed: true,
      shots: [
        { src: I('ysl-babycat-vanilla-pods'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('ysl-babycat-label-closeup'), when: { cue: "infusion", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "The leather", cue: "leather" }, { t: "inside vanilla.", big: true, hl: HL.twist, cue: "inside", br: true }], size: 160 },
        { segs: [{ t: "A raw vanilla", cue: "raw" }, { t: "infusion.", big: true, hl: HL.amber, cue: "infusion", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "infusion", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2022", when: { at: 6 }, perfumer: "Dominique Ropion", perfumerAt: { cue: "Dominique" },
    notes: [
      { img: N("vanilla"), label: "Vanilla", when: { cue: "vanilla" } },
      { img: N("leather"), label: "Leather", when: { cue: "leather" } },
    ],
    lines: [
      { segs: [{ t: "Raw Bourbon vanilla", big: true, hl: HL.amber, cue: "raw" }, { t: "with a leather edge.", cue: "leather", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 95174, name: "Fierte", house: "French Avenue", place: 3, when: { cue: "French" } },
      { id: "x-bujairami-loose-ends-extrait", name: "Loose Ends", house: "Bujairami", place: 2, when: { cue: "Bujairami" } },
      { id: 99060, name: "Rifaaqat", house: "Paris Corner", place: 1, when: { cue: "Paris" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Paris" }, { t: "Rifaaqat.", big: true, hl: HL.twist, cue: "Rifaaqat", br: true }], size: 160 },
      { segs: [{ t: "~$25 vs ~$240.", big: true, hl: HL.num, cue: "against" }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-bcat-like.jpg', dupes: 'screens/tw-bcat-ui-like.png', scrollTo: 1479, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Rifaaqat, easily.", lines: ctaLines() },
})
