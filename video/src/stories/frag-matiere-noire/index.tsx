// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Matière Noire (2016). The open loop: it had a secret code
// name in the lab, so what was it? (blackcurrant, frosted in the corner badge) until the payoff: Back to Black (his words).
// Peaks: dark matter and 'the black side of life', agarwood from Laos, white flowers that cut the dark like a comet; then
// the notes, four of its six copies, the payoff, the app, the ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-matiere-noire/${f}.jpg`

export const beats = fragBeats({
  hero: 40496,
  script,
  loop: { img: I('note-blackcurrant'), teaser: 'What was the code name?', at: { cue: 'what' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Mati' },
    lines: [
      { segs: [{ t: 'Matière Noire.', big: true, hl: HL.smoke, cue: 'Mati' }], size: 160 },
      { segs: [{ t: 'In the lab, it had a', cue: 'lab' }, { t: 'secret code name.', big: true, hl: HL.twist, cue: 'code', br: true }], size: 140 },
    ] },
  peaks: [
    // beat: dark
    { id: 'dark', framed: true,
      shots: [{ src: I('dark-matter-hubble-cl0024'), when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.25] }],
      lines: [
        { segs: [{ t: 'It means', cue: 'means' }, { t: 'dark matter.', big: true, hl: HL.blue, cue: 'dark', br: true }], size: 160 },
        { segs: [{ t: 'He called it', cue: 'called' }, { t: 'the black side of life.', big: true, hl: HL.smoke, cue: 'black', br: true }], size: 120 },
      ],
      sfx: [{ src: 'whoosh-air', when: { at: 4 }, volume: 0.18 }] },
    // beat: laos
    { id: 'laos', framed: true,
      shots: [{ src: I('note-agarwood'), when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: "one of perfumery's most precious", when: { cue: 'precious' } }],
      lines: [
        { segs: [{ t: 'Agarwood from', cue: 'agarwood' }, { t: 'Laos.', big: true, hl: HL.amber, cue: 'Laos', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'precious' }, volume: 0.22 }] },
    // beat: light
    { id: 'light', framed: true,
      shots: [
        { src: I('note-narcissus'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-jasmine'), when: { cue: 'jasmine', offset: -2 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: '“like a comet”, LV says', when: { cue: 'comet' } }],
      lines: [
        { segs: [{ t: 'Darkness needs', cue: 'needs' }, { t: 'light.', big: true, hl: HL.gold, cue: 'light', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'jasmine', offset: -2 }, volume: 0.2 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/blackcurrant.jpg', name: 'Blackcurrant', when: { cue: 'Blackcurrant' } },
      { tier: 'Heart', img: 'img/notes/narcissus.jpg', name: 'Narcissus · jasmine', when: { cue: 'narcissus' } },
      { tier: 'Base', img: 'img/notes/agarwood.jpg', name: 'Agarwood · patchouli', when: { cue: 'agarwood' } },
    ],
    lines: [
      { segs: [{ t: 'At the base:', cue: 'agarwood' }, { t: 'agarwood and patchouli.', big: true, hl: HL.amber, cue: 'patchouli', br: true }], size: 120 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-alhambra-jean-lowe-matiere', house: 'Maison Alhambra', when: { cue: 'Maison' } },
      { id: 'x-bujairami-airy-oud', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-ca-grown-rose', house: 'CA Perfume', when: { cue: 'CA' } },
      { id: 'x-khadlaj-karus', house: 'Khadlaj', when: { cue: 'Khadlaj' } },
    ],
    lines: [{ segs: [{ t: 'Six houses', big: true, hl: HL.twist, cue: 'Six' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: '“I always use code names”', when: { cue: 'always' } }],
    lines: [
      { segs: [{ t: 'Its code name:', cue: 'code' }, { t: 'Back to Black.', big: true, hl: HL.smoke, cue: 'Back', br: true }], size: 160 },
    ],
    dust: { cue: 'Back' } },
  // beat: app
  app: { screen: 'screens/frag-mn-like.jpg', dupes: 'screens/frag-mn-ui-like.png', scrollTo: 1489, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'own', offset: 6 }, follow: { cue: 'Follow' }, text: 'Black Afgano.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'darkest perfume.', big: true, hl: HL.twist, cue: 'darkest', br: true }], size: 130 },
    ] },
})
