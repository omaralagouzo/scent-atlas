// Outlands: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-outlands-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-outlands.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-outlands'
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
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Outlands.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "11 twins.", big: true, hl: HL.twist, cue: "eleven", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Amouage" }, copied: { cue: 'copied' }, chips: [
    ['11', 'copies', { cue: 'eleven' }], ['10', 'houses', { cue: 'ten' }], ['3', 'countries', { cue: 'three' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Outlands.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "11 times.", big: true, hl: HL.twist, cue: "eleven" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/patchouli.jpg', label: "Patchouli", when: { cue: "Patchouli" } },
    { img: 'img/notes/amber.jpg', label: "Amber", when: { cue: "amber" } },
  ], num: { cue: "Eleven" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "11 perfumes", big: true, hl: HL.twist, cue: "Eleven" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Amouage" }, chips: [
    ['11', 'twins', { cue: 'eleven' }], ['10', 'houses', { cue: 'ten' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Outlands.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Twelve" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "12 bottles.", big: true, hl: HL.num, cue: "Twelve" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Amouage" }, chips: [
    ['11', 'twins', { cue: 'twins' }], ['10', 'houses', { cue: 'ten' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Amouage", cue: "Amouage" }, { t: "Outlands.", big: true, hl: HL.twist, cue: "Amouage", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["118549", "115548", "123008", "135426", "110141", "x-bujairami-boss-life-extrait", "x-french-avenue-fragrance-world-unknown-les-extraits-absolus", "x-faan-honour-amjad-collection", "x-alexandria-fragrances-outlander", "x-hk-perfumes-chef-kiss", "x-fragrenza-landora"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: "x-bujairami-boss-life-extrait", house: "Bujairami" }, { id: 115548, house: "Arabiyat Prestige" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
