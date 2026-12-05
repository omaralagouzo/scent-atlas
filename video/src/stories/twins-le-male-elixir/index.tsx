// The most-copied series: Jean Paul Gaultier Le Male Elixir. Template + captions in ../twins; facts and sources in script.ts.
import data from '../../data/twins-le-male-elixir.json'
import { appLines, ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-le-male-elixir/${f}.mp4`
const I = (f: string) => `img/twins-le-male-elixir/${f}`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  // beat: hook
  hook: { num: { cue: 'Fifteen' }, thisOne: { cue: 'this' }, lines: hookLines(15, 'Fifteen', 'bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Jean' }, twins: { cue: 'Fifteen' }, houses: { cue: 'thirteen' }, countries: { cue: 'just' },
    lines: revealLines('Le Male Elixir', 'Jean', 15, 'Fifteen', 'from 13 houses, in just two years.', HL.amber) },
  // beat: origin
  origin: { year: '2023', when: { cue: 'twenty', offset: 4 }, perfumer: 'Quentin Bisch', perfumerAt: { cue: 'Quentin' },
    notes: [{ img: 'img/notes/lavender.jpg', label: 'Lavender', when: { cue: 'Lavender' } }, { img: 'img/notes/honey.jpg', label: 'Honey', when: { cue: 'honey' } }],
    lines: [
      { segs: [{ t: 'It launched in', cue: 'It' }, { t: '2023.', big: true, hl: HL.num, cue: 'twenty' }], size: 150 },
      { segs: [{ t: 'Lavender on top,', big: true, hl: HL.rose, cue: 'Lavender' }, { t: 'honey underneath.', big: true, hl: HL.amber, cue: 'honey', br: true }], size: 120 },
    ] },
  peaks: [
    // beat: can
    { id: 'can',
      shots: [
        { src: C('le-brand-2'), when: { at: 0 }, credit: '@jeanpaulgaultier' },
        { src: I('le-img-family.png'), when: { cue: 'nineteen', offset: -6 }, contain: true, fill: '#fff', zoom: [0.9, 0.96] },
        { src: C('le-can-1'), when: { cue: 'Elixir', offset: -8 }, credit: '@jeanpaulgaultier' },
      ],
      pills: [{ text: 'Le Male · Francis Kurkdjian · 1995', when: { cue: 'Francis' } }],
      lines: [
        { segs: [{ t: 'The torso, and the', cue: 'The' }, { t: 'tin can?', big: true, hl: HL.gold, cue: 'tin', br: true }], size: 150 },
        { segs: [{ t: 'Back to', cue: 'They' }, { t: '1995.', big: true, hl: HL.num, cue: 'nineteen' }, { t: 'Elixir turned them gold.', big: true, hl: HL.amber, cue: 'Elixir', br: true }], size: 120 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'nineteen', offset: -6 }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'gold' }, volume: 0.22 }] },
    // beat: rank
    { id: 'rank',
      shots: [
        { src: C('le-brand-1'), when: { at: 0 }, credit: '@jeanpaulgaultier' },
        { src: I('le-img-campaign.png'), when: { cue: 'most', offset: -6 }, contain: true, zoom: [1.0, 1.06] },
        { src: I('le-img-hero.png'), when: { cue: 'whole', offset: -6 }, contain: true, fill: '#fff', zoom: [0.9, 0.96] },
      ],
      pills: [{ text: '#1 most-rated release since 2023', when: { cue: 'whole' } }],
      lines: [
        { segs: [{ t: 'The most-rated perfume', big: true, hl: HL.twist, cue: 'most' }, { t: 'released since 2023.', cue: 'released', br: true }], size: 120 },
      ],
      dust: { cue: 'whole' },
      sfx: [{ src: 'stamp-thud', when: { cue: 'whole' }, volume: 0.3 }] },
  ],
  // beat: yearly
  yearly: { start: { cue: 'Eight' }, label: 'new Le Male Elixir twins, by year',
    lines: [
      { segs: [{ t: '8 in 2024.', big: true, hl: HL.num, cue: 'Eight' }, { t: '6 more in 2025.', big: true, hl: HL.twist, cue: 'Six', br: true }], size: 130 },
      { segs: [{ t: 'Even the Absolu:', cue: 'Even' }, { t: '7 of its own.', big: true, hl: HL.amber, cue: 'seven' }], size: 130 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-le-perfume.jpg', dupes: 'screens/tw-le-ui-dupes.png', scrollTo: 4224, all: { cue: 'all' }, card: { cue: 'ranked' }, lines: appLines('Le Male Elixir', 15) },
  // beat: cta
  cta: { ...ctaCues, text: 'The Kingdom, easily.', lines: ctaLines() },
})
