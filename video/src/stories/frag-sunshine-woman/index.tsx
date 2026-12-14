// Fragrance Story (Amouage run, 2026-12-14): Amouage Sunshine Woman (2014). The open loop: the collection it opened was
// named after someone (a frosted watercolour in the corner badge) until the payoff: Christopher Chong's spaniel, Georgie,
// whose pedigree name was Midnight Flower. Peaks: Chong wanted light ("moody, dark and scary"), davana from southern
// India, the sky-blue box with a golden sun; three twins on stage. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-sunshine-woman/${f}.jpg`

export const beats = fragBeats({
  hero: 28182,
  script,
  loop: { img: I('georgie-midnight-flower-watercolour-cfb'), teaser: 'Named after who?', at: { cue: 'belonged' } },
  // beat: name
  name: { plinth: 'Amouage', dust: { cue: 'Sunshine' },
    lines: [
      { segs: [{ t: 'Sunshine.', big: true, hl: HL.citrus, cue: 'Sunshine' }], size: 160 },
      { segs: [{ t: 'The first of', cue: 'first' }, { t: 'Midnight Flower.', big: true, hl: HL.blue, cue: 'Midnight', br: true }], size: 140 },
    ] },
  peaks: [
    // beat: light
    { id: 'light', framed: true,
      shots: [{ src: I('amouage-sunshine-bottle'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.6, 2.0] }],
      pills: [{ text: 'Christopher Chong, creative director', when: { cue: 'Christopher' } }],
      lines: [
        { segs: [{ t: 'He wanted', cue: 'wanted' }, { t: 'light.', big: true, hl: HL.citrus, cue: 'light', br: true }], size: 160 },
        { segs: [{ t: 'Not moody,', cue: 'moody' }, { t: 'dark and scary.', big: true, hl: HL.smoke, cue: 'dark', br: true }], size: 140 },
      ] },
    // beat: davana
    { id: 'davana', framed: true,
      shots: [
        { src: I('amouage-note-davana'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-davana-fimgs907'), when: { cue: 'oil' }, focus: ['50% 50%', '55% 50%'], zoom: [1.05, 1.18] },
      ],
      pills: [{ text: 'southern India · cut by hand', when: { cue: 'cut' } }],
      lines: [
        { segs: [{ t: 'It opens on', cue: 'opens' }, { t: 'davana.', big: true, hl: HL.green, cue: 'davana', br: true }], size: 160 },
        { segs: [{ t: 'Syrupy and', cue: 'syrupy' }, { t: 'fruity.', big: true, hl: HL.amber, cue: 'fruity', br: true }], size: 150 },
      ] },
    // beat: box
    { id: 'box', framed: true,
      shots: [{ src: I('amouage-sunshine-box'), when: { at: 0 }, focus: ['50% 50%', '50% 48%'], zoom: [1.5, 1.9] }],
      lines: [
        { segs: [{ t: 'Sky blue,', cue: 'sky' }, { t: 'a golden sun.', big: true, hl: HL.gold, cue: 'golden', br: true }], size: 150 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/almond.jpg', name: 'Almond', when: { cue: 'almond' } },
      { tier: 'Heart', img: I('note-osmanthus-fimgs10'), name: 'Osmanthus', when: { cue: 'osmanthus' } },
      { tier: 'Base', img: 'img/notes/tobacco.jpg', name: 'Blond tobacco', when: { cue: 'tobacco' } },
    ],
    lines: [
      { segs: [{ t: 'Osmanthus and', cue: 'osmanthus' }, { t: 'jasmine.', big: true, hl: HL.citrus, cue: 'jasmine', br: true }], size: 150 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-dua-mrs-sunshine', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-hk-joyful', house: 'HK Perfumes', when: { cue: 'HK' } },
      { id: 'x-fragrenza-brandy-star', house: 'Fragrenza', when: { cue: 'Fragrenza' } },
    ],
    lines: [
      { segs: [{ t: 'Three houses', big: true, hl: HL.twist, cue: 'Three' }, { t: 'made their own.', cue: 'made', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Midnight Flower = Georgie', when: { cue: 'Georgie' } }, { text: '“part of my smelling process”', when: { cue: 'smelling' } }],
    lines: [
      { segs: [{ t: 'His spaniel,', cue: 'spaniel' }, { t: 'Georgie.', big: true, hl: HL.rose, cue: 'Georgie', br: true }], size: 160 },
      { segs: [{ t: 'Sunshine is', cue: 'Sunshine' }, { t: 'her collection.', big: true, hl: HL.citrus, cue: 'collection', br: true }], size: 140 },
    ],
    dust: { cue: 'collection' } },
  // beat: app
  app: { screen: 'screens/frag-sun-like.jpg', dupes: 'screens/frag-sun-ui-like.png', scrollTo: 1474, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Biscuit. Yes.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: "Comment your", cue: 'comment' }, { t: "pet's name.", big: true, hl: HL.twist, cue: 'pet', br: true }], size: 140 },
    ] },
})
