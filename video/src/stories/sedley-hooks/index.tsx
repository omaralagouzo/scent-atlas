// Sedley: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/sedley-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-sedley.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-sedley'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Parfums' }, those: { cue: 'those' }, num: { cue: 'nine' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Sedley.', big: true, hl: HL.blue, cue: 'Sedley', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '9 twins.', big: true, hl: HL.twist, cue: 'nine', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Parfums' }, copied: { cue: 'copied' }, chips: [
    ['9', 'copies', { cue: 'nine' }], ['8', 'houses', { cue: 'eight' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Sedley.', big: true, hl: HL.blue, cue: 'Sedley', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '9 times.', big: true, hl: HL.twist, cue: 'nine' }], size: 150 },
  { segs: [{ t: 'by 8 houses, in', cue: 'eight' }, { t: '3 countries.', big: true, hl: HL.gold, cue: 'three', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'Bergamot' } },
    { img: 'img/notes/spearmint.jpg', label: 'Spearmint', when: { cue: 'spearmint' } },
    { img: 'img/notes/sandalwood.jpg', label: 'Sandalwood', when: { cue: 'sandalwood' } },
  ], num: { cue: 'Nine' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '9 perfumes', big: true, hl: HL.twist, cue: 'Nine' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Sedley' }, chips: [
    ['9', 'twins', { cue: 'Nine' }], ['8', 'houses', { cue: 'eight' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Sedley', 'Sedley', 9, 'Nine', 'from 8 houses, in 3+ countries.', HL.blue) }
// beat: d.hook
const dHook = { num: { cue: 'Ten' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '10 bottles.', big: true, hl: HL.num, cue: 'Ten' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Parfums' }, chips: [
    ['9', 'twins', { cue: 'twins' }], ['8', 'houses', { cue: 'eight' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Parfums de Marly', cue: 'Parfums' }, { t: 'Sedley.', big: true, hl: HL.blue, cue: 'Sedley', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 132262, house: 'Armaf' }, { id: 114244, house: 'Fragrance World' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
