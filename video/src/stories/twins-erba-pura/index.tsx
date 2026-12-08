// The most-copied series: Xerjoff Erba Pura. The episode shape (owner pick 2026-12-08): the original's story (born under
// the sister brand Sospiro, the name Xerjoff, the formula, the price), then the twins people reach for most on a podium.
// The twins are the researched list (twins.json). Template + captions in ../twins; sources in script.ts.
import data from '../../data/twins-erba-pura.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-erba-pura/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [45.07, 7.69],
  originAfter: 2,
  // beat: hook
  hook: { num: { cue: 'Thirty' }, thisOne: { cue: 'this' }, lines: hookLines(33, 'Thirty', 'bottle', HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: 'Erba' }, twins: { cue: 'Thirty' }, houses: { cue: 'thirty', nth: 2 }, countries: { cue: 'six' },
    lines: revealLines('Erba Pura', 'Erba', 33, 'Thirty', 'from 31 houses, in 6 countries.', HL.citrus) },
  peaks: [
    // beat: sigh
    { id: 'sigh',
      bottles: [
        { id: 18652, x: 540, h: 480, when: { at: 0 }, label: 'Sospiro · 2013', leave: { cue: 'Xerjoff', offset: 4 } },
        { id: 55157, x: 540, h: 480, when: { cue: 'Xerjoff', offset: 2 }, label: 'Xerjoff · 2019' },
      ],
      pills: [{ text: 'sospiro = sigh', when: { cue: 'sigh' } }],
      lines: [
        { segs: [{ t: 'Born in', cue: 'born' }, { t: '2013.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 160 },
        { segs: [{ t: 'Italian for', cue: 'Italian' }, { t: 'sigh.', big: true, hl: HL.citrus, cue: 'sigh' }], size: 160 },
        { segs: [{ t: 'Then, under', cue: 'Six' }, { t: 'its own name.', big: true, hl: HL.twist, cue: 'Xerjoff', br: true }], size: 130 },
      ],
      dust: { cue: 'Xerjoff', offset: 4 },
      sfx: [{ src: 'stamp-thud', when: { cue: 'sigh' }, volume: 0.3 }, { src: 'glass-set-down', when: { cue: 'Xerjoff', offset: 10 }, volume: 0.35 }] },
    // beat: joff
    { id: 'joff', framed: true,
      shots: [{ src: C('ep-momo'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@xerjoffofficial' }],
      pills: [{ text: 'Sergio Momo, founder', when: { cue: 'founder' } }],
      lines: [
        { segs: [{ t: 'And the name', cue: 'name' }, { t: 'Xerjoff?', big: true, hl: HL.gold, cue: 'Xerjoff', br: true }], size: 150 },
        { segs: [{ t: 'His grandmother:', cue: 'grandmother' }, { t: '“Joff.”', big: true, hl: HL.gold, cue: 'Joff' }], size: 160 },
        { segs: [{ t: 'Then:', cue: 'English' }, { t: 'Sir Joff.', big: true, hl: HL.twist, cue: 'Sir' }], size: 160 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'Sir' }, volume: 0.3 }] },
    // beat: price
    { id: 'price', framed: true,
      shots: [{ src: C('ep-velvet'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@xerjoffofficial' }],
      pills: [{ text: '$290 · 100 ml', when: { cue: 'two' } }],
      lines: [
        { segs: [{ t: '100 ml:', cue: 'hundred' }, { t: '$290.', big: true, hl: HL.num, cue: 'two' }], size: 170 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'two' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2019', when: { at: 6 }, perfumer: 'Carbonnel & Santander', perfumerAt: { cue: 'Inside' },
    notes: [{ img: 'img/notes/fruits.jpg', label: 'Fruits', when: { cue: 'fruit' } }, { img: 'img/notes/orange.jpg', label: 'Sicilian orange', when: { cue: 'Sicilian' } }],
    lines: [
      { segs: [{ t: 'Inside:', cue: 'Inside' }, { t: 'a basket of fruit.', big: true, hl: HL.citrus, cue: 'basket', br: true }], size: 130 },
      { segs: [{ t: 'Over', cue: 'over' }, { t: 'musk & vanilla.', big: true, hl: HL.gold, cue: 'white', br: true }], size: 130 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 95874, name: 'Philos Pura', house: 'Maison Alhambra', place: 3, when: { cue: 'Maison' }, tag: 'about $25' },
      { id: 59149, name: 'Ana Abiyedh', house: 'Lattafa', place: 2, when: { cue: 'Lattafa' }, tag: 'under $25' },
      { id: 51816, name: 'Amber Oud Gold Edition', house: 'Al Haramain', place: 1, when: { cue: 'Haramain' }, tag: 'about $50' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'It even copies', cue: 'even' }, { t: 'the bottle.', big: true, hl: HL.citrus, cue: 'copies', br: true }], size: 140 },
      { segs: [{ t: 'Number one:', cue: 'Haramain' }, { t: 'Amber Oud Gold.', big: true, hl: HL.gold, cue: 'Amber', br: true }], size: 130 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-erba-like.jpg', dupes: 'screens/tw-erba-ui-like.png', scrollTo: 1540, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Amber Oud Gold, easily.', lines: ctaLines() },
})
