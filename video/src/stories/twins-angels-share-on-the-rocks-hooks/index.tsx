// Angels' Share On The Rocks: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-angels-share-on-the-rocks-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-angels-share-on-the-rocks.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-angels-share-on-the-rocks'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Angels'" }, those: { cue: 'those' }, num: { cue: "thirteen" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "By Kilian", cue: "Angels'" }, { t: "Angels' Share On The Rocks.", big: true, hl: HL.twist, cue: "Angels'", br: true }], size: 130 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "13 twins.", big: true, hl: HL.twist, cue: "thirteen", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Angels'" }, copied: { cue: 'copied' }, chips: [
    ['13', 'copies', { cue: 'thirteen' }], ['13', 'houses', { cue: 'thirteen', nth: 2 }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "By Kilian", cue: "Angels'" }, { t: "Angels' Share On The Rocks.", big: true, hl: HL.twist, cue: "Angels'", br: true }], size: 130 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "13 times.", big: true, hl: HL.twist, cue: "thirteen" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/cognac.jpg', label: "Cognac", when: { cue: "Cognac" } },
    { img: 'img/notes/bitter-orange.jpg', label: "Bitter orange", when: { cue: "bitter" } },
  ], num: { cue: "Thirteen" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "13 perfumes", big: true, hl: HL.twist, cue: "Thirteen" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Angels'" }, chips: [
    ['13', 'twins', { cue: 'thirteen' }], ['13', 'houses', { cue: 'thirteen', nth: 2 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Angels' Share On The Rocks.", big: true, hl: HL.twist, cue: "Angels'", br: true }], size: 130 },
] }
// beat: d.hook
const dHook = { num: { cue: "Ten" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "10 bottles.", big: true, hl: HL.num, cue: "Ten" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Angels'" }, chips: [
    ['13', 'twins', { cue: 'twins' }], ['13', 'houses', { cue: 'thirteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "By Kilian", cue: "Angels'" }, { t: "Angels' Share On The Rocks.", big: true, hl: HL.twist, cue: "Angels'", br: true }], size: 130 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["120872", "140284", "133650", "x-riiffs-veloce", "x-afnan-stardust", "x-oakcha-frosted-spirit", "x-bujairami-fresh-booz", "x-fragrenza-roxange", "x-yom-layl-angel-over-ice"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 140284, house: "Bidaya" }, { id: 120872, house: "French Avenue" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
