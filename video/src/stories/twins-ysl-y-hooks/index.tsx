// Y Eau de Parfum: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-ysl-y-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-ysl-y.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-ysl-y'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Yves" }, those: { cue: 'those' }, num: { cue: "fourteen" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Yves Saint Laurent", cue: "Yves" }, { t: "Y Eau de Parfum.", big: true, hl: HL.twist, cue: "Yves", br: true }], size: 130 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "14 twins.", big: true, hl: HL.twist, cue: "fourteen", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Yves" }, copied: { cue: 'copied' }, chips: [
    ['14', 'copies', { cue: 'fourteen' }], ['11', 'houses', { cue: 'eleven' }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Yves Saint Laurent", cue: "Yves" }, { t: "Y Eau de Parfum.", big: true, hl: HL.twist, cue: "Yves", br: true }], size: 130 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "14 times.", big: true, hl: HL.twist, cue: "fourteen" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/apple.jpg', label: "Apple", when: { cue: "Apple" } },
    { img: 'img/notes/ginger.jpg', label: "Ginger", when: { cue: "ginger" } },
  ], num: { cue: "Fourteen" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "14 perfumes", big: true, hl: HL.twist, cue: "Fourteen" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Yves" }, chips: [
    ['14', 'twins', { cue: 'fourteen' }], ['11', 'houses', { cue: 'eleven' }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Y Eau de Parfum.", big: true, hl: HL.twist, cue: "Yves", br: true }], size: 130 },
] }
// beat: d.hook
const dHook = { num: { cue: "Fifteen" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "15 bottles.", big: true, hl: HL.num, cue: "Fifteen" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Yves" }, chips: [
    ['14', 'twins', { cue: 'twins' }], ['11', 'houses', { cue: 'eleven' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Yves Saint Laurent", cue: "Yves" }, { t: "Y Eau de Parfum.", big: true, hl: HL.twist, cue: "Yves", br: true }], size: 130 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["70465", "83133", "83061", "78548", "72823", "130942", "64774", "107163", "99209", "107341", "106687", "105907", "101391", "132782"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 83061, house: "Maison Alhambra" }, { id: 83133, house: "Armaf" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
