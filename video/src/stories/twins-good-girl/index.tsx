// The most-copied series: Carolina Herrera Good Girl (the women's episode). Template + captions in ../twins; facts and
// sources in script.ts.
import data from '../../data/twins-good-girl.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-good-girl/${f}.mp4`
const I = (f: string) => `img/twins-good-girl/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [40.71, -74.0],
  // beat: hook
  hook: { num: { cue: 'Twenty-nine' }, thisOne: { cue: 'this' }, lines: hookLines(29, 'Twenty-nine', 'shoe', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Carolina' }, twins: { cue: 'Twenty-nine' }, houses: { cue: 'twenty-four' }, countries: { cue: 'nine' },
    lines: revealLines("Carolina Herrera's Good Girl", 'Carolina', 29, 'Twenty-nine', 'from 24 houses, in 9 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2016', when: { cue: 'sixteen' }, perfumer: 'Louise Turner & Quentin Bisch', perfumerAt: { cue: 'Louise' },
    notes: [{ img: 'img/notes/jasmine-sambac.jpg', label: 'Jasmine', when: { cue: 'Jasmine' } }, { img: 'img/notes/tonka-bean.jpg', label: 'Tonka', when: { cue: 'tonka' } }],
    lines: [
      { segs: [{ t: 'It launched in 2016, by', cue: 'It' }, { t: 'Louise Turner and Quentin Bisch.', big: true, hl: HL.blue, cue: 'Louise', br: true }], size: 100 },
      { segs: [{ t: 'Jasmine on top,', big: true, hl: HL.citrus, cue: 'Jasmine' }, { t: 'and tonka underneath.', big: true, hl: HL.amber, cue: 'and', nth: 2, br: true }], size: 110 },
    ] },
  peaks: [
    // beat: heel
    { id: 'heel',
      shots: [
        { src: C('gg-ch-1'), when: { at: 0 }, credit: '@carolinaherreraofficial' },
        { src: I('gg-img-hero-blue.jpg'), when: { cue: 'tests', offset: -6 }, zoom: [1.02, 1.1] },
      ],
      pills: [{ text: '4 years · 600 tests', when: { cue: 'six' } }],
      lines: [
        { segs: [{ t: 'Getting that heel to spray took', cue: 'Getting' }, { t: 'four years and 600 tests,', big: true, hl: HL.gold, cue: 'four', br: true }, { t: 'the brand says.', cue: 'brand', br: true }], size: 120 },
      ],
      sfx: [{ src: 'ticks', when: { cue: 'four' }, volume: 0.22, dur: 30 }, { src: 'stamp-thud', when: { cue: 'six' }, volume: 0.3 }] },
    // beat: number1
    { id: 'number1',
      shots: [
        { src: C('gg-ch-2'), when: { at: 0 }, credit: '@carolinaherreraofficial' },
        { src: I('gg-img-karlie-bottle.jpg'), when: { cue: 'became', offset: -6 }, focus: ['50% 40%', '50% 45%'], zoom: [1.04, 1.12] },
      ],
      pills: [{ text: '#1 perfume in the US · Dec 2023', when: { cue: 'America' } }],
      lines: [
        { segs: [{ t: 'And in December 2023, it became the', cue: 'December' }, { t: 'best-selling perfume in America.', big: true, hl: HL.twist, cue: 'best-selling', br: true }], size: 120 },
      ],
      sfx: [{ src: 'impact-deep', when: { cue: 'best-selling' }, volume: 0.3 }] },
    // beat: copies
    { id: 'copies',
      bottles: [
        { id: 82793, x: 230, h: 320, when: { cue: 'Lattafa' }, label: 'Lattafa' },
        { id: 53193, x: 540, h: 340, when: { cue: 'La', nth: 2 }, label: 'La Rive' },
        { id: 50186, x: 850, h: 300, when: { cue: 'Zara' }, label: 'Zara' },
      ],
      dust: { cue: 'everyone' },
      lines: [
        { segs: [{ t: 'Lattafa, La Rive, even Zara:', cue: 'Lattafa' }, { t: 'everyone made one.', big: true, hl: HL.twist, cue: 'everyone', br: true }], size: 130 },
      ],
      sfx: [{ src: 'glass-set-down', when: { cue: 'Lattafa' }, volume: 0.35 }, { src: 'glass-set-down', when: { cue: 'La', nth: 2 }, volume: 0.35 }, { src: 'glass-set-down', when: { cue: 'Zara' }, volume: 0.35 }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'Since' }, label: 'new Good Girl twins, by year',
    lines: [{ segs: [{ t: 'Since 2017, someone has made', cue: 'Since' }, { t: 'a new one every single year.', big: true, hl: HL.num, cue: 'new', br: true }], size: 110 }] },
  // beat: app
  app: { screen: 'screens/tw-gg-perfume.jpg', dupes: 'screens/tw-gg-ui-dupes.png', scrollTo: 5419 - 930, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Good Girl', 29) },
  // beat: cta
  cta: { ...ctaCues, text: 'Lattafa Qimmah 💙', lines: ctaLines() },
})
