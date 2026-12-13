// "Behind the Nose, Episode 6: Jaysmellys", v3 (2026-12-13, owner's notes: the person, not his numbers). Voice first
// (script.ts, facts and sources there); beats from the shared kit (../nose/kit.tsx, the Flan layout): his clips in a
// safe-zone card, emphasis-only captions, the comment ask last. Opens cold on his own voice ("This is literally rizz in a
// bottle"), then who he is (32, London, bored of his nine to five, in his own Q&A voice), his first loves and houses,
// taste, signature, favourite; how he rose comes late and short; his number one; the app. No view, like or follower counts.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/jaysmellys/${f}.mp4`
const I = (f: string) => `img/jaysmellys/${f}`
const H = '@jaysmellys'
const LOST_IN_PARIS = 97481
const LOW: [string, string] = ['50% 56%', '50% 58%'] // the fan's question card on his Q&A
const TOP: [string, string] = ['50% 2%', '50% 4%'] // the house logos he puts above his head

export const beats: Beat[] = [
  // beat: open (his own voice, no narration)
  montageBeat('open', { hits: [{ src: C('js-rizz'), len: 48, word: 'RIZZ IN A BOTTLE' }], word: '', credit: H }),
  // beat: hook (who he is, no counts)
  reelBeat('hook', script.hook, {
    shots: [{ src: C('js-swy-parfum'), when: { at: 0 }, credit: H }, { src: C('js-qa-houses'), when: { cue: 'thirty', offset: -4 }, focus: ['50% 40%', '50% 42%'], credit: H },
      { src: C('js-first-azzaro'), when: { cue: 'filming', offset: -6 }, credit: H }],
    pills: [{ text: '32 · London', when: { cue: 'based' } }],
    lines: [big('Jaysmellys', 'Jaysmellys', HL.twist, 160), lead('bored of his', 'bored', '9 to 5', 'nine', HL.num, 170)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Jaysmellys' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'filming', offset: -6 }, volume: 0.25 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 6, name: { cue: 'Jaysmellys' }, clip: C('js-top10-intro'), credit: H }),
  // beat: why (his own voice, from his Q&A: "What made you start TikTok?")
  montageBeat('why', { hits: [{ src: C('js-qa-purpose'), len: 34, word: '"JUST NEEDED PURPOSE."', focus: '50% 40%' }, { src: C('js-qa-bored'), len: 104, word: '"BORED IN LIFE."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: first (his first loves and his three houses, from the same Q&A)
  reelBeat('first', script.first, {
    shots: [{ src: C('js-qa-first'), when: { at: 0 }, focus: LOW, credit: H }, { src: C('js-qa-coolwater'), when: { cue: 'Cool', offset: -6 }, focus: ['50% 30%', '50% 32%'], credit: H },
      { src: C('js-qa-eros'), when: { cue: 'Versace', offset: -6 }, focus: ['50% 30%', '50% 32%'], credit: H }, { src: C('js-qa-houses'), when: { cue: 'favourite', offset: -4 }, focus: TOP, credit: H }],
    lines: [big('Cool Water', 'Cool', HL.blue, 160), big('Versace Eros', 'Versace', HL.gold, 160), lead('his houses:', 'favourite', 'Roja · Goldfield & Banks · Initio', 'Roja', HL.gold, 100)],
    sfx: [{ src: 'pop', when: { cue: 'Cool' }, volume: 0.3 }, { src: 'pop', when: { cue: 'Versace' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'favourite', offset: -4 }, volume: 0.25 }],
  }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/clean-notes.jpg', label: 'Clean & fresh', yes: true, when: { cue: 'Clean' } }, { img: 'img/notes/vanilla.jpg', label: 'Vanillas & gourmands', yes: true, when: { cue: 'vanillas' } },
      { img: 'img/notes/mango.jpg', label: 'Mango', yes: false, when: { cue: 'Mango' } }, { img: 'img/notes/caramel.jpg', label: 'Syrupy sweet', yes: false, when: { cue: 'syrupy' } }],
    lines: [big('His taste', 'His', HL.gold, 150), big('Not for him.', 'Not', HL.twist, 150)],
  }),
  // beat: signature (his day-to-day)
  reelBeat('signature', script.signature, {
    shots: [{ src: C('js-apple-brandy'), when: { at: 0 }, credit: H }, { src: I('js-tt-apple-brandy-frame.jpg'), when: { cue: 'Apple', offset: -4 }, zoom: [1.0, 1.08], credit: H }],
    lines: [lead('day to day:', 'day', 'Apple Brandy', 'Apple', HL.gold, 150)],
    sfx: [{ src: 'shimmer', when: { cue: 'Apple' }, volume: 0.25 }],
  }),
  // beat: clive
  reelBeat('clive', script.clive, {
    shots: [{ src: C('js-blonde-amber-unbox'), when: { at: 0 }, credit: H }, { src: I('js-blonde-amber-bottle.png'), when: { cue: 'Blonde', offset: -4 }, zoom: [1.1, 1.2] },
      { src: C('js-blonde-amber-ours'), when: { cue: 'never', offset: -8 }, credit: H }],
    pills: [{ text: 'his favourite: Blonde Amber', when: { cue: 'Blonde' } }],
    lines: [big('Clive Christian', 'Clive', HL.gold, 150), big('"Never in a million years."', 'never', HL.twist, 110)],
    sfx: [{ src: 'card-swipe', when: { cue: 'Clive' }, volume: 0.3 }, { src: 'sparkle-chime', when: { cue: 'never' }, volume: 0.22 }],
  }),
  // beat: turn (the video that changed everything; no view count)
  reelBeat('turn', script.turn, {
    shots: [{ src: C('js-turn'), when: { at: 0 }, credit: H }, { src: I('js-yt-everyday-favourites.jpg'), when: { cue: 'cheap', offset: -4 }, contain: true, zoom: [1.0, 1.04], credit: H, platform: 'YouTube' }],
    lines: [lead('July 2024:', 'July', "Women's perfumes men love", 'women', HL.rose, 110)],
    sfx: [{ src: 'card-swipe', when: { cue: 'women', offset: -4 }, volume: 0.25 }],
  }),
  // beat: collection
  reelBeat('collection', script.collection, {
    shots: [{ src: C('js-holiday'), when: { at: 0 }, credit: H }, { src: C('js-collection'), when: { cue: 'Today', offset: -6 }, credit: H },
      { src: I('js-tt-collection-frame.jpg'), when: { cue: 'fifty', offset: -10 }, zoom: [1.0, 1.1], credit: H }],
    lines: [lead('July 2024:', 'That', '~40 bottles', 'forty', HL.num, 150), big('Today? 550.', 'Today', HL.twist, 170)],
    dust: { cue: 'fifty' },
    sfx: [{ src: 'counter-run', when: { cue: 'Five' }, volume: 0.25, dur: 20 }],
  }),
  // beat: inbottle
  reelBeat('inbottle', script.inbottle, {
    shots: [{ src: C('js-ingenious-ginger'), when: { at: 0 }, credit: H }, { src: C('js-musk-therapy'), when: { cue: 'rizz', offset: -2 }, credit: H },
      { src: C('js-apple-brandy'), when: { cue: 'everything', offset: -2 }, credit: H }],
    lines: [big('…in a bottle.', 'bottle', HL.twist, 170)],
    sfx: [{ src: 'pop', when: { cue: 'bottle' }, volume: 0.3 }],
  }),
  // beat: paris
  reelBeat('paris', script.paris, {
    shots: [{ src: C('js-collection'), when: { at: 0 }, credit: H }, { src: I('js-lost-in-paris-bottle.jpg'), when: { cue: 'Roja', offset: -4 }, zoom: [1.0, 1.08] },
      { src: C('js-lost-in-paris'), when: { cue: 'traded', offset: -4 }, credit: H }, { src: I('js-lost-in-paris-travel.jpg'), when: { cue: 'ten', offset: -4 }, zoom: [1.0, 1.08] }],
    lines: [lead('his #1 of 550:', 'number', 'Roja Lost in Paris', 'Roja', HL.gold, 120), lead('a whole bottle, for', 'whole', '10 ml.', 'ten', HL.twist, 170)],
    sfx: [{ src: 'shimmer', when: { cue: 'Roja' }, volume: 0.25 }, { src: 'stamp-thud', when: { cue: 'ten' }, volume: 0.3 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: LOST_IN_PARIS, screen: 'screens/js-lp-like.jpg', scrollTo: 1500, smells: { cue: 'smells' }, pill: { text: '£995 · 100 ml', when: { cue: 'thousand' } },
    lines: [big('~£1,000', 'thousand', HL.twist, 170), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Apple Brandy: confidence in a bottle.', clip: C('js-apple-brandy'), credit: H,
    lines: [big('Your signature…', 'signature', HL.gold, 150), big('in a bottle?', 'bottle', HL.twist, 160)] }),
]
