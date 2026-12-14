// The most-copied series: Xerjoff Naxos (owner's request, 2026-12-14). The 1861 line (Italy's unification at 150),
// honey over tobacco leaf (2015), Sicily's own Naxos, then the countdown by ratings. Mead is counted but not shown (no
// bottle photo).
import data from '../../data/twins-naxos.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-naxos/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [98759, 115754, 120606]
// Nuancielo Mead stays in the counts (15) but has no bottle photo, so it is off every wall
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => t.id !== 71569) }
const TWINS = D.twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: D,
  script,
  home: [45.07, 7.69],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Fifteen' }, thisOne: { cue: 'this' }, lines: hookLines(15, 'Fifteen', 'honey & tobacco bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Naxos' }, twins: { cue: 'Fifteen' }, houses: { cue: 'fifteen', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Naxos', 'Naxos', 15, 'Fifteen', 'from 15 houses, in 5 countries.', HL.amber) },
  peaks: [
    // beat: italy
    { id: 'italy', framed: true,
      shots: [
        { src: I('xj-naxos-bottle-white'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('xj-naxos-cover-sicily-map'), when: { cue: 'eighteen', offset: -3 }, focus: ['52% 50%', '52% 48%'], zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'the 1861 line', when: { cue: 'eighteen' } }],
      lines: [
        { segs: [{ t: 'The', cue: 'eighteen' }, { t: '1861 line.', big: true, hl: HL.green, cue: 'line', br: true }], size: 170 },
        { segs: [{ t: 'Italy united:', cue: 'united' }, { t: '150 years.', big: true, hl: HL.num, cue: 'Italy', br: true }], size: 160 },
      ],
      dust: { cue: 'Italy' },
      sfx: [{ src: 'card-swipe', when: { cue: 'eighteen', offset: -3 }, volume: 0.2 }] },
    // beat: sicily
    { id: 'sicily', framed: true,
      shots: [
        { src: I('xj-naxos-cover-sicily-map'), when: { at: 0 }, focus: ['30% 70%', '28% 72%'], zoom: [1.3, 1.4] },
        { src: I('italia-giardini-naxos-destination'), when: { cue: 'oldest', offset: -3 }, focus: ['35% 50%', '38% 50%'], zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Giardini Naxos, Sicily', when: { cue: 'Giardini' } }],
      lines: [
        { segs: [{ t: 'A tribute to', cue: 'tribute' }, { t: 'Sicily.', big: true, hl: HL.citrus, cue: 'Sicily', br: true }], size: 170 },
        { segs: [{ t: "The island's", cue: 'oldest' }, { t: 'oldest Greek town.', big: true, hl: HL.blue, cue: 'oldest', br: true }], size: 130 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'oldest', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Giardini' }, volume: 0.22 }] },
  ],
  // beat: origin
  origin: { year: '2015', when: { at: 6 },
    notes: [
      { img: N('honey'), label: 'Honey', when: { cue: 'honey' } },
      { img: N('tobacco'), label: 'Tobacco leaf', when: { cue: 'tobacco' } },
    ],
    lines: [
      { segs: [{ t: 'Golden honey', big: true, hl: HL.amber, cue: 'honey' }, { t: 'over tobacco leaf.', cue: 'tobacco', br: true }], size: 160 },
      { segs: [{ t: 'Lifted by', cue: 'lifted' }, { t: 'lavender.', big: true, hl: HL.blue, cue: 'lavender', br: true }], size: 170 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 98759, name: 'Voux Elegante', house: 'Paris Corner', place: 3, when: { cue: 'Paris' } },
      { id: 115754, name: 'Ateeq', house: 'Nusuk', place: 2, when: { cue: 'Nusuk' } },
      { id: 120606, name: 'Italia', house: 'Rayhaan', place: 1, when: { cue: 'Rayhaan' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Most reached for,', cue: 'reach' }, { t: 'by ratings.', big: true, hl: HL.num, cue: 'ratings', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'Rayhaan' }, { t: 'Italia.', big: true, hl: HL.twist, cue: 'Italia', br: true }], size: 170 },
      { segs: [{ t: '~$40 vs ~$220.', big: true, hl: HL.num, cue: 'against' }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-nax-like.jpg', dupes: 'screens/tw-nax-ui-like.png', scrollTo: 1464, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Italia, easily.', lines: ctaLines() },
})
