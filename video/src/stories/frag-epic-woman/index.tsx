// Fragrance Story (Amouage run, 2026-12-14): Amouage Epic Woman (2009). The open loop: it started with an opera you've
// almost certainly heard; which one? (Puccini at the piano, frosted in the corner badge) until the payoff: Turandot, set
// in old Beijing, home of Nessun dorma; its creative director once trained as an opera singer. Peaks: a tribute to
// Silk Road trade, the jade-green bottle, Epic 56; Dua's two versions on stage. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-epic-woman/${f}.jpg`

export const beats = fragBeats({
  hero: 6538,
  script,
  loop: { img: I('loc-puccini-photo-1910'), teaser: 'Which opera?', at: { cue: 'heard' } },
  // beat: name
  name: { plinth: 'Amouage', dust: { cue: 'Epic' },
    lines: [
      { segs: [{ t: 'Epic Woman.', big: true, hl: HL.green, cue: 'Epic' }], size: 170 },
      { segs: [{ t: 'It started with', cue: 'started' }, { t: 'an opera.', big: true, hl: HL.rose, cue: 'opera', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: silk
    { id: 'silk', framed: true,
      shots: [
        { src: I('aic-tang-camel-and-rider'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-tea-fimgs106'), when: { cue: 'tea' }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'with Epic Man, its pair', when: { cue: 'pair' } }],
      lines: [
        { segs: [{ t: 'The treasures of', cue: 'treasures' }, { t: 'the Silk Road.', big: true, hl: HL.amber, cue: 'Silk', br: true }], size: 150 },
        { segs: [{ t: 'At its heart:', cue: 'keeps' }, { t: 'Chinese tea.', big: true, hl: HL.green, cue: 'Chinese', br: true }], size: 160 },
      ] },
    // beat: jade
    { id: 'jade', framed: true,
      shots: [
        { src: I('amouage-bottle-crop'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('aic-jadeite-snuff-bottle-qing'), when: { cue: 'jade' }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      lines: [
        { segs: [{ t: 'The green of', cue: 'green' }, { t: 'jade.', big: true, hl: HL.green, cue: 'jade', br: true }], size: 170 },
      ] },
    // beat: strength
    { id: 'strength', framed: true,
      shots: [{ src: I('amouage-epic56'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.6, 2.0] }],
      pills: [{ text: 'Epic 56 Woman', when: { cue: 'called' } }],
      lines: [
        { segs: [{ t: '56%', big: true, hl: HL.num, cue: 'fifty' }, { t: 'perfume oil.', cue: 'perfume', br: true }], size: 170 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/cinnamon.jpg', name: 'Cinnamon', when: { cue: 'Cinnamon' } },
      { tier: 'Heart', img: 'img/notes/rose.jpg', name: 'Rose', when: { cue: 'rose' } },
      { tier: 'Base', img: 'img/notes/oud.jpg', name: 'Oud', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'Rose and', cue: 'rose' }, { t: 'tea.', big: true, hl: HL.green, cue: 'tea', br: true }], size: 170 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-dua-mrs-sultans-elixir', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-dua-mrs-sultans-elixir-56', house: 'Dua · for Epic 56 Woman', when: { cue: 'second' } },
    ],
    lines: [
      { segs: [{ t: 'Dua made', cue: 'Dua' }, { t: 'two versions.', big: true, hl: HL.twist, cue: 'second', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Turandot · Puccini', when: { cue: 'Turandot' } }, { text: 'home of Nessun dorma', when: { cue: 'Nessun' } }],
    lines: [
      { segs: [{ t: 'The opera:', cue: 'Turandot' }, { t: 'Turandot.', big: true, hl: HL.rose, cue: 'Turandot', br: true }], size: 160 },
      { segs: [{ t: 'He trained as', cue: 'trained' }, { t: 'an opera singer.', big: true, hl: HL.gold, cue: 'singer', br: true }], size: 140 },
    ],
    dust: { cue: 'singer' } },
  // beat: app
  app: { screen: 'screens/frag-epi-like.jpg', dupes: 'screens/frag-epi-ui-like.png', scrollTo: 1617, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Clair de Lune.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'Which song would', cue: 'comment' }, { t: 'you bottle?', big: true, hl: HL.twist, cue: 'turn', br: true }], size: 140 },
    ] },
})
