// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Dancing Blossom (2021, Les Extraits). The open loop: four
// flowers, and one smells like a fruit, which one? (osmanthus, frosted in the corner badge) until the payoff: the
// osmanthus, tiny golden flowers from China that give the bouquet a note of apricot (LV). Peaks: five extraits at once
// at 30%, four flowers from three countries, the May rose; one twin. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-dancing-blossom/${f}.jpg`

export const beats = fragBeats({
  hero: 68358,
  script,
  loop: { img: I('frag_osmanthus'), teaser: 'Which flower?', at: { cue: 'Which' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Dancing' },
    lines: [
      { segs: [{ t: 'Dancing Blossom.', big: true, hl: HL.rose, cue: 'Dancing' }], size: 150 },
      { segs: [{ t: 'Four flowers.', big: true, hl: HL.num, cue: 'Four' }], size: 160 },
      { segs: [{ t: 'One smells like', cue: 'smells' }, { t: 'a fruit.', big: true, hl: HL.citrus, cue: 'fruit', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: five
    { id: 'five', framed: true,
      shots: [
        { src: I('dz_five_floating'), when: { at: 0 }, contain: true, focus: ['50% 50%', '50% 50%'], zoom: [1, 1.06] },
        { src: I('dz_db_campaign'), when: { cue: 'flower' }, focus: ['50% 45%', '50% 40%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: '30% perfume', when: { cue: 'thirty' } }],
      lines: [
        { segs: [{ t: 'Five extraits', big: true, hl: HL.gold, cue: 'five' }, { t: 'at once.', cue: 'once', br: true }], size: 150 },
        { segs: [{ t: 'This is', cue: 'This' }, { t: 'the flower.', big: true, hl: HL.rose, cue: 'flower', br: true }], size: 160 },
      ] },
    // beat: countries
    { id: 'countries', framed: true,
      shots: [{ src: I('lux_db_ingredients'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'rose · Grasse', when: { cue: 'Grasse' } }, { text: 'jasmine · China', when: { cue: 'China' } }, { text: 'tuberose · India', when: { cue: 'India' } }, { text: '+ one more', when: { cue: 'more' } }],
      lines: [
        { segs: [{ t: 'Four flowers,', cue: 'Four' }, { t: 'three countries.', big: true, hl: HL.num, cue: 'three', br: true }], size: 150 },
      ] },
    // beat: rose
    { id: 'rose', framed: true,
      shots: [{ src: I('frag_rose'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'by hand · early morning', when: { cue: 'hand' } }],
      lines: [
        { segs: [{ t: 'Picked only in', cue: 'picked' }, { t: 'May.', big: true, hl: HL.rose, cue: 'May', br: true }], size: 160 },
        { segs: [{ t: 'Lemon, tea,', cue: 'lemon' }, { t: 'and spice.', big: true, hl: HL.amber, cue: 'spice', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: I('frag_osmanthus'), name: 'Osmanthus', when: { cue: 'Osmanthus' } },
      { tier: 'Heart', img: 'img/notes/jasmine-sambac.jpg', name: 'Jasmine · tuberose', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/rose.jpg', name: 'May rose', when: { cue: 'May' } },
    ],
    lines: [
      { segs: [{ t: 'Jasmine and', cue: 'jasmine' }, { t: 'tuberose.', big: true, hl: HL.rose, cue: 'tuberose', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [{ id: 'x-dancing-blossom-dua', house: 'Dua', when: { cue: 'Dua' } }],
    lines: [{ segs: [{ t: 'Only', cue: 'Only' }, { t: 'one copy.', big: true, hl: HL.twist, cue: 'one', br: true }], size: 160 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'tiny golden flowers · China', when: { cue: 'tiny' } }, { text: 'apricot, Louis Vuitton says', when: { cue: 'apricot' } }],
    lines: [
      { segs: [{ t: 'The fruit:', cue: 'fruit' }, { t: 'osmanthus.', big: true, hl: HL.citrus, cue: 'osmanthus', br: true }], size: 160 },
      { segs: [{ t: 'A note of', cue: 'note' }, { t: 'apricot.', big: true, hl: HL.amber, cue: 'apricot', br: true }], size: 160 },
    ],
    dust: { cue: 'osmanthus' } },
  // beat: app
  app: { screen: 'screens/frag-db-like.jpg', dupes: 'screens/frag-db-ui-like.png', scrollTo: 1176, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Portrait of a Lady.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'favourite rose.', big: true, hl: HL.rose, cue: 'favourite', br: true }], size: 140 },
    ] },
})
