// The most-copied series: Louis Vuitton City of Stars (the LV line, 2026-12-14). One night out in LA ("the sensuality of
// the night"), five citruses led by blood orange, Alex Israel's box ("a city made of stars"), the launch on the roof of
// Hollywood's movie museum, then the twins people reach for on a podium (the other 9 tiny above it). v2 (2026-12-16): 29 twins, the
// owner's top 3 (Asteria, Onyx Galaxy, Houdini), Velixir's twin said by product name (owner). Template in ../twins; sources in script.ts.
import data from '../../data/twins-city-of-stars.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-city-of-stars/${f}.mp4`
const I = (f: string) => `img/twins-city-of-stars/${f}.jpg`
const PODIUM: (number | string)[] = [127608, 'x-khadlaj-perfumes-onyx-galaxy', 124584]
const HIDDEN: (number | string)[] = (data as unknown as TwinsData).hidden ?? []

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(29, 'Twenty', 'sunset bottle', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'City' }, twins: { cue: 'Twenty' }, houses: { cue: 'twenty', nth: 2 }, countries: { cue: 'seven', nth: 2 },
    lines: revealLines('City of Stars', 'City', 29, 'Twenty', 'from 27 houses, in 7 countries.', HL.twist) },
  peaks: [
    // beat: night
    { id: 'night', framed: true,
      shots: [
        { src: C('boulevard'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.1] },
        { src: C('hills'), when: { cue: 'perfumer', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'one night out in Los Angeles', when: { cue: 'night' } }, { text: '"the sensuality of the night"', when: { cue: 'sensuality' } }],
      lines: [
        { segs: [{ t: 'One night out in', cue: 'night' }, { t: 'Los Angeles.', big: true, hl: HL.gold, cue: 'Los', br: true }], size: 150 },
        { segs: [{ t: 'A cologne with', cue: 'cologne' }, { t: 'the sensuality of the night.', big: true, hl: HL.twist, cue: 'sensuality', br: true }], size: 110 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Los' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'perfumer', offset: -3 }, volume: 0.2 }] },
    // beat: stars
    { id: 'stars', framed: true,
      shots: [
        { src: I('painting'), when: { at: 0 }, focus: ['50% 50%', '52% 50%'], zoom: [1.02, 1.1] },
        { src: C('carpet'), when: { cue: 'city', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'the box, painted by Alex Israel', when: { cue: 'painted' } }, { text: '"its people are stars"', when: { cue: 'people' } }],
      lines: [
        { segs: [{ t: 'Its box, by', cue: 'Alex' }, { t: 'Alex Israel.', big: true, hl: HL.gold, cue: 'Israel', br: true }], size: 150 },
        { segs: [{ t: 'A city made of', cue: 'city' }, { t: 'stars.', big: true, hl: HL.twist, cue: 'stars', br: true }], size: 170 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Israel' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'city', offset: -3 }, volume: 0.2 }] },
    // beat: launch
    { id: 'launch', framed: true,
      shots: [
        { src: I('rooftop'), when: { at: 0 }, focus: ['70% 55%', '72% 55%'], zoom: [1.0, 1.08] },
        { src: C('marquee'), when: { cue: 'movie', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'the Academy Museum, Los Angeles', when: { cue: 'museum' } }],
      lines: [
        { segs: [{ t: 'Unveiled on the roof of', cue: 'unveiled' }, { t: "Hollywood's movie museum.", big: true, hl: HL.twist, cue: 'Hollywood', br: true }], size: 110 },
      ],
      dust: { cue: 'museum' },
      sfx: [{ src: 'pop', when: { cue: 'Hollywood' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'movie', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2022', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'citruses' } }, { img: I('bloodorange'), label: 'Blood orange', when: { cue: 'blood' } }],
    lines: [
      { segs: [{ t: 'Five citruses,', big: true, hl: HL.gold, cue: 'five' }, { t: 'from three countries.', cue: 'three', br: true }], size: 140 },
      { segs: [{ t: 'Led by', cue: 'led' }, { t: 'blood orange.', big: true, hl: HL.twist, cue: 'blood', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 124584, name: "Houdini", house: 'Bujairami', place: 3, when: { cue: "Bujairami" } },
      { id: 'x-khadlaj-perfumes-onyx-galaxy', name: "Onyx Galaxy", house: 'Khadlaj', place: 2, when: { cue: "Khadlaj" } },
      { id: 127608, name: "Asteria", house: 'Velixir', place: 1, when: { cue: "Velixir" } },
    ],
    rest: { ids: (data as unknown as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id) && !HIDDEN.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "Closest to", cue: "closest" }, { t: "the original.", big: true, hl: HL.twist, cue: "original", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Velixir" }, { t: "Asteria.", big: true, hl: HL.twist, cue: "Asteria", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-cos-like.jpg', dupes: 'screens/tw-cos-ui-like.png', scrollTo: 1517, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Asteria, easily.', lines: ctaLines() },
})
