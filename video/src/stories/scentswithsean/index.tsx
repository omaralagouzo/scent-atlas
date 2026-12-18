// "Behind the Nose, Episode 8: Scents with Sean" (2026-12-18). Voice first (script.ts, facts and sources there); beats
// from the shared kit (../nose/kit.tsx): his clips in a safe-zone card, emphasis-only captions, his own voice on the
// montages, the comment ask last. Person first: a union carpenter who films his perfumes; how he started (dupes, Reddit,
// married in YSL Y, in his voice); taste; his number one and top picks; the Creed running joke and its twist; Construction
// Scents; Scent Fest and Dubai; his decant shop; the app. No view, like or follower counts, no age.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, shelfBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/scentswithsean/${f}.mp4`
const H = '@scentswithsean'
const IMAGINATION = 67370
const BROMPTON = 83534
const BLACK_CREME = 115202
const ROSE_ABSOLU = 108422
const AVENTUS = 9828
const cut = (id: number) => `img/cut/${id}.png`
const BOTTLE = { contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] as [number, number] }

export const beats: Beat[] = [
  // beat: open (his own voice, no narration)
  montageBeat('open', { hits: [{ src: C('sws-carpenter'), len: 72, word: 'UNION CARPENTER', focus: '50% 40%' }, { src: C('sws-hammer'), len: 42, word: 'HAMMER FOR A LIVING', focus: '50% 40%' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('sws-jobsite'), when: { at: 0 }, credit: H }, { src: C('sws-carpenter'), when: { cue: 'union', offset: -6 }, focus: ['50% 40%', '50% 42%'], credit: H },
      { src: C('sws-jobsite-wide'), when: { cue: 'sweaty', offset: -6 }, credit: H }],
    pills: [{ text: 'Construction Scents', when: { cue: 'job' } }],
    lines: [big('Scents with Sean', 'Sean', HL.twist, 150), lead('a union', 'union', 'carpenter', 'carpenter', HL.num, 160), big('on the job site', 'job', HL.gold, 140)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Sean' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'sweaty', offset: -6 }, volume: 0.25 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 8, name: { cue: 'Scents', offset: 0 }, clip: C('sws-cracking'), credit: H }),
  // beat: start (his own voice: how it started)
  montageBeat('start', { hits: [{ src: C('sws-reddit-demon'), len: 84, word: '"REDDIT DEMON."', focus: '50% 45%' }, { src: C('sws-dupe-demon'), len: 68, word: '"DUPES GOT ME STARTED."', focus: '50% 40%' },
    { src: C('sws-married'), len: 52, word: '"MARRIED IN YSL Y."', focus: '50% 100%', zoom: [1.3, 1.32] }], word: '', credit: H }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/sea-notes.jpg', label: 'Freshies & blues', yes: true, when: { cue: 'Freshies' } }, { img: 'img/notes/amber.jpg', label: 'Metallics & ambers', yes: true, when: { cue: 'metallics' } },
      { img: 'img/notes/tobacco.jpg', label: 'Cherry tobacco', yes: false, when: { cue: 'Cherry' } }, { img: 'img/notes/cinnamon.jpg', label: 'Heavy cinnamon', yes: false, when: { cue: 'cinnamon' } }],
    lines: [big('His taste', 'His', HL.gold, 150), big('Usually not.', 'Usually', HL.twist, 150)],
  }),
  // beat: goat (his number one)
  reelBeat('goat', script.goat, {
    shots: [{ src: C('sws-goat-2'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('sws-goat'), when: { cue: 'Louis', offset: -6 }, credit: H },
      { src: cut(IMAGINATION), when: { cue: 'absolute', offset: -4 }, ...BOTTLE }],
    pills: [{ text: '#1 of 320 bottles', when: { cue: 'Louis' } }],
    lines: [lead('his #1:', 'number', 'LV Imagination', 'Louis', HL.blue, 140), big('"Absolute perfection."', 'absolute', HL.twist, 120)],
    sfx: [{ src: 'shimmer', when: { cue: 'Louis' }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'absolute' }, volume: 0.2 }],
  }),
  // beat: top (close behind, as objects on the floor)
  shelfBeat('top', script.top, {
    bottles: [{ id: BROMPTON, when: { cue: 'Brompton' }, label: 'Brompton Immortals' }, { id: BLACK_CREME, when: { cue: 'Black' }, label: 'BTSO Black Crème' },
      { id: ROSE_ABSOLU, when: { cue: 'Rose' }, label: "Rose of No Man's Land" }],
    lines: [big('Close behind', 'Close', HL.gold, 150)],
  }),
  // beat: bandit (his own voice)
  montageBeat('bandit', { hits: [{ src: C('sws-bandit'), len: 46, word: '"THE BYREDO BANDIT."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: creed (the running joke, then his voice three times)
  reelBeat('creed', script.creed, {
    shots: [{ src: C('sws-creed-1'), when: { at: 0 }, credit: H }],
    lines: [big('Creed.', 'Creed', HL.twist, 170)],
    sfx: [{ src: 'pop', when: { cue: 'Creed' }, volume: 0.3 }],
  }),
  montageBeat('perform', { hits: [{ src: C('sws-creed-1'), len: 29, word: '"DOES NOT PERFORM."' }, { src: C('sws-creed-2'), len: 26, word: '"DOES NOT PERFORM."' },
    { src: C('sws-creed-3'), len: 24, word: '"DOES NOT PERFORM."' }], word: '', credit: H }),
  // beat: aventus (the twist)
  reelBeat('aventus', script.aventus, {
    shots: [{ src: cut(AVENTUS), when: { at: 0 }, ...BOTTLE }],
    pills: [{ text: '#7 of his top 15', when: { cue: 'top' }, tone: 'ember' }],
    lines: [lead('And yet?', 'yet', 'Aventus', 'Aventus', HL.gold, 170)],
    sfx: [{ src: 'stamp-thud', when: { cue: 'top' }, volume: 0.3 }],
  }),
  // beat: jobsite (Construction Scents)
  reelBeat('jobsite', script.jobsite, {
    shots: [{ src: C('sws-hammer'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('sws-jobsite-wide'), when: { cue: 'perfume', offset: -4 }, credit: H },
      { src: C('sws-jobsite'), when: { cue: 'vest', offset: -4 }, credit: H }],
    lines: [big('Construction Scents', 'Construction', HL.gold, 130), big('a full day of work', 'full', HL.num, 140)],
    sfx: [{ src: 'card-swipe', when: { cue: 'vest', offset: -4 }, volume: 0.25 }],
  }),
  // beat: perfection (his own voice, on the job site)
  montageBeat('perfection', { hits: [{ src: C('sws-jobsite'), len: 46, word: '"SIMPLY PERFECTION."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: journey
  reelBeat('journey', script.journey, {
    shots: [{ src: C('sws-scentfest'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('sws-dubai'), when: { cue: 'Dubai', offset: -6 }, credit: H },
      { src: C('sws-burj'), when: { cue: 'spraying', offset: -4 }, credit: H }],
    pills: [{ text: 'Scent Fest · San Francisco', when: { cue: 'Scent' } }, { text: 'Burj Khalifa · Dubai', when: { cue: 'Burj' }, top: 1490 }],
    lines: [big('Scent Fest', 'Scent', HL.gold, 150), big('Dubai', 'Dubai', HL.twist, 170)],
    sfx: [{ src: 'whoosh-air', when: { cue: 'Dubai', offset: -6 }, volume: 0.25 }],
  }),
  // beat: dream (his own voice)
  montageBeat('dream', { hits: [{ src: C('sws-site'), len: 68, word: '"FULL TIME."', focus: '50% 45%' }], word: '', credit: H }),
  // beat: site
  reelBeat('site', script.site, {
    shots: [{ src: C('sws-site-wall'), when: { at: 0 }, focus: ['50% 30%', '50% 32%'], credit: H }, { src: C('sws-glaze'), when: { cue: 'only', offset: -4 }, credit: H }],
    lines: [big('his own decant shop', 'decant', HL.gold, 130), big('only what he wears', 'only', HL.twist, 130)],
    sfx: [{ src: 'card-swipe', when: { cue: 'only', offset: -4 }, volume: 0.25 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: IMAGINATION, screen: 'screens/tw-imag-like.jpg', scrollTo: 1560, smells: { cue: 'smells' },
    lines: [lead('his #1 in', 'number', 'Scent Atlas', 'Scent', HL.gold, 150), big('what smells closest?', 'smells', HL.twist, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Imagination. Every. Single. Day.', clip: C('sws-cracking'), credit: H,
    lines: [big('Your daily driver?', 'daily', HL.twist, 140)] }),
]
