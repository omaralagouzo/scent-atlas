// Good Girl: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-good-girl-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-good-girl.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-good-girl'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Carolina" }, those: { cue: 'those' }, num: { cue: "twenty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Carolina Herrera", cue: "Carolina" }, { t: "Good Girl.", big: true, hl: HL.twist, cue: "Carolina", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "29 twins.", big: true, hl: HL.twist, cue: "twenty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Carolina" }, copied: { cue: 'copied' }, chips: [
    ['29', 'copies', { cue: 'twenty' }], ['24', 'houses', { cue: 'twenty', nth: 2 }], ['9', 'countries', { cue: 'nine', nth: 2 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Carolina Herrera", cue: "Carolina" }, { t: "Good Girl.", big: true, hl: HL.twist, cue: "Carolina", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "29 times.", big: true, hl: HL.twist, cue: "twenty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/jasmine-sambac.jpg', label: "Jasmine", when: { cue: "Jasmine" } },
    { img: 'img/notes/tonka-bean.jpg', label: "Tonka", when: { cue: "tonka" } },
  ], num: { cue: "Twenty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "29 perfumes", big: true, hl: HL.twist, cue: "Twenty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Carolina" }, chips: [
    ['29', 'twins', { cue: 'twenty' }], ['24', 'houses', { cue: 'twenty' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Good Girl.", big: true, hl: HL.twist, cue: "Carolina", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Thirty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "30 bottles.", big: true, hl: HL.num, cue: "Thirty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Carolina" }, chips: [
    ['29', 'twins', { cue: 'twins' }], ['24', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Carolina Herrera", cue: "Carolina" }, { t: "Good Girl.", big: true, hl: HL.twist, cue: "Carolina", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["82793", "53193", "50186", "64211", "64215", "51826", "73740", "92195", "63694", "92075", "64576", "49342", "92517", "52256", "59388", "51230", "87096", "104214", "61021", "55896", "92556", "104880", "66519", "69287", "96201", "57212", "61632", "71754", "120566"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 82793, house: "Lattafa" }, { id: 53193, house: "La Rive" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
