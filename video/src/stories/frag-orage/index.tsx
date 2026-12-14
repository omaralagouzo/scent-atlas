// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Orage (2018). The open loop: it means storm but holds no rain
// or water note, so where's the storm? (patchouli leaves, frosted in the corner badge) until the payoff: the patchouli,
// 20% in the launch notes, 'as luminous as lightning' (LV). Peaks: about ten materials, leaf-only patchouli, a fragile
// iris against the force of nature; then the notes, the copies, the payoff, the app, the ask. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-orage/${f}.jpg`

export const beats = fragBeats({
  hero: 49752,
  script,
  loop: { img: I('note-patchouli'), teaser: 'Where is the storm?', at: { cue: 'hiding' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Orage' },
    lines: [
      { segs: [{ t: 'Orage.', big: true, hl: HL.blue, cue: 'Orage' }], size: 160 },
      { segs: [{ t: 'It means storm.', cue: 'means' }, { t: 'No rain in it.', big: true, hl: HL.twist, cue: 'rain', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: short
    { id: 'short', framed: true,
      shots: [{ src: I('bottle-wide'), when: { at: 0 }, focus: ['50% 50%', '50% 48%'], zoom: [1.05, 1.15] }],
      lines: [
        { segs: [{ t: 'Only about', cue: 'only' }, { t: 'ten materials.', big: true, hl: HL.num, cue: 'ten', br: true }], size: 160 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'ten' }, volume: 0.2 }] },
    // beat: leaf
    { id: 'leaf', framed: true,
      shots: [{ src: I('note-patchouli'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.2] }],
      lines: [
        { segs: [{ t: 'Patchouli:', cue: 'patchouli' }, { t: 'just the leaves.', big: true, hl: HL.green, cue: 'leaves', br: true }], size: 150 },
      ] },
    // beat: iris
    { id: 'iris', framed: true,
      shots: [{ src: I('ingredients-press'), when: { at: 0 }, focus: ['50% 40%', '50% 50%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'in Louis Vuitton\'s words', when: { cue: 'calls' } }],
      lines: [
        { segs: [{ t: 'A fragile', cue: 'fragile' }, { t: 'iris.', big: true, hl: HL.blue, cue: 'iris', br: true }], size: 160 },
        { segs: [{ t: 'Against the', cue: 'raw' }, { t: 'force of nature.', big: true, hl: HL.twist, cue: 'force', br: true }], size: 140 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/bergamot.jpg', name: 'Bergamot', when: { cue: 'Bergamot' } },
      { tier: 'Heart', img: 'img/notes/iris.jpg', name: 'Iris', when: { cue: 'iris' } },
      { tier: 'Base', img: 'img/notes/patchouli.jpg', name: 'Patchouli · vetiver', when: { cue: 'patchouli' } },
    ],
    lines: [
      { segs: [{ t: 'Underneath:', cue: 'patchouli' }, { t: 'patchouli and vetiver.', big: true, hl: HL.green, cue: 'vetiver', br: true }], size: 130 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-orage-dua', house: 'Dua', when: { cue: 'Dua' } },
      { id: 'x-orage-alexandria', house: 'Alexandria', when: { cue: 'Alexandria' } },
    ],
    lines: [{ segs: [{ t: 'Three houses', big: true, hl: HL.twist, cue: 'Three' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: '20% in the launch notes', when: { cue: 'twenty' } }, { text: '“as luminous as lightning”', when: { cue: 'luminous' } }],
    lines: [
      { segs: [{ t: 'The storm?', cue: 'storm' }, { t: 'The patchouli.', big: true, hl: HL.green, cue: 'patchouli', br: true }], size: 160 },
    ],
    dust: { cue: 'lightning' } },
  // beat: app
  app: { screen: 'screens/frag-org-like.jpg', dupes: 'screens/frag-org-ui-like.png', scrollTo: 1429, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'you', offset: 6 }, follow: { cue: 'Follow' }, text: 'Bleu de Chanel.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment your', cue: 'comment' }, { t: 'storm perfume.', big: true, hl: HL.twist, cue: 'storm', br: true }], size: 130 },
    ] },
})
