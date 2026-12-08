// The most-copied series: Dior Homme Intense. The episode shape (owner pick 2026-12-08): the original's story (iris, a
// note long kept for women's perfume, at the heart of a men's scent; the perfumer who went on to make Sauvage; Robert
// Pattinson), then the twins people reach for most on a podium. The twins are the researched list (twins.json). Template +
// captions in ../twins; sources in script.ts.
import data from '../../data/twins-dior-homme-intense.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-dior-homme-intense/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twelve' }, thisOne: { cue: 'this' }, lines: hookLines(12, 'Twelve', 'bottle', HL.smoke) },
  // beat: reveal
  reveal: { name: { cue: 'Dior' }, twins: { cue: 'Twelve' }, houses: { cue: 'eleven' }, countries: { cue: 'three' },
    lines: revealLines('Dior Homme Intense', 'Dior', 12, 'Twelve', 'from 11 houses, in 3 countries.', HL.smoke) },
  peaks: [
    // beat: iris
    { id: 'iris', framed: true,
      shots: [{ src: 'img/notes/iris.jpg', when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.12] }],
      pills: [{ text: 'iris, for men', when: { cue: 'Dior' } }, { text: 'powder & lipstick', when: { cue: 'lipstick' } }],
      lines: [
        { segs: [{ t: 'Its secret:', cue: 'secret' }, { t: 'iris.', big: true, hl: HL.rose, cue: 'iris' }], size: 170 },
        { segs: [{ t: 'In a', cue: 'heart' }, { t: 'men’s scent.', big: true, hl: HL.twist, cue: 'men', br: true }], size: 160 },
        { segs: [{ t: 'It smells like', cue: 'smells' }, { t: 'lipstick.', big: true, hl: HL.rose, cue: 'lipstick', br: true }], size: 160 },
      ],
      dust: { cue: 'iris' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'lipstick' }, volume: 0.3 }] },
    // beat: sauvage
    { id: 'sauvage',
      bottles: [
        { id: 13016, x: 330, h: 440, when: { at: 0 }, label: 'Dior Homme Intense · 2011' },
        { id: 31861, x: 750, h: 460, when: { cue: 'Sauvage', offset: -4 }, label: 'Sauvage · 2015' },
      ],
      pills: [{ text: 'François Demachy', when: { cue: 'François' } }],
      lines: [
        { segs: [{ t: 'Same perfumer,', cue: 'perfumer' }, { t: 'François Demachy.', big: true, hl: HL.smoke, cue: 'François', br: true }], size: 120 },
        { segs: [{ t: 'Four years later:', cue: 'four' }, { t: 'Sauvage.', big: true, hl: HL.blue, cue: 'Sauvage' }], size: 170 },
      ],
      dust: { cue: 'Sauvage', offset: 4 },
      sfx: [{ src: 'glass-set-down', when: { cue: 'Sauvage', offset: 6 }, volume: 0.35 }] },
    // beat: face
    { id: 'face', framed: true,
      shots: [
        { src: C('dhi-mirror'), when: { at: 0 }, zoom: [1.0, 1.05], credit: '@diorbeauty' },
        { src: C('dhi-jacket'), when: { cue: 'Robert', offset: -6 }, zoom: [1.0, 1.04], credit: '@diorbeauty' },
      ],
      pills: [{ text: 'Robert Pattinson', when: { cue: 'Robert' } }],
      lines: [
        { segs: [{ t: 'Since', cue: 'since' }, { t: '2013:', big: true, hl: HL.num, cue: 'twenty' }], size: 170 },
        { segs: [{ t: 'Robert Pattinson.', big: true, hl: HL.twist, cue: 'Robert' }], size: 150 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'Robert' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2011', when: { at: 6 }, perfumer: 'François Demachy', perfumerAt: { cue: 'version' },
    notes: [{ img: 'img/notes/lavender.jpg', label: 'Lavender', when: { cue: 'lavender' } }, { img: 'img/notes/iris.jpg', label: 'Iris', when: { cue: 'iris' } }],
    lines: [
      { segs: [{ t: 'Lavender', cue: 'lavender' }, { t: '& iris,', big: true, hl: HL.rose, cue: 'iris', br: true }], size: 160 },
      { segs: [{ t: 'over', cue: 'over' }, { t: 'cedar & vetiver.', big: true, hl: HL.smoke, cue: 'cedar', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 105180, name: 'Camaro Homme Intense', house: 'Pendora Scents', place: 3, when: { cue: 'Pendora' }, tag: 'about $20' },
      { id: 94172, name: 'Dark Door Intense', house: 'Maison Alhambra', place: 2, when: { cue: 'Maison' }, tag: 'about $25' },
      { id: 82472, name: 'Kayaan Classic', house: 'Al Wataniah', place: 1, when: { cue: 'Wataniah' }, tag: 'about $25' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'Number one:', cue: 'Wataniah' }, { t: 'Kayaan Classic.', big: true, hl: HL.gold, cue: 'Kayaan', br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-dhi-like.jpg', dupes: 'screens/tw-dhi-ui-like.png', scrollTo: 1540, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Kayaan Classic, easily.', lines: ctaLines() },
})
