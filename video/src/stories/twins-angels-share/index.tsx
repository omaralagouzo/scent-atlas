// The most-copied series: Kilian Paris Angels' Share. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-angels-share.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines, twistLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-angels-share/${f}.mp4`
const I = (f: string) => `img/twins-angels-share/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Thirty-six' }, thisOne: { cue: 'this' }, lines: hookLines(36, 'Thirty-six', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: "Kilian's" }, twins: { cue: 'Thirty-six' }, houses: { cue: 'twenty-seven' }, countries: { cue: 'five' },
    lines: revealLines("Kilian's Angels' Share", "Kilian's", 36, 'Thirty-six', 'from 27 houses, in 5 countries.', HL.amber) },
  // beat: origin
  origin: { year: '2020', when: { cue: 'twenty', offset: 4 },
    notes: [{ img: 'img/notes/cognac.jpg', label: 'Cognac', when: { cue: 'Cognac' } }, { img: 'img/notes/cinnamon.jpg', label: 'Cinnamon', when: { cue: 'cinnamon' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2020.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Cognac on top,', big: true, hl: HL.amber, cue: 'Cognac' }, { t: 'and cinnamon underneath.', big: true, hl: HL.gold, cue: 'and', br: true }], size: 110 },
    ] },
  peaks: [
    // beat: cellar
    { id: 'cellar',
      shots: [
        { src: I('as-img-6-cognac-glass.jpg'), when: { at: 0 }, focus: ['50% 50%', '50% 55%'], zoom: [1.1, 1.2] },
        { src: C('as-kilian-2'), when: { cue: 'evaporates', offset: -4 }, credit: '@kilianparis' },
        { src: I('as-img-8-kilian-founder.jpg'), when: { cue: 'founder', offset: -4 }, zoom: [1.04, 1.12] },
      ],
      pills: [{ text: 'Kilian Hennessy · of the Hennessy cognac family', when: { cue: 'Hennessy' } }],
      lines: [
        { segs: [{ t: 'The name is the cognac that', cue: 'The' }, { t: 'evaporates from oak barrels.', big: true, hl: HL.amber, cue: 'evaporates', br: true }], size: 110 },
        { segs: [{ t: 'And its founder is a', cue: 'And' }, { t: 'Hennessy,', big: true, hl: HL.gold, cue: 'Hennessy' }, { t: 'from the cognac family.', cue: 'from', br: true }], size: 130 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'evaporates', offset: -4 }, volume: 0.22 }, { src: 'pop', when: { cue: 'Hennessy' } }] },
    // beat: seller
    { id: 'seller',
      shots: [
        { src: C('as-kilian-4'), when: { at: 0 }, credit: '@kilianparis' },
        { src: I('as-img-3-hero-oak.jpg'), when: { cue: 'Fifty', offset: -4 }, zoom: [1.04, 1.14] },
        { src: C('as-creator-2'), when: { cue: 'eighty-five', offset: -6 }, credit: '@tjtalksscents' },
      ],
      pills: [
        { text: '“My absolute top seller.” Kilian Hennessy', when: { cue: 'seller' }, top: 1380 },
        { text: '$285 · 50 ml', when: { cue: 'eighty-five' } },
      ],
      lines: [
        { segs: [{ t: 'Kilian calls it his', cue: 'Kilian' }, { t: 'absolute top seller.', big: true, hl: HL.gold, cue: 'absolute', br: true }], size: 130 },
        { segs: [{ t: '50 ml cost about', cue: 'Fifty' }, { t: '$285.', big: true, hl: HL.twist, cue: 'two', br: true }], size: 150 },
      ],
      sfx: [{ src: 'counter-run', when: { cue: 'two' }, volume: 0.25, dur: 24 }] },
  ],
  // beat: twist
  twist: { twin: { cue: 'Khamrah' }, ratings: { cue: 'ratings' }, win: { cue: 'itself' }, names: ["Angels' Share", 'Khamrah'],
    lines: twistLines("Lattafa's", "Lattafa's", 'Khamrah', 'Khamrah', 'about $45,', "Angels' Share") },
  // beat: yearly
  yearly: { start: { cue: 'And' }, label: "new Angels' Share twins, by year",
    lines: [{ segs: [{ t: 'And in 2023 alone,', cue: 'And' }, { t: '14 new ones came out.', big: true, hl: HL.twist, cue: 'fourteen', br: true }], size: 140 }] },
  // beat: app
  app: { screen: 'screens/tw-as-perfume.jpg', dupes: 'screens/tw-as-ui-dupes.png', scrollTo: 5139 - 930, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines("Angels' Share", 36) },
  // beat: cta
  cta: { ...ctaCues, text: 'Khamrah. Not even close.', lines: ctaLines() },
})
