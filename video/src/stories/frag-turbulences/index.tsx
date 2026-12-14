// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Turbulences (2016). The open loop: made to bottle one
// moment from the perfumer's life, so which one? (jasmine, frosted in the corner badge) until the payoff: midnight in
// August, walking with his father in the garden when jasmine met tuberose (his words). Peaks: 2,000 jasmines and 1,000
// tuberoses in his garden, Grasse's sea and mountain breezes, 'the most narcotic of flowers'. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-turbulences/${f}.jpg`

export const beats = fragBeats({
  hero: 40499,
  script,
  loop: { img: I('note-jasmine'), teaser: 'Which moment?', at: { cue: 'which' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Turbulences' },
    lines: [
      { segs: [{ t: 'Turbulences.', big: true, hl: HL.rose, cue: 'Turbulences' }], size: 160 },
      { segs: [{ t: 'One single moment,', cue: 'single' }, { t: 'in a bottle.', big: true, hl: HL.twist, cue: 'bottle', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: garden
    { id: 'garden', framed: true,
      shots: [{ src: I('note-tuberose'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'his own garden, in Grasse', when: { cue: 'garden' } }],
      lines: [
        { segs: [{ t: '2,000 jasmines.', big: true, hl: HL.num, cue: 'jasmine' }], size: 160 },
        { segs: [{ t: '1,000 tuberoses.', big: true, hl: HL.num, cue: 'tuberoses' }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'jasmine' }, volume: 0.22 }, { src: 'pop', when: { cue: 'tuberoses' }, volume: 0.22 }] },
    // beat: breeze
    { id: 'breeze', framed: true,
      shots: [{ src: I('garden-fontaines-parfumees-lv-film'), when: { at: 0 }, focus: ['60% 35%', '60% 40%'], zoom: [1.05, 1.15] }],
      pills: [{ text: 'sea breeze · morning', when: { cue: 'sea' } }, { text: 'mountain breeze · night', when: { cue: 'mountain' } }],
      lines: [
        { segs: [{ t: 'The secret is', cue: 'secret' }, { t: 'the air.', big: true, hl: HL.blue, cue: 'air', br: true }], size: 160 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'sea' }, volume: 0.2 }] },
    // beat: love
    { id: 'love', framed: true,
      shots: [{ src: I('bottle-floating-wallpaper'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] }],
      lines: [
        { segs: [{ t: 'The most', cue: 'most' }, { t: 'narcotic flower.', big: true, hl: HL.rose, cue: 'narcotic', br: true }], size: 140 },
        { segs: [{ t: 'Love at', cue: 'love' }, { t: 'first sight.', big: true, hl: HL.twist, cue: 'first', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/jasmine.jpg', name: 'Jasmine', when: { cue: 'Jasmine' } },
      { tier: 'Heart', img: 'img/notes/tuberose.jpg', name: 'Tuberose · rose', when: { cue: 'tuberose' } },
      { tier: 'Base', img: 'img/notes/leather.jpg', name: 'A touch of leather', when: { cue: 'leather' } },
    ],
    lines: [
      { segs: [{ t: 'At the heart:', cue: 'heart' }, { t: 'tuberose.', big: true, hl: HL.rose, cue: 'tuberose', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-dua-chaotic-tuberose', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-bujairami-vortex', house: 'Bujairami', when: { cue: 'Bujairami' } },
    ],
    lines: [{ segs: [{ t: 'Only', cue: 'Only' }, { t: 'two copies.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'midnight · August', when: { cue: 'Midnight' } }, { text: 'with his father, also a perfumer', when: { cue: 'father' } }],
    lines: [
      { segs: [{ t: 'Jasmine met', cue: 'jasmine' }, { t: 'tuberose.', big: true, hl: HL.rose, cue: 'tuberose', br: true }], size: 160 },
      { segs: [{ t: '“I\'m still', cue: 'still' }, { t: 'impressed.”', big: true, hl: HL.gold, cue: 'impressed', br: true }], size: 160 },
    ],
    dust: { cue: 'stopped' } },
  // beat: app
  app: { screen: 'screens/frag-tb-like.jpg', dupes: 'screens/frag-tb-ui-like.png', scrollTo: 1414, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'tracks', offset: 6 }, follow: { cue: 'Follow' }, text: 'Night-blooming jasmine.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment a smell that', cue: 'comment' }, { t: 'stops you.', big: true, hl: HL.twist, cue: 'stops', br: true }], size: 140 },
    ] },
})
