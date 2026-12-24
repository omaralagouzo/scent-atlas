// California Dream: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-california-dream-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-california-dream.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-california-dream'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Louis" }, those: { cue: 'those' }, num: { cue: "twenty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Louis Vuitton", cue: "Louis" }, { t: "California Dream.", big: true, hl: HL.twist, cue: "Louis", br: true }], size: 130 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "28 twins.", big: true, hl: HL.twist, cue: "twenty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Louis" }, copied: { cue: 'copied' }, chips: [
    ['28', 'copies', { cue: 'twenty' }], ['28', 'houses', { cue: 'twenty', nth: 2 }], ['8', 'countries', { cue: 'eight', nth: 3 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Louis Vuitton", cue: "Louis" }, { t: "California Dream.", big: true, hl: HL.twist, cue: "Louis", br: true }], size: 130 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "28 times.", big: true, hl: HL.twist, cue: "twenty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/mandarin-orange.jpg', label: "Mandarin", when: { cue: "Mandarin" } },
    { img: 'img/notes/pear.jpg', label: "Pear", when: { cue: "pear" } },
  ], num: { cue: "Twenty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "28 perfumes", big: true, hl: HL.twist, cue: "Twenty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Louis" }, chips: [
    ['28', 'twins', { cue: 'twenty' }], ['28', 'houses', { cue: 'twenty', nth: 2 }], ['8', 'countries', { cue: 'eight', nth: 3 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "California Dream.", big: true, hl: HL.twist, cue: "Louis", br: true }], size: 130 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twenty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "29 bottles.", big: true, hl: HL.num, cue: "Twenty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Louis" }, chips: [
    ['28', 'twins', { cue: 'twins' }], ['28', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Louis Vuitton", cue: "Louis" }, { t: "California Dream.", big: true, hl: HL.twist, cue: "Louis", br: true }], size: 130 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["85882", "108686", "127601", "x-bujairami-ocean-eyes", "x-volare-moroccan-dream", "x-chez-pierre-american-dream", "x-lucianno-california-vibe", "x-divain-divain-1041", "x-ca-perfume-sunset-pacific", "x-yom-layl-cali-mood", "x-mod-fragrances-glimmer", "x-the-dupe-spot-60", "x-hkperfumes-cali-light", "x-oil-perfumery-impression-of-california-dream", "x-goldstar-fragrances-ca-2328", "x-banadir-fragrance-banadir-92", "x-epris-californian-nights-n676", "x-amaari-parfum-california-nights", "x-perfumeme-625", "x-nicholas-charles-fragrances-inspired-by-california-dream", "x-perfumare-no852", "x-parfums-nox-852", "x-mythic-essence-niche-25", "x-acqua-di-gabia-nicho320", "x-mystical-luxe-n95", "x-louixury-parfum-california-dreams", "x-roze-roze", "x-the-cleany-12"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: "x-bujairami-ocean-eyes", house: "Bujairami" }, { id: "x-volare-moroccan-dream", house: "Volaré" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
