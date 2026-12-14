// The most-copied series: Amouage Outlands (the Amouage run, 2026-12-14). Only out in 2024; the oil rests with sandalwood
// chips while the alcohol ages in oak; Cécile Zarokian's patchouli and amber; sold out online in 48 hours (her words).
import data from '../../data/twins-outlands.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const I = (f: string) => `img/twins-outlands/${f}.jpg`
const N = (f: string) => `img/notes/${f}.jpg`
const PODIUM: (number | string)[] = ['x-bujairami-boss-life-extrait', 115548, 118549]
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [23.59, 58.41],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Eleven' }, thisOne: { cue: 'this' }, lines: hookLines(11, 'Eleven', 'patchouli & amber bottle', HL.amber) },
  // beat: reveal
  reveal: { name: { cue: 'Outlands' }, twins: { cue: 'Eleven' }, houses: { cue: 'ten' }, countries: { cue: 'came' },
    lines: [
      ...revealLines('Outlands', 'Outlands', 11, 'Eleven', 'from 10 houses.', HL.amber),
      { segs: [{ t: 'And it only came out in', cue: 'came' }, { t: '2024.', big: true, hl: HL.num, cue: 'twenty', br: true }], size: 150 },
    ] },
  peaks: [
    // beat: barrels
    { id: 'barrels', framed: true,
      shots: [
        { src: I('amouage-sandalwood-chips-infusion-tank'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('yt-amouage-oak-barrels-Gb7Ph5RFfdg'), when: { cue: 'alcohol', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Australian sandalwood', when: { cue: 'Australian' } }, { text: 'French oak barrels', when: { cue: 'French' } }],
      lines: [
        { segs: [{ t: 'For', cue: 'For' }, { t: '6 months.', big: true, hl: HL.num, cue: 'six', br: true }], size: 170 },
        { segs: [{ t: 'Aged in', cue: 'ages' }, { t: 'French oak.', big: true, hl: HL.amber, cue: 'French', br: true }], size: 150 },
      ],
      dust: { cue: 'French' },
      sfx: [{ src: 'card-swipe', when: { cue: 'alcohol', offset: -3 }, volume: 0.2 }, { src: 'pop', when: { cue: 'Australian' }, volume: 0.22 }] },
    // beat: soldout
    { id: 'soldout', framed: true,
      shots: [
        { src: I('amouage-outlands-bottle-official'), when: { at: 0 }, zoom: [1.0, 1.06] },
        { src: I('amouage-essences-outlands-campaign-black-sand'), when: { cue: 'sold', offset: -3 }, zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'per its perfumer', when: { cue: 'perfumer' } }],
      lines: [
        { segs: [{ t: 'Sold out in', cue: 'sold' }, { t: '48 hours.', big: true, hl: HL.num, cue: 'forty', br: true }], size: 170 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'sold', offset: -3 }, volume: 0.2 }] },
  ],
  // beat: origin
  origin: { year: '2024', when: { at: 6 }, perfumer: 'Cécile Zarokian', perfumerAt: { cue: 'built', offset: -8 },
    notes: [
      { img: N('patchouli'), label: 'Patchouli', when: { cue: 'patchouli' } },
      { img: N('amber'), label: 'Amber', when: { cue: 'amber' } },
    ],
    lines: [
      { segs: [{ t: 'Patchouli & amber.', big: true, hl: HL.amber, cue: 'patchouli' }], size: 150 },
      { segs: [{ t: 'A bright, spicy', cue: 'bright' }, { t: 'opening.', big: true, hl: HL.twist, cue: 'opening', br: true }], size: 150 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-bujairami-boss-life-extrait', name: 'Boss Life', house: 'Bujairami', place: 3, when: { cue: 'Bujairami' } },
      { id: 115548, name: 'Ramad Oriental', house: 'Arabiyat Prestige', place: 2, when: { cue: 'Arabiyat' } },
      { id: 118549, name: 'Terra', house: 'Rayhaan', place: 1, when: { cue: 'Rayhaan' } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 62, gap: 12 },
    lines: [
      { segs: [{ t: 'Number three:', cue: 'Bujairami' }, { t: 'Bujairami.', big: true, hl: HL.twist, cue: 'Bujairami', br: true }], size: 170 },
      { segs: [{ t: 'Number one:', cue: 'Rayhaan' }, { t: '$40 vs ~$500.', big: true, hl: HL.num, cue: 'against', br: true }], size: 150 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-out-like.jpg', dupes: 'screens/tw-out-ui-like.png', scrollTo: 1869, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Terra, easily.', lines: ctaLines() },
})
