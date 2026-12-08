// The most-copied series: Yves Saint Laurent MYSLF. The episode shape (owner, 2026-12-08: twins from research, notes alike
// or not): the original's story (it was almost "Myself", the 6,000-men study, a flower at its heart, Austin Butler), then
// the twins people reach for most on a podium. The twins are the researched list (twins.json). Template + captions in
// ../twins; sources in script.ts.
import data from '../../data/twins-myslf.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-myslf/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Thirteen' }, thisOne: { cue: 'this' }, lines: hookLines(13, 'Thirteen', 'bottle', HL.smoke) },
  // beat: reveal
  reveal: { name: { cue: 'Myself' }, twins: { cue: 'Thirteen' }, houses: { cue: 'twelve' }, countries: { cue: 'three' },
    lines: revealLines('MYSLF', 'Myself', 13, 'Thirteen', 'from 12 houses, in 3 countries.', HL.smoke) },
  peaks: [
    // beat: name
    { id: 'name',
      bottles: [{ id: 84094, x: 540, h: 520, when: { at: 0 }, label: 'MYSLF · 2023' }],
      pills: [{ text: 'MYSELF → MYSLF', when: { cue: 'dropped' } }],
      lines: [
        { segs: [{ t: 'It was almost', cue: 'almost' }, { t: 'Myself.', big: true, hl: HL.smoke, cue: 'Myself', br: true }], size: 160 },
        { segs: [{ t: 'Too', cue: 'too' }, { t: 'self-centred.', big: true, hl: HL.twist, cue: 'self', br: true }], size: 150 },
        { segs: [{ t: 'So they', cue: 'dropped' }, { t: 'dropped the E.', big: true, hl: HL.gold, cue: 'dropped', br: true }], size: 150 },
      ],
      dust: { cue: 'dropped' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'dropped', offset: 6 }, volume: 0.3 }] },
    // beat: study
    { id: 'study', framed: true,
      shots: [{ src: C('ms-spotted'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@yslbeauty' }],
      pills: [{ text: '6,000+ young men studied', when: { cue: 'six' } }],
      lines: [
        { segs: [{ t: 'They studied', cue: 'studied' }, { t: '6,000+ young men.', big: true, hl: HL.num, cue: 'six', br: true }], size: 140 },
        { segs: [{ t: 'From', cue: 'from' }, { t: 'China to France.', big: true, hl: HL.gold, cue: 'China', br: true }], size: 140 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'six' }, volume: 0.3 }] },
    // beat: face
    { id: 'face', framed: true,
      shots: [
        { src: C('ms-butler-a'), when: { at: 0 }, zoom: [1.0, 1.05], credit: '@yslbeauty' },
        { src: C('ms-butler-b'), when: { cue: 'Austin', offset: -4 }, focus: ['50% 30%', '50% 30%'], zoom: [1.0, 1.05], credit: '@yslbeauty' },
      ],
      pills: [{ text: 'Austin Butler', when: { cue: 'Austin' } }],
      lines: [
        { segs: [{ t: 'Fresh from', cue: 'fresh' }, { t: 'Elvis:', big: true, hl: HL.gold, cue: 'Elvis' }], size: 160 },
        { segs: [{ t: 'Austin Butler.', big: true, hl: HL.twist, cue: 'Austin' }], size: 160 },
      ],
      dust: { cue: 'face' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'Austin' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2023', when: { at: 6 }, perfumer: 'three perfumers', perfumerAt: { cue: 'Three' },
    notes: [{ img: 'img/notes/orange-blossom.jpg', label: 'Orange blossom', when: { cue: 'orange' } }, { img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'bergamot' } }],
    lines: [
      { segs: [{ t: 'Built around', cue: 'built' }, { t: 'a flower.', big: true, hl: HL.citrus, cue: 'flower', br: true }], size: 160 },
      { segs: [{ t: 'YSL’s first', cue: 'first' }, { t: 'woody floral for men.', big: true, hl: HL.twist, cue: 'woody', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 114783, name: 'Mindset', house: 'Maison Alhambra', place: 3, when: { cue: 'Maison' }, tag: 'about $25' },
      { id: 97680, name: 'Itqan Noir', house: 'Zimaya', place: 2, when: { cue: 'Zimaya' }, tag: 'about $25' },
      { id: 98719, name: 'Dubai Nights Midnight', house: 'Armaf', place: 1, when: { cue: 'Armaf' }, tag: 'about $40' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'Number one:', cue: 'Armaf' }, { t: 'Dubai Nights Midnight.', big: true, hl: HL.gold, cue: 'Dubai', br: true }], size: 120 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-myslf-like.jpg', dupes: 'screens/tw-myslf-ui-like.png', scrollTo: 1540, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Dubai Nights Midnight, easily.', lines: ctaLines() },
})
