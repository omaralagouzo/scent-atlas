// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Ambre Levant (2026). The open loop: perfume amber isn't the
// yellow stone, so what is it made of? (labdanum, frosted in the corner badge) until the payoff: two ambers, labdanum
// and ambergris. Peaks: it began with light (golden hour), amber in his father's lab, the amber-tinted black glass;
// then the notes, the four houses that copied it within months, the payoff, the app and the comment ask.
// Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-ambre-levant/${f}.jpg`

export const beats = fragBeats({
  hero: 122775,
  script,
  loop: { img: 'img/notes/labdanum.jpg', teaser: 'What is the amber?', at: { cue: 'made' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Ambre' },
    lines: [
      { segs: [{ t: 'Ambre Levant.', big: true, hl: HL.amber, cue: 'Ambre' }], size: 160 },
      { segs: [{ t: "Perfume amber isn't", cue: 'perfume' }, { t: 'the stone.', big: true, hl: HL.twist, cue: 'stone', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: light
    { id: 'light', framed: true,
      shots: [
        { src: I('golden_hour_press'), when: { at: 0 }, focus: ['50% 50%', '52% 50%'], zoom: [1.05, 1.15] },
        { src: I('golden_hour_wide'), when: { cue: 'everything', offset: -3 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
      ],
      lines: [
        { segs: [{ t: 'It began with', cue: 'began' }, { t: 'light.', big: true, hl: HL.gold, cue: 'light', br: true }], size: 160 },
        { segs: [{ t: 'Everything turns', cue: 'everything' }, { t: 'amber.', big: true, hl: HL.amber, cue: 'turns', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'everything', offset: -3 }, volume: 0.2 }] },
    // beat: father
    { id: 'father', framed: true,
      shots: [{ src: I('ingredients_amber_oud_mandarin'), when: { at: 0 }, focus: ['50% 55%', '48% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: "his father's perfume lab", when: { cue: 'lab' } }],
      lines: [
        { segs: [{ t: 'As a boy:', cue: 'boy' }, { t: 'one of his first notes.', big: true, hl: HL.amber, cue: 'first', br: true }], size: 110 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'lab' }, volume: 0.24 }] },
    // beat: glass
    { id: 'glass', framed: true,
      shots: [
        { src: I('bottle_closeup_gold'), when: { at: 0 }, focus: ['50% 40%', '50% 50%'], zoom: [1.05, 1.15] },
        { src: I('bottle_with_amber_oud'), when: { cue: 'sunlight', offset: -3 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      lines: [
        { segs: [{ t: 'Black glass,', cue: 'black' }, { t: 'tinted amber.', big: true, hl: HL.amber, cue: 'tinted', br: true }], size: 150 },
        { segs: [{ t: 'In sunlight:', cue: 'sunlight' }, { t: 'golden hour.', big: true, hl: HL.gold, cue: 'golden', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'sunlight', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/mandarin-orange.jpg', name: 'Mandarin', when: { cue: 'Mandarin' } },
      { tier: 'Heart', img: 'img/notes/cinnamon.jpg', name: 'Cinnamon · saffron', when: { cue: 'cinnamon' } },
      { tier: 'Base', img: 'img/notes/amber.jpg', name: 'Amber · oud', when: { cue: 'deep' } },
    ],
    lines: [
      { segs: [{ t: 'And deep down:', cue: 'deep' }, { t: 'amber and oud.', big: true, hl: HL.amber, cue: 'oud', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-ya-habibi', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-dua-golden-hour-amber', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-alt-amber-hour', house: 'ALT.', when: { cue: 'ALT' } },
      { id: 'x-yomlayl-ambre-spark', house: 'Yom & Layl', when: { cue: 'Yom' } },
    ],
    lines: [{ segs: [{ t: 'New this year,', cue: 'launched' }, { t: 'copied in months.', big: true, hl: HL.twist, cue: 'months', br: true }], size: 140 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'labdanum · a resin', when: { cue: 'Labdanum' } }, { text: 'ambergris', when: { cue: 'ambergris' } }],
    lines: [
      { segs: [{ t: 'There are', cue: 'There' }, { t: 'two ambers.', big: true, hl: HL.amber, cue: 'two', br: true }], size: 150 },
      { segs: [{ t: 'Ambergris:', cue: 'ambergris' }, { t: 'three years.', big: true, hl: HL.twist, cue: 'three', br: true }], size: 150 },
    ],
    dust: { cue: 'stone' } },
  // beat: app
  app: { screen: 'screens/frag-al-like.jpg', dupes: 'screens/frag-al-ui-like.png', scrollTo: 1414, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Ambre Nuit.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'golden hour perfume.', big: true, hl: HL.twist, cue: 'golden', br: true }], size: 110 },
    ] },
})
