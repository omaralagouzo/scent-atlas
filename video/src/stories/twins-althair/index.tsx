// The most-copied series: Parfums de Marly Althaïr. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-althair.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines, twistLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-althair/${f}.mp4`
const I = (f: string) => `img/twins-althair/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Twenty-seven' }, thisOne: { cue: 'this' }, lines: hookLines(27, 'Twenty-seven', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Parfums' }, twins: { cue: 'Twenty-seven' }, houses: { cue: 'twenty-four' }, countries: { cue: 'under' },
    lines: revealLines('Parfums de Marly Althaïr', 'Parfums', 27, 'Twenty-seven', 'from 24 houses, in under three years.', HL.amber) },
  // beat: origin
  origin: { year: '2023', when: { cue: 'twenty', offset: 4 },
    notes: [{ img: 'img/notes/bourbon-vanilla.jpg', label: 'Bourbon vanilla', when: { cue: 'Bourbon' } }, { img: 'img/notes/praline.jpg', label: 'Praline', when: { cue: 'praline' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2023.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Bourbon vanilla,', big: true, hl: HL.amber, cue: 'Bourbon' }, { t: 'over praline.', big: true, hl: HL.gold, cue: 'over', br: true }], size: 130 },
    ] },
  peaks: [
    // beat: horses
    { id: 'horses',
      shots: [
        { src: C('al-creator-1'), when: { at: 0 }, credit: '@colognecollection' },
        { src: I('al-img-emblem-1743.png'), when: { cue: 'tribute', offset: -8 }, zoom: [1.04, 1.16] },
        { src: I('al-img-marly-horse-1.jpg'), when: { cue: 'Marly', offset: -4 }, focus: ['50% 40%', '50% 45%'], zoom: [1.04, 1.12] },
        { src: I('al-img-marly-horse-2.jpg'), when: { cue: 'Louis', offset: -4 }, focus: ['50% 40%', '50% 45%'], zoom: [1.04, 1.12] },
      ],
      pills: [{ text: 'the Marly horses · Louis XV', when: { cue: 'Marly' } }],
      lines: [
        { segs: [{ t: 'Those horses, and the', cue: 'Those' }, { t: '1743 on the bottle?', big: true, hl: HL.gold, cue: 'seventeen', br: true }], size: 130 },
        { segs: [{ t: 'A tribute to the', cue: 'tribute' }, { t: 'Marly horses,', big: true, hl: HL.amber, cue: 'Marly', br: true }, { t: 'carved for King Louis XV.', cue: 'carved', br: true }], size: 130 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Marly', offset: -4 }, volume: 0.25 }] },
    // beat: award
    { id: 'award',
      shots: [
        { src: C('al-pdm-1'), when: { at: 0 }, credit: '@parfumsdemarly_paris' },
        { src: I('al-img-hero.png'), when: { cue: 'Price', offset: -6 }, contain: true, fill: '#fff', zoom: [0.9, 0.96] },
        { src: C('al-pdm-2'), when: { cue: 'dollars', offset: -10 }, credit: '@parfumsdemarly_paris' },
      ],
      pills: [
        { text: "Best men's fragrance 2023 · Fragrantica readers", when: { cue: 'best' }, top: 1380 },
        { text: '$400 · 125 ml', when: { cue: 'four' } },
      ],
      lines: [
        { segs: [{ t: 'Fragrantica readers voted it the', cue: 'Fragrantica' }, { t: "best men's fragrance of 2023.", big: true, hl: HL.gold, cue: 'best', br: true }], size: 110 },
        { segs: [{ t: 'Price: up to', cue: 'Price' }, { t: '$400.', big: true, hl: HL.twist, cue: 'four' }], size: 150 },
      ],
      sfx: [{ src: 'sparkle-chime', when: { cue: 'best' }, volume: 0.25 }, { src: 'counter-run', when: { cue: 'four' }, volume: 0.25, dur: 18 }] },
  ],
  // beat: twist
  twist: { twin: { cue: 'Liquid' }, ratings: { cue: 'ratings' }, win: { cue: 'itself' }, names: ['Althaïr', 'Liquid Brun'],
    lines: twistLines("French Avenue's", 'French', 'Liquid Brun', 'Liquid', 'about $35,', 'Althaïr') },
  // beat: yearly
  yearly: { start: { cue: 'And' }, label: 'new Althaïr twins, by year',
    lines: [{ segs: [{ t: 'And in 2025 alone,', cue: 'And' }, { t: '14 new ones came out.', big: true, hl: HL.twist, cue: 'fourteen', br: true }], size: 140 }] },
  // beat: app
  app: { screen: 'screens/tw-al-perfume.jpg', dupes: 'screens/tw-al-ui-dupes.png', scrollTo: 5336 - 930, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Althaïr', 27) },
  // beat: cta
  cta: { ...ctaCues, text: 'Liquid Brun all day.', lines: ctaLines() },
})
