// Oud Maracujá: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-oud-maracuja-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-oud-maracuja.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-oud-maracuja'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Ood" }, those: { cue: 'those' }, num: { cue: "twenty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Maison Crivelli", cue: "Ood" }, { t: "Oud Maracujá.", big: true, hl: HL.twist, cue: "Ood", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "21 twins.", big: true, hl: HL.twist, cue: "twenty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Ood" }, copied: { cue: 'copied' }, chips: [
    ['21', 'copies', { cue: 'twenty' }], ['21', 'houses', { cue: 'twenty', nth: 2 }], ['6', 'countries', { cue: 'six' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Maison Crivelli", cue: "Ood" }, { t: "Oud Maracujá.", big: true, hl: HL.twist, cue: "Ood", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "21 times.", big: true, hl: HL.twist, cue: "twenty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/passion-fruit.jpg', label: "Passion fruit", when: { cue: "Passion" } },
    { img: 'img/notes/oud.jpg', label: "Oud", when: { cue: "ood" } },
  ], num: { cue: "Twenty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "21 perfumes", big: true, hl: HL.twist, cue: "Twenty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Oud" }, chips: [
    ['21', 'twins', { cue: 'twenty' }], ['21', 'houses', { cue: 'twenty', nth: 2 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Oud Maracujá.", big: true, hl: HL.twist, cue: "Oud", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twenty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "20 bottles.", big: true, hl: HL.num, cue: "Twenty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Ood" }, chips: [
    ['21', 'twins', { cue: 'twins' }], ['21', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Maison Crivelli", cue: "Ood" }, { t: "Oud Maracujá.", big: true, hl: HL.twist, cue: "Ood", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["94714", "102896", "89766", "99960", "107605", "125490", "103447", "97681", "122804", "115538", "105236", "112772", "x-maison-alhambra-lattafa-the-memory-of-oud", "141468", "x-bujairami-mood-swings", "x-hk-perfumes-positive", "x-yom-layl-oud-of-passion", "128052", "x-divain-divain-479"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 94714, house: "French Avenue" }, { id: 122804, house: "Khadlaj" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
