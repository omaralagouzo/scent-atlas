// The most-copied series: Jean Paul Gaultier Ultra Male. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-ultra-male.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines, twistLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-ultra-male/${f}.mp4`
const I = (f: string) => `img/twins-ultra-male/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Twenty-five' }, thisOne: { cue: 'this' }, lines: hookLines(25, 'Twenty-five', 'bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Jean' }, twins: { cue: 'Twenty-five' }, houses: { cue: 'eighteen' }, countries: { cue: 'four' },
    lines: revealLines("Jean Paul Gaultier's Ultra Male", 'Jean', 25, 'Twenty-five', 'from 18 houses, in 4 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2015', when: { cue: 'fifteen' }, perfumer: 'Francis Kurkdjian', perfumerAt: { cue: 'Francis' },
    notes: [{ img: 'img/notes/pear.jpg', label: 'Pear', when: { cue: 'Pear' } }, { img: 'img/notes/vanilla.jpg', label: 'Black vanilla', when: { cue: 'black' } }],
    lines: [
      { segs: [{ t: 'Francis Kurkdjian', big: true, hl: HL.blue, cue: 'Francis' }, { t: 'made it in 2015.', cue: 'made', br: true }], size: 120 },
      { segs: [{ t: 'Pear on top,', big: true, hl: HL.citrus, cue: 'Pear' }, { t: 'and black vanilla underneath.', big: true, hl: HL.smoke, cue: 'and', br: true }], size: 110 },
    ] },
  peaks: [
    // beat: sailor
    { id: 'sailor',
      shots: [
        { src: I('ultramale-bottle-hero-lookfantastic.jpg'), when: { at: 0 }, zoom: [1.02, 1.1] },
        { src: C('um-jpg-2'), when: { cue: 'Le', offset: -4 }, credit: '@jeanpaulgaultier' },
        { src: I('ultramale-packshot-official.png'), when: { cue: 'midnight', offset: -4 }, contain: true, fill: '#fff', zoom: [0.86, 0.92] },
        { src: C('um-jpg-1'), when: { cue: 'tin', offset: -12 }, credit: '@jeanpaulgaultier' },
      ],
      lines: [
        { segs: [{ t: 'Same sailor torso as Le Male,', cue: 'Same' }, { t: 'now midnight blue.', big: true, hl: HL.blue, cue: 'now', br: true }], size: 120 },
        { segs: [{ t: 'And like every Gaultier, it comes in a', cue: 'And' }, { t: 'tin can.', big: true, hl: HL.gold, cue: 'tin', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Le', offset: -4 }, volume: 0.25 }, { src: 'pop', when: { cue: 'tin' } }] },
    // beat: puig
    { id: 'puig',
      shots: [
        { src: C('um-jpg-3'), when: { at: 0 }, credit: '@jeanpaulgaultier' },
        { src: I('lemale-family-wall-still.jpg'), when: { at: 60 }, zoom: [1.06, 1.16] },
        { src: C('um-creator-1'), when: { cue: 'world', offset: -6 }, credit: '@tito.scents' },
      ],
      pills: [{ text: "#3 men's fragrance in the world · 2024", when: { cue: 'three' } }],
      lines: [
        { segs: [{ t: 'Its maker says the Le Male family was the', cue: 'Its' }, { t: "number three men's fragrance", big: true, hl: HL.gold, cue: 'number', br: true }, { t: 'in the world in 2024.', cue: 'world', br: true }], size: 110 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'three' }, volume: 0.3 }] },
  ],
  // beat: twist
  twist: { twin: { cue: 'Nine' }, ratings: { cue: 'ratings' }, win: { cue: 'itself' }, names: ['Ultra Male', '9pm'],
    lines: twistLines("Afnan's", "Afnan's", '9pm', 'Nine', 'at about a quarter of the price,', 'Ultra Male') },
  // beat: yearly
  yearly: { start: { cue: 'Since' }, label: 'new Ultra Male twins, by year',
    lines: [{ segs: [{ t: 'Since 2017, someone has made', cue: 'Since' }, { t: 'a new one every single year.', big: true, hl: HL.num, cue: 'new', br: true }], size: 110 }] },
  // beat: app
  app: { screen: 'screens/tw-um-perfume.jpg', dupes: 'screens/tw-um-ui-dupes.png', scrollTo: 5246 - 930, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Ultra Male', 25) },
  // beat: cta
  cta: { ...ctaCues, text: '9pm, no contest.', lines: ctaLines() },
})
