// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Nouveau Monde (2018). The open loop: it started with one
// cup of chocolate, so where did he drink it? (cocoa, frosted in the corner badge) until the payoff: a Mayan chocolate,
// one evening in Guatemala. Peaks: the explorer client and his trunk-bed, real Ivorian cocoa made in Grasse, Bangladeshi
// oud; then the notes, four houses that copied it, the payoff, the app, the ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-nouveau-monde/${f}.jpg`

export const beats = fragBeats({
  hero: 49753,
  script,
  loop: { img: I('note-cocoa'), teaser: 'Where was the chocolate?', at: { cue: 'drink' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Nouveau' },
    lines: [
      { segs: [{ t: 'Nouveau Monde.', big: true, hl: HL.amber, cue: 'Nouveau' }], size: 160 },
      { segs: [{ t: 'It started with', cue: 'started' }, { t: 'one cup of chocolate.', big: true, hl: HL.twist, cue: 'chocolate', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: trunk
    { id: 'trunk', framed: true,
      shots: [{ src: I('brazza-bed-trunk'), when: { at: 0 }, contain: true, focus: ['50% 50%', '50% 50%'], zoom: [1, 1.06] }],
      pills: [{ text: 'one of LV\'s first clients', when: { cue: 'clients' } }],
      lines: [
        { segs: [{ t: 'The name means', cue: 'name' }, { t: 'New World.', big: true, hl: HL.gold, cue: 'World', br: true }], size: 150 },
        { segs: [{ t: 'A trunk that', cue: 'trunk' }, { t: 'unfolds into a bed.', big: true, hl: HL.twist, cue: 'unfolds', br: true }], size: 120 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'clients' }, volume: 0.24 }] },
    // beat: cocoa
    { id: 'cocoa', framed: true,
      shots: [{ src: I('ingredients-press'), when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'Ivory Coast', when: { cue: 'Ivory' } }, { text: 'turned into perfume in Grasse', when: { cue: 'Grasse' } }],
      lines: [
        { segs: [{ t: 'The chocolate is', cue: 'chocolate' }, { t: 'real.', big: true, hl: HL.amber, cue: 'real', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Ivory' }, volume: 0.22 }] },
    // beat: oud
    { id: 'oud', framed: true,
      shots: [{ src: I('bottle-press'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'a family distillery · Bangladesh', when: { cue: 'Bangladesh' } }],
      lines: [
        { segs: [{ t: 'Against it:', cue: 'Against' }, { t: 'a rare oud.', big: true, hl: HL.amber, cue: 'rare', br: true }], size: 150 },
        { segs: [{ t: 'An unexpected', cue: 'unexpected' }, { t: 'encounter.', big: true, hl: HL.twist, cue: 'encounter', br: true }], size: 150 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/saffron.jpg', name: 'Saffron', when: { cue: 'Saffron' } },
      { tier: 'Heart', img: 'img/notes/cacao.jpg', name: 'Cocoa', when: { cue: 'cocoa' } },
      { tier: 'Base', img: 'img/notes/oud.jpg', name: 'Oud · leather', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'And deep down:', cue: 'deep' }, { t: 'oud and leather.', big: true, hl: HL.amber, cue: 'leather', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-nouveau-monde-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-nouveau-monde-bujairami', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-nouveau-monde-caperfume', house: 'CA Perfume', when: { cue: 'CA' } },
      { id: 'x-nouveau-monde-alhambra', house: 'Maison Alhambra', when: { cue: 'Maison' } },
    ],
    lines: [{ segs: [{ t: 'Four houses', big: true, hl: HL.twist, cue: 'Four' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'a Mayan chocolate', when: { cue: 'Mayan' } }, { text: 'cocoa · spices · water · honey', when: { cue: 'spices' } }],
    lines: [
      { segs: [{ t: 'One evening in', cue: 'evening' }, { t: 'Guatemala.', big: true, hl: HL.green, cue: 'Guatemala', br: true }], size: 160 },
      { segs: [{ t: 'He bottled it,', cue: 'bottled' }, { t: 'with oud.', big: true, hl: HL.amber, cue: 'oud', br: true }], size: 160 },
    ],
    dust: { cue: 'Guatemala' } },
  // beat: app
  app: { screen: 'screens/frag-nm-like.jpg', dupes: 'screens/frag-nm-ui-like.png', scrollTo: 1349, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Tobacco Vanille.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'chocolate perfume.', big: true, hl: HL.twist, cue: 'chocolate', br: true }], size: 120 },
    ] },
})
