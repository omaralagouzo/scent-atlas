// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Oud (2021). The open loop: just three ingredients: what
// are they, and why so few? (musk, frosted in the corner badge) until the payoff: oud plus two soft musks, so you smell
// true oud. Peaks: 10% oud ('immoderate'), 2,000 bottles at EUR 1,200 at launch, the collection and the oud buyer
// claim; notes (ingredient one: oud), four houses that copied it, payoff, app, ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-pur-oud/${f}.jpg`

export const beats = fragBeats({
  hero: 66436,
  script,
  loop: { img: I('note-musk-o4'), teaser: 'What are the three?', at: { cue: 'what' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Pur' },
    lines: [
      { segs: [{ t: 'Pur Oud.', big: true, hl: HL.amber, cue: 'Pur' }], size: 160 },
      { segs: [{ t: 'Not dozens of ingredients.', cue: 'dozens' }, { t: 'Just three.', big: true, hl: HL.twist, cue: 'three', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: dose
    { id: 'dose', framed: true,
      shots: [{ src: I('lv-pur-oud-on-oud-wood'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: '“immoderate”, LV says', when: { cue: 'immoderate' } }],
      lines: [
        { segs: [{ t: 'Oud:', cue: 'Oud' }, { t: '10% of the formula.', big: true, hl: HL.num, cue: 'ten', br: true }], size: 130 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'immoderate' }, volume: 0.24 }] },
    // beat: launch
    { id: 'launch', framed: true,
      shots: [{ src: I('wallpaper-2021-pur-oud'), when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] }],
      lines: [
        { segs: [{ t: 'At launch:', cue: 'launch' }, { t: '2,000 bottles.', big: true, hl: HL.num, cue: 'two', br: true }], size: 150 },
        { segs: [{ t: 'At', cue: 'at', nth: 2 }, { t: '€1,200 each.', big: true, hl: HL.gold, cue: 'twelve', br: true }], size: 150 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'twelve' }, volume: 0.2 }] },
    // beat: buyer
    { id: 'buyer', framed: true,
      shots: [{ src: I('lv-pure-perfumes-trio-set'), when: { at: 0 }, focus: ['50% 50%', '50% 55%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'his claim', when: { cue: 'perfume' } }],
      lines: [
        { segs: [{ t: 'It started', cue: 'started' }, { t: 'a collection.', big: true, hl: HL.gold, cue: 'collection', br: true }], size: 150 },
        { segs: [{ t: "The world's", cue: 'world' }, { t: 'biggest oud buyer.', big: true, hl: HL.amber, cue: 'biggest', br: true }], size: 140 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [{ tier: 'Ingredient 1', img: 'img/notes/oud.jpg', name: 'Oud', when: { cue: 'pure' } }],
    lines: [
      { segs: [{ t: 'Ingredient one:', cue: 'Ingredient' }, { t: 'pure oud.', big: true, hl: HL.amber, cue: 'pure', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-pur-oud-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-pur-oud-alexandria', house: 'Alexandria', when: { cue: 'Alexandria' } },
      { id: 'x-pur-oud-aromara', house: 'Aromara', when: { cue: 'Aromara' } },
      { id: 'x-pur-oud-hkperfumes', house: 'HK Perfumes', when: { cue: 'HK' } },
    ],
    lines: [{ segs: [{ t: 'Four houses', big: true, hl: HL.twist, cue: 'Four' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'two soft musks', when: { cue: 'soft' } }, { text: 'true oud, on its own', when: { cue: 'true' } }],
    lines: [
      { segs: [{ t: 'The other two?', cue: 'other' }, { t: 'Soft musks.', big: true, hl: HL.smoke, cue: 'soft', br: true }], size: 160 },
      { segs: [{ t: 'So you smell', cue: 'smell' }, { t: 'true oud.', big: true, hl: HL.amber, cue: 'true', br: true }], size: 160 },
    ],
    dust: { cue: 'true' } },
  // beat: app
  app: { screen: 'screens/frag-po-like.jpg', dupes: 'screens/frag-po-ui-like.png', scrollTo: 1094, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'tried', offset: 6 }, follow: { cue: 'Follow' }, text: 'Oud Wood.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment', cue: 'comment' }, { t: 'your first oud.', big: true, hl: HL.twist, cue: 'first', br: true }], size: 140 },
    ] },
})
