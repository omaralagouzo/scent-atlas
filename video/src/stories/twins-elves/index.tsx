// The most-copied series: Louis Vuitton eLVes (the LV line, 2026-12-14). The name you say wrong ("elles", with LV's
// initials inside), five years and a hundred tries judged by his wife, two roses and the silent flower, then the twist:
// five years to make it, months to copy it (all 12 drop in), then the twins people reach for on a podium (the other 9
// tiny above it). Oakcha's twin has a myth word in its name: "Oakcha's version", label blurred, off the podium.
import data from '../../data/twins-elves.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-elves/${f}.jpg`
const PODIUM: (number | string)[] = ['x-alt-fragrances-spirits', 'x-bujairami-velvet-vice', 'x-yom-layl-perfume-bar-lucy']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twelve' }, thisOne: { cue: 'this' }, lines: hookLines(12, 'Twelve', 'purple bottle', HL.twist) },
  // beat: reveal
  reveal: { name: { cue: 'Elves' }, twins: { cue: 'Twelve' }, houses: { cue: 'twelve', nth: 2 }, countries: { cue: 'three' },
    lines: revealLines('eLVes', 'Elves', 12, 'Twelve', 'from 12 houses, in 3+ countries.', HL.twist) },
  peaks: [
    // beat: name
    { id: 'name', framed: true,
      shots: [
        { src: I('campaign'), when: { at: 0 }, focus: ['50% 50%', '50% 52%'], zoom: [1.0, 1.08] },
        { src: I('campaign'), when: { cue: 'middle', offset: -6 }, focus: ['50% 55%', '50% 55%'], zoom: [1.8, 1.95] },
      ],
      pills: [{ text: 'elles = they (women)', when: { cue: 'they' } }, { text: 'L V = Louis Vuitton', when: { cue: 'Louis' } }],
      lines: [
        { segs: [{ t: 'Not elves:', cue: 'Except' }, { t: '"elles".', big: true, hl: HL.twist, cue: 'elles', br: true }], size: 170 },
        { segs: [{ t: 'The L and V?', cue: 'middle' }, { t: 'Louis Vuitton.', big: true, hl: HL.gold, cue: 'Louis', br: true }], size: 150 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'elles' }, volume: 0.26 }, { src: 'card-swipe', when: { cue: 'middle', offset: -6 }, volume: 0.2 }] },
    // beat: roses
    { id: 'roses', framed: true,
      shots: [
        { src: 'img/notes/rose.jpg', when: { at: 0 }, zoom: [1.0, 1.08] },
        { src: 'img/notes/lily-of-the-valley.jpg', when: { cue: 'lily', offset: -3 }, zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'a Bulgarian rose + a Grasse rose', when: { cue: 'roses' } }, { text: 'lily of the valley: the "silent" flower', when: { cue: 'oil' } }],
      lines: [
        { segs: [{ t: 'Inside:', cue: 'Inside' }, { t: 'two roses,', big: true, hl: HL.rose, cue: 'roses', br: true }], size: 170 },
        { segs: [{ t: 'and a flower with', cue: 'flower' }, { t: 'no oil.', big: true, hl: HL.twist, cue: 'oil', br: true }], size: 170 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'roses' }, volume: 0.24 }, { src: 'card-swipe', when: { cue: 'lily', offset: -3 }, volume: 0.2 }] },
    // beat: fast
    { id: 'fast',
      wall: { ids: TWINS, when: { cue: 'twins', offset: -2 }, cols: 6, h: 160, top: 780 },
      lines: [
        { segs: [{ t: '5 years', cue: 'Five' }, { t: 'to make it.', big: true, hl: HL.num, cue: 'make', br: true }], size: 160 },
        { segs: [{ t: 'The twins:', cue: 'twins' }, { t: 'months.', big: true, hl: HL.twist, cue: 'months', br: true }], size: 170 },
      ],
      dust: { cue: 'months' },
      sfx: [{ src: 'pop', when: { cue: 'months' }, volume: 0.26 }] },
  ],
  // beat: origin
  origin: { year: '2025', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [],
    lines: [
      { segs: [{ t: '5 years,', cue: 'five' }, { t: '100+ tries.', big: true, hl: HL.num, cue: 'hundred', br: true }], size: 170 },
      { segs: [{ t: 'His final judge:', cue: 'final' }, { t: 'his wife.', big: true, hl: HL.rose, cue: 'wife', br: true }], size: 170 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-yom-layl-perfume-bar-lucy', name: "Lucy", house: 'Yom & Layl', place: 3, when: { cue: "Lucy" } },
      { id: 'x-bujairami-velvet-vice', name: "Velvet Vice", house: 'Bujairami', place: 2, when: { cue: "Bujairami" } },
      { id: 'x-alt-fragrances-spirits', name: "Spirits", house: 'ALT. Fragrances', place: 1, when: { cue: "Spirits" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 66, gap: 16 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Spirits" }, { t: "Spirits.", big: true, hl: HL.twist, cue: "Spirits", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-el-like.jpg', dupes: 'screens/tw-el-ui-like.png', scrollTo: 1517, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Spirits, easily.', lines: ctaLines() },
})
