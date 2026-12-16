// The most-copied series: Louis Vuitton Spell On You (the LV line, 2026-12-14). Named after Nina Simone's song (LV's
// own vinyl film), Bond's leading lady as its face (said, not shown), iris from Florence, then the twist: the big Gulf
// clone houses sat it out, its twins come from America, Britain and Australia (all 10 drop in), then the twins people
// reach for on a podium (the other 7 tiny above it). Template in ../twins.
import data from '../../data/twins-spell-on-you.json'
import { ctaCues, ctaLines, HL, hookLines, revealLines } from '../twins/lines'
import { twinsBeats, type TwinsData } from '../twins/template'
import { script } from './script'

const C = (f: string) => `clips/twins-spell-on-you/${f}.mp4`
const PODIUM: (number | string)[] = ['x-alt-fragrances-spell-breaker', 86577, 'x-yom-layl-perfume-bar-tilsm']
const TWINS = (data as unknown as TwinsData).twin_list.map((t) => t.id)

export const beats = twinsBeats({
  data: data as unknown as TwinsData,
  script,
  home: [48.86, 2.35],
  originAfter: 1,
  // beat: hook
  hook: { num: { cue: 'Ten' }, thisOne: { cue: 'this' }, lines: hookLines(10, 'Ten', 'pink bottle', HL.rose) },
  // beat: reveal
  reveal: { name: { cue: 'Spell' }, twins: { cue: 'Ten' }, houses: { cue: 'ten', nth: 2 }, countries: { cue: 'three' },
    lines: revealLines('Spell On You', 'Spell', 10, 'Ten', 'from 10 houses, in 3+ countries.', HL.twist) },
  peaks: [
    // beat: song
    { id: 'song', framed: true,
      shots: [
        { src: C('vinyl'), when: { at: 0 }, credit: '@louisvuitton', zoom: [1.02, 1.08] },
        { src: C('label'), when: { cue: 'Put', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
        { src: C('hero'), when: { cue: 'face', offset: -3 }, credit: '@louisvuitton', zoom: [1.0, 1.06] },
      ],
      pills: [{ text: 'Nina Simone, 1965', when: { cue: 'Simone' } }, { text: 'its face: Léa Seydoux', when: { cue: 'Seydoux' } }],
      lines: [
        { segs: [{ t: 'Named after a song:', cue: 'named' }, { t: 'I Put a Spell on You.', big: true, hl: HL.rose, cue: 'Put', br: true }], size: 130 },
        { segs: [{ t: 'Its face:', cue: 'face' }, { t: "Bond's leading lady.", big: true, hl: HL.twist, cue: 'Bond', br: true }], size: 130 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'Put' }, volume: 0.24 }, { src: 'card-swipe', when: { cue: 'face', offset: -3 }, volume: 0.2 }] },
    // beat: west
    { id: 'west',
      wall: { ids: TWINS, when: { cue: 'Its', offset: -2 }, cols: 5, h: 170, top: 780 },
      pills: [{ text: 'USA 4 · UK 2 · Australia 2', when: { cue: 'America' } }],
      lines: [
        { segs: [{ t: 'The big Gulf houses', cue: 'big' }, { t: 'sat this one out.', big: true, hl: HL.twist, cue: 'sat', br: true }], size: 150 },
        { segs: [{ t: 'Its twins:', cue: 'Its' }, { t: 'USA, UK, Australia.', big: true, hl: HL.num, cue: 'America', br: true }], size: 130 },
      ],
      dust: { cue: 'America' },
      sfx: [{ src: 'pop', when: { cue: 'sat' }, volume: 0.24 }] },
  ],
  // beat: origin
  origin: { year: '2021', when: { at: 6 }, perfumer: 'Jacques Cavallier', perfumerAt: { cue: 'Jacques' },
    notes: [{ img: 'img/notes/iris.jpg', label: 'Iris', when: { cue: 'iris' } }],
    lines: [
      { segs: [{ t: 'Iris from', cue: 'iris' }, { t: 'Florence.', big: true, hl: HL.rose, cue: 'Florence', br: true }], size: 170 },
      { segs: [{ t: 'The ingredient of', cue: 'ingredient' }, { t: 'seduction.', big: true, hl: HL.twist, cue: 'seduction', br: true }], size: 170 },
    ] },
  // beat: favs
  favs: { picks: [
      { id: 'x-yom-layl-perfume-bar-tilsm', name: "Tilsm", house: 'Yom & Layl', place: 3, when: { cue: "Tilsm" } },
      { id: 86577, name: "Spellbind", house: 'Dua', place: 2, when: { cue: "Dua" } },
      { id: 'x-alt-fragrances-spell-breaker', name: "Spell Breaker", house: 'ALT. Fragrances', place: 1, when: { cue: "Spell", nth: 2 } },
    ],
    rest: { ids: TWINS.filter((id) => !PODIUM.includes(id)), when: { at: 4 }, h: 70, gap: 18 },
    lines: [
      { segs: [{ t: "The twins people", cue: "people" }, { t: "reach for most.", big: true, hl: HL.twist, cue: "reach", br: true }], size: 160 },
      { segs: [{ t: "Number one:", cue: "Spell", nth: 2 }, { t: "Spell Breaker.", big: true, hl: HL.twist, cue: "Spell", nth: 2, br: true }], size: 170 },
    ] },
  // beat: app
  app: { screen: 'screens/tw-soy-like.jpg', dupes: 'screens/tw-soy-ui-like.png', scrollTo: 1423, all: { cue: 'see' }, card: { cue: 'ranked' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'see' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { ...ctaCues, text: 'Spell Breaker, easily.', lines: ctaLines() },
})
