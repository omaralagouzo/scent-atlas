// The most-copied series: Penhaligon's Halfeti (owner's request, 2026-12-14). Named after a Turkish town whose roses look
// black, Christian Provenzano's dark rose over oud (2015), the town half under water, then the countdown by ratings.
import data from '../../data/twins-halfeti.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-halfeti/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [113932, 112886, 78382]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [51.51, -0.13],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eight' }, thisOne: { cue: 'this' }, lines: hookLines(8, 'Eight', 'dark rose bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'Halfeti' }, twins: { cue: 'Eight' }, houses: { cue: 'eight', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('Halfeti', 'Halfeti', 8, 'Eight', 'from 8 houses, in 4 countries.', HL.rose) },
  peaks: [
    // beat: rose
    { id: 'rose', framed: true,
      shots: [
        { src: I('pen-rose-hero'), when: { at: 0 }, focus: ['62% 50%', '64% 50%'], zoom: [1.0, 1.06] },
        { src: I('black-roses-hand-dailysabah'), when: { cue: 'roses', offset: -3 }, zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Halfeti, Turkey', when: { cue: 'Turkey' } }],
      lines: [
        { segs: [{ t: 'Named after', cue: 'named' }, { t: 'a town in Turkey.', big: true, hl: HL.amber, cue: 'Turkey', br: true }], size: 140 },
        { segs: [{ t: 'Its roses', cue: 'roses' }, { t: 'look black.', big: true, hl: HL.twist, cue: 'black', br: true }], size: 170 },
      ],
      dust: { cue: 'black' },
      sfx: [{ src: 'card-swipe', when: { cue: 'roses', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Turkey' }, volume: 0.22 }] },
    // beat: town
    { id: 'town', framed: true,
      shots: [
        { src: I('halfeti-town-river-cnn-getty'), when: { at: 0 }, focus: ['50% 50%', '55% 50%'], zoom: [1.0, 1.06] },
        { src: I('halfeti-town-river-cnn-getty'), when: { cue: 'boats', offset: -3 }, focus: ['40% 70%', '42% 70%'], zoom: [1.5, 1.6] },
      ],
      pills: [{ text: 'old Halfeti', when: { cue: 'dam' } }],
      lines: [
        { segs: [{ t: 'That town is', cue: 'town' }, { t: 'half under water.', big: true, hl: HL.blue, cue: 'half', br: true }], size: 150 },
        { segs: [{ t: 'Today,', cue: 'today' }, { t: 'boats glide past.', big: true, hl: HL.blue, cue: 'boats', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'boats', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2015', when: { at: 6 }, perfumer: 'Christian Provenzano', perfumerAt: { cue: 'Christian' },
    notes: [
      { img: N('rose'), label: 'Rose', when: { cue: 'rose' } },
      { img: N('oud'), label: 'Oud', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'A dark rose', big: true, hl: HL.rose, cue: 'dark' }, { t: 'over oud.', cue: 'oud', br: true }], size: 170 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 113932, name: 'Warm Leather', house: 'Paris Corner', place: 3, when: { cue: 'Paris' } },
      { id: 112886, name: 'Tiger', house: 'Rayhaan', place: 2, when: { cue: 'Rayhaan' } },
      { id: 78382, name: 'Mohra', house: 'Lattafa', place: 1, when: { cue: 'Lattafa' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Most reached for,', cue: 'reach' }, { t: 'by ratings.', big: true, hl: HL.num, cue: 'ratings', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'Lattafa' }, { t: 'Mohra.', big: true, hl: HL.twist, cue: 'Mohra', br: true }], size: 170 },
      { segs: [{ t: '~$30 vs ~$300.', big: true, hl: HL.num, cue: 'against' }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-hal-like.jpg', dupes: 'screens/tw-hal-ui-like.png', scrollTo: 1637, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Mohra, easily.', lines: ctaLines() },
})
