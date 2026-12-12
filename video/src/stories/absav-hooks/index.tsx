// Absolu Aventus: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/absav-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-absolu-aventus.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-absolu-aventus'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: 'Creed' }, those: { cue: 'those' }, num: { cue: 'twelve' }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Creed', cue: 'Creed' }, { t: 'Absolu Aventus.', big: true, hl: HL.smoke, cue: 'Absolu', br: true }], size: 140 },
  { segs: [{ t: 'Just two of its', cue: 'Just' }, { t: '12 twins.', big: true, hl: HL.twist, cue: 'twelve', br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: 'Creed' }, copied: { cue: 'copied' }, chips: [
    ['12', 'copies', { cue: 'twelve' }], ['9', 'houses', { cue: 'nine' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Creed', cue: 'Creed' }, { t: 'Absolu Aventus.', big: true, hl: HL.smoke, cue: 'Absolu', br: true }], size: 140 },
  { segs: [{ t: 'copied', cue: 'copied' }, { t: '12 times.', big: true, hl: HL.twist, cue: 'twelve' }], size: 150 },
  { segs: [{ t: 'by 9 houses, in', cue: 'nine' }, { t: '3 countries.', big: true, hl: HL.gold, cue: 'three', br: true }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/pineapple.jpg', label: 'Pineapple', when: { cue: 'Pineapple' } },
    { img: 'img/notes/cardamom.jpg', label: 'Cardamom', when: { cue: 'cardamom' } },
    { img: 'img/notes/vetiver.jpg', label: 'Vetiver', when: { cue: 'vetiver' } },
  ], num: { cue: 'Twelve' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '12 perfumes', big: true, hl: HL.twist, cue: 'Twelve' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Absolu' }, chips: [
    ['12', 'twins', { cue: 'Twelve' }], ['9', 'houses', { cue: 'nine' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Absolu Aventus', 'Absolu', 12, 'Twelve', 'from 9 houses, in 3 countries.', HL.smoke) }
// beat: d.hook
const dHook = { num: { cue: 'Thirteen' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '13 bottles.', big: true, hl: HL.num, cue: 'Thirteen' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Creed' }, chips: [
    ['12', 'twins', { cue: 'twins' }], ['9', 'houses', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this one.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Creed', cue: 'Creed' }, { t: 'Absolu Aventus.', big: true, hl: HL.smoke, cue: 'Absolu', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 93272, house: 'Armaf' }, { id: 121661, house: 'Maison Asrar' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
