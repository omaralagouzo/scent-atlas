// The most-copied series: Louis Vuitton Stellar Times (the LV line, 2026-12-14). The name was on LV's high jewellery
// first, then Cavallier's three notes, two ambers in one (ambergris and classic amber), $530 at launch, so people went
// looking for twins (all 13 drop in), then the twins people reach for on a podium (the other 10 tiny above it).
// Template in ../twins; sources in script.ts.
import data from '../../data/twins-stellar-times.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-stellar-times/${f}.jpg`
const PODIUM: (number | string)[] = [104042, 85087, 127580]
const TWINS = (data as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Thirteen' }, thisOne: { cue: 'this' }, lines: hookLines(13, 'Thirteen', 'amber bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Stellar' }, twins: { cue: 'Thirteen' }, houses: { cue: 'thirteen', nth: 2 }, countries: { cue: 'three' },
    lines: revealLines('Stellar Times', 'Stellar', 13, 'Thirteen', 'from 13 houses, in 3+ countries.', HL.twist) },
  peaks: [
    // beat: jewels
    { id: 'jewels', framed: true,
      shots: [
        { src: I('jewels'), when: { at: 0 }, focus: ['50% 50%', '50% 55%'], zoom: [1.0, 1.14] },
      ],
      pills: [{ text: 'Louis Vuitton high jewellery, 2020', when: { cue: 'jewellery' } }],
      lines: [
        { segs: [{ t: 'Its name was on', cue: 'name' }, { t: 'jewels first.', big: true, hl: HL.blue, cue: 'jewels', br: true }], size: 150 },
        { segs: [{ t: 'A collection about', cue: 'collection' }, { t: 'the universe.', big: true, hl: HL.twist, cue: 'universe', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'jewels' }, volume: 0.26 }, { src: 'shimmer', when: { cue: 'universe' }, volume: 0.22 }] },
    // beat: ambers
    { id: 'ambers', framed: true,
      shots: [
        { src: I('swirl'), when: { at: 0 }, focus: ['50% 40%', '50% 46%'], zoom: [1.02, 1.1] },
        { src: 'img/notes/ambergris.jpg', when: { cue: 'ambergris', offset: -3 }, zoom: [1.0, 1.08] },
        { src: 'img/notes/vanilla.jpg', when: { cue: 'classic', offset: -3 }, zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'ambergris, from the oceans', when: { cue: 'floats' } }, { text: 'classic amber: vanilla, resin', when: { cue: 'vanilla' } }],
      lines: [
        { segs: [{ t: 'Two ambers', big: true, hl: HL.amber, cue: 'Two' }, { t: 'in one.', cue: 'one', br: true }], size: 160 },
        { segs: [{ t: 'Ambergris', big: true, hl: HL.blue, cue: 'ambergris' }, { t: '+ classic amber.', cue: 'classic', br: true }], size: 150 },
      ],
      dust: { cue: 'ambers' },
      sfx: [{ src: 'card-swipe', when: { cue: 'ambergris', offset: -3 }, volume: 0.2 }, { src: 'card-swipe', when: { cue: 'classic', offset: -3 }, volume: 0.2 }] },
    // beat: price
    { id: 'price',
      wall: { ids: TWINS, when: { cue: 'So', offset: -4 }, cols: 5, h: 160, top: 760 },
      pills: [{ text: '100 ml, at launch in 2021', when: { cue: 'bottle' } }],
      lines: [
        { segs: [{ t: 'At launch:', cue: 'launch' }, { t: '$530.', big: true, hl: HL.num, cue: 'five', br: true }], size: 170 },
        { segs: [{ t: 'So people went looking for', cue: 'So' }, { t: 'twins.', big: true, hl: HL.twist, cue: 'twins', br: true }], size: 170 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'five' }, volume: 0.28 }] },
  ],
  // beat: origin
  origin: { year: '2021', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/orange-blossom.jpg', label: 'Orange blossom', when: { cue: 'orange' } }, { img: 'img/notes/amber.jpg', label: 'White amber', when: { cue: 'white' } }],
    lines: [
      { segs: [{ t: 'Just', cue: 'just' }, { t: 'three notes.', big: true, hl: HL.gold, cue: 'three', br: true }], size: 160 },
      { segs: [{ t: 'Orange blossom,', cue: 'orange' }, { t: 'white amber, Peru balsam.', big: true, hl: HL.amber, cue: 'white', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 127580, name: 'Prestige Ruby', house: 'Al Majed Oud', place: 3, when: { cue: 'Al' } },
      { id: 85087, name: 'Musamam White Intense', house: 'Lattafa', place: 2, when: { cue: 'Lattafa' } },
      { id: 104042, name: 'Noble', house: 'Orientica', place: 1, when: { cue: 'Orientica' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 66, gap: 18 },
    lines: [
      { segs: [{ t: 'So loved, it got', cue: 'loved' }, { t: 'its own twin.', big: true, hl: HL.twist, cue: 'twin', br: true }], size: 150 },
      { segs: [{ t: 'More ratings than', cue: 'ratings' }, { t: 'the original.', big: true, hl: HL.num, cue: 'original', br: true }], size: 150 },
      { segs: [{ t: "TikTok's", cue: 'TikTok' }, { t: 'best dupe so far.', big: true, hl: HL.twist, cue: 'best', br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-st-like.jpg', dupes: 'screens/tw-st-ui-like.png', scrollTo: 1170, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Noble, easily.', lines: ctaLines() },
})
