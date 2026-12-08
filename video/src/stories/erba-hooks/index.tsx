// Erba Pura: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/erba-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-erba-pura.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-erba-pura'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Xerjoff' }, those: { cue: 'those' }, num: { cue: 'thirty' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Xerjoff', cue: 'Xerjoff' }, { t: 'Erba Pura.', big: true, hl: HL.citrus, cue: 'Erba', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '33 twins.', big: true, hl: HL.twist, cue: 'thirty', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Xerjoff' }, copied: { cue: 'copied' }, chips: [
    ['33', 'copies', { cue: 'thirty' }], ['31', 'houses', { cue: 'thirty', nth: 2 }], ['6', 'countries', { cue: 'six' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Xerjoff', cue: 'Xerjoff' }, { t: 'Erba Pura.', big: true, hl: HL.citrus, cue: 'Erba', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '33 times.', big: true, hl: HL.twist, cue: 'thirty' }], size: 150 },
  { segs: [{ t: 'by 31 houses, in', cue: 'thirty', nth: 2 }, { t: '6 countries.', big: true, hl: HL.gold, cue: 'six', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/fruits.jpg', label: 'Fruits', when: { cue: 'fruit' } },
    { img: 'img/notes/orange.jpg', label: 'Sicilian orange', when: { cue: 'Sicilian' } },
    { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } },
  ], num: { cue: 'Thirty' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '33 perfumes', big: true, hl: HL.twist, cue: 'Thirty' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Erba' }, chips: [
    ['33', 'twins', { cue: 'Thirty' }], ['31', 'houses', { cue: 'thirty', nth: 2 }], ['6', 'countries', { cue: 'six' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Erba Pura', 'Erba', 33, 'Thirty', 'from 31 houses, in 6 countries.', HL.citrus) }
// beat: d.hook
const dHook = { num: { cue: 'Thirty' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '34 bottles.', big: true, hl: HL.num, cue: 'Thirty' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Xerjoff' }, chips: [
    ['33', 'twins', { cue: 'twins' }], ['31', 'houses', { cue: 'thirty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Xerjoff', cue: 'Xerjoff' }, { t: 'Erba Pura.', big: true, hl: HL.citrus, cue: 'Erba', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 59149, house: 'Lattafa' }, { id: 95874, house: 'Maison Alhambra' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
