// The most-copied series: Louis Vuitton Rain Tea (the LV line, 2026-12-14). "Tea waterfall" in Chinese, a tribute to the
// tea ceremony, Cavallier and his daughter's lemongrass-to-honey tea, then the rename: Rain Tea and Tea Storm side by
// side (same juice, same bottle, new label), then the twins people reach for on a podium (the other 13 tiny above it).
// Velixir's twin is "Velixir's version", its plaque and its app card blurred (playbook rule 2). Template in ../twins.
import data from '../../data/twins-rain-tea.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-rain-tea/${f}.jpg`
const PODIUM: (number | string)[] = ['x-velixir-rt', 'x-volare-rain-treasure', 'x-bujairami-tea-splash']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Sixteen' }, thisOne: { cue: 'this' }, lines: hookLines(16, 'Sixteen', 'jade green bottle', HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: 'Rain' }, twins: { cue: 'Sixteen' }, houses: { cue: 'sixteen', nth: 2 }, countries: { cue: 'seven' },
    lines: revealLines('Rain Tea', 'Rain', 16, 'Sixteen', 'from 16 houses, in 7+ countries.', HL.twist) },
  peaks: [
    // beat: name
    { id: 'name', framed: true,
      shots: [
        { src: I('trio'), when: { at: 0 }, focus: ['22% 50%', '24% 50%'], zoom: [1.0, 1.06] },
        { src: 'img/notes/black-tea.jpg', when: { cue: 'tribute', offset: -3 }, zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'its Chinese name: "tea waterfall"', when: { cue: 'means' } }, { text: 'a tribute to the tea ceremony', when: { cue: 'ceremony' } }],
      lines: [
        { segs: [{ t: 'In Chinese:', cue: 'Chinese' }, { t: 'tea waterfall.', big: true, hl: HL.citrus, cue: 'tea', br: true }], size: 160 },
        { segs: [{ t: 'A tribute to', cue: 'tribute' }, { t: 'the tea ceremony.', big: true, hl: HL.twist, cue: 'ceremony', br: true }], size: 140 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'waterfall' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'tribute', offset: -3 }, volume: 0.2 }] },
    // beat: storm
    { id: 'storm',
      bottles: [
        { id: 115406, x: 330, h: 420, when: { at: 2 }, label: 'Rain Tea · China, 2025' },
        { id: 138914, x: 750, h: 420, when: { cue: 'Tea' }, label: 'Tea Storm · worldwide, 2026' },
      ],
      lines: [
        { segs: [{ t: 'A new name:', cue: 'new' }, { t: 'Tea Storm.', big: true, hl: HL.twist, cue: 'Tea', br: true }], size: 170 },
        { segs: [{ t: 'Same juice, same bottle,', cue: 'bottle' }, { t: 'new label.', big: true, hl: HL.citrus, cue: 'label', br: true }], size: 160 },
      ],
      dust: { cue: 'label' },
      sfx: [{ src: 'glass-set-down', when: { at: 8 }, volume: 0.3 }, { src: 'glass-set-down', when: { cue: 'Tea', offset: 6 }, volume: 0.35 }] },
  ],
  // beat: origin
  origin: { year: '2025', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/rose.jpg', label: 'Rose', when: { cue: 'rose' } }, { img: 'img/notes/black-tea.jpg', label: 'Tea', when: { cue: 'tea' } }],
    lines: [
      { segs: [{ t: 'Lemongrass, magnolia,', cue: 'lemongrass' }, { t: 'rose.', big: true, hl: HL.rose, cue: 'rose', br: true }], size: 170 },
      { segs: [{ t: 'Drying down to', cue: 'drying' }, { t: 'tea and honey.', big: true, hl: HL.amber, cue: 'tea', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-bujairami-tea-splash', name: 'Tea Splash', house: 'Bujairami', place: 3, when: { cue: 'Bujairami' } },
      { id: 'x-volare-rain-treasure', name: 'Rain Treasure', house: 'Volare', place: 2, when: { cue: 'Volare' } },
      { id: 'x-velixir-rt', name: "Velixir's version", house: 'Velixir', place: 1, when: { cue: 'Velixir' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 60, gap: 14 },
    lines: [
      { segs: [{ t: 'Number two', cue: 'two' }, { t: 'copies the pink cap.', big: true, hl: HL.rose, cue: 'pink', br: true }], size: 130 },
      { segs: [{ t: 'Number one', cue: 'reviewer' }, { t: 'saved him a trip to China.', big: true, hl: HL.twist, cue: 'trip', br: true }], size: 110 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-rt-like.jpg', dupes: 'screens/tw-rt-ui-like.png', scrollTo: 1234, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: "Velixir's, easily.", lines: ctaLines() },
})
