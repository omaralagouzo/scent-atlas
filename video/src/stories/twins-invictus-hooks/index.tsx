// Invictus: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-invictus-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-invictus.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-invictus'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Rabanne" }, those: { cue: 'those' }, num: { cue: "thirty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Rabanne", cue: "Rabanne" }, { t: "Invictus.", big: true, hl: HL.twist, cue: "Rabanne", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "37 twins.", big: true, hl: HL.twist, cue: "thirty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Rabanne" }, copied: { cue: 'copied' }, chips: [
    ['37', 'copies', { cue: 'thirty' }], ['21', 'houses', { cue: 'twenty' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Rabanne", cue: "Rabanne" }, { t: "Invictus.", big: true, hl: HL.twist, cue: "Rabanne", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "37 times.", big: true, hl: HL.twist, cue: "thirty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/grapefruit.jpg', label: "Grapefruit", when: { cue: "Grapefruit" } },
    { img: 'img/notes/sea-notes.jpg', label: "Sea air", when: { cue: "sea" } },
  ], num: { cue: "Thirty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "37 perfumes", big: true, hl: HL.twist, cue: "Thirty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Rabanne" }, chips: [
    ['37', 'twins', { cue: 'thirty' }], ['21', 'houses', { cue: 'twenty' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Invictus.", big: true, hl: HL.twist, cue: "Rabanne", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Thirty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "38 bottles.", big: true, hl: HL.num, cue: "Thirty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Rabanne" }, chips: [
    ['37', 'twins', { cue: 'twins' }], ['21', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Rabanne", cue: "Rabanne" }, { t: "Invictus.", big: true, hl: HL.twist, cue: "Rabanne", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["46890", "89050", "75902", "73023", "66011", "39163", "43906", "72332", "72327", "39159", "104555", "28870", "45119", "35283", "62639", "89896", "59364", "43468", "92617", "56292", "42716", "62261", "23918", "59116", "43985", "64461", "87317", "98892", "28878", "77793", "42868", "59235", "110994", "41966", "106286", "56661", "31023"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 46890, house: "Rasasi" }, { id: 89050, house: "Rasasi" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
