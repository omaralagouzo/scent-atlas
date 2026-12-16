// The most-copied series: Louis Vuitton Rose des Vents (the LV line, 2026-12-14). One of LV's seven first perfumes in
// 70 years (the 2016 lineup), May rose caught with cold CO2 ("Petrus in a microwave"), then the twin that translated
// the name (Rose des Vents and Dua's Compass Rose side by side), then the twins people reach for on a podium (the other 6
// tiny above it). Maison des Parfums' twin has a myth word in its name: "version", label blurred, off the podium.
import data from '../../data/twins-rose-des-vents.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-rose-des-vents/${f}.jpg`
const PODIUM: (number | string)[] = [110767, 117628, 113717]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'pale pink bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'Rose' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('Rose des Vents', 'Rose', 9, 'Nine', 'from 9 houses, in 4+ countries.', HL.twist) },
  peaks: [
    // beat: first
    { id: 'first', framed: true,
      shots: [
        { src: I('lineup'), when: { at: 0 }, contain: true, fill: '#fff', zoom: [1.0, 1.03] },
        { src: I('lineup'), when: { cue: 'first', offset: -6 }, focus: ['8% 55%', '9% 55%'], zoom: [1.3, 1.4] },
      ],
      pills: [{ text: '7 perfumes, September 2016', when: { cue: 'seven' } }, { text: "LV's first in ~70 years", when: { cue: 'seventy' } }],
      lines: [
        { segs: [{ t: 'One of', cue: 'one' }, { t: 'seven, in 2016:', big: true, hl: HL.num, cue: 'seven', br: true }], size: 150 },
        { segs: [{ t: 'their first in', cue: 'first' }, { t: '70 years.', big: true, hl: HL.twist, cue: 'seventy', br: true }], size: 170 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'seven' }, volume: 0.24 }, { src: 'card-swipe', when: { cue: 'first', offset: -6 }, volume: 0.2 }] },
    // beat: compass
    { id: 'compass',
      bottles: [
        { id: 40495, x: 330, h: 430, when: { at: 2 }, label: 'Rose des Vents' },
        { id: 117628, x: 750, h: 430, when: { cue: 'Dua' }, label: 'Compass Rose · Dua' },
      ],
      lines: [
        { segs: [{ t: 'Its name:', cue: 'name' }, { t: 'compass rose.', big: true, hl: HL.rose, cue: 'compass', br: true }], size: 160 },
        { segs: [{ t: "Dua's twin:", cue: 'Dua' }, { t: 'Compass Rose.', big: true, hl: HL.twist, cue: 'compass', nth: 2, br: true }], size: 160 },
      ],
      dust: { cue: 'compass', nth: 2 },
      sfx: [{ src: 'glass-set-down', when: { at: 8 }, volume: 0.3 }, { src: 'glass-set-down', when: { cue: 'Dua', offset: 6 }, volume: 0.35 }] },
  ],
  // beat: origin
  origin: { year: '2016', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/rose.jpg', label: 'May rose', when: { cue: 'May' } }],
    lines: [
      { segs: [{ t: "Grasse's May rose,", cue: 'May' }, { t: 'cold CO2.', big: true, hl: HL.rose, cue: 'cold', br: true }], size: 170 },
      { segs: [{ t: 'Heat would be like', cue: 'Heating' }, { t: 'Petrus in a microwave.', big: true, hl: HL.twist, cue: 'Petrus', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 113717, name: "Champ de Rose", house: 'Fragrance World', place: 3, when: { cue: "Fragrance" } },
      { id: 117628, name: "Compass Rose", house: 'Dua', place: 2, when: { cue: "Dua" } },
      { id: 110767, name: "Rose of Dreams", house: 'Zimaya', place: 1, when: { cue: "Zimaya" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 74, gap: 20 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Zimaya" }, { t: "Rose of Dreams.", big: true, hl: HL.twist, cue: "Rose", nth: 3, br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-rdv-like.jpg', dupes: 'screens/tw-rdv-ui-like.png', scrollTo: 1502, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Rose of Dreams, easily.', lines: ctaLines() },
})
