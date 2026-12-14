// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Ink Mark (2025, Journey to China). The open loop: what kind of
// writing vanishes on its own? (water calligraphy on a pavement, frosted in the corner badge) until the payoff: poems
// written in plain water in Shanghai that dry away; he made the ink mark that stays. Peaks: real ink is soot and glue in
// sticks, ink makers already scented their sticks with musk and herbs, made with his daughter; four twins on stage
// (the fifth, Velixir's, is said, never shown: its name is a deity name). Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-ink-mark/${f}.jpg`

export const beats = fragBeats({
  hero: 115407,
  script,
  loop: { img: I('nz-dishu_kaishu_Kaili_3'), teaser: 'Which writing?', at: { cue: 'vanishes' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Ink' },
    lines: [
      { segs: [{ t: 'Ink Mark.', big: true, hl: HL.smoke, cue: 'Ink' }], size: 160 },
      { segs: [{ t: 'Writing that', cue: 'writing' }, { t: 'disappears.', big: true, hl: HL.blue, cue: 'disappears', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: soot
    { id: 'soot', framed: true,
      shots: [
        { src: I('yt-inksticks-goldthread-zj3nBjas7Ns'), when: { at: 0 }, focus: ['78% 50%', '82% 50%'], zoom: [1.1, 1.25] },
        { src: I('lv-inkmark-sandalwood-incense'), when: { cue: 'inspired' }, focus: ['60% 50%', '60% 45%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'soot + glue, pressed into sticks', when: { cue: 'pressed' } }],
      lines: [
        { segs: [{ t: 'Real ink is', cue: 'Real' }, { t: 'soot.', big: true, hl: HL.smoke, cue: 'soot', br: true }], size: 160 },
        { segs: [{ t: 'Pressed into', cue: 'pressed' }, { t: 'sticks.', big: true, hl: HL.amber, cue: 'sticks', br: true }], size: 160 },
      ] },
    // beat: scented
    { id: 'scented', framed: true,
      shots: [{ src: I('yt-hui-inksticks-I6KYsiZLyL4'), when: { at: 0 }, focus: ['80% 50%', '84% 50%'], zoom: [1.1, 1.25] }],
      pills: [{ text: 'musk + herbs, inside the stick', when: { cue: 'herbs' } }],
      lines: [
        { segs: [{ t: 'Ink already had', cue: 'already' }, { t: 'a perfume.', big: true, hl: HL.twist, cue: 'perfume', br: true }], size: 150 },
        { segs: [{ t: 'Musk and herbs.', big: true, hl: HL.green, cue: 'musk' }], size: 150 },
      ] },
    // beat: daughter
    { id: 'daughter', framed: true,
      shots: [{ src: I('lv-trio-caps'), when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'Camille Cavallier Belletrud', when: { cue: 'Camille' } }],
      lines: [{ segs: [{ t: 'Made with', cue: 'made' }, { t: 'his daughter.', big: true, hl: HL.rose, cue: 'daughter', br: true }], size: 160 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/incense.jpg', name: 'Incense', when: { cue: 'Incense' } },
      { tier: 'Heart', img: 'img/notes/sandalwood.jpg', name: 'Sandalwood', when: { cue: 'sandalwood' } },
      { tier: 'Base', img: 'img/notes/amber.jpg', name: 'Amber', when: { cue: 'amber' } },
    ],
    lines: [
      { segs: [{ t: 'Sandalwood and', cue: 'sandalwood' }, { t: 'amber.', big: true, hl: HL.amber, cue: 'amber', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-ink-mark-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-ink-mark-alexandria', house: 'Alexandria', when: { cue: 'Alexandria' } },
      { id: 'x-ink-mark-mod', house: 'Mod', when: { cue: 'Mod' } },
      { id: 'x-ink-mark-volare', house: 'Volare', when: { cue: 'Volare' } },
    ],
    pill: { text: '+ one more', when: { cue: 'version' } },
    lines: [
      { segs: [{ t: 'Five copies', big: true, hl: HL.twist, cue: 'Five' }, { t: 'before it left China.', cue: 'China', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'poems in plain water · Shanghai', when: { cue: 'Shanghai' } }, { text: 'gone as it dries', when: { cue: 'dries' } }],
    lines: [
      { segs: [{ t: 'The answer:', cue: 'Water' }, { t: 'water.', big: true, hl: HL.blue, cue: 'Water', br: true }], size: 160 },
      { segs: [{ t: 'The ink mark', cue: 'ink' }, { t: 'that stays.', big: true, hl: HL.smoke, cue: 'stays', br: true }], size: 150 },
    ],
    dust: { cue: 'stays' } },
  // beat: app
  app: { screen: 'screens/frag-im-like.jpg', dupes: 'screens/frag-im-ui-like.png', scrollTo: 1161, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'smell', offset: 6 }, follow: { cue: 'Follow' }, text: 'Old books.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'strangest smell.', big: true, hl: HL.twist, cue: 'strangest', br: true }], size: 140 },
    ] },
})
