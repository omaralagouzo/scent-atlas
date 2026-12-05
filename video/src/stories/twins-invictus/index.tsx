// The most-copied series: Rabanne Invictus. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-invictus.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-invictus/${f}.mp4`
const I = (f: string) => `img/twins-invictus/${f}`
const D = data as TwinsData
const ZARA = D.twin_list.filter((t) => t.brand === 'Zara').map((t) => t.id)

export const beats = twinsBeats({
  data: D,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Thirty-seven' }, thisOne: { cue: 'this' }, lines: hookLines(37, 'Thirty-seven', 'bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Rabanne' }, twins: { cue: 'Thirty-seven' }, houses: { cue: 'twenty-one' }, countries: { cue: 'nine' },
    lines: revealLines('Rabanne Invictus', 'Rabanne', 37, 'Thirty-seven', 'from 21 houses, in 9 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2013', when: { cue: 'twenty', offset: 4 },
    notes: [{ img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'Grapefruit' } }, { img: 'img/notes/sea-notes.jpg', label: 'Sea air', when: { cue: 'sea' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2013.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Grapefruit, sea air,', big: true, hl: HL.citrus, cue: 'Grapefruit' }, { t: 'over guaiac wood.', big: true, hl: HL.smoke, cue: 'over', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: trophy
    { id: 'trophy',
      shots: [
        { src: C('iv-brand-1'), when: { at: 0 }, credit: '@rabanne' },
        { src: I('iv-img-patent.jpg'), when: { cue: 'trophy', offset: -4 }, contain: true, fill: '#fff', zoom: [0.92, 0.98] },
        { src: C('iv-brand-2'), when: { cue: 'twenty', offset: -4 }, credit: '@rabanne' },
        { src: C('iv-brand-3'), when: { cue: 'same', offset: -10 }, credit: '@rabanne' },
      ],
      pills: [{ text: 'FiFi Awards 2014 · 3 wins', when: { cue: 'won' } }],
      lines: [
        { segs: [{ t: 'The bottle is a', cue: 'The' }, { t: 'trophy.', big: true, hl: HL.gold, cue: 'trophy' }], size: 150 },
        { segs: [{ t: 'Best bottle, fragrance and ad,', cue: 'best' }, { t: 'same night.', big: true, hl: HL.twist, cue: 'same', br: true }], size: 140 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'trophy', offset: -4 }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'same' }, volume: 0.25 }] },
    // beat: zara
    { id: 'zara',
      wall: { ids: ZARA, when: { cue: 'eleven' }, cols: 6, h: 210, top: 760 },
      pills: [{ text: 'Zara · 11 of the 37 twins', when: { cue: 'Zara' } }],
      dust: { cue: 'Zara' },
      lines: [
        { segs: [{ t: 'Now the part', cue: 'Now' }, { t: 'nobody expects.', big: true, hl: HL.twist, cue: 'nobody' }], size: 130 },
        { segs: [{ t: '11 of the 37 twins', big: true, hl: HL.num, cue: 'eleven' }, { t: 'come from', cue: 'come', br: true }, { t: 'Zara.', big: true, hl: HL.twist, cue: 'Zara', br: true }], size: 140 },
      ],
      sfx: [{ src: 'glass-set-down', when: { cue: 'eleven', offset: 6 }, volume: 0.3 }, { src: 'stamp-thud', when: { cue: 'Zara' }, volume: 0.3 }] },
    // beat: hawas
    { id: 'hawas',
      shots: [
        { src: C('iv-hawas-2'), when: { at: 0 }, credit: '@redolessence' },
        { src: I('iv-img-vs-hawas.jpg'), when: { cue: 'Rasasi', offset: -2 }, zoom: [1.02, 1.1] },
        { src: C('iv-hawas-1'), when: { cue: 'eleven', offset: -6 }, credit: '@jeremyfragrance' },
      ],
      pills: [{ text: 'Hawas for Him · 11,389 ratings', when: { cue: 'ratings' } }],
      lines: [
        { segs: [{ t: 'The most famous one?', cue: 'And' }, { t: "Rasasi's Hawas.", big: true, hl: HL.blue, cue: 'Rasasi', br: true }], size: 130 },
        { segs: [{ t: '11,000+ ratings.', big: true, hl: HL.num, cue: 'eleven' }], size: 150 },
      ],
      sfx: [{ src: 'counter-run', when: { cue: 'eleven' }, volume: 0.25, dur: 18 }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'Since' }, label: 'new Invictus twins, by year',
    lines: [{ segs: [{ t: 'Since 2014,', cue: 'Since' }, { t: 'almost every year.', big: true, hl: HL.twist, cue: 'almost', br: true }], size: 140 }] },
  // beat: app
  app: { screen: 'screens/tw-iv-perfume.jpg', dupes: 'screens/tw-iv-ui-dupes.png', scrollTo: 4234, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Invictus', 37) },
  // beat: cta
  cta: { ...ctaCues, text: 'Hawas all day.', lines: ctaLines() },
})
