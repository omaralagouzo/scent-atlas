// The most-copied series: Amouage Interlude Man (the Amouage run, 2026-12-14). The Blue Beast (Parfumo longevity 9.3),
// Pierre Negrin's smoky frankincense with oregano (2012), Amouage's chaos-and-harmony story, then the podium.
import data from '../../data/twins-interlude-man.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-interlude-man/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [54282, 64372, 66534]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'smoky blue bottle', HL.blue) },
  // beat: reveal
  reveal: { name: { cue: 'Interlude' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'three' },
    lines: revealLines('Interlude Man', 'Interlude', 9, 'Nine', 'from 9 houses, in 3 countries.', HL.blue) },
  peaks: [
    // beat: beast
    { id: 'beast', framed: true,
      shots: [
        { src: I('original-bottle'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('original-bottle'), when: { cue: 'nine', offset: -3 }, zoom: [1.18, 1.26] },
      ],
      pills: [{ text: 'Parfumo users', when: { cue: 'Parfumo' } }],
      lines: [
        { segs: [{ t: 'Fans call it', cue: 'Fans' }, { t: 'the Blue Beast.', big: true, hl: HL.blue, cue: 'Blue', br: true }], size: 150 },
        { segs: [{ t: 'Longevity:', cue: 'how' }, { t: '9.3 / 10.', big: true, hl: HL.num, cue: 'nine', br: true }], size: 170 },
      ],
      dust: { cue: 'Beast' },
      sfx: [{ src: 'pop', when: { cue: 'Parfumo' }, volume: 0.22 }] },
    // beat: chaos
    { id: 'chaos', framed: true,
      shots: [
        { src: I('original-bottle-box'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-wadi-dawkah-frankincense-trees'), when: { cue: 'harmony', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'in their words', when: { cue: 'says' } }],
      lines: [
        { segs: [{ t: 'Inspired by', cue: 'inspired' }, { t: 'chaos.', big: true, hl: HL.smoke, cue: 'chaos', br: true }], size: 170 },
        { segs: [{ t: 'And one moment of', cue: 'one' }, { t: 'harmony.', big: true, hl: HL.blue, cue: 'harmony', br: true }], size: 160 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'harmony', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2012', when: { at: 6 }, perfumer: 'Pierre Negrin', perfumerAt: { cue: 'Pierre' },
    notes: [
      { img: N('incense'), label: 'Frankincense', when: { cue: 'frankincense' } },
      { img: N('oregano'), label: 'Oregano', when: { cue: 'oregano' } },
    ],
    lines: [
      { segs: [{ t: 'Smoky frankincense.', big: true, hl: HL.smoke, cue: 'smoky' }], size: 140 },
      { segs: [{ t: 'With a twist of', cue: 'twist' }, { t: 'oregano.', big: true, hl: HL.green, cue: 'oregano', br: true }], size: 160 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 54282, name: "Shaghaf Oud Abyad", house: 'Swiss Arabian', place: 3, when: { cue: "Swi" } },
      { id: 64372, name: "Supremacy Incense", house: 'Afnan', place: 2, when: { cue: "Afnan" } },
      { id: 66534, name: "Midnight Oud", house: 'Ard Al Zaafaran', place: 1, when: { cue: "Ard" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Ard" }, { t: "Midnight Oud.", big: true, hl: HL.twist, cue: "Midnight", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-int-like.jpg', dupes: 'screens/tw-int-ui-like.png', scrollTo: 1459, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Midnight Oud, easily.', lines: ctaLines() },
})
