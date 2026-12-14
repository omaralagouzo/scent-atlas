// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Au Hasard (2018). The open loop: it smells of pear liqueur,
// but LV's notes list no pear, so where does it come from? (ambrette seeds, frosted in the corner badge) until the
// payoff: a seed, ambrette (pear liqueur first, then cottony musk, LV says). Peaks: seventy planned, five made (the five
// bottles drop), 'an olfactory UFO', Sri Lankan sandalwood; one twin, named Fate. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-au-hasard/${f}.jpg`

export const beats = fragBeats({
  hero: 49756,
  script,
  loop: { img: I('note-ambrette'), teaser: 'Where is the pear?', at: { cue: 'come' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Hasard' },
    lines: [
      { segs: [{ t: 'Au Hasard.', big: true, hl: HL.amber, cue: 'Hasard' }], size: 160 },
      { segs: [{ t: 'It smells of pear.', cue: 'smells' }, { t: 'No pear listed.', big: true, hl: HL.twist, cue: 'list', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: five
    { id: 'five',
      bottles: [
        { id: 49751, x: 150, h: 330, when: { cue: 'five' } },
        { id: 49753, x: 345, h: 330, when: { cue: 'five', offset: 3 } },
        { id: 49752, x: 540, h: 330, when: { cue: 'five', offset: 6 } },
        { id: 49754, x: 735, h: 330, when: { cue: 'five', offset: 9 } },
        { id: 49756, x: 930, h: 330, when: { cue: 'literally' }, label: 'Au Hasard' },
      ],
      pills: [{ text: 'Au Hasard = by chance', when: { cue: 'chance' } }],
      lines: [
        { segs: [{ t: '70 planned.', big: true, hl: HL.num, cue: 'Seventy' }], size: 160 },
        { segs: [{ t: 'Only', cue: 'Only' }, { t: 'five made it.', big: true, hl: HL.gold, cue: 'five', br: true }], size: 160 },
      ],
      sfx: [{ src: 'glass-set-down', when: { cue: 'literally' }, volume: 0.3 }] },
    // beat: ufo
    { id: 'ufo', framed: true,
      shots: [{ src: I('bottle-press'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      lines: [
        { segs: [{ t: 'An olfactory', cue: 'olfactory' }, { t: 'UFO.', big: true, hl: HL.twist, cue: 'UFO', br: true }], size: 160 },
        { segs: [{ t: 'Heading into', cue: 'heading' }, { t: 'the unknown.', big: true, hl: HL.blue, cue: 'unknown', br: true }], size: 150 },
      ] },
    // beat: sandal
    { id: 'sandal', framed: true,
      shots: [{ src: I('ingredients-press'), when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'grown sustainably', when: { cue: 'sustainably' } }],
      lines: [
        { segs: [{ t: 'Sandalwood from', cue: 'sandalwood' }, { t: 'Sri Lanka.', big: true, hl: HL.green, cue: 'Sri', br: true }], size: 150 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/cardamom.jpg', name: 'Cardamom · mandarin', when: { cue: 'Cardamom' } },
      { tier: 'Heart', img: 'img/notes/ambrette.jpg', name: 'Ambrette', when: { cue: 'ambrette' } },
      { tier: 'Base', img: 'img/notes/sandalwood.jpg', name: 'Sandalwood', when: { cue: 'sandalwood' } },
    ],
    lines: [
      { segs: [{ t: 'At the heart:', cue: 'heart' }, { t: 'ambrette.', big: true, hl: HL.amber, cue: 'ambrette', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [{ id: 'x-au-hasard-bujairami', house: 'Bujairami · Fate', when: { cue: 'Bujairami' } }],
    lines: [
      { segs: [{ t: 'Almost nobody', cue: 'nobody' }, { t: 'copied it.', big: true, hl: HL.twist, cue: 'copied', br: true }], size: 150 },
      { segs: [{ t: 'Theirs is called', cue: 'named' }, { t: 'Fate.', big: true, hl: HL.gold, cue: 'Fate', br: true }], size: 160 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'ambrette · a seed', when: { cue: 'ambrette' } }, { text: 'pear liqueur, then cotton musk', when: { cue: 'liqueur' } }],
    lines: [
      { segs: [{ t: 'The pear?', cue: 'pear' }, { t: 'A seed.', big: true, hl: HL.amber, cue: 'seed', br: true }], size: 160 },
    ],
    dust: { cue: 'seed' } },
  // beat: app
  app: { screen: 'screens/frag-ah-like.jpg', dupes: 'screens/frag-ah-ui-like.png', scrollTo: 1587, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'chance', offset: 6 }, follow: { cue: 'Follow' }, text: "Terre d'Hermès.",
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment one you', cue: 'comment' }, { t: 'found by chance.', big: true, hl: HL.twist, cue: 'found', br: true }], size: 130 },
    ] },
})
