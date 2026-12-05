// The most-copied series: Parfums de Marly Layton. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-layton.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-layton/${f}.mp4`
const I = (f: string) => `img/twins-layton/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Eighteen' }, thisOne: { cue: 'this' }, lines: hookLines(18, 'Eighteen', 'bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Parfums' }, twins: { cue: 'Eighteen' }, houses: { cue: 'sixteen' }, countries: { cue: 'three' },
    lines: revealLines('Parfums de Marly Layton', 'Parfums', 18, 'Eighteen', 'from 16 houses, in 3 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2016', when: { cue: 'twenty', offset: 4 }, perfumer: 'Hamid Merati-Kashani', perfumerAt: { cue: 'Hamid' },
    notes: [{ img: 'img/notes/apple.jpg', label: 'Apple', when: { cue: 'apple' } }, { img: 'img/notes/lavender.jpg', label: 'Lavender', when: { cue: 'lavender' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2016.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Crisp apple,', big: true, hl: HL.citrus, cue: 'Crisp' }, { t: 'then lavender.', big: true, hl: HL.rose, cue: 'then', br: true }], size: 130 },
    ] },
  peaks: [
    // beat: dandy
    { id: 'dandy',
      shots: [
        { src: C('ly-film-bottle'), when: { at: 0 }, contain: true, credit: 'Parfums de Marly' },
        { src: I('ly-img-film-gentleman.jpg'), when: { cue: 'eighteenth', offset: -6 }, contain: true, zoom: [1.0, 1.06] },
        { src: C('ly-film-dandies'), when: { cue: 'French', offset: -8 }, contain: true, credit: 'Parfums de Marly' },
      ],
      pills: [{ text: '18th-century gentlemen of taste', when: { cue: 'gentlemen' } }],
      lines: [
        { segs: [{ t: 'Inspired by', cue: 'inspired' }, { t: '18th-century gentlemen.', big: true, hl: HL.gold, cue: 'eighteenth', br: true }], size: 120 },
        { segs: [{ t: 'The spirit of the', cue: 'spirit' }, { t: 'French dandy.', big: true, hl: HL.blue, cue: 'French', br: true }], size: 140 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'eighteenth', offset: -6 }, volume: 0.25 }] },
    // beat: rank
    { id: 'rank',
      shots: [
        { src: C('ly-pdm-2'), when: { at: 0 }, credit: '@parfumsdemarly_paris' },
        { src: C('ly-pdm-1'), when: { cue: 'Today', offset: -6 }, credit: '@parfumsdemarly_paris' },
        { src: I('ly-img-hero.png'), when: { cue: 'unisex', offset: -6 }, contain: true, fill: '#fff', zoom: [0.9, 0.96] },
      ],
      pills: [{ text: '#8 most-rated unisex perfume', when: { cue: 'unisex' } }],
      lines: [
        { segs: [{ t: 'A house born in', cue: 'Not' }, { t: '2009.', big: true, hl: HL.num, cue: 'two' }], size: 150 },
        { segs: [{ t: 'Today:', cue: 'Today' }, { t: '#8 most-rated unisex.', big: true, hl: HL.twist, cue: 'eighth', br: true }], size: 120 },
      ],
      dust: { cue: 'eighth' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'eighth' }, volume: 0.3 }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'The' }, label: 'new Layton twins, by year',
    lines: [
      { segs: [{ t: 'Best known:', cue: 'best' }, { t: 'Détour Noir, 2021.', big: true, hl: HL.blue, cue: 'Détour', br: true }], size: 120 },
      { segs: [{ t: 'Then 4 more.', big: true, hl: HL.num, cue: 'four' }, { t: 'And 4 more.', big: true, hl: HL.twist, cue: 'four', nth: 2, br: true }], size: 130 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ly-perfume.jpg', dupes: 'screens/tw-ly-ui-dupes.png', scrollTo: 4276, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Layton', 18) },
  // beat: cta
  cta: { ...ctaCues, text: 'Détour Noir, for sure.', lines: ctaLines() },
})
