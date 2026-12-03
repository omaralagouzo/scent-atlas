// The most-copied series: Dior Sauvage. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-sauvage.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-sauvage/${f}.mp4`
const I = (f: string) => `img/twins-sauvage/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Thirty-seven' }, thisOne: { cue: 'this' }, lines: hookLines(37, 'Thirty-seven', 'bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Dior' }, twins: { cue: 'Thirty-seven' }, houses: { cue: 'twenty-six' }, countries: { cue: 'eight' },
    lines: revealLines('Dior Sauvage', 'Dior', 37, 'Thirty-seven', 'from 26 houses, in 8 countries.', HL.blue) },
  // beat: origin
  origin: { year: '2015', when: { cue: 'fifteen' }, perfumer: 'François Demachy', perfumerAt: { cue: 'François' },
    notes: [{ img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'bergamot' } }, { img: 'img/notes/ambroxan.jpg', label: 'Ambroxan', when: { cue: 'Ambroxan' } }],
    lines: [
      { segs: [{ t: 'Dior made it in 2015, with', cue: 'Dior' }, { t: 'François Demachy.', big: true, hl: HL.blue, cue: 'François', br: true }], size: 120 },
      { segs: [{ t: 'Fresh bergamot on top,', big: true, hl: HL.citrus, cue: 'Fresh' }, { t: 'and Ambroxan underneath.', big: true, hl: HL.smoke, cue: 'and', br: true }], size: 100 },
    ] },
  peaks: [
    // beat: number1
    { id: 'number1',
      shots: [
        { src: C('sv-dior-1'), when: { at: 0 }, credit: '@diorbeauty', zoom: [1.0, 1.06] },
        { src: I('sv-img-edp-sunrise.jpg'), when: { cue: 'world', offset: -6 }, zoom: [1.04, 1.14] },
        { src: C('sv-creator-2'), when: { cue: 'first', offset: -6 }, credit: '@jeremyfragrance' },
      ],
      pills: [{ text: '#1 fragrance in the world · 2021', when: { cue: 'world' } }],
      lines: [
        { segs: [{ t: 'In 2021, it became the', cue: 'In' }, { t: 'best-selling perfume in the world.', big: true, hl: HL.gold, cue: 'best-selling', br: true }], size: 110 },
        { segs: [{ t: "Men's and women's.", big: true, hl: HL.twist, cue: "Men's" }, { t: "A first for a men's scent.", cue: 'first', br: true }], size: 120 },
      ],
      sfx: [{ src: 'impact-deep', when: { cue: 'best-selling' }, volume: 0.3 }, { src: 'pop', when: { cue: 'world' } }] },
    // beat: chase
    { id: 'chase',
      shots: [
        { src: C('sv-dior-2'), when: { at: 0 }, credit: '@diorbeauty' },
        { src: I('sv-img-wanted.jpg'), when: { at: 84 }, zoom: [1.06, 1.14] },
        { src: C('sv-vs-2'), when: { cue: 'Even', offset: -4 }, credit: '@colognetalk' },
        { src: C('sv-creator-1'), when: { cue: 'twenty-four', offset: -4 }, credit: '@redolessence' },
      ],
      pills: [
        { text: '“When you’re No. 1, everyone chases you.” F. Kurkdjian', when: { cue: 'everyone' }, top: 1380 },
        { text: 'Sauvage Elixir · 24 twins of its own', when: { cue: 'twenty-four' } },
      ],
      lines: [
        { segs: [{ t: "Dior's own perfumer put it best:", cue: "Dior's" }, { t: "when you're number one,", big: true, hl: HL.gold, cue: 'when', br: true }, { t: 'everyone chases you.', big: true, hl: HL.twist, cue: 'everyone', br: true }], size: 100 },
        { segs: [{ t: 'Even', cue: 'Even' }, { t: 'Sauvage Elixir', big: true, hl: HL.blue, cue: 'Sauvage' }, { t: 'already has 24 twins.', cue: 'already', br: true }], size: 120 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'everyone' }, volume: 0.3 }, { src: 'pop', when: { cue: 'twenty-four' } }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'Since' }, label: 'new Sauvage twins, by year',
    lines: [{ segs: [{ t: 'Since 2016, someone has made', cue: 'Since' }, { t: 'a new one every single year.', big: true, hl: HL.num, cue: 'new', br: true }], size: 110 }] },
  // beat: app
  app: { screen: 'screens/tw-sv-perfume.jpg', dupes: 'screens/tw-sv-ui-dupes.png', scrollTo: 5236 - 930, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Sauvage', 37) },
  // beat: cta
  cta: { ...ctaCues, text: 'Salvo. Easy.', lines: ctaLines() },
})
