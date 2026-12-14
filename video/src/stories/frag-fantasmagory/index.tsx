// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Fantasmagory (2025, the seventh Les Extraits). The open loop:
// it is named after an old show, what does that have to do with vanilla? (the glowing bottle, frosted in the corner
// badge) until the payoff: phantasmagoria light shows blurred dream and illusion; dark vanilla pods made a perfume that
// glows. Peaks: frozen Papua New Guinea pods, almond like amaretto + ginger that sparkles, the yellow juice that turns
// green (the seventh extrait); two twins. No ghosts or engravings from the old shows. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-fantasmagory/${f}.jpg`

export const beats = fragBeats({
  hero: 116625,
  script,
  loop: { img: I('dossier_bottle'), teaser: 'Why vanilla?', at: { cue: 'vanilla' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Fantasmagory' },
    lines: [
      { segs: [{ t: 'Fantasmagory.', big: true, hl: HL.gold, cue: 'Fantasmagory' }], size: 150 },
      { segs: [{ t: 'Named after', cue: 'named' }, { t: 'an old show.', big: true, hl: HL.twist, cue: 'show', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: frozen
    { id: 'frozen', framed: true,
      shots: [{ src: I('frag_vanilla'), when: { at: 0 }, focus: ['50% 50%', '45% 60%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'vanilla · Papua New Guinea', when: { cue: 'Papua' } }, { text: 'frozen before extraction', when: { cue: 'frozen' } }],
      lines: [
        { segs: [{ t: 'Vanilla from', cue: 'vanilla' }, { t: 'Papua New Guinea.', big: true, hl: HL.amber, cue: 'Papua', br: true }], size: 130 },
        { segs: [{ t: 'The pods are', cue: 'pods' }, { t: 'frozen.', big: true, hl: HL.blue, cue: 'frozen', br: true }], size: 160 },
      ] },
    // beat: almond
    { id: 'almond', framed: true,
      shots: [
        { src: I('frag_almond'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
        { src: I('frag_ginger'), when: { cue: 'ginger' }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
      ],
      pills: [{ text: 'Italian almond · amaretto', when: { cue: 'amaretto' } }, { text: 'ginger · sparkles, never burns', when: { cue: 'sparkles' } }],
      lines: [
        { segs: [{ t: 'Creamy like', cue: 'creamy' }, { t: 'amaretto.', big: true, hl: HL.amber, cue: 'amaretto', br: true }], size: 160 },
        { segs: [{ t: 'Ginger that', cue: 'ginger' }, { t: 'sparkles.', big: true, hl: HL.citrus, cue: 'sparkles', br: true }], size: 160 },
      ] },
    // beat: glow
    { id: 'glow', framed: true,
      shots: [
        { src: I('hb_ingr2'), when: { at: 0 }, focus: ['50% 45%', '50% 40%'], zoom: [1.05, 1.15] },
        { src: I('bb1'), when: { cue: 'seventh' }, focus: ['50% 55%', '50% 55%'], zoom: [1.0, 1.08], contain: true },
      ],
      pills: [{ text: 'October 2025', when: { cue: 'October' } }],
      lines: [
        { segs: [{ t: 'Yellow that turns', cue: 'yellow' }, { t: 'green.', big: true, hl: HL.green, cue: 'green', br: true }], size: 160 },
        { segs: [{ t: 'The', cue: 'seventh' }, { t: 'seventh extrait.', big: true, hl: HL.num, cue: 'seventh', br: true }], size: 140 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: I('frag_ginger'), name: 'Ginger', when: { cue: 'Ginger' } },
      { tier: 'Heart', img: I('frag_almond'), name: 'Almond', when: { cue: 'almond' } },
      { tier: 'Base', img: I('frag_vanilla'), name: 'Vanilla', when: { cue: 'vanilla' } },
    ],
    lines: [
      { segs: [{ t: 'Almond and', cue: 'almond' }, { t: 'vanilla.', big: true, hl: HL.amber, cue: 'vanilla', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-fantasmagory-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-fantasmagory-bujairami', house: 'Bujairami', when: { cue: 'Bujairami' } },
    ],
    lines: [{ segs: [{ t: 'Two houses', big: true, hl: HL.twist, cue: 'Two' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'phantasmagoria · 1700s light shows', when: { cue: 'phantasmagoria' } }, { text: 'dark pods → a perfume that glows', when: { cue: 'glows' } }],
    lines: [
      { segs: [{ t: 'A light show of', cue: 'light' }, { t: 'illusion.', big: true, hl: HL.blue, cue: 'illusion', br: true }], size: 160 },
      { segs: [{ t: 'Dark pods,', cue: 'Dark' }, { t: 'a perfume that glows.', big: true, hl: HL.gold, cue: 'glows', br: true }], size: 120 },
    ],
    dust: { cue: 'glows' } },
  // beat: app
  app: { screen: 'screens/frag-fan-like.jpg', dupes: 'screens/frag-fan-ui-like.png', scrollTo: 1414, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'own', offset: 6 }, follow: { cue: 'Follow' }, text: 'Vanilla 28.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'sweetest perfume.', big: true, hl: HL.amber, cue: 'sweetest', br: true }], size: 140 },
    ] },
})
