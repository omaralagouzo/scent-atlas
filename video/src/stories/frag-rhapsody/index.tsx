// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Rhapsody (2021, Les Extraits). The open loop: it belongs to a
// family named after an island, which one and why? (a Cyprus coast, frosted in the corner badge) until the payoff:
// Cyprus, 'chypre' in French; François Coty's 1917 Chypre started the family. Peaks: a chypre, the wooden frame made
// carbon, jasmine and yerba mate; one twin. No mythology (playbook rule 2). Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-rhapsody/${f}.jpg`

export const beats = fragBeats({
  hero: 68359,
  script,
  loop: { img: I('cyprus-cape-greco'), teaser: 'Which island?', at: { cue: 'Which' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Rhapsody' },
    lines: [
      { segs: [{ t: 'Rhapsody.', big: true, hl: HL.gold, cue: 'Rhapsody' }], size: 160 },
      { segs: [{ t: 'Named after', cue: 'named' }, { t: 'an island.', big: true, hl: HL.blue, cue: 'island', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: chypre
    { id: 'chypre', framed: true,
      shots: [{ src: I('lux_rh_campaign'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      lines: [
        { segs: [{ t: 'Louis Vuitton calls it', cue: 'calls' }, { t: 'a chypre.', big: true, hl: HL.green, cue: 'chypre', br: true }], size: 160 },
        { segs: [{ t: 'The first', cue: 'first' }, { t: 'sophisticated form.', big: true, hl: HL.gold, cue: 'sophisticated', br: true }], size: 140 },
      ] },
    // beat: carbon
    { id: 'carbon', framed: true,
      shots: [{ src: I('lux_rh_cap_macro'), when: { at: 0 }, focus: ['50% 50%', '50% 40%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'Wood became', cue: 'wooden' }, { t: 'carbon.', big: true, hl: HL.smoke, cue: 'carbon', br: true }], size: 160 },
        { segs: [{ t: 'To make it', cue: 'make' }, { t: 'transparent.', big: true, hl: HL.blue, cue: 'transparent', br: true }], size: 150 },
      ] },
    // beat: mate
    { id: 'mate', framed: true,
      shots: [{ src: I('lux_rh_ingredients'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'jasmine · Grasse', when: { cue: 'Grasse' } }, { text: 'yerba mate · South America', when: { cue: 'South' } }],
      lines: [
        { segs: [{ t: 'Jasmine and', cue: 'jasmine' }, { t: 'yerba mate.', big: true, hl: HL.green, cue: 'yerba', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: I('frag_ylang'), name: 'Rose · ylang ylang', when: { cue: 'Rose' } },
      { tier: 'Heart', img: 'img/notes/jasmine.jpg', name: 'Jasmine · mate', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/patchouli.jpg', name: 'Patchouli · oakmoss', when: { cue: 'patchouli' } },
    ],
    lines: [
      { segs: [{ t: 'Patchouli and', cue: 'patchouli' }, { t: 'oakmoss.', big: true, hl: HL.green, cue: 'oakmoss', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [{ id: 'x-rhapsody-dua', house: 'Dua', when: { cue: 'Dua' } }],
    lines: [{ segs: [{ t: 'Only', cue: 'Only' }, { t: 'one copy.', big: true, hl: HL.twist, cue: 'one', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'chypre = Cyprus, in French', when: { cue: 'French' } }, { text: 'Coty · 1917', when: { cue: 'Coty' } }],
    lines: [
      { segs: [{ t: 'The island:', cue: 'island' }, { t: 'Cyprus.', big: true, hl: HL.blue, cue: 'Cyprus', br: true }], size: 160 },
      { segs: [{ t: 'A whole', cue: 'whole' }, { t: 'family.', big: true, hl: HL.gold, cue: 'family', br: true }], size: 160 },
    ],
    dust: { cue: 'Cyprus' } },
  // beat: app
  app: { screen: 'screens/frag-rh-like.jpg', dupes: 'screens/frag-rh-ui-like.png', scrollTo: 1255, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Mitsouko.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'favourite chypre.', big: true, hl: HL.green, cue: 'favourite', br: true }], size: 140 },
    ] },
})
