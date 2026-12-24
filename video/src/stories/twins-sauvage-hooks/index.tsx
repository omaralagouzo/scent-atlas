// Sauvage: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-sauvage-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-sauvage.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-sauvage'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Dior" }, those: { cue: 'those' }, num: { cue: "thirty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Dior", cue: "Dior" }, { t: "Sauvage.", big: true, hl: HL.twist, cue: "Dior", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "37 twins.", big: true, hl: HL.twist, cue: "thirty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Dior" }, copied: { cue: 'copied' }, chips: [
    ['37', 'copies', { cue: 'thirty' }], ['26', 'houses', { cue: 'twenty' }], ['8', 'countries', { cue: 'eight' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Dior", cue: "Dior" }, { t: "Sauvage.", big: true, hl: HL.twist, cue: "Dior", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "37 times.", big: true, hl: HL.twist, cue: "thirty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/bergamot.jpg', label: "Bergamot", when: { cue: "Bergamot" } },
    { img: 'img/notes/ambroxan.jpg', label: "Ambroxan", when: { cue: "ambroxan" } },
  ], num: { cue: "Thirty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "37 perfumes", big: true, hl: HL.twist, cue: "Thirty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Dior" }, chips: [
    ['37', 'twins', { cue: 'thirty' }], ['26', 'houses', { cue: 'twenty' }], ['8', 'countries', { cue: 'eight' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Sauvage.", big: true, hl: HL.twist, cue: "Dior", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Thirty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "38 bottles.", big: true, hl: HL.num, cue: "Thirty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Dior" }, chips: [
    ['37', 'twins', { cue: 'twins' }], ['26', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Dior", cue: "Dior" }, { t: "Sauvage.", big: true, hl: HL.twist, cue: "Dior", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["77860", "50327", "93538", "50265", "69256", "53342", "83135", "51250", "52255", "70582", "106865", "83137", "69638", "53336", "40862", "42711", "51091", "43970", "49291", "79961", "64589", "52450", "59225", "51226", "101385", "122025", "126071", "56632", "67110", "86967", "108390", "59371", "71032", "24018", "62361", "47032", "110996"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 77860, house: "Armaf" }, { id: 50327, house: "Armaf" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
