// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Apogée (2016). The open loop: its star flower, lily of the
// valley, gives perfumers no oil, so what's inside? (the flower, frosted in the corner badge) until the payoff: not one
// drop; he rebuilt it around real jasmine and rose, 'a rose that met jasmine'. Peaks: the highest point, an ikebana in a
// bottle (a tribute to Japan), the real flowers of Grasse and China; one row of two twins. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-apogee/${f}.jpg`

export const beats = fragBeats({
  hero: 40498,
  script,
  loop: { img: I('note-lily-of-the-valley'), teaser: 'What is inside?', at: { cue: 'inside' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Apog' },
    lines: [
      { segs: [{ t: 'Apogée.', big: true, hl: HL.gold, cue: 'Apog' }], size: 160 },
      { segs: [{ t: 'Its star:', cue: 'star' }, { t: 'lily of the valley.', big: true, hl: HL.green, cue: 'lily', br: true }], size: 140 },
      { segs: [{ t: 'No oil.', big: true, hl: HL.twist, cue: 'oil' }], size: 160 },
    ] },
  peaks: [
    // beat: peak
    { id: 'peak', framed: true,
      shots: [{ src: I('lv-side'), when: { at: 0 }, focus: ['50% 55%', '45% 50%'], zoom: [1.1, 1.25] }],
      pills: [{ text: '“ascends to blissful heights”', when: { cue: 'ascends' } }],
      lines: [
        { segs: [{ t: 'French for', cue: 'French' }, { t: 'the highest point.', big: true, hl: HL.gold, cue: 'highest', br: true }], size: 140 },
      ] },
    // beat: ikebana
    { id: 'ikebana', framed: true,
      shots: [{ src: I('lv-ingredients'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'A tribute to', cue: 'tribute' }, { t: 'Japan.', big: true, hl: HL.rose, cue: 'Japan', br: true }], size: 160 },
        { segs: [{ t: 'An ikebana', big: true, hl: HL.green, cue: 'ikebana' }, { t: 'in a bottle.', cue: 'bottle', br: true }], size: 150 },
      ] },
    // beat: grasse
    { id: 'grasse', framed: true,
      shots: [
        { src: I('note-jasmine'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('note-magnolia'), when: { cue: 'magnolia' }, focus: ['50% 50%', '55% 50%'], zoom: [1.05, 1.15] },
        { src: I('note-guaiac'), when: { cue: 'smoky' }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.2] },
      ],
      pills: [{ text: 'Grasse', when: { cue: 'Grasse' } }, { text: 'China', when: { cue: 'China' } }, { text: 'to push the flowers up', when: { cue: 'push' } }],
      lines: [
        { segs: [{ t: 'Real', cue: 'real' }, { t: 'jasmine and May rose.', big: true, hl: HL.rose, cue: 'jasmine', br: true }], size: 140 },
        { segs: [{ t: 'Smoky', cue: 'smoky' }, { t: 'guaiac wood.', big: true, hl: HL.smoke, cue: 'guaiac', br: true }], size: 150 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'The star', img: 'img/notes/lily-of-the-valley.jpg', name: 'Lily of the valley', when: { cue: 'Lily' } },
      { tier: 'Heart', img: 'img/notes/jasmine.jpg', name: 'Jasmine · magnolia', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/guaiac-wood.jpg', name: 'Guaiac · sandalwood', when: { cue: 'guaiac' } },
    ],
    lines: [
      { segs: [{ t: 'Lily of the valley,', cue: 'Lily' }, { t: 'jasmine, magnolia.', big: true, hl: HL.green, cue: 'magnolia', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-pinnacle', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-ca-muguet-silk', house: 'CA Perfume', when: { cue: 'CA' } },
    ],
    lines: [{ segs: [{ t: 'Two houses', big: true, hl: HL.twist, cue: 'Two' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'rebuilt, not extracted', when: { cue: 'rebuilt' } }, { text: '“a rose that met jasmine”', when: { cue: 'met' } }],
    lines: [
      { segs: [{ t: 'Not one', cue: 'Not' }, { t: 'drop.', big: true, hl: HL.twist, cue: 'drop', br: true }], size: 160 },
      { segs: [{ t: 'A rose that', cue: 'words' }, { t: 'met jasmine.', big: true, hl: HL.rose, cue: 'met', br: true }], size: 150 },
    ],
    dust: { cue: 'met' } },
  // beat: app
  app: { screen: 'screens/frag-apg-like.jpg', dupes: 'screens/frag-apg-ui-like.png', scrollTo: 1429, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'bottled', offset: 8 }, follow: { cue: 'Follow' }, text: 'Gardenia.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'flower to bottle next.', big: true, hl: HL.twist, cue: 'flower', br: true }], size: 130 },
    ] },
})
