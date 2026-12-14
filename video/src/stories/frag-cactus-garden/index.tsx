// Fragrance Story, episode 3 (the LV line, 2026-12-14): Louis Vuitton Cactus Garden. The open loop: a perfume named
// after a cactus, but there's no cactus oil (Alex Israel's cactus box, frosted in the corner badge, "What's inside?")
// until the payoff: no cactus at all, the heart is maté. Peaks: the 2019 Los Angeles trio, Alex Israel's box, the
// dry-outside / wet-inside idea; then the notes, the houses that make their own now LV no longer sells it, the payoff,
// the app and the comment ask. Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-cactus-garden/${f}.jpg`

export const beats = fragBeats({
  hero: 53946,
  script,
  loop: { img: I('cactusbox'), teaser: "What's inside?", at: { cue: 'inside' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Cactus' },
    lines: [
      { segs: [{ t: 'Cactus Garden.', big: true, hl: HL.green, cue: 'Cactus' }], size: 150 },
      { segs: [{ t: 'No such thing as', cue: 'no' }, { t: 'cactus oil.', big: true, hl: HL.twist, cue: 'oil', br: true }], size: 150 },
      { segs: [{ t: "So what's", cue: 'whats' }, { t: 'inside?', big: true, hl: HL.gold, cue: 'inside', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: la
    { id: 'la', framed: true,
      shots: [{ src: I('trio'), when: { at: 0 }, contain: true, fill: '#eceae6', zoom: [1.0, 1.08] }],
      pills: [{ text: 'Sun Song · Cactus Garden · Afternoon Swim', when: { cue: 'three' } }, { text: 'a Los Angeles summer', when: { cue: 'Los' } }],
      lines: [
        { segs: [{ t: 'One of their first', cue: 'first' }, { t: 'Cologne Perfumes.', big: true, hl: HL.citrus, cue: 'Cologne', br: true }], size: 130 },
        { segs: [{ t: 'Back in', cue: 'twenty' }, { t: '2019.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'three' }, volume: 0.24 }, { src: 'pop', when: { cue: 'Los' }, volume: 0.22 }] },
    // beat: box
    { id: 'box', framed: true,
      shots: [
        { src: I('box'), when: { at: 0 }, focus: ['70% 55%', '72% 60%'], zoom: [1.05, 1.25] },
        { src: I('trunks'), when: { cue: 'Desperado', offset: -4 }, contain: true, fill: '#f4f2ee', focus: ['50% 70%', '50% 75%'], zoom: [1.4, 1.6] },
      ],
      pills: [{ text: 'art by Alex Israel', when: { cue: 'Alex' } }],
      lines: [
        { segs: [{ t: 'The green box is', cue: 'green' }, { t: 'art.', big: true, hl: HL.green, cue: 'art', br: true }], size: 170 },
        { segs: [{ t: 'A single cactus,', cue: 'single' }, { t: '“Desperado”.', big: true, hl: HL.gold, cue: 'Desperado', br: true }], size: 140 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Desperado', offset: -4 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Alex' }, volume: 0.24 }] },
    // beat: idea
    { id: 'idea',
      bottles: [{ id: 53946, x: 540, h: 520, when: { at: 0 }, label: 'Cactus Garden · 2019' }],
      pills: [{ text: 'dry outside', when: { cue: 'dry' } }, { text: 'cool, wet inside', when: { cue: 'wet' } }],
      lines: [
        { segs: [{ t: 'The idea:', cue: 'idea' }, { t: 'a contrast.', big: true, hl: HL.twist, cue: 'contrast', br: true }], size: 150 },
        { segs: [{ t: 'Dry outside,', big: true, hl: HL.gold, cue: 'dry' }, { t: 'wet inside.', big: true, hl: HL.blue, cue: 'wet', br: true }], size: 140 },
      ],
      dust: { cue: 'wet' },
      sfx: [{ src: 'sparkle-chime', when: { cue: 'wet' }, volume: 0.22 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/bergamot.jpg', name: 'Calabrian bergamot', when: { cue: 'Calabrian' } },
      { tier: 'Top', img: 'img/notes/lemongrass.jpg', name: 'Lemongrass', when: { cue: 'lemongrass' } },
      { tier: 'Heart', img: 'img/notes/mate.jpg', name: 'Maté', when: { cue: 'heart' } },
    ],
    lines: [
      { segs: [{ t: 'Calabrian bergamot,', big: true, hl: HL.citrus, cue: 'Calabrian' }, { t: 'more bitter.', cue: 'bitter', br: true }], size: 120 },
      { segs: [{ t: 'And at the heart:', cue: 'heart' }, { t: 'maté.', big: true, hl: HL.green, cue: 'heart', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-alhambra-verde-aura', house: 'Maison Alhambra', when: { cue: 'Maison' } },
      { id: 'x-bujairami-arizona', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-yom-layl-cactarium', house: 'Yom & Layl', when: { cue: 'Yom' } },
      { id: 'x-dua-garden-of-thorns', house: 'The Dua Brand', when: { cue: 'Dua' } },
    ],
    lines: [{ segs: [{ t: 'No longer sold, so', cue: 'longer' }, { t: 'others make their own.', big: true, hl: HL.twist, cue: 'other', br: true }], size: 110 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'no cactus at all', when: { cue: 'isn' } }, { text: 'maté · a smoky tea leaf', when: { cue: 'smoky' } }],
    lines: [
      { segs: [{ t: "So where's", cue: 'wheres' }, { t: 'the cactus?', big: true, hl: HL.green, cue: 'cactus', br: true }], size: 150 },
      { segs: [{ t: 'There isn’t one.', big: true, hl: HL.twist, cue: 'isn' }, { t: 'It’s maté.', cue: 'heart', br: true }], size: 140 },
    ],
    dust: { cue: 'central' } },
  // beat: app
  app: { screen: 'screens/frag-cg-like.jpg', dupes: 'screens/frag-cg-ui-like.png', scrollTo: 1170, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'own', offset: 6 }, follow: { cue: 'Follow' }, text: 'Acqua di Giò.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'freshest one you own.', big: true, hl: HL.twist, cue: 'freshest', br: true }], size: 110 },
    ] },
})
