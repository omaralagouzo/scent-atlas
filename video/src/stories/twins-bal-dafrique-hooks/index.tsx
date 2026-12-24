// Bal d'Afrique: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-bal-dafrique-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-bal-dafrique.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-bal-dafrique'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Bal" }, those: { cue: 'those' }, num: { cue: "thirty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Byredo", cue: "Bal" }, { t: "Bal d'Afrique.", big: true, hl: HL.twist, cue: "Bal", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "30 twins.", big: true, hl: HL.twist, cue: "thirty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Bal" }, copied: { cue: 'copied' }, chips: [
    ['30', 'copies', { cue: 'thirty' }], ['26', 'houses', { cue: 'twenty' }], ['7', 'countries', { cue: 'seven' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Byredo", cue: "Bal" }, { t: "Bal d'Afrique.", big: true, hl: HL.twist, cue: "Bal", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "30 times.", big: true, hl: HL.twist, cue: "thirty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/marigold.jpg', label: "Marigold", when: { cue: "Marigold" } },
    { img: 'img/notes/vetiver.jpg', label: "Vetiver", when: { cue: "vetiver" } },
  ], num: { cue: "Thirty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "30 perfumes", big: true, hl: HL.twist, cue: "Thirty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Bal" }, chips: [
    ['30', 'twins', { cue: 'thirty' }], ['26', 'houses', { cue: 'twenty' }], ['7', 'countries', { cue: 'seven' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Bal d'Afrique.", big: true, hl: HL.twist, cue: "Bal", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twenty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "29 bottles.", big: true, hl: HL.num, cue: "Twenty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Bal" }, chips: [
    ['30', 'twins', { cue: 'twins' }], ['26', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Byredo", cue: "Bal" }, { t: "Bal d'Afrique.", big: true, hl: HL.twist, cue: "Bal", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["98985", "88723", "137097", "138705", "79836", "135313", "63088", "52887", "85201", "139666", "92996", "111002", "86453", "125816", "142188", "x-ca-perfume-ballet-d-afrique", "x-fragrenza-selva-africana", "x-aromara-mirage", "x-wicked-good-africa", "x-hk-perfumes-spring-flower", "x-scentleys-bal-africa", "x-khalis-luxury-ball-de-africa", "x-chez-pierre-african-day", "x-divain-divain-340", "x-sona-parfums-bois-tropique", "x-aromara-mirage-absolu", "x-fragrenza-afrivo", "x-yom-layl-ballin"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 135313, house: "Bujairami" }, { id: 138705, house: "Maison Asrar" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
