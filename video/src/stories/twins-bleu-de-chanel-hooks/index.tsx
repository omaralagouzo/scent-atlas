// Bleu de Chanel: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-bleu-de-chanel-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-bleu-de-chanel.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-bleu-de-chanel'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Bleu" }, those: { cue: 'those' }, num: { cue: "twenty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Chanel", cue: "Bleu" }, { t: "Bleu de Chanel.", big: true, hl: HL.twist, cue: "Bleu", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "27 twins.", big: true, hl: HL.twist, cue: "twenty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Bleu" }, copied: { cue: 'copied' }, chips: [
    ['27', 'copies', { cue: 'twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Chanel", cue: "Bleu" }, { t: "Bleu de Chanel.", big: true, hl: HL.twist, cue: "Bleu", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "27 times.", big: true, hl: HL.twist, cue: "twenty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/grapefruit.jpg', label: "Grapefruit", when: { cue: "Grapefruit" } },
    { img: 'img/notes/sandalwood.jpg', label: "Sandalwood", when: { cue: "sandalwood" } },
  ], num: { cue: "Twenty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "27 perfumes", big: true, hl: HL.twist, cue: "Twenty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Bleu" }, chips: [
    ['27', 'twins', { cue: 'twenty' }], ['18', 'houses', { cue: 'eighteen' }], ['9', 'countries', { cue: 'nine' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Bleu de Chanel.", big: true, hl: HL.twist, cue: "Bleu", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twenty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "28 bottles.", big: true, hl: HL.num, cue: "Twenty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Bleu" }, chips: [
    ['27', 'twins', { cue: 'twins' }], ['18', 'houses', { cue: 'eighteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Chanel", cue: "Bleu" }, { t: "Bleu de Chanel.", big: true, hl: HL.twist, cue: "Bleu", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["27708", "62360", "73206", "90658", "104882", "47791", "62642", "56503", "35281", "96205", "92619", "74420", "68064", "64587", "53262", "107353", "70386", "52263", "59232", "76605", "74004", "30884", "23937", "36399", "33269", "43989", "61054"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 27708, house: "Armaf" }, { id: 62360, house: "Zara" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
