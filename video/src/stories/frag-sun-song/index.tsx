// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Sun Song (2019; re-edition 2025). The open loop: why bring it
// back in a bottle tinted like sunglasses? (Alex Israel's orange Lens, frosted in the corner badge) until the payoff: it
// is a sunglass lens; his lens was on the 2019 box, now it wraps the whole bottle. Peaks: the 2019 Los Angeles summer and
// the comeback (both bottles), orange blossom three ways from one tree; six twins whose names all sing. Sources in
// script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-sun-song/${f}.jpg`

export const beats = fragBeats({
  hero: 107116,
  script,
  loop: { img: I('broad-lens-orange'), teaser: 'Why tinted?', at: { cue: 'tinted' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Sun' },
    lines: [
      { segs: [{ t: 'Sun Song.', big: true, hl: HL.citrus, cue: 'Sun' }], size: 160 },
      { segs: [{ t: 'Back, in a', cue: 'brought' }, { t: 'tinted bottle.', big: true, hl: HL.amber, cue: 'tinted', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: comeback
    { id: 'comeback',
      bottles: [
        { id: 53945, x: 360, h: 470, when: { at: 0 }, label: '2019' },
        { id: 107116, x: 720, h: 470, when: { cue: 'comeback' }, label: '2025' },
      ],
      lines: [
        { segs: [{ t: 'A Los Angeles', cue: 'Los' }, { t: 'summer.', big: true, hl: HL.citrus, cue: 'summer', br: true }], size: 160 },
        { segs: [{ t: 'Then', cue: 'Then' }, { t: 'off sale.', big: true, hl: HL.twist, cue: 'off', br: true }], size: 160 },
      ],
      sfx: [{ src: 'glass-set-down', when: { cue: 'comeback' }, volume: 0.3 }] },
    // beat: tree
    { id: 'tree', framed: true,
      shots: [
        { src: I('note-orange-blossom-fimgs16'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
        { src: I('note-petitgrain-fimgs3'), when: { cue: 'petitgrain' }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'neroli · absolute · petitgrain', when: { cue: 'neroli' } }, { text: 'one tree: the bitter orange', when: { cue: 'bitter' } }],
      lines: [
        { segs: [{ t: 'Orange blossom,', cue: 'orange' }, { t: 'three ways.', big: true, hl: HL.num, cue: 'three', br: true }], size: 160 },
        { segs: [{ t: 'One tree:', cue: 'one' }, { t: 'the bitter orange.', big: true, hl: HL.citrus, cue: 'bitter', br: true }], size: 130 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/lemon.jpg', name: 'Lemon', when: { cue: 'Lemon' } },
      { tier: 'Heart', img: 'img/notes/orange-blossom.jpg', name: 'Orange blossom', when: { cue: 'orange' } },
      { tier: 'Base', img: 'img/notes/white-musk.jpg', name: 'Musk', when: { cue: 'musk' } },
    ],
    lines: [
      { segs: [{ t: 'Lemon and', cue: 'Lemon' }, { t: 'orange blossom.', big: true, hl: HL.citrus, cue: 'orange', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-sun-song-mod', house: 'Mod', when: { cue: 'Six' } },
      { id: 'x-sun-song-bujairami', house: 'Bujairami', when: { cue: 'copied' } },
      { id: 'x-sun-song-volare', house: 'Volare', when: { cue: 'names' } },
      { id: 'x-alt-2', house: 'ALT.', when: { cue: 'Serenade' } },
      { id: 'x-sun-song-alexandria', house: 'Alexandria', when: { cue: 'Symphony' } },
      { id: 'x-sun-song-dua', house: 'Dua', when: { cue: 'Sings' } },
    ],
    lines: [
      { segs: [{ t: 'Six houses', big: true, hl: HL.twist, cue: 'Six' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 },
      { segs: [{ t: 'And the names', cue: 'names' }, { t: 'all sing.', big: true, hl: HL.citrus, cue: 'sing', br: true }], size: 160 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Alex Israel · the Lens', when: { cue: 'Israel' } }, { text: 'on the 2019 box → the whole bottle', when: { cue: 'whole' } }],
    lines: [
      { segs: [{ t: 'It is a', cue: 'Because' }, { t: 'sunglass lens.', big: true, hl: HL.amber, cue: 'sunglass', br: true }], size: 150 },
      { segs: [{ t: 'Now it wraps', cue: 'wrapped' }, { t: 'the whole bottle.', big: true, hl: HL.citrus, cue: 'whole', br: true }], size: 130 },
    ],
    dust: { cue: 'lens' } },
  // beat: app
  app: { screen: 'screens/frag-ss-like.jpg', dupes: 'screens/frag-ss-ui-like.png', scrollTo: 1429, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Néroli Portofino.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'orange blossom.', big: true, hl: HL.citrus, cue: 'orange', br: true }], size: 140 },
    ] },
  ctaLeft: 53945,
})
