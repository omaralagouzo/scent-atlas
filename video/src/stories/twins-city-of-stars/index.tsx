// The most-copied series: Louis Vuitton City of Stars (the LV line, 2026-12-14). One night out in LA ("the sensuality of
// the night"), five citruses led by blood orange, Alex Israel's box ("a city made of stars"), the launch on the roof of
// Hollywood's movie museum, then the twins people reach for on a podium (the other 9 tiny above it). Velixir's twin is
// "Velixir's version", its plaque and its app card blurred (playbook rule 2). Template in ../twins; sources in script.ts.
import data from '../../data/twins-city-of-stars.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-city-of-stars/${f}.mp4`
const I = (f: string) => `img/twins-city-of-stars/${f}.jpg`
const PODIUM: (number | string)[] = [124584, 'x-velixir-cos', 'x-volare-golden-hour']

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twelve' }, thisOne: { cue: 'this' }, lines: hookLines(12, 'Twelve', 'sunset bottle', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'City' }, twins: { cue: 'Twelve' }, houses: { cue: 'eleven' }, countries: { cue: 'five' },
    lines: revealLines('City of Stars', 'City', 12, 'Twelve', 'from 11 houses, in 5+ countries.', HL.twist) },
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
      { id: 'x-volare-golden-hour', name: 'Golden Hour', house: 'Volare', place: 3, when: { cue: 'Volare' } },
      { id: 'x-velixir-cos', name: "Velixir's version", house: 'Velixir', place: 2, when: { cue: 'Velixir' } },
      { id: 124584, name: 'Houdini', house: 'Bujairami', place: 1, when: { cue: 'Bujairami' } },
    ],
    rest: { ids: (data as TwinsData).twin_list.map((t) => t.id).filter((id) => !PODIUM.includes(id)), when: { cue: 'which', offset: 6 }, h: 70, gap: 20 },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'closest', br: true }], size: 150 },
      { segs: [{ t: 'Number one: a review past', cue: 'review' }, { t: '160K views.', big: true, hl: HL.num, cue: 'hundred', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-cos-like.jpg', dupes: 'screens/tw-cos-ui-like.png', scrollTo: 1517, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Houdini, easily.', lines: ctaLines() },
})
