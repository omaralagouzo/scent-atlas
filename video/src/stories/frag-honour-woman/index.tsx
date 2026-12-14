// Fragrance Story (Amouage run, 2026-12-14): Amouage Honour Woman (2011). The open loop: where did its perfumer do her
// research? (the 1904 Madama Butterfly poster, frosted in the corner badge) until the payoff: the opera; Alexandra Carlin
// saw Madama Butterfly at the Opéra Bastille, then told the story in white flowers. Peaks: each white flower plays a
// feeling, 28% oil and Honour 43; four twins on stage. The name's origin is never explained. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-honour-woman/${f}.jpg`

export const beats = fragBeats({
  hero: 12762,
  script,
  loop: { img: I('madama-butterfly-poster-1904-metlicovitz'), teaser: 'Where did she go?', at: { cue: 'somewhere' } },
  // beat: name
  name: { plinth: 'Amouage', dust: { cue: 'Honour' },
    lines: [
      { segs: [{ t: 'Honour.', big: true, hl: HL.gold, cue: 'Honour' }], size: 160 },
      { segs: [{ t: 'Researched where perfumers', cue: 'research' }, { t: 'never go.', big: true, hl: HL.twist, cue: 'never', br: true }], size: 140 },
    ] },
  peaks: [
    // beat: feelings
    { id: 'feelings', framed: true,
      shots: [
        { src: I('note-jasmine-fimgs14'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-gardenia-fimgs19'), when: { cue: 'gardenia' }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
        { src: I('note-lily-of-the-valley-fimgs109'), when: { cue: 'lily' }, focus: ['55% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'jasmine = attachment', when: { cue: 'attachment' } }, { text: 'gardenia = secret love', when: { cue: 'secret' } }],
      lines: [
        { segs: [{ t: 'Every flower is', cue: 'Every' }, { t: 'a feeling.', big: true, hl: HL.rose, cue: 'feeling', br: true }], size: 150 },
        { segs: [{ t: 'Purity of', cue: 'purity' }, { t: 'heart.', big: true, hl: HL.blue, cue: 'heart', br: true }], size: 160 },
      ] },
    // beat: strength
    { id: 'strength', framed: true,
      shots: [
        { src: I('amouage-honour-woman-bottle'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.6, 2.0] },
        { src: I('amouage-honour-43-bottle'), when: { cue: 'number' }, focus: ['50% 50%', '50% 45%'], zoom: [1.6, 2.0] },
      ],
      pills: [{ text: '28% perfume oil', when: { cue: 'twenty' } }, { text: 'Honour 43 · 43%', when: { cue: 'Forty', nth: 2 } }],
      lines: [
        { segs: [{ t: '28%', big: true, hl: HL.num, cue: 'twenty' }, { t: 'perfume oil.', cue: 'perfume', br: true }], size: 160 },
        { segs: [{ t: 'Honour 43:', cue: 'Honour' }, { t: '43%.', big: true, hl: HL.gold, cue: 'Forty', nth: 2, br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/pepper.jpg', name: 'Pepper', when: { cue: 'Pepper' } },
      { tier: 'Heart', img: 'img/notes/tuberose.jpg', name: 'Tuberose', when: { cue: 'tuberose' } },
      { tier: 'Base', img: 'img/notes/amber.jpg', name: 'Amber', when: { cue: 'amber' } },
    ],
    lines: [
      { segs: [{ t: 'Pepper and', cue: 'Pepper' }, { t: 'rhubarb.', big: true, hl: HL.rose, cue: 'rhubarb', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-dua-glory-for-her', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-ca-white-vow', house: 'CA Perfume', when: { cue: 'CA' } },
      { id: 'x-hk-optimistic', house: 'HK Perfumes', when: { cue: 'HK' } },
      { id: 'x-fragrenza-pepper-x', house: 'Fragrenza', when: { cue: 'Fragrenza' } },
    ],
    lines: [
      { segs: [{ t: 'Four houses', big: true, hl: HL.twist, cue: 'Four' }, { t: 'made their own.', cue: 'made', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Madama Butterfly', when: { cue: 'Butterfly' } }, { text: 'Opéra Bastille · Paris', when: { cue: 'Bastille' } }],
    lines: [
      { segs: [{ t: 'She went to', cue: 'The' }, { t: 'the opera.', big: true, hl: HL.rose, cue: 'opera', br: true }], size: 160 },
      { segs: [{ t: 'Told in', cue: 'told' }, { t: 'white flowers.', big: true, hl: HL.gold, cue: 'white', br: true }], size: 150 },
    ],
    dust: { cue: 'flowers' } },
  // beat: app
  app: { screen: 'screens/frag-hon-like.jpg', dupes: 'screens/frag-hon-ui-like.png', scrollTo: 1617, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Pride and Prejudice.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'Which story would', cue: 'comment' }, { t: 'you bottle?', big: true, hl: HL.twist, cue: 'turn', br: true }], size: 140 },
    ] },
})
