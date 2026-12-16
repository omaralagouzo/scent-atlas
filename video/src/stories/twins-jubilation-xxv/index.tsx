// The most-copied series: Amouage Jubilation XXV (the Amouage run, 2026-12-14). Silver frankincense of southern Oman at
// its heart, Bertrand Duchaufour's blackberry and honey for the house's 25th birthday (2007), remade at 40% oil for the
// 40th, then the podium. The CA Perfume twin's label is masked on its cutout and it stays off the podium.
import data from '../../data/twins-jubilation-xxv.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-jubilation-xxv/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [39643, 104777, 47801]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Six' }, thisOne: { cue: 'this' }, lines: hookLines(6, 'Six', 'gold bottle', HL.gold) },
  // beat: reveal
  reveal: { name: { cue: 'Jubilation' }, twins: { cue: 'Six' }, houses: { cue: 'six', nth: 2 }, countries: { cue: 'houses' },
    lines: revealLines('Jubilation XXV', 'Jubilation', 6, 'Six', 'from 6 houses.', HL.gold) },
  peaks: [
    // beat: incense
    { id: 'incense', framed: true,
      shots: [
        { src: I('amouage-omani-frankincense-tears'), when: { at: 0 }, zoom: [1.0, 1.08] },
        { src: I('amouage-frankincense-tree-wadi-dawkah'), when: { cue: 'southern', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'southern Oman', when: { cue: 'southern' } }],
      lines: [
        { segs: [{ t: 'Its heart:', cue: 'heart' }, { t: 'silver frankincense.', big: true, hl: HL.amber, cue: 'silver', br: true }], size: 120 },
        { segs: [{ t: 'Once the', cue: 'once' }, { t: 'most prized resin.', big: true, hl: HL.gold, cue: 'prized', br: true }], size: 130 },
      ],
      dust: { cue: 'silver' },
      sfx: [{ src: 'card-swipe', when: { cue: 'southern', offset: -3 }, volume: 0.2 }] },
    // beat: forty
    { id: 'forty', framed: true,
      shots: [
        { src: I('amouage-bottle'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('amouage-jubilation40'), when: { cue: 'remade', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: 'Remade at', cue: 'remade' }, { t: '40% oil.', big: true, hl: HL.num, cue: 'forty', br: true }], size: 170 },
        { segs: [{ t: 'Jubilation 40.', big: true, hl: HL.gold, cue: 'Jubilation' }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'remade', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'forty' }, volume: 0.22 }] },
  ],
  // beat: origin
  origin: { year: '2007', when: { at: 6 }, perfumer: 'Bertrand Duchaufour', perfumerAt: { cue: 'Bertrand' },
    notes: [
      { img: N('blackberry'), label: 'Blackberry', when: { cue: 'blackberry' } },
      { img: N('honey'), label: 'Honey', when: { cue: 'honey' } },
    ],
    lines: [
      { segs: [{ t: "For Amouage's", cue: 'Amouage' }, { t: '25th birthday.', big: true, hl: HL.num, cue: 'birthday', br: true }], size: 150 },
      { segs: [{ t: 'Blackberry & honey.', big: true, hl: HL.rose, cue: 'blackberry' }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 39643, name: "Ecstasy", house: 'Dua', place: 3, when: { cue: "Dua" } },
      { id: 104777, name: "Mouj Jubilee", house: 'Milestone', place: 2, when: { cue: "Milestone" } },
      { id: 47801, name: "Golden Rush", house: 'Alexandria', place: 1, when: { cue: "Alexandria" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id) && id !== 'x-ca-perfume-blackberry-cathedral-n1051'), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most, by ratings.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 150 },
      { segs: [{ t: "Number one:", cue: "Alexandria" }, { t: "Golden Rush.", big: true, hl: HL.twist, cue: "Golden", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/frag-jub-like.jpg', dupes: 'screens/frag-jub-ui-like.png', scrollTo: 1775, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Golden Rush, easily.', lines: ctaLines() },
})
