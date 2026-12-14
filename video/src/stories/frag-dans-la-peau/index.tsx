// Fragrance Story, episode 4 (the LV line, 2026-12-14): Louis Vuitton Dans la Peau. The open loop: real LV leather is
// inside the perfume, but you can't squeeze a bag into a bottle (leather, frosted in the corner badge, "How did they do
// it?") until the payoff: after distillation failed, they soaked the leather in alcohol. Peaks: the name ("I have you
// under my skin"), the artisans' leftover scraps, the secret, the disaster; then the notes, the two houses that copied
// it, the payoff, the app and the comment ask. Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-dans-la-peau/${f}.jpg`

export const beats = fragBeats({
  hero: 40500,
  script,
  loop: { img: 'img/notes/leather.jpg', teaser: 'How did they do it?', at: { cue: 'how' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Dans' },
    lines: [
      { segs: [{ t: 'Dans la Peau.', big: true, hl: HL.amber, cue: 'Dans' }], size: 160 },
      { segs: [{ t: 'Real Louis Vuitton', cue: 'real' }, { t: 'leather inside.', big: true, hl: HL.gold, cue: 'leather', br: true }], size: 140 },
      { segs: [{ t: 'A bag', cue: 'bag' }, { t: 'in a bottle?', big: true, hl: HL.twist, cue: 'bottle', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: skin
    { id: 'skin', framed: true,
      shots: [
        { src: I('cap'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
        { src: I('circle'), when: { cue: 'France', offset: -3 }, contain: true, fill: '#f6f4f1', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: '“in the skin”', when: { cue: 'skin' } }],
      lines: [
        { segs: [{ t: 'In French:', cue: 'means' }, { t: 'in the skin.', big: true, hl: HL.amber, cue: 'skin', br: true }], size: 160 },
        { segs: [{ t: 'In love, you say:', cue: 'love' }, { t: 'I have you under my skin.', big: true, hl: HL.rose, cue: 'under', br: true }], size: 100 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'France', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'skin' }, volume: 0.24 }] },
    // beat: real
    { id: 'real', framed: true,
      shots: [
        { src: I('shelf'), when: { at: 0 }, focus: ['50% 60%', '50% 55%'], zoom: [1.05, 1.18] },
        { src: I('workshop'), when: { cue: 'asked', offset: -3 }, focus: ['55% 50%', '58% 55%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'their leftover scraps', when: { cue: 'leftover' } }],
      lines: [
        { segs: [{ t: 'Most leather notes:', cue: 'Most' }, { t: 'synthetics.', big: true, hl: HL.smoke, cue: 'synthetics', br: true }], size: 150 },
        { segs: [{ t: 'He wanted', cue: 'wanted' }, { t: 'the real thing.', big: true, hl: HL.gold, cue: 'real', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'asked', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'leftover' }, volume: 0.24 }] },
    // beat: secret
    { id: 'secret', framed: true,
      shots: [{ src: I('trunk'), when: { at: 0 }, focus: ['50% 50%', '45% 55%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'sent to his brother', when: { cue: 'brother' } }],
      lines: [
        { segs: [{ t: 'Sent to his', cue: 'sent' }, { t: 'brother.', big: true, hl: HL.amber, cue: 'brother', br: true }], size: 160 },
        { segs: [{ t: 'To keep it', cue: 'keep' }, { t: 'a secret.', big: true, hl: HL.twist, cue: 'secret', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'brother' }, volume: 0.24 }] },
    // beat: disaster
    { id: 'disaster',
      bottles: [{ id: 40500, x: 540, h: 520, when: { at: 0 }, label: 'Dans la Peau · 2016' }],
      pills: [{ text: 'steam distillation', when: { cue: 'steam' } }, { text: 'classic extraction', when: { cue: 'classic' } }],
      lines: [
        { segs: [{ t: 'Distilled? Extracted?', cue: 'steam' }, { t: 'In his words:', cue: 'words', br: true }], size: 120 },
        { segs: [{ t: 'a disaster.', big: true, hl: HL.twist, cue: 'disaster' }], size: 170 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'disaster' }, volume: 0.22 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/apricot.jpg', name: 'Candied apricot', when: { cue: 'apricot' } },
      { tier: 'Heart', img: 'img/notes/jasmine.jpg', name: 'Jasmine · narcissus', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/leather.jpg', name: 'Leather · musk', when: { cue: 'chorus' } },
    ],
    lines: [
      { segs: [{ t: 'Around the leather:', cue: 'Around' }, { t: 'candied apricot.', big: true, hl: HL.amber, cue: 'apricot', br: true }], size: 120 },
      { segs: [{ t: 'And', cue: 'and' }, { t: 'a chorus of musk.', big: true, hl: HL.rose, cue: 'chorus', br: true }], size: 130 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-mod-within', house: 'Mod Fragrances', when: { cue: 'Mod' } },
      { id: 'x-yom-layl-tenenbaum', house: 'Yom & Layl', when: { cue: 'Yom' } },
    ],
    lines: [{ segs: [{ t: 'Only', cue: 'Only' }, { t: 'two copies.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'soaked in alcohol', when: { cue: 'soaked' } }, { text: 'a world first, LV says', when: { cue: 'world' } }],
    lines: [
      { segs: [{ t: 'So what', cue: 'what' }, { t: 'worked?', big: true, hl: HL.gold, cue: 'worked', br: true }], size: 160 },
      { segs: [{ t: 'They soaked the leather', cue: 'soaked' }, { t: 'in alcohol.', big: true, hl: HL.twist, cue: 'alcohol', br: true }], size: 150 },
    ],
    dust: { cue: 'alcohol' } },
  // beat: app
  app: { screen: 'screens/frag-dlp-like.jpg', dupes: 'screens/frag-dlp-ui-like.png', scrollTo: 1408, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Tuscan Leather.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'favourite leather perfume.', big: true, hl: HL.twist, cue: 'favourite', br: true }], size: 100 },
    ] },
})
