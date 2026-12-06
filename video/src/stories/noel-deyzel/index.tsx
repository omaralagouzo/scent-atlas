// "Behind the Nose, Episode 3: Noel Deyzel" (owner's pick, 2026-12-06). Voice first (script.ts, facts and sources there);
// beats from the shared kit (../nose/kit.tsx, the Flan layout). Opens cold on his own catchphrase: "If you're new to
// smelling good…", and his own "Decision is my decision" lands his favourite.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, profileBeat, reelBeat, seriesBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/noel-deyzel/${f}.mp4`
const I = (f: string) => `img/noel-deyzel/${f}`
const H = '@noeldeyzel_fragrance'
const DECISION = 103892
const FAHRENHEIT = 228

export const beats: Beat[] = [
  // beat: open (his own voice, no narration)
  montageBeat('open', { hits: [{ src: C('nd-new-to-smelling-good-1'), len: 43, word: "IF YOU'RE NEW…" }, { src: C('nd-new-to-smelling-good-2'), len: 37, word: '…TO SMELLING GOOD' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('nd-boa'), when: { at: 0 }, credit: H }, { src: I('nd-tiktok-main-stats.png'), when: { cue: 'eight', offset: -4 }, contain: true, fill: '#fff', zoom: [1.0, 1.04], credit: '@noeldeyzel_bodybuilder' },
      { src: C('nd-legday'), when: { cue: 'leg', offset: -6 }, credit: H }],
    lines: [big('Noel Deyzel', 'Noel', HL.twist, 160), big('8M followers', 'eight', HL.num, 170), big('Leg day.', 'leg', HL.gold, 170)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Noel' }, volume: 0.3 }, { src: 'counter-run', when: { cue: 'eight' }, volume: 0.25, dur: 18 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 3, name: { cue: 'Noel' }, clip: C('nd-top5'), credit: H }),
  // beat: turn
  reelBeat('turn', script.turn, {
    shots: [{ src: C('nd-welcome'), when: { at: 0 }, credit: H }, { src: C('nd-welcome-flan'), when: { cue: 'inspired', offset: -6 }, credit: H }],
    pills: [{ text: 'June 2025 · a page just for fragrance', when: { cue: 'June' } }],
    lines: [lead('June 2025:', 'June', 'a second page', 'second', HL.blue, 150), lead('inspired by', 'inspired', 'Fragrance Flan', 'Flan', HL.gold, 140)],
    sfx: [{ src: 'card-swipe', when: { cue: 'inspired', offset: -6 }, volume: 0.25 }],
  }),
  // beat: seven
  reelBeat('seven', script.seven, {
    shots: [{ src: C('nd-50k'), when: { at: 0 }, credit: H }, { src: I('nd-tt-50k-frame.jpg'), when: { cue: 'Fifty', offset: -2 }, zoom: [1.0, 1.1], focus: ['50% 70%', '50% 70%'], credit: H }],
    lines: [big('7 hours later', 'Seven', HL.num, 150), big('50K followers', 'Fifty', HL.twist, 170)],
    dust: { cue: 'Fifty' },
    sfx: [{ src: 'counter-run', when: { cue: 'Fifty' }, volume: 0.25, dur: 20 }],
  }),
  // beat: origin
  reelBeat('origin', script.origin, {
    shots: [{ src: C('nd-origin-fahrenheit'), when: { at: 0 }, credit: H }, { src: `img/cut/${FAHRENHEIT}.png`, when: { cue: 'Dior', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.82, 0.88] },
      { src: C('nd-origin-fahrenheit'), when: { cue: 'water', offset: -4 }, credit: H }],
    lines: [lead('his first:', 'first', 'Dior Fahrenheit', 'Dior', HL.amber, 140), big('Topped up with water.', 'water', HL.blue, 120)],
    sfx: [{ src: 'glass-set-down', when: { cue: 'Dior' }, volume: 0.3 }],
  }),
  // beat: gym
  reelBeat('gym', script.gym, {
    shots: [{ src: I('nd-tt-gym-test-frame.jpg'), when: { at: 0 }, zoom: [1.0, 1.08], credit: H }, { src: C('nd-gym-ysl'), when: { cue: 'train', offset: -4 }, credit: H },
      { src: C('nd-gym-sniff'), when: { cue: 'sniff', offset: -2 }, credit: H }, { src: C('nd-legday'), when: { cue: 'Leg', offset: -4 }, credit: H }],
    lines: [big('Spray. Train. Sniff.', 'spray', HL.gold, 130), big('"The ultimate stress test"', 'ultimate', HL.twist, 100)],
    sfx: [{ src: 'perfume-spray', when: { cue: 'spray' }, volume: 0.25 }],
  }),
  // beat: outlands
  reelBeat('outlands', script.outlands, {
    shots: [{ src: C('nd-outlands-bottle'), when: { at: 0 }, credit: H }, { src: C('nd-outlands-spray'), when: { cue: 'Flan', offset: -6 }, credit: H },
      { src: C('nd-outlands-crowd'), when: { cue: 'thousand', offset: -8 }, credit: H }, { src: C('nd-outlands-after'), when: { cue: 'hundred', offset: -4 }, credit: H }],
    pills: [{ text: '1,000+ people', when: { cue: 'thousand' } }],
    lines: [big('Amouage Outlands', 'Amouage', HL.gold, 140), big('~100 compliments', 'hundred', HL.twist, 150)],
    sfx: [{ src: 'pop', when: { cue: 'hundred' }, volume: 0.3 }],
  }),
  // beat: decision
  reelBeat('decision', script.decision, {
    shots: [{ src: C('nd-decision-fav'), when: { at: 0 }, credit: H }, { src: I('nd-decision-bottle.jpg'), when: { cue: 'Decision', offset: -4 }, zoom: [1.0, 1.08] },
      { src: C('nd-decision-spray'), when: { cue: 'signature', offset: -4 }, credit: H }],
    lines: [big('All-time favourite', 'favourite', HL.twist, 130), big('Amouage Decision', 'Decision', HL.gold, 140)],
    sfx: [{ src: 'shimmer', when: { cue: 'Decision' }, volume: 0.25 }],
  }),
  // beat: mydecision (his own voice)
  montageBeat('mydecision', { hits: [{ src: C('nd-my-decision'), len: 96, word: 'DECISION IS MY DECISION.' }], word: '', credit: H }),
  // beat: today
  profileBeat(script.today, {
    cards: [{ src: I('nd-tiktok-stats.png'), when: { at: 0 }, top: 880, srcW: 800, rings: [{ x: 222, y: 66, w: 200, h: 54, when: { cue: 'two' } }, { x: 438, y: 66, w: 172, h: 54, when: { cue: 'forty' } }] }],
    lines: [big('2.1M followers', 'two', HL.num, 150), big('47M likes', 'forty', HL.twist, 170)],
    sfx: [{ src: 'counter-run', when: { cue: 'two' }, volume: 0.25, dur: 22 }, { src: 'pop', when: { cue: 'forty' }, volume: 0.3 }],
  }),
  // beat: now
  reelBeat('now', script.now, {
    shots: [{ src: C('nd-riiffs-lunar'), when: { at: 0 }, credit: H }, { src: I('nd-tt-lunar-pulse-frame.jpg'), when: { cue: 'York', offset: -4 }, zoom: [1.0, 1.08], credit: H },
      { src: C('nd-top5'), when: { cue: 'working', offset: -4 }, credit: H }],
    lines: [lead('Riiffs launch:', 'Riiffs', 'hosting New York', 'York', HL.blue, 130), big('His own fragrance?', 'working', HL.twist, 140)],
    sfx: [{ src: 'sparkle-chime', when: { cue: 'working' }, volume: 0.22 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: DECISION, screen: 'screens/nd-de-like.jpg', scrollTo: 1500, smells: { cue: 'smells' },
    lines: [big('Amouage Decision', 'Decision', HL.gold, 140), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Outlands. Every leg day.', clip: C('nd-gym-sniff'), credit: H,
    lines: [big('Your cologne…', 'cologne', HL.gold, 150), big('…on leg day?', 'leg', HL.twist, 160)] }),
]
