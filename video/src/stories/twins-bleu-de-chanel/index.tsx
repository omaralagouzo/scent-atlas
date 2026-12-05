// The most-copied series: Bleu de Chanel. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-bleu-de-chanel.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-bleu-de-chanel/${f}.mp4`
const I = (f: string) => `img/twins-bleu-de-chanel/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Twenty-seven' }, thisOne: { cue: 'this' }, lines: hookLines(27, 'Twenty-seven', 'bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Bleu' }, twins: { cue: 'Twenty-seven' }, houses: { cue: 'eighteen' }, countries: { cue: 'nine' },
    lines: revealLines('Bleu de Chanel', 'Bleu', 27, 'Twenty-seven', 'from 18 houses, in 9 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2010', when: { cue: 'twenty', offset: 4 }, perfumer: 'Jacques Polge', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/grapefruit.jpg', label: 'Grapefruit', when: { cue: 'Grapefruit' } }, { img: 'img/notes/sandalwood.jpg', label: 'Sandalwood', when: { cue: 'sandalwood' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2010.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Grapefruit on top,', big: true, hl: HL.citrus, cue: 'Grapefruit' }, { t: 'sandalwood underneath.', big: true, hl: HL.smoke, cue: 'sandalwood', br: true }], size: 110 },
    ] },
  peaks: [
    // beat: scorsese
    { id: 'scorsese',
      shots: [
        { src: I('bc-img-ulliel-2010.jpg'), when: { at: 0 }, contain: true, zoom: [1.0, 1.06] },
        { src: C('bc-brand-scorsese'), when: { cue: 'Fourteen', offset: -4 }, credit: '@chanel.beauty' },
        { src: I('bc-img-chalamet-2024.jpg'), when: { cue: 'Timothée', offset: -6 }, contain: true, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Martin Scorsese · 2010 & 2024', when: { cue: 'Martin' } }],
      lines: [
        { segs: [{ t: 'Its first film?', cue: 'Martin' }, { t: 'Martin Scorsese.', big: true, hl: HL.blue, cue: 'Martin', br: true }], size: 140 },
        { segs: [{ t: '14 years later,', big: true, hl: HL.num, cue: 'Fourteen' }, { t: 'with Timothée Chalamet.', big: true, hl: HL.gold, cue: 'Timothée', br: true }], size: 110 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Fourteen', offset: -4 }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'Timothée' }, volume: 0.22 }] },
    // beat: colour
    { id: 'colour',
      shots: [
        { src: C('bc-brand-edp-water'), when: { at: 0 }, credit: '@chanel.beauty' },
        { src: C('bc-brand-color'), when: { cue: 'last', offset: -4 }, credit: '@chanel.beauty' },
        { src: I('bc-img-bottle-edp.png'), when: { cue: 'Eau', offset: -6 }, contain: true, fill: '#fff', zoom: [0.88, 0.95] },
      ],
      pills: [{ text: 'Eau de Parfum · 14 twins of its own', when: { cue: 'fourteen' } }],
      lines: [
        // no card on the colour line: Chanel's own clip carries it as a subtitle
        { segs: [{ t: 'The EDP alone:', cue: 'Eau' }, { t: '14 twins.', big: true, hl: HL.twist, cue: 'fourteen' }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'fourteen' }, volume: 0.3 }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'Since' }, label: 'new Bleu de Chanel twins, by year',
    lines: [{ segs: [{ t: 'A new one every year,', cue: 'Since' }, { t: '11 years straight.', big: true, hl: HL.twist, cue: 'eleven', br: true }], size: 140 }] },
  // beat: app
  app: { screen: 'screens/tw-bc-perfume.jpg', dupes: 'screens/tw-bc-ui-dupes.png', scrollTo: 4299, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Bleu de Chanel', 27) },
  // beat: cta
  cta: { ...ctaCues, text: 'Tag-Him, no contest.', lines: ctaLines() },
})
