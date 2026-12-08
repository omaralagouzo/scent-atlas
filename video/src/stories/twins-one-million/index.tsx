// The most-copied series: Rabanne 1 Million. The episode shape (owner pick 2026-12-08): the original's story (a real gold
// ingot, the formula, the last perfume its founder helped create, still huge on TikTok), then the twins people reach for
// most on a podium. The twins are the researched list (twins.json). Template + captions in ../twins; sources in script.ts.
import data from '../../data/twins-one-million.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-one-million/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Thirty' }, thisOne: { cue: 'this' }, lines: hookLines(33, 'Thirty', 'gold bar', HL.gold) },
  // beat: reveal
  reveal: { name: { cue: 'One' }, twins: { cue: 'Thirty' }, houses: { cue: 'twenty' }, countries: { cue: 'nine' },
    lines: revealLines('1 Million', 'One', 33, 'Thirty', 'from 27 houses, in 9 countries.', HL.gold) },
  peaks: [
    // beat: ingot
    { id: 'ingot', framed: true,
      shots: [{ src: C('om-vault'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@rabanne' }],
      pills: [{ text: 'designed by a sculptor', when: { cue: 'sculptor' } }, { text: 'stamped like bullion', when: { cue: 'stamped' } }],
      lines: [
        { segs: [{ t: 'It really is', cue: 'really' }, { t: 'an ingot.', big: true, hl: HL.gold, cue: 'ingot', br: true }], size: 160 },
        { segs: [{ t: 'Like real bullion:', cue: 'like' }, { t: 'stamped.', big: true, hl: HL.num, cue: 'stamped', br: true }], size: 160 },
      ],
      dust: { cue: 'ingot' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'stamped' }, volume: 0.3 }] },
    // beat: last
    { id: 'last',
      bottles: [{ id: 3747, x: 540, h: 500, when: { at: 0 }, label: '1 Million · 2008' }],
      pills: [{ text: 'his last perfume', when: { cue: 'create' } }, { text: 'Paco Rabanne → Rabanne', when: { cue: 'dropped' } }],
      lines: [
        { segs: [{ t: 'Paco Rabanne’s', cue: 'Paco' }, { t: 'last perfume.', big: true, hl: HL.twist, cue: 'helped', br: true }], size: 150 },
        { segs: [{ t: 'Then the house', cue: 'house' }, { t: 'dropped “Paco”.', big: true, hl: HL.gold, cue: 'dropped', br: true }], size: 140 },
      ],
      dust: { cue: 'dropped' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'dropped', offset: 6 }, volume: 0.3 }] },
    // beat: views
    { id: 'views', framed: true,
      shots: [{ src: C('om-notes'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@rabanne' }],
      pills: [{ text: '11 million views', when: { cue: 'eleven' } }],
      lines: [
        { segs: [{ t: 'Still', cue: 'still' }, { t: 'huge.', big: true, hl: HL.twist, cue: 'huge' }], size: 170 },
        { segs: [{ t: 'One 6-second clip:', cue: 'six' }, { t: '11M views.', big: true, hl: HL.num, cue: 'eleven', br: true }], size: 160 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'eleven' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2008', when: { at: 6 }, perfumer: 'three perfumers', perfumerAt: { cue: 'Three' },
    notes: [{ img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'grapefruit' } }, { img: 'img/notes/cinnamon.jpg', label: 'Cinnamon', when: { cue: 'cinnamon' } }],
    lines: [
      { segs: [{ t: 'Grapefruit', cue: 'grapefruit' }, { t: '& cinnamon.', big: true, hl: HL.amber, cue: 'cinnamon', br: true }], size: 150 },
      { segs: [{ t: 'Over', cue: 'over' }, { t: 'leather & amber.', big: true, hl: HL.gold, cue: 'leather', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 109192, name: 'Woody Green Apple', house: 'Dossier', place: 3, when: { cue: 'Dossier' }, tag: '$29' },
      { id: 27687, name: 'Club de Nuit Man', house: 'Armaf', place: 2, when: { cue: 'Armaf' }, tag: 'about $30' },
      { id: 13802, name: 'Cuba Royal', house: 'Cuba Paris', place: 1, when: { cue: 'Cuba' }, tag: 'about $10' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'Number one:', cue: 'Cuba' }, { t: 'Cuba Royal.', big: true, hl: HL.gold, cue: 'Cuba', br: true }], size: 150 },
      { segs: [{ t: 'About', cue: 'About' }, { t: '$10.', big: true, hl: HL.num, cue: 'ten' }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-om-like.jpg', dupes: 'screens/tw-om-ui-like.png', scrollTo: 1540, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Cuba Royal, easily.', lines: ctaLines() },
})
