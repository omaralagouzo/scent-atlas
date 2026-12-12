// Invictus Victory Elixir: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts). Each variant is a
// story of its own (src/stories/vicel-hook-<k>/script.ts); "// beat: <k>.<beat>" markers let scripts/cuecheck.py check
// every cue word against that variant's voice.
import data from '../../data/twins-victory-elixir.json'
import { HL, revealLines } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-victory-elixir'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: 'One of these is', cue: 'One' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 140 },
  { segs: [{ t: 'The other two are', cue: 'other' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copies', br: true }], size: 150 },
  { segs: [{ t: 'Can you tell', cue: 'Can' }, { t: 'which one?', big: true, hl: HL.amber, cue: 'which', br: true }], size: 150 },
] }
// beat: a.super (the episode's reveal line, reused: no new voice)
const aSuper = { thisOne: { cue: "It's" }, name: { cue: 'Rabanne' }, those: { cue: 'Eight' }, num: { cue: 'Eight' }, lines: [
  { segs: [{ t: 'Rabanne', cue: 'Rabanne' }, { t: 'Invictus Victory Elixir.', big: true, hl: HL.blue, cue: 'Invictus', br: true }], size: 140 },
  { segs: [{ t: '8 twins,', big: true, hl: HL.twist, cue: 'Eight' }, { t: 'from 6 houses, all in', cue: 'six', br: true }, { t: '1 country.', big: true, hl: HL.gold, cue: 'one' }], size: 140 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: 'fragrance' }, { t: 'made it…', big: true, hl: HL.gold, cue: 'made', br: true }], size: 160 },
  { segs: [{ t: 'when everyone starts making', cue: 'when' }, { t: 'their own version.', big: true, hl: HL.twist, cue: 'their', br: true }], size: 130 },
] }
// beat: b.super (the episode's reveal line, reused: no new voice)
const bSuper = { name: { cue: 'Rabanne' }, copied: { cue: 'Eight' }, chips: [
    ['8', 'twins', { cue: 'Eight' }], ['6', 'houses', { cue: 'six' }], ['1', 'country', { cue: 'one' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: 'Rabanne', cue: 'Rabanne' }, { t: 'Invictus Victory Elixir.', big: true, hl: HL.blue, cue: 'Invictus', br: true }], size: 140 },
  { segs: [{ t: '8 twins,', big: true, hl: HL.twist, cue: 'Eight' }, { t: 'from 6 houses, all in', cue: 'six', br: true }, { t: '1 country.', big: true, hl: HL.gold, cue: 'one' }], size: 140 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/lavender.jpg', label: 'Lavender', when: { cue: 'Lavender' } },
    { img: 'img/notes/cardamom.jpg', label: 'Cardamom', when: { cue: 'cardamom' } },
    { img: 'img/notes/vanilla.jpg', label: 'Vanilla', when: { cue: 'vanilla' } },
  ], num: { cue: 'Eight' }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: '8 perfumes', big: true, hl: HL.twist, cue: 'Eight' }, { t: 'chase this one smell.', cue: 'chasing', br: true }], size: 150 },
  { segs: [{ t: 'Do you', cue: 'Do' }, { t: 'know it?', big: true, hl: HL.gold, cue: 'know' }], size: 170 },
] }
// beat: c.super
const cSuper = { name: { cue: 'Invictus' }, chips: [
    ['8', 'twins', { cue: 'Eight' }], ['6', 'houses', { cue: 'six' }], ['1', 'country', { cue: 'one' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: revealLines('Invictus Victory Elixir', 'Invictus', 8, 'Eight', 'from 6 houses, all in 1 country.', HL.blue) }
// beat: d.hook
const dHook = { num: { cue: 'Nine' }, find: { cue: 'find' }, lines: [
  { segs: [{ t: '9 bottles.', big: true, hl: HL.num, cue: 'Nine' }], size: 170 },
  { segs: [{ t: 'Only one is', cue: 'Only' }, { t: 'the original.', big: true, hl: HL.gold, cue: 'original', br: true }], size: 150 },
  { segs: [{ t: 'Can you', cue: 'Can' }, { t: 'find it?', big: true, hl: HL.amber, cue: 'find' }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: 'Rabanne' }, chips: [
    ['8', 'twins', { cue: 'twins' }], ['6', 'houses', { cue: 'six' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: 'this trophy.', big: true, hl: HL.gold, cue: 'this' }], size: 150 },
  { segs: [{ t: 'Rabanne', cue: 'Rabanne' }, { t: 'Invictus Victory Elixir.', big: true, hl: HL.blue, cue: 'Invictus', br: true }], size: 140 },
  { segs: [{ t: 'Every other bottle:', cue: 'Every' }, { t: 'a twin.', big: true, hl: HL.twist, cue: 'twins' }], size: 150 },
] }
// beat: end

export const hookVariants = trialVariants({
  data: data as TwinsData, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 88215, house: 'Armaf' }, { id: 95178, house: 'Fragrance World' }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
