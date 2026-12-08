// The most-copied series: Tom Ford Tobacco Vanille. The episode shape (owner pick 2026-12-08): the original's story (an
// old-world men's club, "pipe tobacco", the formula, the price then and now, a new sibling), then the twins people reach
// for most on a podium. The twins are the researched list (twins.json). Template + captions in ../twins; sources in script.ts.
import data from '../../data/twins-tobacco-vanille.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-tobacco-vanille/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [40.71, -74],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twenty' }, thisOne: { cue: 'this' }, lines: hookLines(21, 'Twenty', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Tobacco' }, twins: { cue: 'Twenty' }, houses: { cue: 'eighteen' }, countries: { cue: 'nine' },
    lines: revealLines('Tobacco Vanille', 'Tobacco', 21, 'Twenty', 'from 18 houses, in 9 countries.', HL.amber) },
  peaks: [
    // beat: club
    { id: 'club', framed: true,
      shots: [{ src: 'img/notes/tobacco.jpg', when: { at: 0 }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.1] }],
      pills: [{ text: '“an old world men’s club”', when: { cue: 'club' } }],
      lines: [
        { segs: [{ t: 'An old-world', cue: 'old' }, { t: 'men’s club.', big: true, hl: HL.amber, cue: 'men', br: true }], size: 160 },
        { segs: [{ t: 'In his words:', cue: 'own' }, { t: 'pipe tobacco.', big: true, hl: HL.twist, cue: 'PIPE', br: true }], size: 150 },
      ],
      dust: { cue: 'PIPE' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'PIPE' }, volume: 0.3 }] },
    // beat: price
    { id: 'price',
      bottles: [{ id: 1825, x: 540, h: 500, when: { at: 0 }, label: 'Tobacco Vanille · 50 ml' }],
      pills: [{ text: '2007: $165', when: { cue: 'sixty' } }, { text: 'today: $300', when: { cue: 'three' } }],
      lines: [
        { segs: [{ t: 'At launch:', cue: 'launch' }, { t: '$165.', big: true, hl: HL.num, cue: 'sixty' }], size: 170 },
        { segs: [{ t: 'Today:', cue: 'Today' }, { t: '$300.', big: true, hl: HL.twist, cue: 'three' }], size: 170 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'sixty' }, volume: 0.3 }, { src: 'stamp-thud', when: { cue: 'three' }, volume: 0.35 }] },
    // beat: sibling
    { id: 'sibling', framed: true,
      shots: [{ src: C('tv-chocolat'), when: { at: 0 }, zoom: [1.0, 1.06], credit: '@tomfordbeauty' }],
      pills: [{ text: 'Tobacco Chocolat · 2026', when: { cue: 'Tobacco' } }],
      lines: [
        { segs: [{ t: 'Now it has', cue: 'finally' }, { t: 'a sibling.', big: true, hl: HL.amber, cue: 'sibling', br: true }], size: 160 },
        { segs: [{ t: 'Tobacco Chocolat.', big: true, hl: HL.gold, cue: 'Tobacco' }], size: 140 },
      ],
      dust: { cue: 'Chocolat' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'Chocolat' }, volume: 0.3 }] },
  ],
  // beat: origin
  origin: { year: '2007', when: { at: 6 }, perfumer: 'Olivier Gillotin', perfumerAt: { cue: 'Olivier' },
    notes: [{ img: 'img/notes/tobacco.jpg', label: 'Tobacco leaf', when: { cue: 'tobacco' } }, { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } }],
    lines: [
      { segs: [{ t: 'Tobacco leaf', cue: 'tobacco' }, { t: '& spice,', big: true, hl: HL.amber, cue: 'spice', br: true }], size: 150 },
      { segs: [{ t: 'over', cue: 'over' }, { t: 'vanilla & cacao.', big: true, hl: HL.gold, cue: 'vanilla', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 55791, name: 'Amber Oud Tobacco Edition', house: 'Al Haramain', place: 3, when: { cue: 'Al' }, tag: 'about $40' },
      { id: 84602, name: 'Charuto Tobacco Vanille', house: 'Pendora Scents', place: 2, when: { cue: 'Pendora' }, tag: 'about $35' },
      { id: 79943, name: 'Tobacco Touch', house: 'Maison Alhambra', place: 1, when: { cue: 'Maison' }, tag: 'about $25' },
    ],
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for most.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 130 },
      { segs: [{ t: 'It even carries', cue: 'even' }, { t: 'the name.', big: true, hl: HL.amber, cue: 'carries', br: true }], size: 150 },
      { segs: [{ t: 'Number one:', cue: 'Maison' }, { t: 'Tobacco Touch.', big: true, hl: HL.gold, cue: 'Alhambra', br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-tv-like.jpg', dupes: 'screens/tw-tv-ui-like.png', scrollTo: 1530, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Tobacco Touch, easily.', lines: ctaLines() },
})
