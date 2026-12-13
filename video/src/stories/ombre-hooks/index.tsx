// Ombre Nomade: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/ombre-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-ombre-nomade.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-ombre-nomade'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Louis' }, those: { cue: 'those' }, num: { cue: 'eight' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Ombre Nomade.', big: true, hl: HL.amber, cue: 'Ombre', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '8 twins.', big: true, hl: HL.twist, cue: 'eight', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super (the episode's reveal line, reused: no new voice)
const bSuper = { name: { cue: 'Louis' }, copied: { cue: 'Eight' }, chips: [
    ['8', 'twins', { cue: 'Eight' }], ['7', 'houses', { cue: 'seven' }], ['2', 'countries', { cue: 'two' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Ombre Nomade.', big: true, hl: HL.amber, cue: 'Ombre', br: true }], size: 140 },
  { segs: [{ t: '8 twins,', big: true, hl: HL.twist, cue: 'Eight' }, { t: 'from 7 houses, in', cue: 'seven', br: true }, { t: '2 countries.', big: true, hl: HL.gold, cue: 'two' }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/raspberry.jpg', label: 'Raspberry', when: { cue: 'Raspberry' } },
    { img: 'img/notes/saffron.jpg', label: 'Saffron', when: { cue: 'saffron' } },
    { img: 'img/notes/oud.jpg', label: 'Oud', when: { cue: 'oud' } },
  ], num: { cue: 'Eight' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '8 perfumes', big: true, hl: HL.twist, cue: 'Eight' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Ombre' }, chips: [
    ['8', 'twins', { cue: 'Eight' }], ['7', 'houses', { cue: 'seven' }], ['2', 'countries', { cue: 'two' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Ombre Nomade', 'Ombre', 8, 'Eight', 'from 7 houses, in 2 countries.', HL.amber) }
// beat: d.hook
const dHook = { num: { cue: 'Nine' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '9 bottles.', big: true, hl: HL.num, cue: 'Nine' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Louis' }, chips: [
    ['8', 'twins', { cue: 'twins' }], ['7', 'houses', { cue: 'seven' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Ombre Nomade.', big: true, hl: HL.amber, cue: 'Ombre', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 95137, house: 'Maison Alhambra' }, { id: 82816, house: 'Lattafa' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
