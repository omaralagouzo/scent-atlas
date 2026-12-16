// The most-copied series: Louis Vuitton California Dream (the LV line, 2026-12-14). LV's own road-trip film (the bottle
// on a car hood through LA at sunset), Cavallier's Malibu sunset (mandarin, pear), Alex Israel's sunset box (the first
// time LV brought its artists into perfume), then the twins people reach for on a podium (the other 25 tiny above it).
// Velixir's twin has a myth name: "Velixir's version", label blurred; Dua's second twin (a myth name) is left out.
import data from '../../data/twins-california-dream.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-california-dream/${f}.jpg`
const C = (f: string) => `clips/twins-california-dream/${f}.mp4`
const PODIUM: (number | string)[] = [127601, 'x-volare-moroccan-dream', 'x-bujairami-ocean-eyes']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(28, 'Twenty', 'pink bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'California' }, twins: { cue: 'Twenty' }, houses: { cue: 'twenty', nth: 2 }, countries: { cue: 'eight', nth: 3 },
    lines: revealLines('California Dream', 'California', 28, 'Twenty', 'from 28 houses, in 8 countries.', HL.rose) },
  peaks: [
    // beat: drive
    { id: 'drive', framed: true,
      shots: [
        { src: C('drive'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.0, 1.05] },
        { src: C('hood'), when: { cue: 'hood', offset: -4 }, credit: '@louisvuitton', zoom: [1.0, 1.04] },
        { src: C('sea'), when: { cue: 'sunset', offset: -2 }, credit: '@louisvuitton', zoom: [1.0, 1.04] },
      ],
      lines: [
        { segs: [{ t: "LV's own film:", cue: 'own' }, { t: 'on the hood of a car,', big: true, hl: HL.rose, cue: 'hood', br: true }], size: 130 },
        { segs: [{ t: 'through LA,', cue: 'sunset' }, { t: 'at sunset.', big: true, hl: HL.amber, cue: 'sunset', br: true }], size: 170 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'hood', offset: -4 }, volume: 0.22 }, { src: 'card-swipe', when: { cue: 'sunset', offset: -2 }, volume: 0.18 }] },
    // beat: box
    { id: 'box', framed: true,
      shots: [
        { src: I('packshot'), when: { at: 0 }, contain: true, fill: '#fff', zoom: [1.0, 1.03] },
        { src: I('packshot'), when: { cue: 'sunset', offset: -3 }, focus: ['72% 50%', '73% 50%'], zoom: [1.7, 1.8] },
      ],
      pills: [{ text: 'Alex Israel, Los Angeles', when: { cue: 'Alex' } }],
      lines: [
        { segs: [{ t: 'And the box?', cue: 'box' }, { t: 'An LA sunset.', big: true, hl: HL.rose, cue: 'sunset', br: true }], size: 150 },
        { segs: [{ t: "LV's artists, in perfume:", cue: 'first' }, { t: 'a first.', big: true, hl: HL.twist, cue: 'brought', br: true }], size: 170 },
      ],
      dust: { cue: 'first' },
      sfx: [{ src: 'card-swipe', when: { cue: 'sunset', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Alex' }, volume: 0.22 }] },
  ],
  // beat: origin
  origin: { year: '2020', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [
      { img: 'img/notes/mandarin-orange.jpg', label: 'Mandarin', when: { cue: 'mandarin' } },
      { img: 'img/notes/pear.jpg', label: 'Pear', when: { cue: 'pear' } },
    ],
    lines: [
      { segs: [{ t: 'LA:', cue: 'calls' }, { t: 'his second home.', big: true, hl: HL.twist, cue: 'second', br: true }], size: 150 },
      { segs: [{ t: 'So he bottled', cue: 'bottled' }, { t: 'a Malibu sunset.', big: true, hl: HL.amber, cue: 'Malibu', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-bujairami-ocean-eyes', name: "Ocean Eyes", house: 'Bujairami', place: 3, when: { cue: "Bujairami" } },
      { id: 'x-volare-moroccan-dream', name: "Moroccan Dream", house: 'Volaré', place: 2, when: { cue: "Volare" } },
      { id: 127601, name: "Persephone", house: 'Velixir', place: 1, when: { cue: "Velixir" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Velixir" }, { t: "Persephone.", big: true, hl: HL.twist, cue: "Persephone", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-cd-like.jpg', dupes: 'screens/tw-cd-ui-like.png', scrollTo: 1249, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Persephone, easily.", lines: ctaLines() },
})
