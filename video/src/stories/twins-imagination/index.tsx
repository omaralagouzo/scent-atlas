// The most-copied series: Louis Vuitton Imagination. The episode shape (owner, 2026-12-08: the deepest twin research, not
// only the catalogue): the original's story first (its perfumer from Grasse, LV building its perfumes from zero, the 2021
// formula, the price), the twins arriving fast (the first in the same year, even Zara), then the twins people reach for
// most on a podium. The twins are the researched list (twins.json). Template + captions in ../twins; sources in script.ts.
import data from '../../data/twins-imagination.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-imagination/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(22, 'Twenty', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Imagination' }, twins: { cue: 'Twenty' }, houses: { cue: 'eighteen' }, countries: { cue: 'four' },
    lines: revealLines('Imagination', 'Imagination', 22, 'Twenty', 'from 18 houses, on 4 continents.', HL.amber) },
  peaks: [
    // beat: grasse
    { id: 'grasse', framed: true,
      shots: [
        { src: 'img/notes/jasmine.jpg', when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.08] },
        { src: 'img/notes/rose.jpg', when: { cue: 'capital', offset: -4 }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'Grasse, France', when: { cue: 'Grasse' } }, { text: 'at 10 years old', when: { cue: 'ten' } }],
      lines: [
        { segs: [{ t: 'Its perfumer:', cue: 'perfumer' }, { t: 'Jacques Cavallier.', big: true, hl: HL.twist, cue: 'Jacques', br: true }], size: 120 },
        { segs: [{ t: 'Grown in', cue: 'Grasse' }, { t: 'Grasse.', big: true, hl: HL.rose, cue: 'Grasse' }], size: 150 },
        { segs: [{ t: 'In its perfume factories at', cue: 'working' }, { t: '10.', big: true, hl: HL.num, cue: 'ten', br: true }], size: 150 },
      ],
      dust: { cue: 'Grasse' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'capital', offset: -4 }, volume: 0.2 }, { src: 'stamp-thud', when: { cue: 'ten' }, volume: 0.3 }] },
    // beat: price
    { id: 'price', framed: true,
      shots: [
        { src: C('im-counter'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@noseyourscent' },
        { src: C('im-hand'), when: { cue: 'three', offset: -4 }, zoom: [1.0, 1.05], credit: '@noseyourscent' },
        { src: C('im-pair'), when: { cue: 'only', offset: -4 }, zoom: [1.0, 1.05], credit: '@noseyourscent' },
      ],
      pills: [{ text: '$360 · 100 ml', when: { cue: 'three' } }],
      lines: [
        { segs: [{ t: '100 ml:', cue: 'hundred' }, { t: '$360.', big: true, hl: HL.num, cue: 'three' }], size: 170 },
        { segs: [{ t: 'Only at', cue: 'only' }, { t: 'Louis Vuitton.', big: true, hl: HL.gold, cue: 'Louis', br: true }], size: 130 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'three' }, volume: 0.3 }] },
    // beat: first
    { id: 'first',
      bottles: [
        { id: 67370, x: 540, h: 480, when: { at: 0 }, leave: { cue: 'first', offset: 8 } },
        { id: 85679, x: 350, h: 440, when: { cue: 'first' }, label: 'Dua #Imagine · 2021' },
        { id: 79102, x: 730, h: 420, when: { cue: 'Zara' }, label: 'Zara · 2023' },
      ],
      lines: [
        { segs: [{ t: 'The first twin:', cue: 'first' }, { t: 'the same year.', big: true, hl: HL.twist, cue: 'same', br: true }], size: 130 },
        { segs: [{ t: 'Even', cue: 'Even' }, { t: 'Zara.', big: true, hl: HL.amber, cue: 'Zara' }], size: 170 },
      ],
      dust: { cue: 'Zara' },
      sfx: [{ src: 'glass-set-down', when: { cue: 'first', offset: 8 }, volume: 0.35 }, { src: 'glass-set-down', when: { cue: 'Zara', offset: 4 }, volume: 0.35 }] },
  ],
  // beat: origin
  origin: { year: '2021', when: { cue: 'twenty' }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'hired' },
    notes: [{ img: 'img/notes/bergamot.jpg', label: 'Citrus', when: { cue: 'Citrus' } }, { img: 'img/notes/black-tea.jpg', label: 'Black tea', when: { cue: 'black' } }],
    lines: [
      { segs: [{ t: 'Louis Vuitton perfumes, from', cue: 'build' }, { t: 'zero.', big: true, hl: HL.twist, cue: 'zero' }], size: 150 },
      { segs: [{ t: 'Citrus and black tea,', big: true, hl: HL.amber, cue: 'Citrus' }, { t: 'over ambroxan.', cue: 'ambroxan', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 96482, name: 'Amber Oud Aqua Dubai', house: 'Al Haramain', place: 3, when: { cue: 'Haramain' }, tag: 'about $45' },
      { id: 105095, name: 'Game of Spades Full House', house: 'Jo Milano', place: 2, when: { cue: 'Jo' }, tag: 'about $75' },
      { id: 107084, name: 'Marwa', house: 'Arabiyat Prestige', place: 1, when: { cue: 'Arabiyat' }, tag: 'about $45' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: '$45:', big: true, hl: HL.num, cue: 'forty' }, { t: 'an eighth of the price.', cue: 'eighth', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-imag-like.jpg', dupes: 'screens/tw-imag-ui-like.png', scrollTo: 1560, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Marwa, easily.', lines: ctaLines() },
})
