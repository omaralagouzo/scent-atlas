// "Behind the Nose, Episode 5: ScentTakes" (owner's pick, 2026-12-06). Voice first (script.ts, facts and sources there);
// beats from the shared kit (../nose/kit.tsx, the Flan layout). Opens cold on her own voice: "Top 10 longest lasting
// fragrances for women", and her phrase "…in my entire collection" plays three times, then comes back in the ask.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, profileBeat, reelBeat, seriesBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/scenttakes/${f}.mp4`
const I = (f: string) => `img/scenttakes/${f}`
const H = '@scenttakes'
const BIANCO_LATTE = 64757

export const beats: Beat[] = [
  // beat: open (her own voice, no narration)
  montageBeat('open', { hits: [{ src: C('stk-hook-top10'), len: 86, word: 'TOP 10 LONGEST LASTING' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('stk-count-10'), when: { at: 0 }, credit: H }, { src: C('stk-count-1'), when: { cue: 'three', offset: -6 }, credit: H },
      { src: C('stk-collection-1'), when: { cue: 'month', offset: -6 }, credit: H }],
    lines: [big('ScentTakes', 'Scent', HL.twist, 160), big('3.4M views', 'three', HL.num, 170), big('~10x in a month', 'almost', HL.gold, 150)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Scent' }, volume: 0.3 }, { src: 'counter-run', when: { cue: 'three' }, volume: 0.25, dur: 20 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 5, name: { cue: 'Scent' }, clip: C('stk-collection-2'), credit: H }),
  // beat: start
  reelBeat('start', script.start, {
    shots: [{ src: C('stk-fav-brand'), when: { at: 0 }, credit: H }, { src: C('stk-first-post'), when: { cue: 'first', offset: -4 }, credit: H },
      { src: I('stk-tt-marfa-frame.jpg'), when: { cue: 'Just', offset: -4 }, zoom: [1.0, 1.08], focus: ['50% 30%', '50% 30%'], credit: H }],
    pills: [{ text: 'May 2024 · her first post', when: { cue: 'May' } }],
    lines: [lead('British, based in', 'British', 'LA', 'LA', HL.blue, 170), big('No face. Just bottles.', 'didn', HL.twist, 120)],
    sfx: [{ src: 'card-swipe', when: { cue: 'first', offset: -4 }, volume: 0.25 }],
  }),
  // beat: collection
  reelBeat('collection', script.collection, {
    shots: [{ src: C('stk-compliments-2024'), when: { at: 0 }, credit: H }, { src: C('stk-collection-2'), when: { cue: 'three', offset: -6 }, credit: H },
      { src: C('stk-paris-awards'), when: { cue: 'niche', offset: -8 }, credit: H }],
    lines: [big('~300 fragrances', 'three', HL.num, 160), big('Mostly niche.', 'niche', HL.gold, 160)],
    sfx: [{ src: 'counter-run', when: { cue: 'three' }, volume: 0.25, dur: 18 }],
  }),
  // beat: hundredk
  reelBeat('hundredk', script.hundredk, {
    shots: [{ src: C('stk-100k-thanks'), when: { at: 0 }, credit: H }, { src: C('stk-spray'), when: { cue: 'thanks', offset: -4 }, credit: H }],
    pills: [{ text: '4 days after the countdown', when: { cue: 'Four' } }],
    lines: [big('100K', 'hundred', HL.num, 170), big('$2,000 giveaway', 'two', HL.twist, 150)],
    dust: { cue: 'two' },
    sfx: [{ src: 'counter-run', when: { cue: 'hundred' }, volume: 0.25, dur: 18 }, { src: 'pop', when: { cue: 'two' }, volume: 0.3 }],
  }),
  // beat: format
  reelBeat('format', script.format, {
    shots: [{ src: C('stk-count-1'), when: { at: 0 }, credit: H }, { src: I('stk-tt-guidance-46-frame.jpg'), when: { cue: 'hours', offset: -4 }, zoom: [1.0, 1.08], focus: ['50% 30%', '50% 30%'], credit: H },
      { src: C('stk-chanel-no5'), when: { cue: 'phrase', offset: -4 }, credit: H }],
    lines: [big('Neon countdowns', 'neon', HL.gold, 150), big('Hours on skin', 'hours', HL.blue, 150)],
    sfx: [{ src: 'card-swipe', when: { cue: 'hours', offset: -4 }, volume: 0.25 }],
  }),
  // beat: montage (her own voice: "…in my entire collection")
  montageBeat('montage', { hits: [{ src: C('stk-iec-marfa'), len: 46, word: '…IN MY ENTIRE COLLECTION.' }, { src: C('stk-iec-comete'), len: 40, word: '…IN MY ENTIRE COLLECTION.' },
    { src: C('stk-iec-paris'), len: 43, word: '…IN MY ENTIRE COLLECTION.' }], word: '', credit: H }),
  // beat: today
  profileBeat(script.today, {
    cards: [{ src: I('stk-tiktok-stats.png'), when: { at: 0 }, top: 840, srcW: 800, rings: [{ x: 228, y: 66, w: 244, h: 54, when: { cue: 'five' } }, { x: 482, y: 66, w: 130, h: 54, when: { cue: 'seven' } }] }],
    lines: [big('526K followers', 'five', HL.num, 150), big('7M likes', 'seven', HL.twist, 170)],
    sfx: [{ src: 'counter-run', when: { cue: 'five' }, volume: 0.25, dur: 22 }, { src: 'pop', when: { cue: 'seven' }, volume: 0.3 }],
  }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/orange-blossom.jpg', label: 'Orange blossom', yes: true, when: { cue: 'Orange' } }, { img: 'img/notes/neroli.jpg', label: 'Neroli', yes: true, when: { cue: 'neroli' } },
      { img: 'img/notes/vanilla.jpg', label: 'Gourmands', yes: true, when: { cue: 'gourmands' } }, { img: 'img/notes/cupcake.jpg', label: "A kid's birthday cake", yes: false, when: { cue: 'birthday' } }],
    lines: [big('Her taste', 'Her', HL.gold, 150), big('Sweet, but elegant.', 'Sweet', HL.twist, 130)],
  }),
  // beat: fav
  reelBeat('fav', script.fav, {
    shots: [{ src: C('stk-bianco-latte'), when: { at: 0 }, credit: H }, { src: `img/cut/${BIANCO_LATTE}.png`, when: { cue: 'Bianco', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.82, 0.88] }],
    lines: [big('Could not live without', 'could', HL.twist, 110), big('Bianco Latte', 'Bianco', HL.gold, 160)],
    sfx: [{ src: 'shimmer', when: { cue: 'Bianco' }, volume: 0.25 }],
  }),
  // beat: moments
  reelBeat('moments', script.moments, {
    shots: [{ src: I('stk-selena-interview.jpg'), when: { at: 0 }, zoom: [1.0, 1.06], credit: H }, { src: C('stk-selena-talk'), when: { cue: 'Rare', offset: -2 }, credit: H },
      { src: I('stk-award-scentxplore.jpg'), when: { cue: 'named', offset: -6 }, contain: true, zoom: [1.0, 1.04], credit: H }],
    lines: [lead('she interviewed', 'interviewed', 'Selena Gomez', 'Selena', HL.rose, 140), big('Digital Voice of the Year', 'Digital', HL.gold, 110)],
    dust: { cue: 'Digital' },
    sfx: [{ src: 'card-swipe', when: { cue: 'Selena' }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'Digital' }, volume: 0.22 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: BIANCO_LATTE, screen: 'screens/stk-bl-like.jpg', scrollTo: 1500, smells: { cue: 'smells' },
    lines: [big('Bianco Latte', 'Bianco', HL.gold, 160), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Bianco Latte. All day, every day.', clip: C('stk-count-10'), credit: H,
    lines: [big('Longest-lasting…', 'longest', HL.gold, 140), big('…in your entire collection?', 'entire', HL.twist, 110)] }),
]
