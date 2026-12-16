// The most-copied series: Louis Vuitton Les Sables Roses (the LV line, 2026-12-14). The pink sands, launched in Dubai
// first (LV's dune still), Cavallier's rose over oud (his mother's rose water), LV's claim to be the world's biggest
// oud buyer for perfume, then the twins people reach for on a podium (the other 27 tiny above it).
import data from '../../data/twins-les-sables-roses.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-les-sables-roses/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = ['x-bujairami-breathless', 'x-emir-lueur-d-espoir-arena-arena-intense', 'x-zara-n04-fashionably-london']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Thirty' }, thisOne: { cue: 'this' }, lines: hookLines(30, 'Thirty', 'rose & oud bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'Les' }, twins: { cue: 'Thirty' }, houses: { cue: 'twenty' }, countries: { cue: 'seven' },
    lines: revealLines('Les Sables Roses', 'Les', 30, 'Thirty', 'from 29 houses, in 7 countries.', HL.rose) },
  peaks: [
    // beat: dubai
    { id: 'dubai', framed: true,
      shots: [
        { src: I('dune'), when: { at: 0 }, focus: ['56% 60%', '57% 58%'], zoom: [1.0, 1.06] },
        { src: I('dune'), when: { cue: 'Dubai', offset: -3 }, focus: ['57% 58%', '57% 56%'], zoom: [1.35, 1.45] },
      ],
      pills: [{ text: 'The Dubai Mall · April 2019', when: { cue: 'Mall' } }],
      lines: [
        { segs: [{ t: 'The name:', cue: 'name' }, { t: 'the pink sands.', big: true, hl: HL.rose, cue: 'pink', br: true }], size: 160 },
        { segs: [{ t: 'Launched first in', cue: 'launched' }, { t: 'Dubai.', big: true, hl: HL.amber, cue: 'Dubai', br: true }], size: 170 },
      ],
      dust: { cue: 'Dubai' },
      sfx: [{ src: 'card-swipe', when: { cue: 'Dubai', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Mall' }, volume: 0.22 }] },
    // beat: oud
    { id: 'oud', framed: true,
      shots: [
        { src: N('agarwood'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: N('oud'), when: { cue: 'biggest', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'their claim', when: { cue: 'says' } }],
      lines: [
        { segs: [{ t: 'The oud?', big: true, hl: HL.amber, cue: 'oud' }], size: 170 },
        { segs: [{ t: "LV says: the world's", cue: 'says' }, { t: 'biggest buyer.', big: true, hl: HL.twist, cue: 'biggest', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'biggest', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2019', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [
      { img: N('rose'), label: 'Rose', when: { cue: 'rose' } },
      { img: N('oud'), label: 'Oud', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'Rose over oud.', big: true, hl: HL.rose, cue: 'rose' }], size: 170 },
      { segs: [{ t: 'His mother:', cue: 'mother' }, { t: 'rose water, every morning.', big: true, hl: HL.twist, cue: 'water', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-zara-n04-fashionably-london', name: "Fashionably London", house: 'Zara', place: 3, when: { cue: "Zara" } },
      { id: 'x-emir-lueur-d-espoir-arena-arena-intense', name: "Arena", house: 'Emir', place: 2, when: { cue: "Emir" } },
      { id: 'x-bujairami-breathless', name: "Breathless", house: 'Bujairami', place: 1, when: { cue: "Bujairami" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Bujairami" }, { t: "Breathless.", big: true, hl: HL.twist, cue: "Breathless", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-lsr-like.jpg', dupes: 'screens/tw-lsr-ui-like.png', scrollTo: 1249, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Breathless, easily.', lines: ctaLines() },
})
