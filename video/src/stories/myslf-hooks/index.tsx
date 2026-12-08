// MYSLF: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/myslf-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-myslf.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-myslf'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Yves' }, those: { cue: 'those' }, num: { cue: 'thirteen' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Yves Saint Laurent', cue: 'Yves' }, { t: 'MYSLF.', big: true, hl: HL.smoke, cue: 'Myself', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '13 twins.', big: true, hl: HL.twist, cue: 'thirteen', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Yves' }, copied: { cue: 'copied' }, chips: [
    ['13', 'copies', { cue: 'thirteen' }], ['12', 'houses', { cue: 'twelve' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Yves Saint Laurent', cue: 'Yves' }, { t: 'MYSLF.', big: true, hl: HL.smoke, cue: 'Myself', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '13 times.', big: true, hl: HL.twist, cue: 'thirteen' }], size: 150 },
  { segs: [{ t: 'by 12 houses, in', cue: 'twelve' }, { t: '3 countries.', big: true, hl: HL.gold, cue: 'three', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/orange-blossom.jpg', label: 'Orange blossom', when: { cue: 'Orange' } },
    { img: 'img/notes/bergamot.jpg', label: 'Bergamot', when: { cue: 'bergamot' } },
  ], num: { cue: 'Thirteen' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '13 perfumes', big: true, hl: HL.twist, cue: 'Thirteen' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Myself' }, chips: [
    ['13', 'twins', { cue: 'Thirteen' }], ['12', 'houses', { cue: 'twelve' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('MYSLF', 'Myself', 13, 'Thirteen', 'from 12 houses, in 3 countries.', HL.smoke) }
// beat: d.hook
const dHook = { num: { cue: 'Fourteen' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '14 bottles.', big: true, hl: HL.num, cue: 'Fourteen' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Yves' }, chips: [
    ['13', 'twins', { cue: 'twins' }], ['12', 'houses', { cue: 'twelve' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Yves Saint Laurent', cue: 'Yves' }, { t: 'MYSLF.', big: true, hl: HL.smoke, cue: 'Myself', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 97680, house: 'Zimaya' }, { id: 114783, house: 'Maison Alhambra' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
