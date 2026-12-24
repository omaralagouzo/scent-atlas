// Allure Homme Sport Superleggera: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-superleggera-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-superleggera.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-superleggera'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Allure" }, those: { cue: 'those' }, num: { cue: "five" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Chanel", cue: "Allure" }, { t: "Allure Homme Sport Superleggera.", big: true, hl: HL.twist, cue: "Allure", br: true }], size: 130 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "5 twins.", big: true, hl: HL.twist, cue: "five", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Allure" }, copied: { cue: 'copied' }, chips: [
    ['5', 'copies', { cue: 'five' }], ['5', 'houses', { cue: 'five', nth: 2 }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Chanel", cue: "Allure" }, { t: "Allure Homme Sport Superleggera.", big: true, hl: HL.twist, cue: "Allure", br: true }], size: 130 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "5 times.", big: true, hl: HL.twist, cue: "five" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/grapefruit.jpg', label: "Grapefruit", when: { cue: "Grapefruit" } },
    { img: 'img/notes/musk.jpg', label: "Musk", when: { cue: "musk" } },
  ], num: { cue: "Five" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "5 perfumes", big: true, hl: HL.twist, cue: "Five" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Allure" }, chips: [
    ['5', 'twins', { cue: 'five' }], ['5', 'houses', { cue: 'five', nth: 2 }], ['4', 'countries', { cue: 'four' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Allure Homme Sport Superleggera.", big: true, hl: HL.twist, cue: "Allure", br: true }], size: 130 },
] }
// beat: d.hook
const dHook = { num: { cue: "Six" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "6 bottles.", big: true, hl: HL.num, cue: "Six" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Allure" }, chips: [
    ['5', 'twins', { cue: 'twins' }], ['5', 'houses', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Chanel", cue: "Allure" }, { t: "Allure Homme Sport Superleggera.", big: true, hl: HL.twist, cue: "Allure", br: true }], size: 130 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["113354", "127591", "x-montagne-parfums-alcantara-supreme", "x-the-dua-brand-his-aspiration-super-light-sport", "x-bujairami-superstar"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: "x-the-dua-brand-his-aspiration-super-light-sport", house: "The Dua Brand" }, { id: "x-montagne-parfums-alcantara-supreme", house: "Montagne" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
