// The most-copied series: Amouage Decision (the Amouage run, 2026-12-14). Only out last year; the creative director's
// hike up Jebel Shams to the twisted junipers, Quentin Bisch's juniper berry and frankincense, the lightning-split trees
// that keep growing (the name), then the podium.
import data from '../../data/twins-decision.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-decision/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = ['x-iven-peace', 'x-maison-asrar-ameer', 'x-rayhaan-vantage']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eleven' }, thisOne: { cue: 'this' }, lines: [
    ...hookLines(11, 'Eleven', 'juniper bottle', HL.green),
    { segs: [{ t: 'Out only', cue: 'came' }, { t: 'last year.', big: true, hl: HL.num, cue: 'last', br: true }], size: 160 },
  ] },
  // beat: reveal
  reveal: { name: { cue: 'Decision' }, twins: { cue: 'Eleven' }, houses: { cue: 'eleven', nth: 2 }, countries: { cue: 'houses' },
    lines: revealLines('Decision', 'Decision', 11, 'Eleven', 'from 11 houses.', HL.green) },
  peaks: [
    // beat: summit
    { id: 'summit', framed: true,
      shots: [
        { src: I('amouage-jabal-shams-juniper-tree'), when: { at: 0 }, zoom: [1.0, 1.08] },
        { src: I('amouage-jabal-shams-juniper-tree'), when: { cue: 'twisted', offset: -3 }, focus: ['45% 40%', '45% 38%'], zoom: [1.45, 1.55] },
      ],
      pills: [{ text: 'Jebel Shams, Oman', when: { cue: 'Jebel' } }],
      lines: [
        { segs: [{ t: 'Up', cue: 'hiked' }, { t: "Oman's highest mountain.", big: true, hl: HL.green, cue: 'highest', br: true }], size: 110 },
        { segs: [{ t: 'Junipers twisted like', cue: 'twisted' }, { t: 'sculptures.', big: true, hl: HL.gold, cue: 'sculptures', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'twisted', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Jebel' }, volume: 0.22 }] },
    // beat: lightning
    { id: 'lightning', framed: true,
      shots: [
        { src: I('amouage-jabal-shams-juniper-film-still'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('amouage-decision-bottle-official'), when: { cue: 'named', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: 'Lightning', big: true, hl: HL.twist, cue: 'lightning' }, { t: 'splits them open.', cue: 'splits', br: true }], size: 160 },
        { segs: [{ t: 'So he named it', cue: 'named' }, { t: 'Decision.', big: true, hl: HL.green, cue: 'Decision', br: true }], size: 160 },
      ],
      dust: { cue: 'Decision' },
      sfx: [{ src: 'card-swipe', when: { cue: 'named', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2025', when: { at: 6 }, perfumer: 'Quentin Bisch', perfumerAt: { cue: 'Quentin' },
    notes: [
      { img: N('juniper'), label: 'Juniper', when: { cue: 'juniper' } },
      { img: N('incense'), label: 'Frankincense', when: { cue: 'frankincense' } },
    ],
    lines: [
      { segs: [{ t: 'Juniper berry', big: true, hl: HL.green, cue: 'juniper' }, { t: '& frankincense.', cue: 'frankincense', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-iven-peace', name: 'Peace', house: 'Iven', place: 3, when: { cue: 'Iven' } },
      { id: 'x-maison-asrar-ameer', name: 'Ameer', house: 'Maison Asrar', place: 2, when: { cue: 'Maison' } },
      { id: 'x-rayhaan-vantage', name: 'Vantage', house: 'Rayhaan', place: 1, when: { cue: 'Rayhaan' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Closest to', cue: 'closest' }, { t: 'the original.', big: true, hl: HL.twist, cue: 'original', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'Rayhaan' }, { t: '$40 vs ~$400.', big: true, hl: HL.num, cue: 'against', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-dec-like.jpg', dupes: 'screens/tw-dec-ui-like.png', scrollTo: 1459, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Vantage, easily.', lines: ctaLines() },
})
