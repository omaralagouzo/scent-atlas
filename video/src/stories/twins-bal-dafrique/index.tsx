// The most-copied series: Byredo Bal d'Afrique (the Byredo pair, 2026-12-14). Built from the founder's father's diaries
// (fifteen years in Africa, by freight ship), Jérôme Epinette's bergamot and African marigold over vetiver (2009), the
// marigold as its sunny signature (Byredo's words), then the podium.
import data from '../../data/twins-bal-dafrique.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-bal-dafrique/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [79836, 111002, 98985]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [59.33, 18.07],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Sixteen' }, thisOne: { cue: 'this' }, lines: hookLines(16, 'Sixteen', 'marigold & vetiver bottle', HL.citrus) },
  // beat: reveal
  reveal: { name: { cue: 'Bal' }, twins: { cue: 'Sixteen' }, houses: { cue: 'sixteen', nth: 2 }, countries: { cue: 'six', nth: 3 },
    lines: revealLines("Bal d'Afrique", 'Bal', 16, 'Sixteen', 'from 16 houses, in 6 countries.', HL.citrus) },
  peaks: [
    // beat: diaries
    { id: 'diaries', framed: true,
      shots: [
        { src: I('peak-diaries-bottle-warm'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('still-bottles-red-sand'), when: { cue: 'freight', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      lines: [
        { segs: [{ t: "His father's", cue: 'father' }, { t: 'diaries.', big: true, hl: HL.amber, cue: 'diaries', br: true }], size: 170 },
        { segs: [{ t: '15 years', big: true, hl: HL.num, cue: 'fifteen' }, { t: 'in Africa.', cue: 'Africa', br: true }], size: 160 },
      ],
      dust: { cue: 'diaries' },
      sfx: [{ src: 'card-swipe', when: { cue: 'freight', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'fifteen' }, volume: 0.22 }] },
    // beat: marigold
    { id: 'marigold', framed: true,
      shots: [
        { src: I('peak-marigold-byredo-still'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('still-marigold-backlit'), when: { cue: 'Byredo', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'in their words', when: { cue: 'calls' } }],
      lines: [
        { segs: [{ t: 'Its sunny', cue: 'sunny' }, { t: 'signature.', big: true, hl: HL.citrus, cue: 'signature', br: true }], size: 170 },
        { segs: [{ t: 'A bloom of', cue: 'bloom' }, { t: 'warmth & joy.', big: true, hl: HL.citrus, cue: 'warmth', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Byredo', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2009', when: { at: 6 }, perfumer: 'Jérôme Epinette', perfumerAt: { cue: 'made', offset: -10 },
    notes: [
      { img: N('marigold'), label: 'Marigold', when: { cue: 'marigold' } },
      { img: N('vetiver'), label: 'Vetiver', when: { cue: 'vetiver' } },
    ],
    lines: [
      { segs: [{ t: 'African marigold', big: true, hl: HL.citrus, cue: 'marigold' }, { t: 'over smooth vetiver.', cue: 'vetiver', br: true }], size: 140 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 79836, name: 'White Tulip & Barley', house: 'Massimo Dutti', place: 3, when: { cue: 'Massimo' } },
      { id: 111002, name: 'Ambery Vetiver', house: 'Dossier', place: 2, when: { cue: 'Dossier' } },
      { id: 98985, name: 'Emir Vetiver Delight', house: 'Paris Corner', place: 1, when: { cue: 'Paris' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Number three:', cue: 'Massimo' }, { t: 'Massimo Dutti.', big: true, hl: HL.twist, cue: 'Massimo', br: true }], size: 150 },
      { segs: [{ t: 'Number one:', cue: 'Paris' }, { t: '£25 vs $235.', big: true, hl: HL.num, cue: 'against', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-bal-like.jpg', dupes: 'screens/tw-bal-ui-like.png', scrollTo: 1459, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Vetiver Delight, easily.', lines: ctaLines() },
})
