// Stronger With You Intensely: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/swyi-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-swy-intensely.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-swy-intensely'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Armani' }, those: { cue: 'those' }, num: { cue: 'thirteen' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Stronger With You Intensely.', big: true, hl: HL.amber, cue: 'Stronger', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '13 twins.', big: true, hl: HL.twist, cue: 'thirteen', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Armani' }, copied: { cue: 'copied' }, chips: [
    ['13', 'copies', { cue: 'thirteen' }], ['13', 'houses', { cue: 'thirteen', nth: 2 }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Stronger With You Intensely.', big: true, hl: HL.amber, cue: 'Stronger', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '13 times.', big: true, hl: HL.twist, cue: 'thirteen' }], size: 150 },
  { segs: [{ t: 'by 13 houses, in', cue: 'thirteen', nth: 2 }, { t: '4 countries.', big: true, hl: HL.gold, cue: 'four', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/pink-pepper.jpg', label: 'Pink pepper', when: { cue: 'Pink' } },
    { img: 'img/notes/toffee.jpg', label: 'Toffee', when: { cue: 'toffee' } },
    { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } },
  ], num: { cue: 'Thirteen' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '13 perfumes', big: true, hl: HL.twist, cue: 'Thirteen' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Stronger' }, chips: [
    ['13', 'twins', { cue: 'Thirteen' }], ['13', 'houses', { cue: 'thirteen', nth: 2 }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Stronger With You Intensely', 'Stronger', 13, 'Thirteen', 'from 13 houses, in 4 countries.', HL.amber) }
// beat: d.hook
const dHook = { num: { cue: 'Fourteen' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '14 bottles.', big: true, hl: HL.num, cue: 'Fourteen' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Armani' }, chips: [
    ['13', 'twins', { cue: 'twins' }], ['13', 'houses', { cue: 'thirteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Stronger With You Intensely.', big: true, hl: HL.amber, cue: 'Stronger', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 126929, house: 'Fragrance World' }, { id: 'x-riiffs-wonder-of-you-pour-homme', house: 'Riiffs' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
