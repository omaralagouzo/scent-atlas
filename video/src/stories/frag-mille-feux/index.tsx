// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Mille Feux (2016). The open loop: why is there a raspberry in a
// leather perfume? (a red Capucines bag, frosted in the corner badge) until the payoff: a handbag; a craftsman making a
// red Capucines, and red fruit in place of red flowers. Peaks: a thousand lights, the real LV leather it shares with
// Dans la Peau (the two bottles side by side), osmanthus from China; two twins. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-mille-feux/${f}.jpg`

export const beats = fragBeats({
  hero: 40497,
  script,
  loop: { img: I('capucines-lipstick-red'), teaser: 'Why a raspberry?', at: { cue: 'fruit' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Mille' },
    lines: [
      { segs: [{ t: 'Mille Feux.', big: true, hl: HL.amber, cue: 'Mille' }], size: 160 },
      { segs: [{ t: 'A leather perfume,', cue: 'leather' }, { t: 'with a raspberry.', big: true, hl: HL.rose, cue: 'raspberry', br: true }], size: 140 },
    ] },
  peaks: [
    // beat: lights
    { id: 'lights', framed: true,
      shots: [{ src: I('lv-glow'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'a golden ray · a starlit sky · fireworks', when: { cue: 'golden' } }],
      lines: [
        { segs: [{ t: 'It means', cue: 'means' }, { t: 'a thousand lights.', big: true, hl: HL.gold, cue: 'thousand', br: true }], size: 140 },
        { segs: [{ t: 'An ode to', cue: 'ode' }, { t: 'light.', big: true, hl: HL.citrus, cue: 'light', nth: 2, br: true }], size: 160 },
      ],
      dust: { cue: 'fireworks' } },
    // beat: leather
    { id: 'leather',
      bottles: [
        { id: 40497, x: 360, h: 470, when: { at: 0 }, label: 'Mille Feux' },
        { id: 40500, x: 720, h: 470, when: { cue: 'Dans' }, label: 'Dans la Peau' },
      ],
      lines: [
        { segs: [{ t: 'The leather is', cue: 'leather' }, { t: 'real.', big: true, hl: HL.amber, cue: 'real', br: true }], size: 160 },
        { segs: [{ t: 'The same as in', cue: 'same' }, { t: 'Dans la Peau.', big: true, hl: HL.twist, cue: 'Dans', br: true }], size: 150 },
      ],
      sfx: [{ src: 'glass-set-down', when: { cue: 'Dans' }, volume: 0.3 }] },
    // beat: osmanthus
    { id: 'osmanthus', framed: true,
      shots: [{ src: I('note-osmanthus'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'extracted right after picking', when: { cue: 'picking' } }, { text: 'apricot, LV says', when: { cue: 'apricot' } }],
      lines: [
        { segs: [{ t: 'The flower:', cue: 'flower' }, { t: 'osmanthus.', big: true, hl: HL.citrus, cue: 'osmanthus', br: true }], size: 160 },
        { segs: [{ t: 'It smells of', cue: 'smells' }, { t: 'apricot.', big: true, hl: HL.amber, cue: 'apricot', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/raspberry.jpg', name: 'Raspberry', when: { cue: 'Raspberry' } },
      { tier: 'Heart', img: I('note-osmanthus'), name: 'Osmanthus · iris · saffron', when: { cue: 'osmanthus' } },
      { tier: 'Base', img: 'img/notes/leather.jpg', name: 'Leather', when: { cue: 'leather' } },
    ],
    lines: [
      { segs: [{ t: 'Raspberry over', cue: 'Raspberry' }, { t: 'leather.', big: true, hl: HL.amber, cue: 'leather', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-fashionista', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-hk-phenomenal', house: 'HK Perfumes', when: { cue: 'HK' } },
    ],
    lines: [{ segs: [{ t: 'Two houses', big: true, hl: HL.twist, cue: 'Two' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'a red Capucines bag', when: { cue: 'Capucines' } }, { text: 'red flowers → a red fruit', when: { cue: 'fruit' } }],
    lines: [
      { segs: [{ t: 'The answer:', cue: 'answer' }, { t: 'a handbag.', big: true, hl: HL.rose, cue: 'handbag', br: true }], size: 160 },
      { segs: [{ t: 'A red fruit:', cue: 'fruit' }, { t: 'raspberry.', big: true, hl: HL.rose, cue: 'raspberry', br: true }], size: 160 },
    ],
    dust: { cue: 'raspberry' } },
  // beat: app
  app: { screen: 'screens/frag-mf-like.jpg', dupes: 'screens/frag-mf-ui-like.png', scrollTo: 1572, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Emerald green.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment a', cue: 'comment' }, { t: 'colour to bottle.', big: true, hl: HL.twist, cue: 'colour', br: true }], size: 140 },
    ] },
})
