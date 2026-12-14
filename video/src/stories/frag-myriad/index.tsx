// Fragrance Story, episode 2 (the LV line, 2026-12-14): Louis Vuitton Myriad. The open loop: the perfumer hunted three
// years for one ingredient, and LV made sure nobody else could have it (the oud wood, frosted in the corner badge until
// the payoff: one supplier in Bangladesh, all of it reserved). Peaks: oud = black gold, Frank Gehry's crumpled-aluminium
// cap, why "Myriad" (black made of a thousand colours); then the notes, the three houses that copied it, the payoff,
// the app and the comment ask. Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-myriad/${f}.jpg`
const C = (f: string) => `clips/frag-myriad/${f}.mp4`
const LV = '@louisvuitton'

export const beats = fragBeats({
  hero: 85363,
  script,
  loop: { img: I('oudwood'), teaser: 'What did LV do?', at: { cue: 'nobody' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Myriad' },
    lines: [
      { segs: [{ t: 'Myriad.', big: true, hl: HL.rose, cue: 'Myriad' }], size: 170 },
      { segs: [{ t: '3 years hunting for', cue: 'spent' }, { t: 'one ingredient.', big: true, hl: HL.num, cue: 'one', br: true }], size: 140 },
      { segs: [{ t: 'Then made sure', cue: 'made' }, { t: 'nobody else could.', big: true, hl: HL.twist, cue: 'nobody', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: gold
    { id: 'gold', framed: true,
      shots: [
        { src: C('oud'), when: { at: 0 }, credit: LV, zoom: [1.0, 1.06] },
        { src: I('oudwood'), when: { cue: 'black', offset: -3 }, zoom: [1.0, 1.08] },
        { src: I('pr6'), when: { cue: 'costs', offset: -3 }, focus: ['50% 55%', '50% 50%'], zoom: [1.0, 1.1] },
      ],
      pills: [{ text: 'as costly as gold, he says', when: { cue: 'costs' } }],
      lines: [
        { segs: [{ t: 'That ingredient:', cue: 'That' }, { t: 'oud.', big: true, hl: HL.amber, cue: 'oud', br: true }], size: 170 },
        { segs: [{ t: "Perfumery's", cue: 'perfumery' }, { t: 'black gold.', big: true, hl: HL.gold, cue: 'black', br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'black', offset: -3 }, volume: 0.2 }, { src: 'card-swipe', when: { cue: 'costs', offset: -3 }, volume: 0.18 }, { src: 'pop', when: { cue: 'costs' }, volume: 0.24 }] },
    // beat: cap
    { id: 'cap', framed: true,
      shots: [
        { src: C('cap'), when: { at: 0 }, credit: LV, zoom: [1.0, 1.05] },
        { src: I('pr1'), when: { cue: 'architect', offset: -3 }, focus: ['50% 45%', '50% 40%'], zoom: [1.25, 1.35] },
        { src: I('pr2'), when: { cue: 'crumpling', offset: -3 }, focus: ['54% 55%', '54% 50%'], zoom: [1.2, 1.32] },
      ],
      pills: [{ text: 'a sheet of aluminium', when: { cue: 'sheet' } }],
      lines: [
        { segs: [{ t: 'A cap by', cue: 'cap' }, { t: 'Frank Gehry.', big: true, hl: HL.gold, cue: 'Frank', br: true }], size: 160 },
        { segs: [{ t: "The architect's first", cue: 'first' }, { t: 'perfume bottle.', big: true, hl: HL.twist, cue: 'perfume', br: true }], size: 140 },
        { segs: [{ t: 'Shaped by', cue: 'crumpling' }, { t: 'crumpling metal.', big: true, hl: HL.smoke, cue: 'sheet', br: true }], size: 140 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'architect', offset: -3 }, volume: 0.2 }, { src: 'card-swipe', when: { cue: 'crumpling', offset: -3 }, volume: 0.2 }] },
    // beat: why
    { id: 'why', framed: true,
      shots: [
        { src: C('drop'), when: { at: 0 }, credit: LV, zoom: [1.0, 1.05] },
        { src: C('metal'), when: { cue: 'says' }, credit: LV, zoom: [1.0, 1.04] },
        { src: C('hero'), when: { cue: 'black', offset: -3 }, credit: LV, zoom: [1.0, 1.04] },
      ],
      pills: [{ text: 'like light through a diamond', when: { cue: 'diamond' } }],
      lines: [
        { segs: [{ t: 'Why', cue: 'Why' }, { t: 'Myriad?', big: true, hl: HL.rose, cue: 'Myriad', br: true }], size: 170 },
        { segs: [{ t: 'Black, made of', cue: 'black' }, { t: 'a thousand colours.', big: true, hl: HL.twist, cue: 'thousand', br: true }], size: 120 },
      ],
      dust: { cue: 'thousand' },
      sfx: [{ src: 'card-swipe', when: { cue: 'says' }, volume: 0.18 }, { src: 'sparkle-chime', when: { cue: 'thousand' }, volume: 0.22 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/saffron.jpg', name: 'Saffron', when: { cue: 'saffron' } },
      { tier: 'Heart', img: 'img/notes/rose.jpg', name: 'Bulgarian & May rose', when: { cue: 'Bulgarian' } },
      { tier: 'Base', img: 'img/notes/oud.jpg', name: 'Oud · cacao · musk', when: { cue: 'oud' } },
    ],
    lines: [
      { segs: [{ t: 'Bulgarian and May rose', big: true, hl: HL.rose, cue: 'Bulgarian' }, { t: 'from Grasse.', cue: 'Grasse', br: true }], size: 110 },
      { segs: [{ t: 'The rose makes the oud', cue: 'says' }, { t: 'more tactile.', big: true, hl: HL.amber, cue: 'more', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-at-last', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-dua-oud-kissed-roses', house: 'The Dua Brand', when: { cue: 'Dua' } },
      { id: 'x-yom-layl-bay-had', house: 'Yom & Layl', when: { cue: 'Yom' } },
    ],
    lines: [{ segs: [{ t: 'Only a few', cue: 'Only' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'one supplier · Bangladesh', when: { cue: 'Bangladesh' } }, { text: 'all of it, reserved for LV', when: { cue: 'reserved' } }],
    lines: [
      { segs: [{ t: 'So what did', cue: 'what' }, { t: 'they do?', big: true, hl: HL.rose, cue: 'do', br: true }], size: 150 },
      { segs: [{ t: 'They say they', cue: 'say' }, { t: 'reserved all of it.', big: true, hl: HL.twist, cue: 'reserved', br: true }], size: 130 },
    ],
    dust: { cue: 'reserved' } },
  // beat: app
  app: { screen: 'screens/frag-myr-like.jpg', dupes: 'screens/frag-myr-ui-like.png', scrollTo: 1423, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'own', offset: 6 }, follow: { cue: 'Follow' }, text: 'Baccarat Rouge 540.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'priciest one you own.', big: true, hl: HL.twist, cue: 'most', br: true }], size: 110 },
    ] },
})
