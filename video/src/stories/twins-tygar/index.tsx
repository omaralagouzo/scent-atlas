// The most-copied series: Bvlgari Tygar. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-tygar.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-tygar/${f}.mp4`
const I = (f: string) => `img/twins-tygar/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [45.46, 9.19],
  // beat: hook
  hook: { num: { cue: 'Twenty-eight' }, thisOne: { cue: 'this' }, lines: hookLines(28, 'Twenty-eight', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Bvlgari' }, twins: { cue: 'Twenty-eight' }, houses: { cue: 'twenty-three' }, countries: { cue: 'all' },
    lines: revealLines('Bvlgari Tygar', 'Bvlgari', 28, 'Twenty-eight', 'from 23 houses, all since 2020.', HL.amber) },
  // beat: origin
  origin: { year: '2016', when: { cue: 'twenty', offset: 4 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'grapefruit' } }, { img: 'img/notes/ambergris.jpg', label: 'Ambergris', when: { cue: 'ambergris' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2016.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Bursting grapefruit,', big: true, hl: HL.citrus, cue: 'Bursting' }, { t: 'over ambergris.', big: true, hl: HL.amber, cue: 'over', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: gem
    { id: 'gem',
      shots: [
        { src: C('ty-brand-gem'), when: { at: 0 }, credit: '@bvlgari' },
        { src: I('ty-img-tigers-eye.jpg'), when: { cue: 'tiger', offset: -4 }, zoom: [1.04, 1.14] },
        { src: I('ty-img-bottle.jpg'), when: { cue: 'Dubai', offset: -6 }, focus: ['50% 50%', '50% 45%'], zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'about AED 1,800 · 125 ml', when: { cue: 'eighteen' } }],
      lines: [
        { segs: [{ t: 'Bvlgari is a', cue: 'Bvlgari' }, { t: 'jeweller.', big: true, hl: HL.gold, cue: 'jeweller' }], size: 150 },
        { segs: [{ t: 'The stone in the cap:', cue: 'cap' }, { t: "tiger's eye.", big: true, hl: HL.amber, cue: 'tiger', br: true }], size: 150 },
        { segs: [{ t: 'In Dubai:', cue: 'Dubai' }, { t: 'AED 1,800.', big: true, hl: HL.twist, cue: 'eighteen' }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'tiger', offset: -4 }, volume: 0.25 }, { src: 'counter-run', when: { cue: 'eighteen' }, volume: 0.25, dur: 18 }] },
  ],
  // beat: twist
  twist: { twin: { cue: 'Turathi' }, ratings: { cue: 'ratings' }, win: { cue: 'itself' }, names: ['Tygar', 'Turathi Blue'],
    lines: [
      { segs: [{ t: "But here's the", cue: 'But' }, { t: 'twist.', big: true, hl: HL.twist, cue: 'twist' }], size: 150 },
      { segs: [{ t: "Afnan's", cue: "Afnan's" }, { t: 'Turathi Blue,', big: true, hl: HL.blue, cue: 'Turathi', br: true }, { t: 'about AED 65,', cue: 'about', br: true }], size: 130 },
      { segs: [{ t: 'nearly twice the ratings of', cue: 'nearly' }, { t: 'Tygar itself.', big: true, hl: HL.twist, cue: 'Tygar', br: true }], size: 120 },
    ] },
  // beat: yearly
  yearly: { start: { cue: 'And' }, label: 'new Tygar twins, by year',
    lines: [{ segs: [{ t: 'In 2023 alone,', cue: 'And' }, { t: '11 new ones.', big: true, hl: HL.twist, cue: 'eleven', br: true }], size: 140 }] },
  // beat: app
  app: { screen: 'screens/tw-ty-perfume.jpg', dupes: 'screens/tw-ty-ui-dupes.png', scrollTo: 4202, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Tygar', 28) },
  // beat: cta
  cta: { ...ctaCues, text: 'Turathi Blue all day.', lines: ctaLines() },
})
