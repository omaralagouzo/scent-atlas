// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Santal (2024). The open loop: the same sandalwood he hides
// in LV's other perfumes: where does it grow? (a sandalwood cross-section, frosted in the corner badge) until the payoff:
// Sri Lanka. Peaks: creamy, velvety, like skin itself; his favourite layering (Pur Ambre, then Pur Santal); notes (two
// airy musky florals), the one house that copied it, payoff, app, ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-pur-santal/${f}.jpg`

export const beats = fragBeats({
  hero: 90205,
  script,
  loop: { img: I('note-sandalwood-o36'), teaser: 'Where does it grow?', at: { cue: 'where' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Pur' },
    lines: [
      { segs: [{ t: 'Pur Santal.', big: true, hl: HL.amber, cue: 'Pur' }], size: 160 },
      { segs: [{ t: 'The same sandalwood', cue: 'same' }, { t: 'hidden in other LVs.', big: true, hl: HL.twist, cue: 'hides', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: skin
    { id: 'skin', framed: true,
      shots: [{ src: I('lv-pur-santal-on-sandalwood'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      lines: [
        { segs: [{ t: 'Creamy, velvety.', big: true, hl: HL.gold, cue: 'creamy' }], size: 150 },
        { segs: [{ t: 'It can smell like', cue: 'smell' }, { t: 'skin itself.', big: true, hl: HL.rose, cue: 'skin', br: true }], size: 150 },
      ] },
    // beat: trick
    { id: 'trick',
      bottles: [
        { id: 90204, x: 360, h: 470, when: { cue: 'Ambre' }, label: 'Pur Ambre · first' },
        { id: 90205, x: 720, h: 470, when: { cue: 'Santal' }, label: 'Pur Santal · on top' },
      ],
      lines: [
        { segs: [{ t: 'His favourite way', cue: 'favourite' }, { t: 'to wear it:', big: true, hl: HL.gold, cue: 'wear', br: true }], size: 140 },
        { segs: [{ t: 'Ambre first,', big: true, hl: HL.amber, cue: 'Ambre' }, { t: 'Santal on top.', big: true, hl: HL.twist, cue: 'Santal', br: true }], size: 140 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'The wood', img: 'img/notes/sandalwood.jpg', name: 'Sandalwood', when: { cue: 'wood' } },
      { tier: 'Around it', img: 'img/notes/musk.jpg', name: 'Airy musky florals', when: { cue: 'airy' } },
    ],
    lines: [
      { segs: [{ t: 'At', cue: 'at' }, { t: 'maximum concentration.', big: true, hl: HL.twist, cue: 'maximum', br: true }], size: 130 },
    ] },
  // beat: twins
  twins: {
    picks: [{ id: 'x-pur-santal-dua', house: 'Dua', when: { cue: 'Dua' } }],
    lines: [{ segs: [{ t: 'So far:', cue: 'So' }, { t: 'one copy.', big: true, hl: HL.twist, cue: 'one', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Sri Lanka', when: { cue: 'Sri' } }, { text: 'across Louis Vuitton, he says', when: { cue: 'across' } }],
    lines: [
      { segs: [{ t: 'It grows in', cue: 'grow' }, { t: 'Sri Lanka.', big: true, hl: HL.green, cue: 'Sri', br: true }], size: 160 },
    ],
    dust: { cue: 'Sri' } },
  // beat: app
  app: { screen: 'screens/frag-ps-like.jpg', dupes: 'screens/frag-ps-ui-like.png', scrollTo: 1161, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Santal 33.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'favourite sandalwood.', big: true, hl: HL.twist, cue: 'favourite', br: true }], size: 120 },
    ] },
})
