// The most-copied series: Byredo Mojave Ghost (the Byredo pair, 2026-12-14). The ghost flower of the Mojave (pale,
// almost see-through petals), Jérôme Epinette's sapodilla and violet over sandalwood (2014), the flower's bee-like
// markings that lure real bees, then the podium.
import data from '../../data/twins-mojave-ghost.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-mojave-ghost/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [92860, 83875, 92983]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [59.33, 18.07],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Fifteen' }, thisOne: { cue: 'this' }, lines: hookLines(15, 'Fifteen', 'violet & sandalwood bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'Mojave' }, twins: { cue: 'Fifteen' }, houses: { cue: 'fifteen', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Mojave Ghost', 'Mojave', 15, 'Fifteen', 'from 15 houses, in 5 countries.', HL.smoke) },
  peaks: [
    // beat: flower
    { id: 'flower', framed: true,
      shots: [
        { src: I('peak-ghost-flower'), when: { at: 0 }, zoom: [1.0, 1.08] },
        { src: I('still-ghost-flowers-desert'), when: { cue: 'Mojave', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'the Mojave desert', when: { cue: 'Mojave' } }],
      lines: [
        { segs: [{ t: 'Named after the', cue: 'named' }, { t: 'ghost flower.', big: true, hl: HL.smoke, cue: 'ghost', br: true }], size: 160 },
        { segs: [{ t: 'Pale,', cue: 'pale' }, { t: 'see-through petals.', big: true, hl: HL.blue, cue: 'see', br: true }], size: 130 },
      ],
      dust: { cue: 'ghost' },
      sfx: [{ src: 'card-swipe', when: { cue: 'Mojave', offset: -3 }, volume: 0.2 }] },
    // beat: bees
    { id: 'bees', framed: true,
      shots: [
        { src: I('peak-ghost-flower-bee-marks'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('peak-ghost-flower-bee-marks'), when: { cue: 'markings', offset: -3 }, zoom: [1.25, 1.35] },
      ],
      lines: [
        { segs: [{ t: 'It makes', cue: 'makes' }, { t: 'no nectar.', big: true, hl: HL.twist, cue: 'nectar', br: true }], size: 170 },
        { segs: [{ t: 'Bee-like markings', big: true, hl: HL.gold, cue: 'markings' }, { t: 'lure real bees in.', cue: 'lure', br: true }], size: 130 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'markings' }, volume: 0.22 }] },
  ],
  // beat: origin
  origin: { year: '2014', when: { at: 6 }, perfumer: 'Jérôme Epinette', perfumerAt: { cue: 'made', offset: -10 },
    notes: [
      { img: N('violet'), label: 'Violet', when: { cue: 'violet' } },
      { img: N('sandalwood'), label: 'Sandalwood', when: { cue: 'sandalwood' } },
    ],
    lines: [
      { segs: [{ t: 'Sapodilla & violet', big: true, hl: HL.rose, cue: 'sapodilla' }, { t: 'over soft sandalwood.', cue: 'sandalwood', br: true }], size: 130 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 92860, name: "Violet Sandalwood", house: 'Sand + Fog', place: 3, when: { cue: "Sand" } },
      { id: 83875, name: "Wednesday", house: 'Zara', place: 2, when: { cue: "Zara" } },
      { id: 92983, name: "Desert Glass", house: 'Oakcha', place: 1, when: { cue: "Oakcha" } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Oakcha" }, { t: "Desert Glass.", big: true, hl: HL.twist, cue: "Desert", br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-moj-like.jpg', dupes: 'screens/tw-moj-ui-like.png', scrollTo: 1459, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Desert Glass, easily.', lines: ctaLines() },
})
