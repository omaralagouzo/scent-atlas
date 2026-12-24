// Decision: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-decision-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-decision.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-decision'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Amouage" }, those: { cue: 'those' }, num: { cue: "eleven" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Decision.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "11 twins.", big: true, hl: HL.twist, cue: "eleven", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Amouage" }, copied: { cue: 'copied' }, chips: [
    ['11', 'copies', { cue: 'eleven' }], ['11', 'houses', { cue: 'eleven', nth: 2 }], ['5', 'countries', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Decision.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "11 times.", big: true, hl: HL.twist, cue: "eleven" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/juniper.jpg', label: "Juniper", when: { cue: "Juniper" } },
    { img: 'img/notes/incense.jpg', label: "Frankincense", when: { cue: "frankincense" } },
  ], num: { cue: "Eleven" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "11 perfumes", big: true, hl: HL.twist, cue: "Eleven" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Amouage" }, chips: [
    ['11', 'twins', { cue: 'eleven' }], ['11', 'houses', { cue: 'eleven', nth: 2 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Decision.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twelve" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "12 bottles.", big: true, hl: HL.num, cue: "Twelve" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Amouage" }, chips: [
    ['11', 'twins', { cue: 'twins' }], ['11', 'houses', { cue: 'eleven' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Decision.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["132740", "117781", "x-rayhaan-vantage", "x-maison-asrar-ameer", "x-oakcha-point-of-no-return", "x-bujairami-resolution", "x-iven-peace", "x-french-avenue-smoke", "x-yom-layl-verdict", "x-banadir-62", "x-orck-edict"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: "x-iven-peace", house: "Iven" }, { id: "x-maison-asrar-ameer", house: "Maison Asrar" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
