// Angels' Share: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/twins-angels-share-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/twins-angels-share.json'
import { HL } from '../twins/lines'
import { trialVariants } from '../twins/hooks'
import type { TwinsData } from '../twins/template'
import { beats } from '../twins-angels-share'
import { HOOKS } from './lines'

// beat: a.hook
const aHook = { shuffle: { cue: 'copies', offset: 6 }, pills: { cue: 'Can' }, lines: [
  { segs: [{ t: "One of these is", cue: "One" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 140 },
  { segs: [{ t: "The other two are", cue: "other" }, { t: "copies.", big: true, hl: HL.twist, cue: "copies", br: true }], size: 150 },
  { segs: [{ t: "Can you tell", cue: "Can" }, { t: "which one?", big: true, hl: HL.amber, cue: "which", br: true }], size: 150 },
] }
// beat: a.super
const aSuper = { thisOne: { cue: 'this' }, name: { cue: "Kilian" }, those: { cue: 'those' }, num: { cue: "thirty" }, lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "By Kilian", cue: "Kilian" }, { t: "Angels' Share.", big: true, hl: HL.twist, cue: "Kilian", br: true }], size: 150 },
  { segs: [{ t: "Just two of its", cue: "Just" }, { t: "36 twins.", big: true, hl: HL.twist, cue: "thirty", br: true }], size: 150 },
] }
// beat: b.hook
const bHook = { made: { cue: 'made' }, every: { cue: 'everyone' }, lines: [
  { segs: [{ t: "In fragrance, you know you've", cue: "fragrance" }, { t: "made it…", big: true, hl: HL.gold, cue: "made", br: true }], size: 160 },
  { segs: [{ t: "when everyone starts making", cue: "when" }, { t: "their own version.", big: true, hl: HL.twist, cue: "their", br: true }], size: 130 },
] }
// beat: b.super
const bSuper = { name: { cue: "Kilian" }, copied: { cue: 'copied' }, chips: [
    ['36', 'copies', { cue: 'thirty' }], ['27', 'houses', { cue: 'twenty' }], ['5', 'countries', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "By Kilian", cue: "Kilian" }, { t: "Angels' Share.", big: true, hl: HL.twist, cue: "Kilian", br: true }], size: 150 },
  { segs: [{ t: "copied", cue: "copied" }, { t: "36 times.", big: true, hl: HL.twist, cue: "thirty" }], size: 150 },
] }
// beat: c.hook
const cHook = { notes: [
    { img: 'img/notes/cognac.jpg', label: "Cognac", when: { cue: "Cognac" } },
    { img: 'img/notes/cinnamon.jpg', label: "Cinnamon", when: { cue: "cinnamon" } },
  ], num: { cue: "Thirty" }, ask: { cue: 'know' }, lines: [
  { segs: [{ t: "36 perfumes", big: true, hl: HL.twist, cue: "Thirty" }, { t: "chase this one smell.", cue: "chasing", br: true }], size: 150 },
  { segs: [{ t: "Do you", cue: "Do" }, { t: "know it?", big: true, hl: HL.gold, cue: "know" }], size: 170 },
] }
// beat: c.super (the episode's reveal line)
const cSuper = { name: { cue: "Kilian" }, chips: [
    ['36', 'twins', { cue: 'thirty' }], ['27', 'houses', { cue: 'twenty' }], ['5', 'countries', { cue: 'five' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "Angels' Share.", big: true, hl: HL.twist, cue: "Kilian", br: true }], size: 150 },
] }
// beat: d.hook
const dHook = { num: { cue: "Thirty" }, find: { cue: 'find' }, lines: [
  { segs: [{ t: "37 bottles.", big: true, hl: HL.num, cue: "Thirty" }], size: 170 },
  { segs: [{ t: "Only one is", cue: "Only" }, { t: "the original.", big: true, hl: HL.gold, cue: "original", br: true }], size: 150 },
  { segs: [{ t: "Can you", cue: "Can" }, { t: "find it?", big: true, hl: HL.amber, cue: "find" }], size: 170 },
] }
// beat: d.super
const dSuper = { thisOne: { cue: 'this' }, name: { cue: "Kilian" }, chips: [
    ['36', 'twins', { cue: 'twins' }], ['27', 'houses', { cue: 'twenty' }],
  ] as [string, string, { cue: string; nth?: number }][], lines: [
  { segs: [{ t: "It's", cue: "It's" }, { t: "this one.", big: true, hl: HL.gold, cue: "this" }], size: 150 },
  { segs: [{ t: "By Kilian", cue: "Kilian" }, { t: "Angels' Share.", big: true, hl: HL.twist, cue: "Kilian", br: true }], size: 150 },
  { segs: [{ t: "Every other bottle:", cue: "Every" }, { t: "a twin.", big: true, hl: HL.twist, cue: "twins" }], size: 150 },
] }
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>(["75805", "88175", "91883", "79100", "95138", "79015", "94022", "99814", "95180", "90146", "84763", "82900", "90695", "105330", "100861", "89737", "109555", "93001", "102990", "100256", "65897", "107337", "89777", "92035", "92431", "118225", "121572", "120691", "97151", "103369", "119273", "100021", "96117", "120455", "106870", "104246"])
const D = { ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }

export const hookVariants = trialVariants({
  data: D, base: beats, hooks: HOOKS,
  a: { twins: [{ id: 75805, house: "Lattafa" }, { id: 88175, house: "Lattafa" }], hook: aHook, super: aSuper },
  b: { hook: bHook, super: bSuper },
  c: { notes: cHook.notes, hook: cHook, super: cSuper },
  d: { hook: dHook, super: dSuper },
})
