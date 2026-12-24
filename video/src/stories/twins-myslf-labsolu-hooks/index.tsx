// MYSLF L'Absolu: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-myslf-labsolu-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-myslf-labsolu.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-myslf-labsolu'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Myself" }, those: { cue: 'those' }, num: { cue: "fourteen" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Yves Saint Laurent", cue: "Myself" }, { t: "MYSLF L'Absolu.", big: true, hl: HL.twist, cue: "Myself", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "14 twins.", big: true, hl: HL.twist, cue: "fourteen", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Myself" }, copied: { cue: 'copied' }, chips: [
    ['14', 'copies', { cue: 'fourteen' }], ['14', 'houses', { cue: 'fourteen', nth: 2 }], ['6', 'countries', { cue: 'six' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "Yves Saint Laurent", cue: "Myself" }, { t: "MYSLF L'Absolu.", big: true, hl: HL.twist, cue: "Myself", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "14 times.", big: true, hl: HL.twist, cue: "fourteen" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/ginger.jpg', label: "Ginger", when: { cue: "Ginger" } },
    { img: 'img/notes/orange-blossom.jpg', label: "Orange blossom", when: { cue: "orange" } },
  ], num: { cue: "Fourteen" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "14 perfumes", big: true, hl: HL.twist, cue: "Fourteen" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Myself" }, chips: [
    ['14', 'twins', { cue: 'fourteen' }], ['14', 'houses', { cue: 'fourteen', nth: 2 }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "MYSLF L'Absolu.", big: true, hl: HL.twist, cue: "Myself", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Thirteen" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "13 bottles.", big: true, hl: HL.num, cue: "Thirteen" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Myself" }, chips: [
    ['14', 'twins', { cue: 'twins' }], ['14', 'houses', { cue: 'fourteen' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "Yves Saint Laurent", cue: "Myself" }, { t: "MYSLF L'Absolu.", big: true, hl: HL.twist, cue: "Myself", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["112207", "130938", "139182", "132362", "138757", "131903", "134860", "141418", "x-bujairami-pulse-fiction", "141247", "x-ca-perfume-ginger-blossom-no-1137", "x-mpf-my-perfumes-sahil-absolu"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 112207, house: "Dumont" }, { id: 132362, house: "Zimaya" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
