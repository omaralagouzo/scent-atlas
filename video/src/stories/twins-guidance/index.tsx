// The most-copied series: Amouage Guidance (the Amouage run, 2026-12-14). The blind-judged Paris award, Quentin Bisch's
// pear and hazelnut over the house's rose and frankincense, Amouage's quarter-of-all-bottles claim, then the podium.
import data from '../../data/twins-guidance.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-guidance/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [95905, 115489, 98764]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Thirteen' }, thisOne: { cue: 'this' }, lines: hookLines(13, 'Thirteen', 'pear & hazelnut bottle', HL.green) },
  // beat: reveal
  reveal: { name: { cue: 'Guidance' }, twins: { cue: 'Thirteen' }, houses: { cue: 'twelve' }, countries: { cue: 'five' },
    lines: revealLines('Guidance', 'Guidance', 13, 'Thirteen', 'from 12 houses, in 5 countries.', HL.gold) },
  peaks: [
    // beat: blind
    { id: 'blind', framed: true,
      shots: [
        { src: I('amouage-guidance-campaign-pink-sculpture'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('amouage-guidance-fff-winner-visual'), when: { cue: 'named', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Paris · 2024', when: { cue: 'twenty' } }],
      lines: [
        { segs: [{ t: 'Smelled', cue: 'smelled' }, { t: 'blind.', big: true, hl: HL.twist, cue: 'blind', br: true }], size: 170 },
        { segs: [{ t: 'Named the', cue: 'named' }, { t: 'best niche perfume.', big: true, hl: HL.gold, cue: 'best', br: true }], size: 120 },
      ],
      dust: { cue: 'best' },
      sfx: [{ src: 'card-swipe', when: { cue: 'named', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'twenty' }, volume: 0.22 }] },
    // beat: quarter
    { id: 'quarter', framed: true,
      shots: [
        { src: I('amouage-guidance-collection-body-line'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('amouage-guidance-bottle-official'), when: { cue: 'quarter', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'their claim', when: { cue: 'says' } }],
      lines: [
        { segs: [{ t: 'Amouage says:', cue: 'says' }, { t: '1 in 4 bottles.', big: true, hl: HL.num, cue: 'quarter', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'quarter', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2023', when: { at: 6 }, perfumer: 'Quentin Bisch', perfumerAt: { cue: 'Quentin' },
    notes: [
      { img: N('pear'), label: 'Pear', when: { cue: 'pear' } },
      { img: N('rose'), label: 'Rose', when: { cue: 'rose' } },
    ],
    lines: [
      { segs: [{ t: 'Pear & hazelnut', big: true, hl: HL.green, cue: 'pear' }, { t: "over Amouage's rose.", cue: 'over', br: true }], size: 130 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 95905, name: "Stellar Amber", house: 'Zara', place: 3, when: { cue: "Zara" } },
      { id: 115489, name: "Decadent Dream", house: 'Maison Alhambra', place: 2, when: { cue: "Maison" } },
      { id: 98764, name: "Bayn Al Asrar", house: 'Paris Corner', place: 1, when: { cue: "Pari" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Pari" }, { t: "Bayn Al Asrar.", big: true, hl: HL.twist, cue: "Bayn", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-gui-like.jpg', dupes: 'screens/tw-gui-ui-like.png', scrollTo: 1538, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Bayn Al Asrar, easily.', lines: ctaLines() },
})
