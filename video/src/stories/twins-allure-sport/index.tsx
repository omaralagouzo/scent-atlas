// The most-copied series: Chanel Allure Homme Sport (viewer request, 2026-12-12). A bottle shaped like Chanel's J12 watch
// (2004), Jacques Polge's notes, his son's lighter Superleggera twenty years on, then the twins people reach for on a podium
// (the rest tiny above it). Twins = the researched list (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-allure-sport.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-allure-sport/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Nine' }, thisOne: { cue: 'this' }, lines: hookLines(9, 'Nine', 'silver bottle', HL.smoke) },
  // beat: reveal
  reveal: { name: { cue: 'Allure' }, twins: { cue: 'Nine' }, houses: { cue: 'nine', nth: 2 }, countries: { cue: 'five' },
    lines: revealLines('Allure Homme Sport', 'Allure', 9, 'Nine', 'from 9 houses, in 5 countries.', HL.smoke) },
  peaks: [
    // beat: watch
    { id: 'watch', framed: true,
      shots: [
        { src: C('ahs-motion'), when: { at: 0 }, credit: '@chanel.beauty' },
        { src: 'img/p/607.jpg', when: { cue: 'watch', offset: -2 }, contain: true, fill: '#fff', zoom: [0.92, 1.02] },
      ],
      pills: [{ text: 'black rubber cap · “sport” in red', when: { cue: 'rubber' } }],
      lines: [
        { segs: [{ t: 'A bottle shaped like', cue: 'shaped' }, { t: 'their J12 watch.', big: true, hl: HL.smoke, cue: 'watch', br: true }], size: 130 },
        { segs: [{ t: 'Metal grey,', cue: 'Metal' }, { t: 'sport in red.', big: true, hl: HL.twist, cue: 'red', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'watch', offset: -2 }, volume: 0.22 }, { src: 'pop', when: { cue: 'red' }, volume: 0.25 }] },
    // beat: son
    { id: 'son',
      bottles: [
        { id: 607, x: 540, h: 480, when: { at: 0 }, label: 'Allure Homme Sport · 2004', leave: { cue: 'son', offset: -4 } },
        { id: 607, x: 330, h: 440, when: { cue: 'son', offset: -2 }, label: 'Jacques · 2004' },
        { id: 95753, x: 750, h: 460, when: { cue: 'Superleggera', offset: -2 }, label: 'Olivier · 2024' },
      ],
      pills: [{ text: 'Superleggera = “super light”', when: { cue: 'Superleggera', offset: 4 } }],
      lines: [
        { segs: [{ t: '20 years later,', big: true, hl: HL.num, cue: 'Twenty' }, { t: 'his son Olivier.', big: true, hl: HL.gold, cue: 'son', br: true }], size: 130 },
        { segs: [{ t: 'Made lighter:', cue: 'lighter' }, { t: 'Superleggera.', big: true, hl: HL.blue, cue: 'Superleggera', br: true }], size: 150 },
      ],
      dust: { cue: 'Superleggera' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'son', offset: -4 }, volume: 0.25 }, { src: 'glass-set-down', when: { cue: 'Superleggera', offset: 8 }, volume: 0.4 }] },
  ],
  // beat: origin
  origin: { year: '2004', when: { at: 6 }, perfumer: 'Jacques Polge', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/blood-mandarin.jpg', label: 'Blood mandarin', when: { cue: 'blood' } }, { img: 'img/notes/tonka-bean.jpg', label: 'Tonka', when: { cue: 'tonka' } }],
    lines: [
      { segs: [{ t: 'Made by', cue: 'Jacques' }, { t: 'Jacques Polge.', big: true, hl: HL.gold, cue: 'Jacques', br: true }], size: 140 },
      { segs: [{ t: 'Orange and sea notes,', big: true, hl: HL.citrus, cue: 'orange' }, { t: 'over musk and tonka.', big: true, hl: HL.amber, cue: 'musk', br: true }], size: 110 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 78549, name: 'Confidential Platinum', house: 'Lattafa', place: 3, when: { cue: 'Lattafa' } },
      { id: 'x-missoni-wave', name: 'Wave', house: 'Missoni', place: 2, when: { cue: 'Missoni' } },
      { id: 83311, name: 'Alpine Homme Sport', house: 'Maison Alhambra', place: 1, when: { cue: 'Maison' }, tag: 'about $20' },
    ],
    rest: { ids: [87214, 85138, 68548, 59222, 'x-ca-perfume-aloura-homme-sport', 53296], when: { cue: 'which', offset: 6 } },
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 150 },
      { segs: [{ t: 'Even the name', cue: 'Even' }, { t: 'sounds the same.', big: true, hl: HL.gold, cue: 'sounds', br: true }], size: 140 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-ahs-like.jpg', dupes: 'screens/tw-ahs-ui-like.png', scrollTo: 1546, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Alpine Homme Sport, easy.', lines: ctaLines() },
})
