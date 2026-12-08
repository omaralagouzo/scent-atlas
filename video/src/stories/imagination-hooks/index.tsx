// Imagination: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/imagination-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-imagination.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-imagination'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Louis' }, those: { cue: 'those' }, num: { cue: 'twenty' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Imagination.', big: true, hl: HL.amber, cue: 'Imagination', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '22 twins.', big: true, hl: HL.twist, cue: 'twenty', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Louis' }, copied: { cue: 'copied' }, chips: [
    ['22', 'copies', { cue: 'twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Imagination.', big: true, hl: HL.amber, cue: 'Imagination', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '22 times.', big: true, hl: HL.twist, cue: 'twenty' }], size: 150 },
  { segs: [{ t: 'by 18 houses, in', cue: 'eighteen' }, { t: '4 countries.', big: true, hl: HL.gold, cue: 'four', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/bergamot.jpg', label: 'Citrus', when: { cue: 'Citrus' } },
    { img: 'img/notes/black-tea.jpg', label: 'Black tea', when: { cue: 'black' } },
    { img: 'img/notes/ambroxan.jpg', label: 'Ambroxan', when: { cue: 'ambroxan' } },
  ], num: { cue: 'Twenty' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '22 perfumes', big: true, hl: HL.twist, cue: 'Twenty' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Imagination' }, chips: [
    ['22', 'twins', { cue: 'Twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['4', 'continents', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Imagination', 'Imagination', 22, 'Twenty', 'from 18 houses, on 4 continents.', HL.amber) }
// beat: d.hook
const dHook = { num: { cue: 'Twenty' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '23 bottles.', big: true, hl: HL.num, cue: 'Twenty' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Louis' }, chips: [
    ['22', 'twins', { cue: 'twins' }], ['18', 'houses', { cue: 'eighteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Louis Vuitton', cue: 'Louis' }, { t: 'Imagination.', big: true, hl: HL.amber, cue: 'Imagination', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 105095, house: 'Jo Milano' }, { id: 96482, house: 'Al Haramain' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
