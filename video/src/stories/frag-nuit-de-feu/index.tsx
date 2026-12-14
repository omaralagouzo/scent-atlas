// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Nuit de Feu (2020). The open loop: a desert perfume named
// night of fire: why fire? (the bottle under a night sky, frosted in the corner badge) until the payoff: desert nights
// freeze; travellers around a fire, and its smoke is the incense. Peaks: real leather from LV's own workshop, three
// incenses, made for the Middle East first; then the notes, six houses that copied it, the payoff, the app, the ask.
// Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-nuit-de-feu/${f}.jpg`

export const beats = fragBeats({
  hero: 60031,
  script,
  loop: { img: I('bottle_fire_sky_press'), teaser: 'Why fire?', at: { cue: 'why' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Nuit' },
    lines: [
      { segs: [{ t: 'Nuit de Feu.', big: true, hl: HL.amber, cue: 'Nuit' }], size: 160 },
      { segs: [{ t: 'A desert perfume called', cue: 'But' }, { t: 'night of fire.', big: true, hl: HL.twist, cue: 'night', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: leather
    { id: 'leather', framed: true,
      shots: [{ src: I('asnieres_workshop'), when: { at: 0 }, focus: ['50% 55%', '42% 55%'], zoom: [1.05, 1.18] }],
      pills: [{ text: "LV's own workshop · since 1859", when: { cue: 'open' } }],
      lines: [
        { segs: [{ t: 'It holds', cue: 'holds' }, { t: 'real leather.', big: true, hl: HL.gold, cue: 'real', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'open' }, volume: 0.24 }] },
    // beat: incense
    { id: 'incense', framed: true,
      shots: [{ src: I('incense_oud_smoke_press'), when: { at: 0 }, focus: ['50% 40%', '50% 50%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'white · Somaliland', when: { cue: 'white' } }, { text: 'black · extracted with smoke', when: { cue: 'black' } }, { text: 'a woody resin', when: { cue: 'resin' } }],
      lines: [
        { segs: [{ t: 'Three', big: true, hl: HL.amber, cue: 'three' }, { t: 'incenses.', big: true, hl: HL.smoke, cue: 'incenses' }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'white' }, volume: 0.22 }, { src: 'pop', when: { cue: 'black' }, volume: 0.22 }, { src: 'pop', when: { cue: 'resin' }, volume: 0.22 }] },
    // beat: first
    { id: 'first',
      bottles: [{ id: 60031, x: 540, h: 520, when: { at: 0 }, label: 'Nuit de Feu · 2020' }],
      lines: [
        { segs: [{ t: 'Made for', cue: 'made' }, { t: 'the Middle East.', big: true, hl: HL.gold, cue: 'Middle', br: true }], size: 140 },
        { segs: [{ t: 'Launched there', cue: 'launched' }, { t: 'first.', big: true, hl: HL.twist, cue: 'first', br: true }], size: 160 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'first' }, volume: 0.22 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/incense.jpg', name: 'White incense', when: { cue: 'White' } },
      { tier: 'Heart', img: 'img/notes/leather.jpg', name: 'Real leather', when: { cue: 'leather' } },
      { tier: 'Base', img: 'img/notes/oud.jpg', name: 'Assam oud', when: { cue: 'Assam' } },
    ],
    lines: [
      { segs: [{ t: 'At the heart:', cue: 'heart' }, { t: 'real leather.', big: true, hl: HL.gold, cue: 'leather', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-french-avenue-the-fire', house: 'French Avenue', when: { cue: 'French' } },
      { id: 'x-dua-darkside-of-leather', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-alexandria-night-of-fire', house: 'Alexandria', when: { cue: 'Alexandria' } },
      { id: 'x-hk-rose-wood', house: 'HK Perfumes', when: { cue: 'HK' } },
    ],
    lines: [{ segs: [{ t: 'Six houses', big: true, hl: HL.twist, cue: 'Six' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'desert nights freeze', when: { cue: 'freeze' } }, { text: 'the smoke is the incense', when: { cue: 'smoke' } }],
    lines: [
      { segs: [{ t: 'Desert nights', cue: 'desert' }, { t: 'freeze.', big: true, hl: HL.blue, cue: 'freeze', br: true }], size: 160 },
      { segs: [{ t: 'Its smoke:', cue: 'smoke' }, { t: 'the incense.', big: true, hl: HL.amber, cue: 'incense', br: true }], size: 150 },
    ],
    dust: { cue: 'incense' } },
  // beat: app
  app: { screen: 'screens/frag-ndf-like.jpg', dupes: 'screens/frag-ndf-ui-like.png', scrollTo: 1255, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'you', offset: 6 }, follow: { cue: 'Follow' }, text: 'By the Fireplace.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'campfire perfume.', big: true, hl: HL.twist, cue: 'campfire', br: true }], size: 120 },
    ] },
})
