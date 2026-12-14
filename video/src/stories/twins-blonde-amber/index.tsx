// The most-copied series: Clive Christian Blonde Amber (owner's request, 2026-12-14). The crown on every bottle (the
// house: Queen Victoria, 1872), Vincent Ricord's blonde tobacco and tonka (2022), 219 ingredients at 25% (the house
// says), then the countdown by ratings. Countries not said (one twin's is uncertain).
import data from '../../data/twins-blonde-amber.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-blonde-amber/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [115637, 92425, 116876]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [51.51, -0.13],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'tobacco & amber bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Blonde' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'houses' },
    lines: revealLines('Blonde Amber', 'Blonde', 9, 'Nine', 'from 9 houses.', HL.amber) },
  peaks: [
    // beat: crown
    { id: 'crown', framed: true,
      shots: [
        { src: I('cc-blonde-amber-bottle-white'), when: { at: 0 }, focus: ['50% 30%', '50% 18%'], zoom: [1.0, 1.4] },
        { src: I('cc-crown-perfumery-archive-ad'), when: { cue: 'Queen', offset: -3 }, focus: ['50% 25%', '50% 22%'], zoom: [1.2, 1.3] },
      ],
      pills: [{ text: 'since 1872', when: { cue: 'eighteen' } }],
      lines: [
        { segs: [{ t: 'Look at the cap:', cue: 'Look' }, { t: 'a crown.', big: true, hl: HL.gold, cue: 'crown', br: true }], size: 170 },
        { segs: [{ t: 'The house says:', cue: 'house' }, { t: 'Queen Victoria.', big: true, hl: HL.twist, cue: 'Queen', br: true }], size: 150 },
      ],
      dust: { cue: 'crown' },
      sfx: [{ src: 'card-swipe', when: { cue: 'Queen', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'eighteen' }, volume: 0.22 }] },
    // beat: recipe
    { id: 'recipe', framed: true,
      shots: [
        { src: I('cc-xxi-art-deco-geometric'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('cc-blonde-amber-official-packshot'), when: { cue: 'twenty', offset: -3 }, focus: ['50% 45%', '50% 45%'], zoom: [1.5, 1.6] },
      ],
      pills: [{ text: 'they say', when: { cue: 'say' } }],
      lines: [
        { segs: [{ t: '219', big: true, hl: HL.num, cue: 'two' }, { t: 'ingredients.', cue: 'ingredients', br: true }], size: 170 },
        { segs: [{ t: '25%', big: true, hl: HL.num, cue: 'twenty' }, { t: 'perfume oil.', cue: 'perfume', br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'twenty', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2022', when: { at: 6 }, perfumer: 'Vincent Ricord', perfumerAt: { cue: 'Vincent' },
    notes: [
      { img: N('tobacco'), label: 'Blonde tobacco', when: { cue: 'tobacco' } },
      { img: N('tonka-bean'), label: 'Tonka', when: { cue: 'tonka' } },
    ],
    lines: [
      { segs: [{ t: 'Smoky', cue: 'smoky' }, { t: 'blonde tobacco,', big: true, hl: HL.amber, cue: 'blonde', br: true }], size: 150 },
      { segs: [{ t: 'into sweet', cue: 'melting' }, { t: 'tonka.', big: true, hl: HL.gold, cue: 'tonka', br: true }], size: 170 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 115637, name: 'Faris Al Arab', house: 'Maison Asrar', place: 3, when: { cue: 'Maison' } },
      { id: 92425, name: 'Art of Arabia III', house: 'Lattafa', place: 2, when: { cue: 'Lattafa' } },
      { id: 116876, name: 'Amber Empire', house: 'French Avenue', place: 1, when: { cue: 'French' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Most reached for,', cue: 'reach' }, { t: 'by ratings.', big: true, hl: HL.num, cue: 'ratings', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'French' }, { t: 'Amber Empire.', big: true, hl: HL.twist, cue: 'Amber', br: true }], size: 150 },
      { segs: [{ t: '$40 / 100 ml vs $610 / 50 ml.', big: true, hl: HL.num, cue: 'against' }], size: 110 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-bla-like.jpg', dupes: 'screens/tw-bla-ui-like.png', scrollTo: 1701, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Amber Empire, easily.', lines: ctaLines() },
})
