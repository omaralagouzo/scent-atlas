// The most-copied series: Louis Vuitton On The Beach (the LV line, 2026-12-14). LV's own film (a hand grabs the setting
// sun, which becomes the bottle), Jacques Cavallier's yuzu-neroli origin, the sunset on the glass painted by Alex Israel,
// then the twins people reach for on a podium (the other 6 tiny above it). The campaign images are never shown.
import data from '../../data/twins-on-the-beach.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-on-the-beach/${f}.jpg`
const C = (f: string) => `clips/twins-on-the-beach/${f}.mp4`
const PODIUM: (number | string)[] = [114440, 85658, 'x-asten-luxe-vision-by-the-seashore']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'sunset bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Beach' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'four' },
    lines: revealLines('On The Beach', 'Beach', 9, 'Nine', 'from 9 houses, in 4+ countries.', HL.amber) },
  peaks: [
    // beat: sun
    { id: 'sun', framed: true,
      shots: [{ src: C('sun'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.0, 1.05] }],
      lines: [
        { segs: [{ t: 'A hand grabs', cue: 'hand' }, { t: 'the sun…', big: true, hl: HL.amber, cue: 'sun', br: true }], size: 160 },
        { segs: [{ t: 'and it turns into', cue: 'turns' }, { t: 'this bottle.', big: true, hl: HL.twist, cue: 'bottle', br: true }], size: 150 },
      ],
      sfx: [{ src: 'whoosh-air', when: { cue: 'grabs' }, volume: 0.22 }, { src: 'sparkle-chime', when: { cue: 'bottle' }, volume: 0.22 }] },
    // beat: sunset
    { id: 'sunset', framed: true,
      shots: [
        { src: I('gradient'), when: { at: 0 }, contain: true, fill: '#fff', zoom: [1.0, 1.04] },
        { src: I('trunk'), when: { cue: 'painted', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Alex Israel, Los Angeles', when: { cue: 'Alex' } }],
      lines: [
        { segs: [{ t: 'That sunset', cue: 'sunset' }, { t: 'on the glass?', big: true, hl: HL.amber, cue: 'glass', br: true }], size: 150 },
        { segs: [{ t: 'Painted by', cue: 'painted' }, { t: 'an LA artist.', big: true, hl: HL.twist, cue: 'Los', br: true }], size: 150 },
      ],
      dust: { cue: 'Alex' },
      sfx: [{ src: 'card-swipe', when: { cue: 'painted', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2021', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [
      { img: 'img/notes/yuzu.jpg', label: 'Yuzu, Japan', when: { cue: 'yuzu' } },
      { img: 'img/notes/neroli.jpg', label: 'Neroli', when: { cue: 'neroli' } },
    ],
    lines: [
      { segs: [{ t: 'Built on', cue: 'Jacques' }, { t: 'yuzu from Japan,', big: true, hl: HL.citrus, cue: 'yuzu', br: true }], size: 140 },
      { segs: [{ t: 'a sunny day', cue: 'sunny' }, { t: 'on the sand.', big: true, hl: HL.amber, cue: 'sand', br: true }], size: 160 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-asten-luxe-vision-by-the-seashore', name: "By The Seashore", house: 'ASTEN', place: 3, when: { cue: "ASTEN" } },
      { id: 85658, name: "Beach Vibes", house: 'Dua', place: 2, when: { cue: "Dua" } },
      { id: 114440, name: "Santorini Beaches", house: 'Volaré', place: 1, when: { cue: "Volare" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 74, gap: 20 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Volare" }, { t: "Santorini Beaches.", big: true, hl: HL.twist, cue: "Santorini", br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-otb-like.jpg', dupes: 'screens/tw-otb-ui-like.png', scrollTo: 1487, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Santorini Beaches, easily.', lines: ctaLines() },
})
