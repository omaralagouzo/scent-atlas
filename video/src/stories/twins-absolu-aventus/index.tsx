// The most-copied series: Creed Absolu Aventus (viewer request, 2026-12-12). A limited black Aventus (2023) that came back
// and went permanent (2025), its notes, the twins people reach for on a podium (the rest tiny above it), then the twist: the
// #1 twin has about three times its ratings. Twins = the researched list (twins.json). Template in ../twins; sources in script.ts.
import data from '../../data/twins-absolu-aventus.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines, twistLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-absolu-aventus/${f}.mp4`

export const beats = twinsBeats({
  data: data as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Twelve' }, thisOne: { cue: 'this' }, lines: hookLines(12, 'Twelve', 'black bottle', HL.smoke) },
  // beat: reveal
  reveal: { name: { cue: 'Absolu' }, twins: { cue: 'Twelve' }, houses: { cue: 'nine' }, countries: { cue: 'three' },
    lines: revealLines('Absolu Aventus', 'Absolu', 12, 'Twelve', 'from 9 houses, in 3 countries.', HL.smoke) },
  peaks: [
    // beat: limited
    { id: 'limited', framed: true,
      shots: [
        { src: 'img/p/84112.jpg', when: { at: 0 }, contain: true, fill: '#fff', zoom: [0.92, 1.0] },
        { src: C('aa-piano'), when: { cue: 'Creed', offset: -2 }, credit: '@creedfragrance' },
        { src: C('aa-macro'), when: { cue: 'limited', offset: -2 }, credit: '@creedfragrance' },
        { src: 'img/p/84112.jpg', when: { cue: 'expected', offset: -2 }, contain: true, fill: '#fff', zoom: [1.0, 1.08] },
      ],
      pills: [{ text: 'limited edition · 2023', when: { cue: 'limited' } }],
      lines: [
        { segs: [{ t: 'In 2023,', cue: 'twenty' }, { t: 'a limited edition.', big: true, hl: HL.num, cue: 'limited', br: true }], size: 140 },
        { segs: [{ t: 'Aventus,', cue: 'Aventus' }, { t: 'cut different.', big: true, hl: HL.twist, cue: 'cut', br: true }], size: 150 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'Creed', offset: -2 }, volume: 0.22 }, { src: 'stamp-thud', when: { cue: 'limited' }, volume: 0.25 }] },
    // beat: back
    { id: 'back',
      bottles: [
        { id: 84112, x: 540, h: 480, when: { at: 0 }, label: 'Absolu Aventus · 2023', leave: { cue: 'twenty', offset: -4 } },
        { id: 84112, x: 330, h: 440, when: { cue: 'twenty', offset: -2 }, label: '2023' },
        { id: 106624, x: 750, h: 470, when: { cue: 'permanent', offset: -2 }, label: 'matte black · 2025' },
      ],
      pills: [{ text: 'permanent since 2025', when: { cue: 'matte' } }],
      lines: [
        { segs: [{ t: 'But it', cue: 'But' }, { t: 'came back.', big: true, hl: HL.twist, cue: 'came' }], size: 150 },
        { segs: [{ t: 'In 2025:', cue: 'twenty' }, { t: 'permanent.', big: true, hl: HL.gold, cue: 'permanent', br: true }], size: 150 },
      ],
      dust: { cue: 'matte' },
      sfx: [{ src: 'whoosh-air', when: { cue: 'twenty', offset: -4 }, volume: 0.25 }, { src: 'glass-set-down', when: { cue: 'permanent', offset: 8 }, volume: 0.4 }] },
  ],
  // beat: origin
  origin: { year: '2023', when: { at: 6 },
    notes: [{ img: 'img/notes/pineapple.jpg', label: 'Pineapple', when: { cue: 'pineapple' } }, { img: 'img/notes/cardamom.jpg', label: 'Cardamom', when: { cue: 'cardamom' } }],
    lines: [
      { segs: [{ t: 'The pineapple of Aventus,', big: true, hl: HL.citrus, cue: 'pineapple' }], size: 110 },
      { segs: [{ t: 'plus cardamom,', big: true, hl: HL.amber, cue: 'cardamom' }, { t: 'over earthy vetiver.', cue: 'vetiver', br: true }], size: 120 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 121661, name: 'Vanguard', house: 'Maison Asrar', place: 3, when: { cue: 'Asrar' } },
      { id: 93272, name: 'Club de Nuit Precieux 1', house: 'Armaf', place: 2, when: { cue: 'Armaf' } },
      { id: 98689, name: "Supremacy Collector's Edition", house: 'Afnan', place: 1, when: { cue: 'Afnan' }, tag: 'about $40' },
    ],
    rest: { ids: [136770, 139841, 100239, 107599, 105753, 123192, 114429, 'x-bujairami-emperor', 'x-the-essence-vault-inspired-by-aventus-absolu-997'], when: { cue: 'which', offset: 6 }, h: 96 },
    lines: [
      { segs: [{ t: 'The twins people', cue: 'which' }, { t: 'reach for.', big: true, hl: HL.twist, cue: 'reach', br: true }], size: 150 },
      { segs: [{ t: 'Number one:', cue: 'Afnan' }, { t: 'Supremacy.', big: true, hl: HL.gold, cue: 'Supremacy', br: true }], size: 150 },
    ] },
  // beat: twist
  twist: { twin: { cue: 'Supremacy' }, ratings: { cue: 'ratings' }, win: { cue: 'itself' }, names: ['Absolu Aventus', 'Supremacy CE'],
    lines: twistLines("Afnan's", 'Afnan', 'Supremacy', 'Supremacy', 'about $40,', 'Absolu Aventus') },
  // beat: app
  app: { screen: 'screens/tw-absav-like.jpg', dupes: 'screens/tw-absav-ui-like.png', scrollTo: 1704, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Supremacy CE, no question.', lines: ctaLines() },
})
