// Le Male Le Parfum: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-le-male-le-parfum-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-le-male-le-parfum.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-le-male-le-parfum'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Male" }, those: { cue: 'those' }, num: { cue: "fourteen" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Jean Paul Gaultier", cue: "Male" }, { t: "Le Male Le Parfum.", big: true, hl: HL.twist, cue: "Male", br: true }], size: 130 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "14 twins.", big: true, hl: HL.twist, cue: "fourteen", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Male" }, copied: { cue: 'copied' }, chips: [
    ['14', 'copies', { cue: 'fourteen' }], ['12', 'houses', { cue: 'twelve' }], ['5', 'countries', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Jean Paul Gaultier", cue: "Male" }, { t: "Le Male Le Parfum.", big: true, hl: HL.twist, cue: "Male", br: true }], size: 130 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "14 times.", big: true, hl: HL.twist, cue: "fourteen" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/cardamom.jpg', label: "Cardamom", when: { cue: "Cardamom" } },
    { img: 'img/notes/iris.jpg', label: "Iris", when: { cue: "iris" } },
  ], num: { cue: "Fourteen" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "14 perfumes", big: true, hl: HL.twist, cue: "Fourteen" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Male" }, chips: [
    ['14', 'twins', { cue: 'fourteen' }], ['12', 'houses', { cue: 'twelve' }], ['5', 'countries', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Le Male Le Parfum.", big: true, hl: HL.twist, cue: "Male", br: true }], size: 130 },
] }
// beat: d.hook
const dHook = { num: { cue: "Fourteen" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "14 bottles.", big: true, hl: HL.num, cue: "Fourteen" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Male" }, chips: [
    ['14', 'twins', { cue: 'twins' }], ['12', 'houses', { cue: 'twelve' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Jean Paul Gaultier", cue: "Male" }, { t: "Le Male Le Parfum.", big: true, hl: HL.twist, cue: "Male", br: true }], size: 130 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["93646", "83685", "78109", "101044", "99316", "118835", "127889", "110388", "86110", "x-fragrance-world-essencia-la-homme-le-parfum", "x-bujairami-rush-hour", "x-oakcha-kalahari", "x-sand-fog-dark-woods"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 78109, house: "Ajmal" }, { id: 93646, house: "Maison Alhambra" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
