// The most-copied series: Louis Vuitton Moon Tale (the LV line, 2026-12-14). China only at first (the Chengdu launch),
// a bottle that is half LV flask, half Chinese snuff bottle, Cavallier and his daughter, then the twin that went global
// before the original did (all 14 drop in), then the twins people reach for on a podium (the other 11 tiny above it).
// Velixir's twin is "Velixir's version", its plaque and its app card blurred (playbook rule 2). Template in ../twins.
import data from '../../data/twins-moon-tale.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-moon-tale/${f}.jpg`
const PODIUM: (number | string)[] = ['x-velixir-mt', 'x-alt-fragrances-lunar-story', 'x-bujairami-moon-splash']
const TWINS = (data as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Fourteen' }, thisOne: { cue: 'this' }, lines: hookLines(14, 'Fourteen', 'turquoise bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Moon' }, twins: { cue: 'Fourteen' }, houses: { cue: 'fourteen', nth: 2 }, countries: { cue: 'six' },
    lines: revealLines('Moon Tale', 'Moon', 14, 'Fourteen', 'from 14 houses, in 6 countries.', HL.twist) },
  peaks: [
    // beat: china
    { id: 'china', framed: true,
      shots: [
        { src: I('pedestal'), when: { at: 0 }, focus: ['50% 40%', '50% 45%'], zoom: [1.02, 1.1] },
        { src: I('vitrine'), when: { cue: 'Chengdu', offset: -3 }, focus: ['50% 50%', '52% 50%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Louis Vuitton Maison Chengdu', when: { cue: 'Chengdu' } }],
      lines: [
        { segs: [{ t: 'At first:', cue: 'first' }, { t: 'China only.', big: true, hl: HL.twist, cue: 'China', br: true }], size: 170 },
        { segs: [{ t: 'Chengdu,', cue: 'Chengdu' }, { t: 'October 2025.', big: true, hl: HL.num, cue: 'October', br: true }], size: 140 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'China' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'Chengdu', offset: -3 }, volume: 0.2 }] },
    // beat: bottle
    { id: 'bottle', framed: true,
      shots: [
        { src: I('trio'), when: { at: 0 }, focus: ['78% 50%', '76% 50%'], zoom: [1.0, 1.06] },
        { src: I('snuff'), when: { cue: 'Chinese', offset: -3 }, focus: ['50% 45%', '50% 50%'], zoom: [1.02, 1.1] },
      ],
      pills: [{ text: 'beside antique snuff bottles', when: { cue: 'snuff' } }],
      lines: [
        { segs: [{ t: 'Half', cue: 'half' }, { t: 'LV flask,', big: true, hl: HL.blue, cue: 'Louis', br: true }], size: 170 },
        { segs: [{ t: 'half', cue: 'half', nth: 2 }, { t: 'snuff bottle.', big: true, hl: HL.twist, cue: 'snuff', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Louis' }, volume: 0.24 }, { src: 'card-swipe', when: { cue: 'Chinese', offset: -3 }, volume: 0.2 }] },
    // beat: first
    { id: 'first',
      wall: { ids: TWINS, when: { cue: 'twins', offset: -2 }, cols: 5, h: 150, top: 760 },
      pills: [{ text: 'twins on sale: Dec 2025', when: { cue: 'sale' } }, { text: 'Louis Vuitton worldwide: Aug 2026', when: { cue: 'worldwide' } }],
      lines: [
        { segs: [{ t: 'The twins went', cue: 'twins' }, { t: 'global first.', big: true, hl: HL.twist, cue: 'global', br: true }], size: 160 },
        { segs: [{ t: 'On sale', cue: 'sale' }, { t: '8 months early.', big: true, hl: HL.num, cue: 'eight', br: true }], size: 150 },
      ],
      dust: { cue: 'global' },
      sfx: [{ src: 'pop', when: { cue: 'eight' }, volume: 0.26 }] },
  ],
  // beat: origin
  origin: { year: '2025', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/raspberry.jpg', label: 'Raspberry', when: { cue: 'raspberry' } }, { img: 'img/notes/peony.jpg', label: 'Peony', when: { cue: 'peony' } }],
    lines: [
      { segs: [{ t: 'With his daughter,', cue: 'daughter' }, { t: 'Camille.', big: true, hl: HL.gold, cue: 'Camille', br: true }], size: 160 },
      { segs: [{ t: 'Raspberry,', big: true, hl: HL.rose, cue: 'raspberry' }, { t: 'over peony and jasmine.', cue: 'peony', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-bujairami-moon-splash', name: 'Moon Splash', house: 'Bujairami', place: 3, when: { cue: 'Bujairami' } },
      { id: 'x-alt-fragrances-lunar-story', name: 'Lunar Story', house: 'ALT. Fragrances', place: 2, when: { cue: 'Lunar' } },
      { id: 'x-velixir-mt', name: "Velixir's version", house: 'Velixir', place: 1, when: { cue: 'Velixir' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 64, gap: 16 },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'Number' }, { t: 'get closest.', big: true, hl: HL.twist, cue: 'three', br: true }], size: 150 },
      { segs: [{ t: 'Number one: a side by side near', cue: 'side' }, { t: '400K views.', big: true, hl: HL.num, cue: 'thousand', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-mt-like.jpg', dupes: 'screens/tw-mt-ui-like.png', scrollTo: 1264, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Velixir's, easily.", lines: ctaLines() },
})
