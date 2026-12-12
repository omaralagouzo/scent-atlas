// The most-copied series: Giorgio Armani Acqua di Giò Profumo. The episode shape (owner, 2026-12-08: "actual twins rather
// than just ones that have similar notes"): a darker Acqua di Giò (sea on black volcanic rock, the bottle as the rock), its
// perfumer and notes, then gone (discontinued, Acqua di Giò Parfum in its place), and the twins that keep it alive on a
// podium. The twins are the researched list (twins.json). Template + captions in ../twins; sources in script.ts.
import data from '../../data/twins-adg-profumo.json'
import { ctaCues, ctaLines, HL, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [45.46, 9.19],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: [
    { segs: [{ t: '9 perfumes…', big: true, hl: HL.num, cue: 'Nine' }], size: 150 },
    { segs: [{ t: 'all trying to bring back', cue: 'all' }, { t: 'this one bottle.', big: true, hl: HL.blue, cue: 'this', br: true }], size: 120 },
  ] },
  // beat: reveal
  reveal: { name: { cue: 'Acqua' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'two' },
    lines: revealLines('Acqua di Giò Profumo', 'Acqua', 9, 'Nine', 'from 9 houses, in 2 countries.', HL.blue) },
  peaks: [
    // beat: rock
    { id: 'rock',
      bottles: [
        { id: 410, x: 540, h: 480, when: { at: 0 }, label: 'Acqua di Giò · 1996', leave: { cue: 'darker', offset: -4 } },
        { id: 410, x: 330, h: 440, when: { cue: 'darker', offset: -2 }, label: 'Acqua di Giò · 1996' },
        { id: 29727, x: 750, h: 480, when: { cue: 'darker', offset: 6 }, label: 'Profumo · 2015' },
      ],
      pills: [{ text: 'black glass, like volcanic rock', when: { cue: 'bottle' } }],
      lines: [
        { segs: [{ t: 'A darker', cue: 'darker' }, { t: 'Acqua di Giò.', big: true, hl: HL.blue, cue: 'darker', br: true }], size: 140 },
        { segs: [{ t: 'Sea waves on', cue: 'Sea' }, { t: 'black volcanic rock.', big: true, hl: HL.smoke, cue: 'black', br: true }], size: 120 },
      ],
      dust: { cue: 'rock' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'Sea', offset: -4 }, volume: 0.25 }, { src: 'glass-set-down', when: { cue: 'darker', offset: 14 }, volume: 0.4 },
        { src: 'stamp-thud', when: { cue: 'bottle' }, volume: 0.25 }] },
    // beat: gone
    { id: 'gone',
      bottles: [
        { id: 29727, x: 540, h: 500, when: { at: 0 }, label: 'Profumo · 2015', leave: { cue: 'twenty', offset: -6 } },
        { id: 81508, x: 540, h: 480, when: { cue: 'Parfum', offset: -2 }, label: 'Acqua di Giò Parfum · 2023' },
      ],
      pills: [{ text: 'Profumo: discontinued', when: { cue: 'discontinued' } }, { text: 'same perfumer', when: { cue: 'same' }, top: 1690 }],
      lines: [
        { segs: [{ t: 'Then Armani', cue: 'Then' }, { t: 'discontinued it.', big: true, hl: HL.twist, cue: 'discontinued', br: true }], size: 130 },
        { segs: [{ t: 'In its place:', cue: 'twenty' }, { t: 'Acqua di Giò Parfum.', big: true, hl: HL.blue, cue: 'Parfum', br: true }], size: 120 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'discontinued', offset: 8 }, volume: 0.25 }, { src: 'glass-set-down', when: { cue: 'Parfum', offset: 8 }, volume: 0.4 }] },
  ],
  // beat: origin
  origin: { year: '2015', when: { at: 6 }, perfumer: 'Alberto Morillas', perfumerAt: { cue: 'Alberto' },
    notes: [{ img: 'img/notes/sea-notes.jpg', label: 'Sea notes', when: { cue: 'Sea' } }, { img: 'img/notes/incense.jpg', label: 'Incense', when: { cue: 'incense' } }],
    lines: [
      { segs: [{ t: 'By the nose of the original:', cue: 'Alberto' }, { t: 'Alberto Morillas.', big: true, hl: HL.gold, cue: 'Alberto', br: true }], size: 120 },
      { segs: [{ t: 'Sea notes on top,', big: true, hl: HL.blue, cue: 'Sea' }, { t: 'incense underneath.', big: true, hl: HL.smoke, cue: 'incense', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 111001, name: 'Aqua Oud', house: 'Ahmed Al Maghribi', place: 3, when: { cue: 'Ahmed' } },
      { id: 75471, name: 'Suqraat', house: 'Lattafa', place: 2, when: { cue: 'Lattafa' }, tag: 'about $25' },
      { id: 92629, name: 'Jorge di Profumo', house: 'Maison Alhambra', place: 1, when: { cue: 'Maison' }, tag: 'about $20' },
    ],
    // the other six twins (twins.json), tiny, at the top middle (owner 2026-12-12)
    rest: { ids: [67145, 138751, 115541, 107463, 86311, 'x-ca-perfume-aqua-di-giorgi-profumo'], when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: 'The twins that', cue: 'which' }, { t: 'keep it alive.', big: true, hl: HL.twist, cue: 'keep', br: true }], size: 140 },
      { segs: [{ t: 'Number one:', cue: 'Maison' }, { t: 'about $20.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-adgp-like.jpg', dupes: 'screens/tw-adgp-ui-like.png', scrollTo: 1520, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Jorge di Profumo, no question.', lines: ctaLines() },
})
