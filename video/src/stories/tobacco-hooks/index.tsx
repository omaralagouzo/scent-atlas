// Tobacco Vanille: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/tobacco-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-tobacco-vanille.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-tobacco-vanille'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Tom' }, those: { cue: 'those' }, num: { cue: 'twenty' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Tom Ford', cue: 'Tom' }, { t: 'Tobacco Vanille.', big: true, hl: HL.amber, cue: 'Tobacco', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '21 twins.', big: true, hl: HL.twist, cue: 'twenty', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Tom' }, copied: { cue: 'copied' }, chips: [
    ['21', 'copies', { cue: 'twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Tom Ford', cue: 'Tom' }, { t: 'Tobacco Vanille.', big: true, hl: HL.amber, cue: 'Tobacco', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '21 times.', big: true, hl: HL.twist, cue: 'twenty' }], size: 150 },
  { segs: [{ t: 'by 18 houses, in', cue: 'eighteen' }, { t: '9 countries.', big: true, hl: HL.gold, cue: 'nine', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/tobacco.jpg', label: 'Tobacco leaf', when: { cue: 'Tobacco' } },
    { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } },
    { img: 'img/notes/cacao.jpg', label: 'Cacao', when: { cue: 'cacao' } },
  ], num: { cue: 'Twenty' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '21 perfumes', big: true, hl: HL.twist, cue: 'Twenty' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Tobacco' }, chips: [
    ['21', 'twins', { cue: 'Twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Tobacco Vanille', 'Tobacco', 21, 'Twenty', 'from 18 houses, in 9 countries.', HL.amber) }
// beat: d.hook
const dHook = { num: { cue: 'Twenty' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '22 bottles.', big: true, hl: HL.num, cue: 'Twenty' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Tom' }, chips: [
    ['21', 'twins', { cue: 'twins' }], ['18', 'houses', { cue: 'eighteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Tom Ford', cue: 'Tom' }, { t: 'Tobacco Vanille.', big: true, hl: HL.amber, cue: 'Tobacco', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 84602, house: 'Pendora Scents' }, { id: 55791, house: 'Al Haramain' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
