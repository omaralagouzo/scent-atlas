// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Étoile Filante (2021). The open loop: he first smelled its
// heart at eleven in his father's lab, then found it again far from home: where? (osmanthus and magnolia, frosted in the
// corner badge) until the payoff: a flower market in China at nightfall, the two flowers in the air, 'self-evident'.
// Peaks: osmanthus is beaten from the branches (3,000 kg for 1 kg), apricot, cassis, peach skin and a strawberry on top;
// three twins all named after a star. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-etoile-filante/${f}.jpg`

export const beats = fragBeats({
  hero: 64314,
  script,
  loop: { img: I('lv-osmanthus-magnolia-crop'), teaser: 'Where?', at: { cue: 'Where' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Filante' },
    lines: [
      { segs: [{ t: 'Étoile Filante.', big: true, hl: HL.gold, cue: 'Filante' }], size: 150 },
      { segs: [{ t: 'First smelled at', cue: 'smelled' }, { t: 'eleven.', big: true, hl: HL.num, cue: 'eleven', br: true }], size: 160 },
      { segs: [{ t: 'Found again', cue: 'found' }, { t: 'far from home.', big: true, hl: HL.twist, cue: 'far', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: beaten
    { id: 'beaten', framed: true,
      shots: [{ src: I('note-osmanthus-fimgs10'), when: { at: 0 }, focus: ['50% 50%', '50% 55%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'branches hit with long sticks', when: { cue: 'sticks' } }, { text: '3,000 kg of flowers → 1 kg', when: { cue: 'kilo', nth: 2 } }],
      lines: [
        { segs: [{ t: 'The heart:', cue: 'heart' }, { t: 'osmanthus.', big: true, hl: HL.citrus, cue: 'osmanthus', br: true }], size: 160 },
        { segs: [{ t: 'The flowers', cue: 'flowers' }, { t: 'rain down.', big: true, hl: HL.gold, cue: 'rain', br: true }], size: 160 },
        { segs: [{ t: '3,000 kilos', big: true, hl: HL.num, cue: 'three' }, { t: 'for one kilo.', cue: 'make', br: true }], size: 150 },
      ] },
    // beat: fruit
    { id: 'fruit', framed: true,
      shots: [
        { src: I('lv-etoile-bottle-glow-crop'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: 'img/notes/apricot.jpg', when: { cue: 'apricot' }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: 'img/notes/peach.jpg', when: { cue: 'peach' }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-strawberry'), when: { cue: 'strawberry' }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'apricot · cassis · peach skin, LV says', when: { cue: 'peach' } }],
      lines: [
        { segs: [{ t: 'Apricot and', cue: 'apricot' }, { t: 'cassis.', big: true, hl: HL.amber, cue: 'cassis', br: true }], size: 160 },
        { segs: [{ t: 'And on top,', cue: 'sun' }, { t: 'strawberry.', big: true, hl: HL.rose, cue: 'strawberry', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: I('note-strawberry'), name: 'Strawberry', when: { cue: 'Strawberry' } },
      { tier: 'Heart', img: I('note-magnolia'), name: 'Osmanthus · magnolia', when: { cue: 'osmanthus' } },
      { tier: 'Base', img: 'img/notes/white-musk.jpg', name: 'White musk', when: { cue: 'white' } },
    ],
    lines: [
      { segs: [{ t: 'Osmanthus and', cue: 'osmanthus' }, { t: 'magnolia.', big: true, hl: HL.rose, cue: 'magnolia', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-etoile-filante-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-etoile-filante-alexandria', house: 'Alexandria', when: { cue: 'Alexandria' } },
      { id: 'x-etoile-filante-bujairami', house: 'Bujairami', when: { cue: 'Bujairami' } },
    ],
    pill: { text: 'Wish on a Star · Shooting Star · Falling Star', when: { cue: 'Bujairami' } },
    lines: [
      { segs: [{ t: 'Three houses', big: true, hl: HL.twist, cue: 'Three' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 },
      { segs: [{ t: 'All named after', cue: 'named' }, { t: 'a star.', big: true, hl: HL.gold, cue: 'star', br: true }], size: 160 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'osmanthus + magnolia in the air', when: { cue: 'drifting' } }, { text: '“self-evident”', when: { cue: 'self' } }],
    lines: [
      { segs: [{ t: 'A flower market in', cue: 'flower' }, { t: 'China.', big: true, hl: HL.twist, cue: 'China', br: true }], size: 160 },
      { segs: [{ t: 'At', cue: 'nightfall' }, { t: 'nightfall.', big: true, hl: HL.blue, cue: 'nightfall', br: true }], size: 160 },
    ],
    dust: { cue: 'nightfall' } },
  // beat: app
  app: { screen: 'screens/frag-ef-like.jpg', dupes: 'screens/frag-ef-ui-like.png', scrollTo: 1414, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'childhood', offset: 6 }, follow: { cue: 'Follow' }, text: 'Grandma’s kitchen.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment a smell from', cue: 'comment' }, { t: 'childhood.', big: true, hl: HL.amber, cue: 'childhood', br: true }], size: 140 },
    ] },
})
