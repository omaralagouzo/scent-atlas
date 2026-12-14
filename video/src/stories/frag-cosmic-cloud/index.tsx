// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Cosmic Cloud (2021, Les Extraits). The open loop: it smells
// sweet, but its notes list no sugar and no vanilla, so where does the sweetness come from? (tonka beans, frosted in the
// corner badge) until the payoff: Venezuelan tonka, which coats the musks in chocolate and almond (LV). Peaks: the musky
// one of the five, a plant musk, Frank Gehry's cap; after the notes, the hero alone: one of the least-copied LV perfumes
// (no twins beat). Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-cosmic-cloud/${f}.jpg`

export const beats = fragBeats({
  hero: 68355,
  script,
  ctaLeft: 68358,
  loop: { img: I('frag_tonka'), teaser: 'Where is the sugar?', at: { cue: 'sweetness' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Cosmic' },
    lines: [
      { segs: [{ t: 'Cosmic Cloud.', big: true, hl: HL.blue, cue: 'Cosmic' }], size: 160 },
      { segs: [{ t: 'It smells', cue: 'smells' }, { t: 'sweet.', big: true, hl: HL.rose, cue: 'sweet', br: true }], size: 160 },
      { segs: [{ t: 'No sugar. No vanilla.', big: true, hl: HL.twist, cue: 'sugar' }], size: 130 },
    ] },
  notesAfter: 3,
  peaks: [
    // beat: musk
    { id: 'musk', framed: true,
      shots: [{ src: I('dz_cc_campaign'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: '“a monochrome of musks”', when: { cue: 'monochrome' } }],
      lines: [
        { segs: [{ t: 'The musky one.', big: true, hl: HL.smoke, cue: 'musky' }], size: 160 },
      ] },
    // beat: plant
    { id: 'plant', framed: true,
      shots: [{ src: I('frag_ambrette'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'ambrette · a plant musk', when: { cue: 'ambrette' } }],
      lines: [
        { segs: [{ t: 'A musk that', cue: 'part' }, { t: 'grows on a plant.', big: true, hl: HL.green, cue: 'grows', br: true }], size: 140 },
      ] },
    // beat: cap
    { id: 'cap', framed: true,
      shots: [{ src: I('dz_cc_hero'), when: { at: 0 }, focus: ['50% 40%', '50% 35%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'Its cap is by', cue: 'designed' }, { t: 'Frank Gehry.', big: true, hl: HL.gold, cue: 'Frank', br: true }], size: 160 },
        { segs: [{ t: 'A cloud', big: true, hl: HL.blue, cue: 'cloud' }, { t: 'in the wind.', cue: 'wind', br: true }], size: 160 },
      ] },
    // beat: copies
    { id: 'copies',
      bottles: [{ id: 68355, x: 540, h: 560, when: { at: 0 }, label: 'Cosmic Cloud' }],
      pills: [{ text: 'no big twin house makes one', when: { cue: 'twin' } }],
      lines: [
        { segs: [{ t: 'One of the', cue: 'one' }, { t: 'least copied.', big: true, hl: HL.twist, cue: 'least', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/bergamot.jpg', name: 'Bergamot · blackcurrant', when: { cue: 'Bergamot' } },
      { tier: 'Heart', img: 'img/notes/musk.jpg', name: 'Musks', when: { cue: 'musks' } },
      { tier: 'Base', img: I('frag_tonka'), name: 'Tonka bean', when: { cue: 'tonka' } },
    ],
    lines: [
      { segs: [{ t: 'At the base:', cue: 'tonka' }, { t: 'tonka bean.', big: true, hl: HL.amber, cue: 'bean', br: true }], size: 160 },
    ] },
  // beat: payoff
  payoff: {
    pills: [{ text: 'tonka · Venezuela', when: { cue: 'Venezuela' } }, { text: 'chocolate and almond, LV says', when: { cue: 'chocolate' } }],
    lines: [
      { segs: [{ t: 'The sweetness:', cue: 'sweetness' }, { t: 'tonka bean.', big: true, hl: HL.amber, cue: 'tonka', br: true }], size: 160 },
      { segs: [{ t: 'Chocolate', big: true, hl: HL.amber, cue: 'chocolate' }, { t: 'and almond.', cue: 'almond', br: true }], size: 160 },
    ],
    dust: { cue: 'tonka' } },
  // beat: app
  app: { screen: 'screens/frag-cc-like.jpg', dupes: 'screens/frag-cc-ui-like.png', scrollTo: 1176, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'own', offset: 6 }, follow: { cue: 'Follow' }, text: 'Glossier You.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'softest musk.', big: true, hl: HL.smoke, cue: 'softest', br: true }], size: 150 },
    ] },
})
