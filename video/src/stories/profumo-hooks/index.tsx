// Acqua di Giò Profumo: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/profumo-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-adg-profumo.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-adg-profumo'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Armani' }, those: { cue: 'those' }, num: { cue: 'nine' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Acqua di Giò Profumo.', big: true, hl: HL.blue, cue: 'Acqua', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '9 twins.', big: true, hl: HL.twist, cue: 'nine', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Armani' }, copied: { cue: 'copied' }, chips: [
    ['9', 'copies', { cue: 'nine' }], ['9', 'houses', { cue: 'nine', nth: 2 }], ['2', 'countries', { cue: 'two' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Acqua di Giò Profumo.', big: true, hl: HL.blue, cue: 'Acqua', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '9 times.', big: true, hl: HL.twist, cue: 'nine' }], size: 150 },
  { segs: [{ t: 'by 9 houses, in', cue: 'nine', nth: 2 }, { t: '2 countries.', big: true, hl: HL.gold, cue: 'two', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/sea-notes.jpg', label: 'Sea notes', when: { cue: 'Sea' } },
    { img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'bergamot' } },
    { img: 'img/notes/incense.jpg', label: 'Incense', when: { cue: 'incense' } },
  ], num: { cue: 'Nine' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '9 perfumes', big: true, hl: HL.twist, cue: 'Nine' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Acqua' }, chips: [
    ['9', 'twins', { cue: 'Nine' }], ['9', 'houses', { cue: 'nine', nth: 2 }], ['2', 'countries', { cue: 'two' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Acqua di Giò Profumo', 'Acqua', 9, 'Nine', 'from 9 houses, in 2 countries.', HL.blue) }
// beat: d.hook
const dHook = { num: { cue: 'Ten' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '10 bottles.', big: true, hl: HL.num, cue: 'Ten' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Armani' }, chips: [
    ['9', 'twins', { cue: 'twins' }], ['9', 'houses', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Armani', cue: 'Armani' }, { t: 'Acqua di Giò Profumo.', big: true, hl: HL.blue, cue: 'Acqua', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 75471, house: 'Lattafa' }, { id: 111001, house: 'Ahmed Al Maghribi' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
