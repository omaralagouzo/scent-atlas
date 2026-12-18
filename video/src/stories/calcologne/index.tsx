// "Behind the Nose, Episode 9: Cal Cologne" (2026-12-18). Voice first (script.ts, facts and sources there); beats from
// the shared kit (../nose/kit.tsx): his clips in a safe-zone card, emphasis-only captions, his own voice on the montages,
// the comment ask last. Person first: the Halfeti obsession (soap, lotion, body wash), Zimbabwe to Arizona, his first
// signature, his favourite and taste, the perfume he can't stand, trading, the yacht that put his name on a bottle, his
// own Thriller; the app. No view, like or follower counts, no age.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, shelfBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/calcologne/${f}.mp4`
const H = '@calcologne'
const HALFETI = 31396
const THALLIUM = 19776
const TIGER = 112886
const THRILLER = 123585
const cut = (id: number) => `img/cut/${id}.png`
const BOTTLE = { contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] as [number, number] }

export const beats: Beat[] = [
  // beat: open (his own voice: his catchphrase)
  montageBeat('open', { hits: [{ src: C('cal-sens-1'), len: 26, word: 'SENSATIONAL' }, { src: C('cal-sens-2'), len: 24, word: 'SENSATIONAL' }], word: '', credit: H }),
  // beat: hook (the retellable thing about him)
  reelBeat('hook', script.hook, {
    shots: [{ src: C('cal-halfeti-soaps'), when: { at: 0 }, credit: H }, { src: C('cal-toothpaste'), when: { cue: 'loved', offset: -6 }, credit: H },
      { src: C('cal-halfeti-soaps'), when: { cue: 'soap', offset: -6 }, credit: H }],
    lines: [big('Cal Cologne', 'Cal', HL.twist, 160), lead('one perfume, as', 'bought', 'soap · lotion · body wash', 'soap', HL.gold, 110)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Cal' }, volume: 0.3 }, { src: 'pop', when: { cue: 'soap' }, volume: 0.3 }, { src: 'pop', when: { cue: 'body' }, volume: 0.3 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 9, name: { cue: 'Cal', offset: 0 }, clip: C('cal-first-shelf'), credit: H }),
  // beat: from (his own voice)
  montageBeat('from', { hits: [{ src: C('cal-zimbabwe'), len: 48, word: '"ZIMBABWE."', focus: '50% 40%' }, { src: C('cal-weelad'), len: 42, word: '"SINCE I WAS A WEE LAD…"', focus: '50% 40%' }], word: '', credit: H }),
  // beat: roots
  reelBeat('roots', script.roots, {
    shots: [{ src: C('cal-cricket'), when: { at: 0 }, focus: ['50% 45%', '50% 47%'], credit: H }, { src: C('cal-weelad'), when: { cue: 'asking', offset: -6 }, focus: ['50% 40%', '50% 42%'], credit: H }],
    pills: [{ text: 'Zimbabwe → Phoenix, Arizona', when: { cue: 'Arizona' } }],
    lines: [big('Zimbabwe', 'Zimbabwe', HL.green, 160), big('a wee lad', 'wee', HL.gold, 150)],
    sfx: [{ src: 'whoosh-air', when: { cue: 'Arizona', offset: -4 }, volume: 0.25 }],
  }),
  // beat: school (his first signature)
  reelBeat('school', script.school, {
    shots: [{ src: C('cal-highschool'), when: { at: 0 }, credit: H }, { src: cut(THALLIUM), when: { cue: 'Thallium', offset: -4 }, ...BOTTLE }],
    pills: [{ text: 'every day, 2007 to 2012', when: { cue: 'every' } }],
    lines: [lead('high-school signature:', 'high', 'Thallium', 'Thallium', HL.blue, 160)],
    sfx: [{ src: 'shimmer', when: { cue: 'Thallium' }, volume: 0.25 }],
  }),
  // beat: halfeti (his favourite of all time)
  reelBeat('halfeti', script.halfeti, {
    shots: [{ src: C('cal-halfeti-fav'), when: { at: 0 }, credit: H }, { src: cut(HALFETI), when: { cue: 'Penhaligon', offset: -4 }, ...BOTTLE },
      { src: C('cal-first-shelf'), when: { cue: 'started', offset: -6 }, credit: H }],
    lines: [lead('favourite of all time:', 'favourite', 'Halfeti', 'Halfeti', HL.gold, 170), big('started everything', 'started', HL.twist, 130)],
    sfx: [{ src: 'shimmer', when: { cue: 'Halfeti' }, volume: 0.25 }],
  }),
  // beat: toothpaste (his own voice)
  montageBeat('toothpaste', { hits: [{ src: C('cal-toothpaste'), len: 86, word: '"HALFETI TOOTHPASTE."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/guaiac-wood.jpg', label: 'Woody', yes: true, when: { cue: 'Woody' } }, { img: 'img/notes/pepper.jpg', label: 'Spicy', yes: true, when: { cue: 'spicy' } },
      { img: 'img/notes/vanilla.jpg', label: 'Creamy vanilla', yes: true, when: { cue: 'creamy' } }, { img: 'img/notes/caramel.jpg', label: 'Plain sweet', yes: false, when: { cue: 'Plain' } }],
    lines: [big('His taste', 'His', HL.gold, 150), big('Not for him.', 'Not', HL.twist, 150)],
  }),
  // beat: prince (his own voice)
  montageBeat('prince', { hits: [{ src: C('cal-prince'), len: 84, word: '"THE PRINCE OF DUBAI."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: hate (his joke, not our verdict)
  reelBeat('hate', script.hate, {
    shots: [{ src: C('cal-tire'), when: { at: 0 }, credit: H }],
    lines: [lead('can\'t stand:', 'stand', 'Oud for Greatness', 'Oud', HL.num, 130), big('"like a tire"', 'tire', HL.twist, 150)],
    sfx: [{ src: 'stamp-thud', when: { cue: 'tire' }, volume: 0.3 }],
  }),
  // beat: trade
  reelBeat('trade', script.trade, {
    shots: [{ src: C('cal-trading'), when: { at: 0 }, credit: H }, { src: C('cal-first-shelf'), when: { cue: 'fifty', offset: -6 }, credit: H },
      { src: C('cal-500'), when: { cue: 'hundred', offset: -6 }, credit: H }],
    lines: [big('fantasy football trades', 'fantasy', HL.green, 110), lead('50 bottles →', 'fifty', '500', 'hundred', HL.num, 180)],
    dust: { cue: 'hundred' },
    sfx: [{ src: 'counter-run', when: { cue: 'five' }, volume: 0.25, dur: 18 }],
  }),
  // beat: yacht
  reelBeat('yacht', script.yacht, {
    shots: [{ src: C('cal-consulting'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: cut(TIGER), when: { cue: 'Halfeti', offset: -4 }, ...BOTTLE },
      { src: C('cal-33-samples'), when: { cue: 'Cal', offset: -6 }, credit: H }],
    pills: [{ text: 'Beauty World, Dubai', when: { cue: 'Dubai' } }],
    lines: [big('Dubai', 'Dubai', HL.gold, 170), big('"great, but it doesn\'t last"', 'great', HL.twist, 110)],
    sfx: [{ src: 'whoosh-air', when: { cue: 'Dubai', offset: -4 }, volume: 0.25 }],
  }),
  // beat: consulting (his own voice)
  montageBeat('consulting', { hits: [{ src: C('cal-consulting'), len: 50, word: '"AM I CONSULTING YOU?"', focus: '50% 40%' }, { src: C('cal-shooters'), len: 26, word: '"SHOOTERS SHOOT."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: tiger (his name on the bottle)
  shelfBeat('tiger', script.tiger, {
    bottles: [{ id: HALFETI, when: { at: 0 }, label: "Penhaligon's Halfeti" }, { id: TIGER, when: { cue: 'Rayhaan' }, label: 'Rayhaan Tiger · Cal Cologne Edition', pill: '+ rooibos tea' }],
    lines: [big('Cal Cologne Edition', 'Cal', HL.gold, 130), big('Calfeti', 'Calfeti', HL.twist, 170)],
  }),
  // beat: thriller (his own)
  reelBeat('thriller', script.thriller, {
    shots: [{ src: C('cal-thriller-name'), when: { at: 0 }, credit: H }, { src: C('cal-ysl6'), when: { cue: 'take', offset: -6 }, focus: ['50% 35%', '50% 37%'], credit: H },
      { src: C('cal-33-samples'), when: { cue: 'Six', offset: -6 }, credit: H }, { src: cut(THRILLER), when: { cue: 'thirty', offset: -4 }, ...BOTTLE }],
    lines: [lead('with Maison Asrar:', 'Maison', 'Thriller', 'Thriller', HL.twist, 170), lead('6 months ·', 'Six', '33 lab samples', 'thirty', HL.num, 130)],
    sfx: [{ src: 'card-swipe', when: { cue: 'take', offset: -6 }, volume: 0.25 }, { src: 'stamp-thud', when: { cue: 'thirty' }, volume: 0.3 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: HALFETI, screen: 'screens/tw-hal-like.jpg', scrollTo: 1637, smells: { cue: 'smells' },
    lines: [lead('his favourite in', 'favourite', 'Scent Atlas', 'Scent', HL.gold, 150), big('what smells closest?', 'smells', HL.twist, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Halfeti. Obviously.', clip: C('cal-toothpaste'), credit: H,
    lines: [big('Your "soap" perfume?', 'soap', HL.twist, 130)] }),
]
