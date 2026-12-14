// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Ambre (2024). The open loop: real ambergris can't be grown,
// it has to be found: where? (ambergris found on a beach, frosted in the corner badge) until the payoff: on beaches in New
// Caledonia, India and Scotland (his words). Peaks: his house ambergris note bottled alone, the stone of the ocean;
// notes (just two materials), two houses that copied it, payoff, app, ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-pur-ambre/${f}.jpg`

export const beats = fragBeats({
  hero: 90204,
  script,
  loop: { img: I('ambergris-found-on-beach-gisborne'), teaser: 'Where is it found?', at: { cue: 'where' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Pur' },
    lines: [
      { segs: [{ t: 'Pur Ambre.', big: true, hl: HL.amber, cue: 'Pur' }], size: 160 },
      { segs: [{ t: 'Real ambergris.', cue: 'real' }, { t: "You can't grow it.", big: true, hl: HL.twist, cue: 'grow', br: true }], size: 140 },
    ] },
  peaks: [
    // beat: house
    { id: 'house', framed: true,
      shots: [{ src: I('lv-pur-ambre-on-ambergris'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'in every LV perfume, he says', when: { cue: 'all' } }],
      lines: [
        { segs: [{ t: 'His ambergris note,', cue: 'ambergris' }, { t: 'bottled on its own.', big: true, hl: HL.amber, cue: 'bottled', br: true }], size: 130 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'all' }, volume: 0.24 }] },
    // beat: ocean
    { id: 'ocean', framed: true,
      shots: [{ src: I('ambergris-skagway-museum'), when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'The stone', big: true, hl: HL.blue, cue: 'stone' }, { t: 'of the ocean.', big: true, hl: HL.blue, cue: 'ocean', br: true }], size: 150 },
        { segs: [{ t: 'It washes', cue: 'washes' }, { t: 'ashore.', big: true, hl: HL.gold, cue: 'ashore', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Material 1', img: 'img/notes/ambergris.jpg', name: 'Real ambergris', when: { cue: 'ambergris' } },
      { tier: 'Material 2', img: 'img/notes/ambroxan.jpg', name: 'Ambroxan', when: { cue: 'Ambroxan' } },
    ],
    lines: [
      { segs: [{ t: 'Just', cue: 'just' }, { t: 'two materials.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-pur-ambre-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-pur-ambre-hkperfumes', house: 'HK Perfumes', when: { cue: 'HK' } },
    ],
    lines: [{ segs: [{ t: 'Only', cue: 'Only' }, { t: 'two copies.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'New Caledonia', when: { cue: 'Caledonia' } }, { text: 'India', when: { cue: 'India' } }, { text: 'Scotland', when: { cue: 'Scotland' } }],
    lines: [
      { segs: [{ t: 'Found on', cue: 'On' }, { t: 'beaches.', big: true, hl: HL.blue, cue: 'beaches', br: true }], size: 160 },
    ],
    dust: { cue: 'Scotland' } },
  // beat: app
  app: { screen: 'screens/frag-pa-like.jpg', dupes: 'screens/frag-pa-ui-like.png', scrollTo: 1161, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'layer', offset: 8 }, follow: { cue: 'Follow' }, text: 'Pur Santal.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment', cue: 'comment' }, { t: "what you'd layer under it.", big: true, hl: HL.twist, cue: 'layer', br: true }], size: 110 },
    ] },
})
