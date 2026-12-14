// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Fleur du Désert (2022). The open loop: jasmine, orange
// blossom and rose are the flowers of Grasse: why take them into the desert? (flowers on wood in the sand, frosted in
// the corner badge) until the payoff: they came from there, brought to Europe by caravan (his words), so he put them
// back in an oasis. Peaks: the oasis near Jeddah, the black glass that glows pink, Grasse flowers captured with
// supercritical CO2; then the notes, six houses that copied it, the payoff, the app, the ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-fleur-du-desert/${f}.jpg`

export const beats = fragBeats({
  hero: 73006,
  script,
  loop: { img: I('ingredients_oud_wood_jasmine'), teaser: 'Why the desert?', at: { cue: 'desert' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Fleur' },
    lines: [
      { segs: [{ t: 'Fleur du Désert.', big: true, hl: HL.rose, cue: 'Fleur' }], size: 160 },
      { segs: [{ t: 'The flowers of', cue: 'famous' }, { t: 'Grasse…', big: true, hl: HL.gold, cue: 'Grasse', br: true }], size: 150 },
      { segs: [{ t: 'into', cue: 'into' }, { t: 'the desert?', big: true, hl: HL.twist, cue: 'desert', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: oasis
    { id: 'oasis', framed: true,
      shots: [{ src: I('bottle_on_pink_sand_jasmine'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'near Jeddah', when: { cue: 'Jeddah' } }],
      lines: [
        { segs: [{ t: 'A morning walk,', cue: 'morning' }, { t: 'an oasis of flowers.', big: true, hl: HL.rose, cue: 'oasis', br: true }], size: 120 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Jeddah' }, volume: 0.24 }] },
    // beat: glass
    { id: 'glass', framed: true,
      shots: [
        { src: I('bottle_glow_purple'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('bottle_lattice_shadow_sand'), when: { cue: 'hold', offset: -3 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.15] },
      ],
      lines: [
        { segs: [{ t: 'It looks', cue: 'looks' }, { t: 'black.', big: true, hl: HL.smoke, cue: 'black', br: true }], size: 160 },
        { segs: [{ t: 'In the light:', cue: 'light' }, { t: 'deep pink.', big: true, hl: HL.rose, cue: 'pink', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'hold', offset: -3 }, volume: 0.2 }] },
    // beat: co2
    { id: 'co2', framed: true,
      shots: [{ src: I('bottle_imprint_in_sand'), when: { at: 0 }, focus: ['50% 50%', '55% 55%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'supercritical CO₂', when: { cue: 'supercritical' } }],
      lines: [
        { segs: [{ t: 'Jasmine and rose', cue: 'jasmine' }, { t: 'from Grasse.', big: true, hl: HL.gold, cue: 'Grasse', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'supercritical' }, volume: 0.24 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/honey.jpg', name: 'Honey · cinnamon', when: { cue: 'Honey' } },
      { tier: 'Heart', img: 'img/notes/jasmine.jpg', name: 'Jasmine · orange blossom', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/oud.jpg', name: 'Oud', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'And', cue: 'and', nth: 2 }, { t: 'oud underneath.', big: true, hl: HL.amber, cue: 'underneath', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-dua-desert-flower', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-bujairami-dancing-oud', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-alexandria-desert-haze', house: 'Alexandria', when: { cue: 'Alexandria' } },
      { id: 'x-yomlayl-soif-damour', house: 'Yom & Layl', when: { cue: 'Yom' } },
    ],
    lines: [{ segs: [{ t: 'Six houses', big: true, hl: HL.twist, cue: 'Six' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'brought to Europe by caravan', when: { cue: 'caravan' } }, { text: 'back in an oasis', when: { cue: 'oasis' } }],
    lines: [
      { segs: [{ t: "That's where they", cue: 'where' }, { t: 'came from.', big: true, hl: HL.gold, cue: 'came', br: true }], size: 150 },
      { segs: [{ t: 'So he put them', cue: 'put' }, { t: 'back in an oasis.', big: true, hl: HL.rose, cue: 'back', br: true }], size: 130 },
    ],
    dust: { cue: 'oasis' } },
  // beat: app
  app: { screen: 'screens/frag-fdd-like.jpg', dupes: 'screens/frag-fdd-ui-like.png', scrollTo: 1444, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Orange blossom.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment', cue: 'comment' }, { t: 'the flower you’d add.', big: true, hl: HL.twist, cue: 'flower', br: true }], size: 120 },
    ] },
})
