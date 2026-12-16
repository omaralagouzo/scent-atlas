// The most-copied series: Sospiro Vibrato (owner's top-3 batch, 2026-12-16). Countdown: the owner's top 3, closest to the original.
import data from '../../data/twins-vibrato.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-vibrato/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [132156, 134749, 132431]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !HIDDEN.includes(id))

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [45.07, 7.69],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: "Twenty" }, thisOne: { cue: 'this' }, lines: hookLines(25, "Twenty", "grapefruit & ginger bottle", HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: "Vibrato" }, twins: { cue: "Twenty" }, houses: { cue: "twenty", nth: 2 }, countries: { cue: "houses" },
    lines: revealLines("Vibrato", "Vibrato", 25, "Twenty", "from 21 houses.", HL.citrus) },
  peaks: [
    // beat: sigh
    { id: 'sigh', framed: true,
      shots: [
        { src: I('sp-vibrato-2'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('sp-sheet-music-bottle'), when: { cue: "music", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Sospiro:", cue: "Italian" }, { t: "a sigh.", big: true, hl: HL.blue, cue: "sigh", br: true }], size: 170 },
        { segs: [{ t: "Every name from", cue: "every" }, { t: "music.", big: true, hl: HL.gold, cue: "music", br: true }], size: 150 },
      ],
      dust: { cue: "sigh" },
      sfx: [{ src: 'card-swipe', when: { cue: "music", offset: -3 }, volume: 0.2 }] },
    // beat: hit
    { id: 'hit', framed: true,
      shots: [
        { src: I('sp-christian-provenzano'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('sp-vibrato-citrus-ginger-still'), when: { cue: "calls", offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "Over", cue: "more" }, { t: "fifty years.", big: true, hl: HL.num, cue: "fifty", br: true }], size: 160 },
        { segs: [{ t: "Sospiro calls it", cue: "calls" }, { t: "its viral hit.", big: true, hl: HL.twist, cue: "viral", br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: "calls", offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: "2022", when: { at: 6 }, perfumer: "Christian Provenzano", perfumerAt: { cue: "Christian" },
    notes: [
      { img: N("grapefruit"), label: "Grapefruit", when: { cue: "grapefruit" } },
      { img: N("ginger"), label: "Ginger", when: { cue: "ginger" } },
    ],
    lines: [
      { segs: [{ t: "Sparkling grapefruit", big: true, hl: HL.citrus, cue: "sparkling" }, { t: "over spicy ginger.", cue: "over", br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 132156, name: "Vibration", house: "Bujairami", place: 3, when: { cue: "Bujairami" } },
      { id: 134749, name: "Hawas Highness", house: "Rasasi", place: 2, when: { cue: "Rasasi" } },
      { id: 132431, name: "Regent", house: "Maison Asrar", place: 1, when: { cue: "Maison" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Maison" }, { t: "Regent.", big: true, hl: HL.twist, cue: "Regent", br: true }], size: 160 },
      { segs: [{ t: "~$45 vs ~$325.", big: true, hl: HL.num, cue: "against" }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-vib-like.jpg', dupes: 'screens/tw-vib-ui-like.png', scrollTo: 1543, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Regent, easily.", lines: ctaLines() },
})
