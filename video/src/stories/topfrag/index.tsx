// "Behind the Nose, Episode 4: Top Frag" (owner's pick, 2026-12-06; v2 2026-12-09: the guys first, their names, their
// taste early, Secretions Magnifique and the Red Door running joke, fewer stats). Voice first (script.ts, facts and sources there);
// beats from the shared kit (../nose/kit.tsx, the Flan layout). Opens cold on their own shout: "Frag off. Go."
// Their favourite inspired scent carries a myth name on its label and in their caption: never shown (rule 2), so that
// beat shows the original it is inspired by.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, shelfBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/topfrag/${f}.mp4`
const I = (f: string) => `img/topfrag/${f}`
const H = '@topfrag.official'
const IMAGINATION = 67370
const ANIMALIQUE = 85157
const SAUVAGE = 31861
const BABYCAT = 73149
const SECRETIONS = 4523
const RED_DOOR = 86
// their Q&A clips carry the fan's question as a comment card low in the frame: keep it in the card's crop
const LOW: [string, string] = ['50% 42%', '50% 46%']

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
  // beat: series (the phone plays their own Q&A, where they caption their names)
  seriesBeat(script.series, { episode: 4, name: { cue: 'Saood' }, clip: C('tf-qa-names'), credit: H }),
  // beat: who
  reelBeat('who', script.who, {
    shots: [{ src: C('tf-qa-names'), when: { at: 0 }, focus: ['50% 20%', '50% 24%'], credit: H }, { src: C('tf-bestlv'), when: { cue: 'shelf', offset: -6 }, credit: H },
      { src: C('tf-qa-collection'), when: { cue: 'keep', offset: -6 }, focus: LOW, credit: H }],
    pills: [{ text: 'Saood (cap) · Emaad', when: { at: 6 }, top: 1410 }],
    lines: [big('Since high school', 'high', HL.gold, 140), big('Keep it or sell it', 'keep', HL.twist, 130)],
    sfx: [{ src: 'card-swipe', when: { cue: 'keep', offset: -6 }, volume: 0.25 }],
  }),
  // beat: first (their first loves, from the Q&A)
  shelfBeat('first', script.first, {
    bottles: [{ id: SAUVAGE, when: { cue: 'Sauvage' }, label: 'Emaad · Dior Sauvage' }, { id: BABYCAT, when: { cue: 'Babycat' }, label: 'Saood · YSL Babycat' }],
    lines: [big('First love', 'started', HL.gold, 150), big('Still top three', 'top', HL.twist, 140)],
  }),
  // beat: life (the series' recurring set piece: their bottles on the floor)
  shelfBeat('life', script.life, {
    bottles: [{ id: IMAGINATION, when: { at: 0 }, label: 'LV Imagination' }, { id: ANIMALIQUE, when: { cue: 'Animalique' }, label: 'Byredo Animalique', pill: "Emaad's #1 of all time" }],
    lines: [big('For life?', 'life', HL.gold, 160), big('Both: Imagination', 'Imagination', HL.blue, 130)],
  }),
  // beat: hate (the perfume they can't stand, and the fan who asks every day)
  reelBeat('hate', script.hate, {
    shots: [{ src: C('tf-secretions-face'), when: { at: 0 }, credit: H }, { src: `img/cut/${SECRETIONS}.png`, when: { cue: 'Secretions', offset: -2 }, contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] },
      { src: C('tf-qa-secretions'), when: { cue: 'fan', offset: -4 }, focus: LOW, credit: H }],
    lines: [big("Can't stand it", 'stand', HL.twist, 140), lead('every day:', 'every', '100 ml?', 'hundred', HL.num, 170)],
    sfx: [{ src: 'card-swipe', when: { cue: 'Secretions', offset: -2 }, volume: 0.25 }, { src: 'pop', when: { cue: 'hundred' }, volume: 0.3 }],
  }),
  // beat: reddoor (the running joke)
  reelBeat('reddoor', script.reddoor, {
    shots: [{ src: `img/cut/${RED_DOOR}.png`, when: { at: 0 }, contain: true, fill: '#f4efe8', zoom: [0.78, 0.86] }, { src: C('tf-qa-hate'), when: { cue: 'Fans', offset: -4 }, focus: LOW, credit: H },
      { src: C('tf-qa-reddoor'), when: { cue: 'beg', offset: -4 }, focus: LOW, credit: H }],
    lines: [big('Red Door', 'Red', HL.rose, 170), big('Day 1,000', 'thousand', HL.num, 170)],
    stamp: { text: 'DAY 2', when: { cue: 'review', offset: 4 }, top: 1150 },
    sfx: [{ src: 'stamp-thud', when: { cue: 'review', offset: 4 }, volume: 0.3 }],
  }),
  // beat: leak (the sketch with @fragrancekyle, filmed on their account)
  reelBeat('leak', script.leak, {
    shots: [{ src: C('tf-kyle-secret'), when: { at: 0 }, credit: H }, { src: C('tf-kyle-call'), when: { cue: 'called', offset: -6 }, credit: H },
      { src: C('tf-kyle-reveal'), when: { cue: 'open', offset: 2 }, credit: H }],
    lines: [big('Best-kept secret', 'secret', HL.gold, 130), big('Do not open it.', 'open', HL.twist, 140)],
    sfx: [{ src: 'card-swipe', when: { cue: 'called', offset: -6 }, volume: 0.25 }],
  }),
  // beat: turn (the game that made them)
  reelBeat('turn', script.turn, {
    shots: [{ src: C('tf-fragoff-2'), when: { at: 0 }, credit: H }, { src: C('tf-fragoff-win'), when: { cue: 'Nine', offset: -6 }, credit: H }],
    pills: [{ text: '9 of their 10 biggest videos', when: { cue: 'Nine' } }],
    lines: [big('Frag Off', 'Frag', HL.gold, 170)],
    sfx: [{ src: 'pop', when: { cue: 'Nine' }, volume: 0.3 }],
  }),
  // beat: montage (their own battle cries)
  montageBeat('montage', { hits: [{ src: C('tf-say-fragwars'), len: 36, word: 'FRAG WARS.' }, { src: C('tf-say-lockedin'), len: 30, word: 'LOCKED IN.' },
    { src: C('tf-say-layerup'), len: 34, word: 'LAYER UP.' }], word: '', credit: H }),
  // beat: rayhaan
  reelBeat('rayhaan', script.rayhaan, {
    shots: [{ src: I('tf-tt-rayhaan-fragoff-frame.jpg'), when: { at: 0 }, zoom: [1.0, 1.08], credit: H }, { src: C('tf-rayhaan'), when: { cue: 'naming', offset: -6 }, credit: H },
      { src: C('tf-100k'), when: { cue: 'fifty', offset: -4 }, credit: H }],
    lines: [lead('vs the owner of', 'owner', 'Rayhaan', 'Rayhaan', HL.gold, 160), big('50 bottles', 'fifty', HL.twist, 170)],
    stamp: { text: '5–4', when: { cue: 'four', offset: 2 }, top: 1120 },
    dust: { cue: 'followers' },
    sfx: [{ src: 'stamp-thud', when: { cue: 'four', offset: 2 }, volume: 0.35 }, { src: 'sparkle-chime', when: { cue: 'followers' }, volume: 0.22 }],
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
