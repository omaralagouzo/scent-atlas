// "Behind the Nose, Episode 4: Top Frag" (owner's pick, 2026-12-06). Voice first (script.ts, facts and sources there);
// beats from the shared kit (../nose/kit.tsx, the Flan layout). Opens cold on their own shout: "Frag off. Go."
// Their favourite inspired scent carries a myth name on its label and in their caption: never shown (rule 2), so that
// beat shows the original it is inspired by.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, profileBeat, reelBeat, seriesBeat, shelfBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/topfrag/${f}.mp4`
const I = (f: string) => `img/topfrag/${f}`
const H = '@topfrag.official'
const IMAGINATION = 67370
const ANIMALIQUE = 85157
const CALIFORNIA_DREAM = 60388

export const beats: Beat[] = [
  // beat: open (their own voice, no narration)
  montageBeat('open', { hits: [{ src: C('tf-say-fragoff'), len: 56, word: 'FRAG OFF. GO.' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('tf-fragoff-1'), when: { at: 0 }, credit: H }, { src: C('tf-fragoff-3'), when: { cue: 'first', offset: -4 }, credit: H },
      { src: C('tf-say-fragoff'), when: { cue: 'That', offset: -4 }, credit: H }],
    lines: [big('One sniff.', 'one', HL.gold, 170), big('Top Frag', 'That', HL.twist, 170)],
    sfx: [{ src: 'impact-deep', when: { cue: 'That' }, volume: 0.3 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 4, name: { cue: 'Top' }, clip: C('tf-top10-intro'), credit: H }),
  // beat: start
  reelBeat('start', script.start, {
    shots: [{ src: C('tf-first-video'), when: { at: 0 }, credit: H }, { src: C('tf-blind-unboxing'), when: { cue: 'blindfolds', offset: -4 }, credit: H },
      { src: C('tf-bestlv'), when: { cue: 'bottles', offset: -8 }, credit: H }],
    pills: [{ text: 'Oct 2025 · their first videos', when: { cue: 'October' } }],
    lines: [big('Oct 2025', 'October', HL.num, 160), big('Blindfolds on.', 'blindfolds', HL.blue, 150)],
    sfx: [{ src: 'card-swipe', when: { cue: 'blindfolds', offset: -4 }, volume: 0.25 }],
  }),
  // beat: turn
  reelBeat('turn', script.turn, {
    shots: [{ src: C('tf-fragoff-2'), when: { at: 0 }, credit: H }, { src: C('tf-fragoff-win'), when: { cue: 'Nearly', offset: -6 }, credit: H }],
    pills: [{ text: 'Day two · 18 Oct 2025', when: { cue: 'next' } }],
    lines: [big('Frag Off', 'Frag', HL.gold, 170), big('~10x the views', 'almost', HL.twist, 150)],
    stamp: { text: '98.6K', when: { cue: 'hundred', offset: 6 }, top: 1250 },
    sfx: [{ src: 'stamp-thud', when: { cue: 'hundred', offset: 6 }, volume: 0.35 }],
  }),
  // beat: montage (their own battle cries)
  montageBeat('montage', { hits: [{ src: C('tf-say-fragwars'), len: 36, word: 'FRAG WARS.' }, { src: C('tf-say-lockedin'), len: 30, word: 'LOCKED IN.' },
    { src: C('tf-say-layerup'), len: 34, word: 'LAYER UP.' }], word: '', credit: H }),
  // beat: formats
  reelBeat('formats', script.formats, {
    shots: [{ src: I('tf-yt-15-beginner.jpg'), when: { at: 0 }, contain: true, zoom: [1.0, 1.04], credit: H, platform: 'YouTube' },
      { src: C('tf-fragoff-1'), when: { cue: 'king', offset: -6 }, credit: H }, { src: C('tf-fragoff-3'), when: { cue: 'one', offset: -6 }, credit: H }],
    pills: [{ text: '9 of their 10 biggest videos', when: { cue: 'nine' } }],
    lines: [big('Frag Off: king', 'king', HL.gold, 160), big('1.8M views', 'one', HL.num, 170)],
    sfx: [{ src: 'counter-run', when: { cue: 'one' }, volume: 0.25, dur: 20 }],
  }),
  // beat: rayhaan
  reelBeat('rayhaan', script.rayhaan, {
    shots: [{ src: I('tf-tt-rayhaan-fragoff-frame.jpg'), when: { at: 0 }, zoom: [1.0, 1.08], credit: H }, { src: C('tf-rayhaan'), when: { cue: 'perfumes', offset: -8 }, credit: H },
      { src: 'img/cut/138575.png', when: { cue: 'stakes', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.8, 0.86] }],
    lines: [lead('vs the owner of', 'owner', 'Rayhaan', 'Rayhaan', HL.gold, 160), big('50 bottles', 'fifty', HL.twist, 170)],
    sfx: [{ src: 'card-swipe', when: { cue: 'owner' }, volume: 0.25 }, { src: 'pop', when: { cue: 'fifty' }, volume: 0.3 }],
  }),
  // beat: won
  reelBeat('won', script.won, {
    shots: [{ src: C('tf-rayhaan'), when: { at: 0 }, credit: H }, { src: C('tf-100k'), when: { cue: 'won', offset: -4 }, credit: H },
      { src: I('tf-tt-100k-frame.jpg'), when: { cue: 'giveaway', offset: -10 }, focus: ['50% 80%', '50% 80%'], zoom: [1.0, 1.06], credit: H }],
    lines: [big('They won.', 'won', HL.twist, 170), big('100K giveaway', 'giveaway', HL.gold, 150)],
    stamp: { text: '5–4', when: { cue: 'four', offset: 4 }, top: 1120 },
    dust: { cue: 'giveaway' },
    sfx: [{ src: 'stamp-thud', when: { cue: 'four', offset: 4 }, volume: 0.35 }, { src: 'sparkle-chime', when: { cue: 'giveaway' }, volume: 0.22 }],
  }),
  // beat: today
  profileBeat(script.today, {
    cards: [{ src: I('tf-tiktok-stats.png'), when: { at: 0 }, top: 820, srcW: 800, rings: [{ x: 200, y: 66, w: 228, h: 52, when: { cue: 'hundred' } }, { x: 440, y: 66, w: 132, h: 52, when: { cue: 'four' } }] }],
    lines: [big('111K followers', 'hundred', HL.num, 150), big('4M likes', 'four', HL.twist, 170)],
    sfx: [{ src: 'counter-run', when: { cue: 'hundred' }, volume: 0.25, dur: 22 }, { src: 'pop', when: { cue: 'four' }, volume: 0.3 }],
  }),
  // beat: taste (the series' recurring set piece: their bottles on the floor)
  shelfBeat('taste', script.taste, {
    bottles: [{ id: IMAGINATION, when: { at: 0 }, label: 'LV Imagination' }, { id: ANIMALIQUE, when: { cue: 'Animalique' }, label: 'Byredo Animalique' }],
    lines: [big('Their #1s', 'number', HL.gold, 150), big('"The best scent I\'ve ever tried"', 'best', HL.twist, 100)],
  }),
  // beat: dupe
  shelfBeat('dupe', script.dupe, {
    bottles: [{ id: CALIFORNIA_DREAM, when: { at: 0 }, label: 'LV California Dream', pill: 'also in their top 10' }],
    lines: [big('Inspired scents? Yes.', 'inspired', HL.green, 120), lead("Velixir's take on", 'Velixir', 'California Dream', 'California', HL.rose, 130)],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: IMAGINATION, screen: 'screens/tf-im-like.jpg', scrollTo: 1500, smells: { cue: 'smells' },
    lines: [big('LV Imagination', 'Imagination', HL.blue, 150), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Imagination. One sniff.', clip: C('tf-top10-imagination'), credit: H,
    lines: [big('One sniff…', 'one', HL.gold, 150), big('Name it?', 'name', HL.twist, 160)] }),
]
