// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Sur la Route (2018). The open loop: its warmest ingredient
// is Peru balsam, which doesn't come from Peru, so why the name? (Peru balsam, frosted in the corner badge) until the
// payoff: it grows in El Salvador and was named for the port of Lima it shipped through: named on the road. Peaks: the
// title (Kerouac's in France), the wind at full speed, Calabrian citron and cut grass. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-sur-la-route/${f}.jpg`

export const beats = fragBeats({
  hero: 49754,
  script,
  loop: { img: 'img/notes/peru-balsam.jpg', teaser: 'Why Peru?', at: { cue: 'name' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Sur' },
    lines: [
      { segs: [{ t: 'Sur la Route.', big: true, hl: HL.citrus, cue: 'Sur' }], size: 160 },
      { segs: [{ t: 'Peru balsam,', cue: 'balsam' }, { t: 'not from Peru.', big: true, hl: HL.twist, cue: 'come', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: road
    { id: 'road', framed: true,
      shots: [{ src: I('bottle-press'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: "Kerouac's novel, in France", when: { cue: 'Kerouac' } }],
      lines: [
        { segs: [{ t: 'It means', cue: 'means' }, { t: 'On the Road.', big: true, hl: HL.gold, cue: 'Road', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Kerouac' }, volume: 0.24 }] },
    // beat: wind
    { id: 'wind', framed: true,
      shots: [{ src: I('lineup-scatter'), when: { at: 0 }, focus: ['50% 50%', '50% 40%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'The wind,', cue: 'wind' }, { t: 'at full speed.', big: true, hl: HL.blue, cue: 'full', br: true }], size: 150 },
        { segs: [{ t: 'A splash of', cue: 'splash' }, { t: 'water.', big: true, hl: HL.blue, cue: 'water', br: true }], size: 160 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'rushing' }, volume: 0.2 }] },
    // beat: citron
    { id: 'citron', framed: true,
      shots: [{ src: I('ingredients-press'), when: { at: 0 }, focus: ['50% 45%', '50% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'a quality he ordered', when: { cue: 'quality' } }],
      lines: [
        { segs: [{ t: 'Calabrian', cue: 'Calabrian' }, { t: 'citron.', big: true, hl: HL.citrus, cue: 'citron', br: true }], size: 160 },
        { segs: [{ t: 'And freshly cut', cue: 'freshly' }, { t: 'grass.', big: true, hl: HL.green, cue: 'grass', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/citron.jpg', name: 'Citron · bergamot', when: { cue: 'Citron' } },
      { tier: 'Heart', img: 'img/notes/grass.jpg', name: 'Cut grass', when: { cue: 'grass' } },
      { tier: 'Base', img: 'img/notes/peru-balsam.jpg', name: 'Peru balsam', when: { cue: 'Peru' } },
    ],
    lines: [
      { segs: [{ t: 'Underneath:', cue: 'Peru' }, { t: 'Peru balsam.', big: true, hl: HL.amber, cue: 'balsam', br: true }], size: 150 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-sur-la-route-bujairami', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-sur-la-route-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-sur-la-route-hkperfumes', house: 'HK Perfumes', when: { cue: 'HK' } },
    ],
    lines: [{ segs: [{ t: 'Three houses', big: true, hl: HL.twist, cue: 'Three' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'El Salvador', when: { cue: 'Salvador' } }, { text: 'shipped via the port of Lima', when: { cue: 'Lima' } }],
    lines: [
      { segs: [{ t: 'It grows in', cue: 'grows' }, { t: 'El Salvador.', big: true, hl: HL.green, cue: 'Salvador', br: true }], size: 150 },
      { segs: [{ t: 'Named on', cue: 'Even' }, { t: 'the road.', big: true, hl: HL.gold, cue: 'road', br: true }], size: 160 },
    ],
    dust: { cue: 'road' } },
  // beat: app
  app: { screen: 'screens/frag-slr-like.jpg', dupes: 'screens/frag-slr-ui-like.png', scrollTo: 1508, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'trip', offset: 6 }, follow: { cue: 'Follow' }, text: 'Acqua di Giò.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'road trip perfume.', big: true, hl: HL.twist, cue: 'road', br: true }], size: 120 },
    ] },
})
