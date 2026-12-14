// Fragrance Story (Amouage run, 2026-12-14): Amouage Memoir Man (2010). The open loop: Amouage called it chapter four of
// a story; which perfume was chapter one? (the Jubilation XXV bottle, frosted in the corner badge) until the payoff:
// Jubilation, the 25th-birthday perfume; Memoir is where that man's identity is revealed. Peaks: wormwood (absinthe's
// name), built around Baudelaire, the black bottle as black fog; two twins on stage. Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-memoir-man/${f}.jpg`

export const beats = fragBeats({
  hero: 10145,
  script,
  loop: { img: I('amouage-jubilation-xxv-bottle'), teaser: 'Chapter one?', at: { cue: 'chapter' } },
  // beat: name
  name: { plinth: 'Amouage', dust: { cue: 'Memoir' },
    lines: [
      { segs: [{ t: 'Memoir.', big: true, hl: HL.smoke, cue: 'Memoir' }], size: 160 },
      { segs: [{ t: 'Chapter', cue: 'chapter' }, { t: 'four.', big: true, hl: HL.gold, cue: 'four', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: wormwood
    { id: 'wormwood', framed: true,
      shots: [
        { src: I('note-wormwood-fimgs47'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.18] },
        { src: I('note-mint-fimgs160'), when: { cue: 'mint' }, focus: ['50% 50%', '50% 50%'], zoom: [1.05, 1.15] },
      ],
      pills: [{ text: 'the herb behind absinthe', when: { cue: 'absinthe' } }],
      lines: [
        { segs: [{ t: 'It opens on', cue: 'opens' }, { t: 'wormwood.', big: true, hl: HL.green, cue: 'wormwood', br: true }], size: 160 },
        { segs: [{ t: 'Mint and', cue: 'mint' }, { t: 'basil.', big: true, hl: HL.green, cue: 'basil', br: true }], size: 160 },
      ] },
    // beat: poet
    { id: 'poet', framed: true,
      shots: [{ src: I('aic-baudelaire-carjat-1863'), when: { at: 0 }, focus: ['50% 42%', '50% 38%'], zoom: [1.15, 1.3] }],
      pills: [{ text: 'Charles Baudelaire', when: { cue: 'Charles' } }],
      lines: [
        { segs: [{ t: 'Built around', cue: 'built' }, { t: 'one poet.', big: true, hl: HL.blue, cue: 'poet', br: true }], size: 160 },
      ] },
    // beat: fog
    { id: 'fog', framed: true,
      shots: [
        { src: I('amouage-box'), when: { at: 0 }, focus: ['50% 50%', '50% 48%'], zoom: [1.5, 1.9] },
        { src: I('amouage-bottle'), when: { cue: 'cobbled' }, focus: ['50% 50%', '50% 45%'], zoom: [1.6, 2.0] },
      ],
      lines: [
        { segs: [{ t: 'The bottle:', cue: 'bottle' }, { t: 'black fog.', big: true, hl: HL.smoke, cue: 'fog', br: true }], size: 160 },
        { segs: [{ t: 'Wet', cue: 'wet' }, { t: 'cobbled streets.', big: true, hl: HL.blue, cue: 'cobbled', br: true }], size: 140 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/mint.jpg', name: 'Mint', when: { cue: 'Mint' } },
      { tier: 'Heart', img: I('note-olibanum-fimgs95'), name: 'Frankincense', when: { cue: 'frankincense' } },
      { tier: 'Base', img: 'img/notes/leather.jpg', name: 'Leather', when: { cue: 'leather' } },
    ],
    lines: [
      { segs: [{ t: 'Frankincense and', cue: 'frankincense' }, { t: 'rose.', big: true, hl: HL.rose, cue: 'rose', br: true }], size: 150 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-hk-big-change', house: 'HK Perfumes', when: { cue: 'HK' } },
      { id: 'x-fragrenza-incense-memoir', house: 'Fragrenza', when: { cue: 'Fragrenza' } },
    ],
    lines: [
      { segs: [{ t: 'Two houses', big: true, hl: HL.twist, cue: 'Two' }, { t: 'made their own.', cue: 'made', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'Jubilation XXV · chapter one', when: { cue: 'chapter' } }, { text: 'Memoir: the man revealed', when: { cue: 'revealed' } }],
    lines: [
      { segs: [{ t: 'Chapter one:', cue: 'Jubilation' }, { t: 'Jubilation.', big: true, hl: HL.gold, cue: 'Jubilation', br: true }], size: 150 },
      { segs: [{ t: 'His identity,', cue: 'identity' }, { t: 'revealed.', big: true, hl: HL.twist, cue: 'revealed', br: true }], size: 150 },
    ],
    dust: { cue: 'revealed' } },
  // beat: app
  app: { screen: 'screens/frag-mem-like.jpg', dupes: 'screens/frag-mem-ui-like.png', scrollTo: 1602, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'memoir', offset: 6 }, follow: { cue: 'Follow' }, text: 'My first Aventus.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'The perfume in', cue: 'comment' }, { t: 'your memoir?', big: true, hl: HL.twist, cue: 'belongs', br: true }], size: 140 },
    ] },
})
