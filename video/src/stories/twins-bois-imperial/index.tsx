// The most-copied series: Essential Parfums Bois Impérial (owner's request, 2026-12-14). The perfumer's name on the label
// (the founder: half their sales), Quentin Bisch's Thai basil over Akigalawood (2020), the wood that grows on no tree,
// then the countdown, said first as what it ranks: the twins people reach for most, by ratings.
import data from '../../data/twins-bois-imperial.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-bois-imperial/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = [137297, 124749, 123710]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eight' }, thisOne: { cue: 'this' }, lines: hookLines(8, 'Eight', 'basil & wood bottle', HL.green) },
  // beat: reveal
  reveal: { name: { cue: 'Bois' }, twins: { cue: 'Eight' }, houses: { cue: 'eight', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Bois Impérial', 'Bois', 8, 'Eight', 'from 8 houses, in 5 countries.', HL.green) },
  peaks: [
    // beat: label
    { id: 'label', framed: true,
      shots: [
        { src: I('bois-imperial-bottle-transparent'), when: { at: 0 }, focus: ['50% 50%', '50% 46%'], zoom: [1.0, 1.12] },
        { src: I('bois-imperial-bottle-transparent'), when: { cue: 'perfumer', offset: -3 }, focus: ['50% 47%', '50% 46%'], zoom: [1.7, 1.8] },
        { src: I('bois-imperial-ingredients-flatlay'), when: { cue: 'founder', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'by Quentin Bisch', when: { cue: 'perfumer' } }, { text: 'the founder says', when: { cue: 'founder' } }],
      lines: [
        { segs: [{ t: 'Look at the', cue: 'Look' }, { t: 'label.', big: true, hl: HL.twist, cue: 'label', br: true }], size: 170 },
        { segs: [{ t: 'This one is', cue: 'this' }, { t: 'half their sales.', big: true, hl: HL.num, cue: 'half', br: true }], size: 150 },
      ],
      dust: { cue: 'half' },
      sfx: [{ src: 'card-swipe', when: { cue: 'founder', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'perfumer' }, volume: 0.22 }] },
    // beat: wood
    { id: 'wood', framed: true,
      shots: [
        { src: I('composition'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('bois-imperial-woodshavings'), when: { cue: 'Givaudan', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'made by Givaudan', when: { cue: 'Givaudan' } }],
      lines: [
        { segs: [{ t: 'A wood that grows on', cue: 'grows' }, { t: 'no tree.', big: true, hl: HL.twist, cue: 'no', br: true }], size: 170 },
        { segs: [{ t: 'From leftover', cue: 'leftover' }, { t: 'patchouli oil.', big: true, hl: HL.amber, cue: 'patchouli', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Givaudan', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2020', when: { at: 6 }, perfumer: 'Quentin Bisch', perfumerAt: { cue: 'Quentin' },
    notes: [
      { img: N('basil'), label: 'Thai basil', when: { cue: 'basil' } },
      { img: N('patchouli'), label: 'Akigalawood', when: { cue: 'Akigalawood' } },
    ],
    lines: [
      { segs: [{ t: 'Thai basil', big: true, hl: HL.green, cue: 'Thai' }, { t: 'over Akigalawood.', cue: 'over', br: true }], size: 160 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 137297, name: 'Bois Blanc', house: 'Arabiyat Prestige', place: 3, when: { cue: 'Arabiyat' } },
      { id: 124749, name: 'Hersh Lahab', house: 'Alezz Oud', place: 2, when: { cue: 'Alezz' } },
      { id: 123710, name: 'Attacks', house: 'Assaf', place: 1, when: { cue: 'Assaf' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Most reached for,', cue: 'reach' }, { t: 'by ratings.', big: true, hl: HL.num, cue: 'ratings', br: true }], size: 160 },
      { segs: [{ t: 'Number one:', cue: 'Assaf' }, { t: 'Attacks.', big: true, hl: HL.twist, cue: 'Attacks', br: true }], size: 170 },
      { segs: [{ t: '~$75 vs ~$130.', big: true, hl: HL.num, cue: 'against' }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-boi-like.jpg', dupes: 'screens/tw-boi-ui-like.png', scrollTo: 1290, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Attacks, easily.', lines: ctaLines() },
})
