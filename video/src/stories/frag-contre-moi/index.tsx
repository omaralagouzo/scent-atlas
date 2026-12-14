// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Contre Moi (2016). The open loop: it means 'against me', so
// why give its softest vanilla that name? (orange blossom, frosted in the corner badge) until the payoff: in French it's
// also how you hold someone close: 'a fusional embrace' (LV). Peaks: two vanillas in three forms, one extracted cold, a
// pinch of bitter cocoa; then the notes, three copies, the payoff, the app, the ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-contre-moi/${f}.jpg`

export const beats = fragBeats({
  hero: 40501,
  script,
  loop: { img: I('note-orange-blossom'), teaser: 'Why “against me”?', at: { cue: 'like' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Contre' },
    lines: [
      { segs: [{ t: 'Contre Moi.', big: true, hl: HL.amber, cue: 'Contre' }], size: 160 },
      { segs: [{ t: 'It means', cue: 'means' }, { t: 'against me.', big: true, hl: HL.twist, cue: 'against', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: two
    { id: 'two', framed: true,
      shots: [{ src: I('note-vanilla'), when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'Madagascar', when: { cue: 'Madagascar' } }, { text: 'Tahitian', when: { cue: 'Tahitian' } }],
      lines: [
        { segs: [{ t: 'Two vanillas.', big: true, hl: HL.amber, cue: 'vanillas' }], size: 160 },
        { segs: [{ t: 'Listed in', cue: 'lists' }, { t: 'three forms.', big: true, hl: HL.num, cue: 'three', br: true }], size: 160 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Madagascar' }, volume: 0.22 }, { src: 'pop', when: { cue: 'Tahitian' }, volume: 0.22 }] },
    // beat: cold
    { id: 'cold', framed: true,
      shots: [{ src: I('bottle-and-case-parfumo'), when: { at: 0 }, focus: ['50% 50%', '45% 45%'], zoom: [1.05, 1.15] }],
      pills: [{ text: 'CO₂ extraction', when: { cue: 'carbon' } }],
      lines: [
        { segs: [{ t: 'Extracted', cue: 'extracted' }, { t: 'cold.', big: true, hl: HL.blue, cue: 'cold', br: true }], size: 160 },
        { segs: [{ t: 'He wanted it', cue: 'wanted' }, { t: 'light and soft.', big: true, hl: HL.gold, cue: 'light', br: true }], size: 150 },
      ] },
    // beat: cocoa
    { id: 'cocoa', framed: true,
      shots: [{ src: I('note-cacao'), when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'its rebellious side, LV says', when: { cue: 'rebellious' } }],
      lines: [
        { segs: [{ t: 'A pinch of', cue: 'pinch' }, { t: 'bitter cocoa.', big: true, hl: HL.amber, cue: 'bitter', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/lemon.jpg', name: 'Lemon · bergamot', when: { cue: 'Lemon' } },
      { tier: 'Heart', img: 'img/notes/orange-blossom.jpg', name: 'Orange blossom · magnolia', when: { cue: 'orange' } },
      { tier: 'Base', img: 'img/notes/vanilla.jpg', name: 'Vanilla · cocoa', when: { cue: 'vanilla' } },
    ],
    lines: [
      { segs: [{ t: 'At the base:', cue: 'vanilla' }, { t: 'vanilla and cocoa.', big: true, hl: HL.amber, cue: 'cocoa', br: true }], size: 140 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-adversary', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-dua-against-the-light', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-yomlayl-ma-joie', house: 'Yom & Layl', when: { cue: 'Yom' } },
    ],
    lines: [{ segs: [{ t: 'Three houses', big: true, hl: HL.twist, cue: 'Three' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'contre · pressed close', when: { cue: 'close' } }, { text: '“a fusional embrace”', when: { cue: 'fusional' } }],
    lines: [
      { segs: [{ t: 'Not a', cue: 'Not' }, { t: 'fight.', big: true, hl: HL.smoke, cue: 'fight', br: true }], size: 160 },
      { segs: [{ t: 'Held', cue: 'hold' }, { t: 'close.', big: true, hl: HL.rose, cue: 'close', br: true }], size: 160 },
    ],
    dust: { cue: 'embrace' } },
  // beat: app
  app: { screen: 'screens/frag-cm-like.jpg', dupes: 'screens/frag-cm-ui-like.png', scrollTo: 1444, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'perfume', offset: 6 }, follow: { cue: 'Follow' }, text: 'Hypnotic Poison.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'favourite vanilla.', big: true, hl: HL.twist, cue: 'favourite', br: true }], size: 130 },
    ] },
})
