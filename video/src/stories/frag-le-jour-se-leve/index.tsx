// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Le Jour se Lève (2018). The open loop: LV wanted to bottle a
// sunrise, but sunlight can't be bottled, so what did he use? (a mandarin, frosted in the corner badge) until the payoff:
// his sunlight is a mandarin, 'the optimism of its flesh, the freshness of its zest, the flower of the tree'. Peaks: the
// day rises (before a departure), seven perfumes at once then number eight, the jasmine of green tea. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-le-jour-se-leve/${f}.jpg`

export const beats = fragBeats({
  hero: 48305,
  script,
  loop: { img: I('note-mandarin'), teaser: 'What is the sunlight?', at: { cue: 'instead' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Jour' },
    lines: [
      { segs: [{ t: 'Le Jour se Lève.', big: true, hl: HL.citrus, cue: 'Jour' }], size: 150 },
      { segs: [{ t: 'Bottle a', cue: 'bottle' }, { t: 'sunrise.', big: true, hl: HL.gold, cue: 'sunrise', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: rises
    { id: 'rises', framed: true,
      shots: [{ src: I('lv-side'), when: { at: 0 }, focus: ['50% 55%', '45% 50%'], zoom: [1.1, 1.25] }],
      lines: [
        { segs: [{ t: 'It means', cue: 'means' }, { t: 'the day rises.', big: true, hl: HL.citrus, cue: 'day', br: true }], size: 150 },
        { segs: [{ t: 'Right before', cue: 'right' }, { t: 'a departure.', big: true, hl: HL.blue, cue: 'departure', br: true }], size: 150 },
      ] },
    // beat: eighth
    { id: 'eighth', framed: true,
      shots: [
        { src: I('seven-circle'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.02, 1.12] },
        { src: I('whitewall-01'), when: { cue: 'eight' }, focus: ['50% 55%', '50% 50%'], zoom: [1.1, 1.2] },
      ],
      pills: [{ text: '2016', when: { cue: 'seven' } }, { text: '2018', when: { cue: 'eight' } }],
      lines: [
        { segs: [{ t: 'Seven at once.', big: true, hl: HL.num, cue: 'seven' }], size: 160 },
        { segs: [{ t: 'Then,', cue: 'later' }, { t: 'number eight.', big: true, hl: HL.gold, cue: 'eight', br: true }], size: 160 },
      ] },
    // beat: tea
    { id: 'tea', framed: true,
      shots: [{ src: I('note-jasmine-sambac'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'sambac · China', when: { cue: 'China' } }],
      lines: [
        { segs: [{ t: 'The jasmine of', cue: 'same' }, { t: 'green tea.', big: true, hl: HL.green, cue: 'green', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/mandarin-orange.jpg', name: 'Mandarin · blackcurrant', when: { cue: 'Mandarin' } },
      { tier: 'Heart', img: 'img/notes/jasmine-sambac.jpg', name: 'Sambac jasmine', when: { cue: 'sambac' } },
      { tier: 'Base', img: 'img/notes/musk.jpg', name: 'Soft musks', when: { cue: 'musks' } },
    ],
    lines: [
      { segs: [{ t: 'Mandarin and', cue: 'Mandarin' }, { t: 'blackcurrant.', big: true, hl: HL.rose, cue: 'blackcurrant', br: true }], size: 150 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-day-rises', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-ca-le-jour-seveille', house: 'CA Perfume', when: { cue: 'CA' } },
    ],
    lines: [{ segs: [{ t: 'Two houses', big: true, hl: HL.twist, cue: 'Two' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: '“the optimism of its flesh”', when: { cue: 'optimism' } }, { text: 'the zest · the flower of the tree', when: { cue: 'zest' } }],
    lines: [
      { segs: [{ t: 'His sunlight:', cue: 'sunlight' }, { t: 'a mandarin.', big: true, hl: HL.citrus, cue: 'mandarin', br: true }], size: 160 },
      { segs: [{ t: 'All in', cue: 'all' }, { t: 'one fruit.', big: true, hl: HL.gold, cue: 'fruit', br: true }], size: 160 },
    ],
    dust: { cue: 'mandarin' } },
  // beat: app
  app: { screen: 'screens/frag-jsl-like.jpg', dupes: 'screens/frag-jsl-ui-like.png', scrollTo: 1617, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'morning', offset: 6 }, follow: { cue: 'Follow' }, text: 'Neroli Portofino.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'morning perfume.', big: true, hl: HL.twist, cue: 'favourite', br: true }], size: 140 },
    ] },
})
