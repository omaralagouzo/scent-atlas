// "Behind the Nose, Episode 11: TJ Talks Scents" (2026-12-18). Voice first (script.ts, facts and sources there); beats
// from the shared kit (../nose/kit.tsx): his clips in a safe-zone card, emphasis-only captions, his own voice on the
// montages, the comment ask last. Person first: his nose on a wall in Liberty London (the hook and the payoff); too shy to
// test in big stores, so samples; his first bottles and the gift that changed it; a faceless first TikTok; his taste; the
// one he can't stand; Angels' Share and the broken bottle; what he built; the app. No view, like or follower counts, no age.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/tjtalksscents/${f}.mp4`
const H = '@tjtalksscents'
const ANGELS_SHARE = 62615
const NOIR_EXTREME = 29675
const COSMIC_PEPPER = 81804
const cut = (id: number) => `img/cut/${id}.png`
const BOTTLE = { contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] as [number, number] }
const TOP: [string, string] = ['50% 35%', '50% 37%']

export const beats: Beat[] = [
  // beat: open (his own voice: his opener)
  montageBeat('open', { hits: [{ src: C('tj-yes-1'), len: 22, word: 'YES PEOPLE' }, { src: C('tj-yes-3'), len: 25, word: 'YES PEOPLE' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('tj-holy-grail'), when: { at: 0 }, focus: TOP, credit: H }, { src: C('tj-nose-wall'), when: { cue: 'nose', offset: -6 }, credit: H }],
    pills: [{ text: 'Liberty London', when: { cue: 'Liberty' } }],
    lines: [big('TJ Talks Scents', 'TJ', HL.twist, 150), lead('his nose:', 'nose', 'on a wall', 'wall', HL.gold, 170)],
    sfx: [{ src: 'impact-deep', when: { cue: 'TJ' }, volume: 0.3 }, { src: 'stamp-thud', when: { cue: 'Literally' }, volume: 0.3 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 11, name: { cue: 'TJ', offset: 0 }, clip: C('tj-holy-grail'), credit: H }),
  // beat: shy (how he started: samples)
  reelBeat('shy', script.shy, {
    shots: [{ src: C('tj-stores'), when: { at: 0 }, focus: ['50% 30%', '50% 32%'], credit: H }, { src: C('tj-vanilla'), when: { cue: 'samples', offset: -6 }, focus: TOP, credit: H }],
    lines: [big('too shy for big stores', 'shy', HL.rose, 120), big('samples, every week', 'samples', HL.gold, 130)],
    sfx: [{ src: 'card-swipe', when: { cue: 'samples', offset: -6 }, volume: 0.25 }],
  }),
  // beat: first (his first bottles and the gift)
  reelBeat('first', script.first, {
    shots: [{ src: C('tj-zara'), when: { at: 0 }, credit: H }, { src: C('tj-first-two'), when: { cue: 'Prada', offset: -6 }, credit: H },
      { src: C('tj-noir-bottle'), when: { cue: 'gift', offset: -4 }, credit: H }, { src: cut(NOIR_EXTREME), when: { cue: 'Noir', offset: -2 }, ...BOTTLE }],
    lines: [lead('on a budget:', 'budget', 'Zara', 'Zara', HL.num, 160), lead('then', 'Prada', "Prada · Bleu de Chanel", 'Prada', HL.blue, 120), lead('a gift:', 'gift', 'Tom Ford Noir Extreme', 'Noir', HL.gold, 110)],
    sfx: [{ src: 'pop', when: { cue: 'Prada' }, volume: 0.3 }, { src: 'shimmer', when: { cue: 'Noir' }, volume: 0.25 }],
  }),
  // beat: game (his own voice)
  montageBeat('game', { hits: [{ src: C('tj-noir-extreme'), len: 52, word: '"CHANGED THE GAME FOR ME."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: tiktok
  reelBeat('tiktok', script.tiktok, {
    shots: [{ src: C('tj-first-tiktok'), when: { at: 0 }, credit: H }, { src: C('tj-robot'), when: { cue: 'robot', offset: -6 }, focus: TOP, credit: H },
      { src: C('tj-yes-1'), when: { cue: 'posted', offset: -6 }, focus: TOP, credit: H }],
    pills: [{ text: '31 Oct 2022', when: { at: 4 } }],
    lines: [big('no face', 'face', HL.num, 160), big('every day of 2023', 'every', HL.gold, 130)],
    sfx: [{ src: 'card-swipe', when: { cue: 'robot', offset: -6 }, volume: 0.25 }],
  }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/vanilla.jpg', label: 'Vanilla', yes: true, when: { cue: 'Vanilla' } }, { img: 'img/notes/praline.jpg', label: 'Gourmands', yes: true, when: { cue: 'gourmands' } },
      { img: 'img/notes/pepper.jpg', label: 'Beast-mode projection', yes: false, when: { cue: 'Beast' } }],
    lines: [big('His taste', 'His', HL.gold, 150), big('Not for him.', 'Not', HL.twist, 150)],
  }),
  // beat: hate (his joke, not our verdict)
  reelBeat('hate', script.hate, {
    shots: [{ src: C('tj-yes-2'), when: { at: 0 }, focus: TOP, credit: H }, { src: cut(COSMIC_PEPPER), when: { cue: 'Cosmic', offset: -4 }, ...BOTTLE }],
    lines: [big("can't stand:", 'stand', HL.num, 150), big('Cosmic Pepper', 'Cosmic', HL.twist, 150)],
    sfx: [{ src: 'pop', when: { cue: 'Cosmic' }, volume: 0.3 }],
  }),
  montageBeat('cleaner', { hits: [{ src: C('tj-floor-cleaner'), len: 57, word: '"A BAD FLOOR CLEANER."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: angels (his number one)
  reelBeat('angels', script.angels, {
    shots: [{ src: C('tj-angels-x3'), when: { at: 0 }, focus: TOP, credit: H }, { src: cut(ANGELS_SHARE), when: { cue: 'Kilian', offset: -4 }, ...BOTTLE }],
    pills: [{ text: 'his #1 of all time', when: { cue: 'Kilian' }, tone: 'ember' }],
    lines: [lead('his #1:', 'number', "Angels' Share", 'Kilian', HL.amber, 160)],
    sfx: [{ src: 'shimmer', when: { cue: 'Kilian' }, volume: 0.25 }],
  }),
  // beat: no (his own voice: will anything beat it?)
  montageBeat('no', { hits: [{ src: C('tj-no'), len: 60, word: '"NO."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: paris (the broken bottle)
  reelBeat('paris', script.paris, {
    shots: [{ src: C('tj-eiffel'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('tj-broke'), when: { cue: 'broke', offset: -4 }, credit: H },
      { src: C('tj-slept'), when: { cue: 'slept', offset: -6 }, credit: H }],
    lines: [big('Paris', 'Paris', HL.rose, 170), big('it broke.', 'broke', HL.twist, 170)],
    sfx: [{ src: 'stamp-thud', when: { cue: 'broke' }, volume: 0.3 }],
  }),
  // beat: loves (his own voice)
  montageBeat('loves', { hits: [{ src: C('tj-loves-me'), len: 74, word: '"SHE STILL LOVES ME."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: grow
  reelBeat('grow', script.grow, {
    shots: [{ src: C('tj-pod'), when: { at: 0 }, focus: TOP, credit: H }, { src: C('tj-youtube'), when: { cue: 'YouTube', offset: -4 }, credit: H },
      { src: C('tj-event'), when: { cue: 'Harrods', offset: -6 }, focus: TOP, credit: H }, { src: C('tj-decants'), when: { cue: 'decants', offset: -4 }, focus: TOP, credit: H }],
    lines: [big('a podcast · YouTube', 'podcast', HL.blue, 120), big('Harrods', 'Harrods', HL.green, 160), big('decants', 'decants', HL.gold, 160)],
    sfx: [{ src: 'pop', when: { cue: 'YouTube' }, volume: 0.25 }, { src: 'pop', when: { cue: 'Harrods' }, volume: 0.25 }, { src: 'pop', when: { cue: 'decants' }, volume: 0.25 }],
  }),
  // beat: nose (the payoff)
  reelBeat('nose', script.nose, {
    shots: [{ src: C('tj-nose-scan'), when: { at: 0 }, focus: ['50% 45%', '50% 47%'], credit: H }, { src: C('tj-nose-wall'), when: { cue: 'wall', offset: -8 }, credit: H }],
    pills: [{ text: 'Liberty London', when: { cue: 'Liberty' } }],
    lines: [big('scanned his nose', 'scanned', HL.gold, 140), big('on the wall.', 'wall', HL.twist, 160)],
    dust: { cue: 'wall' },
    sfx: [{ src: 'sparkle-chime', when: { cue: 'wall' }, volume: 0.22 }],
  }),
  montageBeat('mad', { hits: [{ src: C('tj-nose-mad'), len: 44, word: '"IT\'S ACTUALLY MAD."' }], word: '', credit: H }),
  // beat: app
  appBeat(script.app, {
    bottle: ANGELS_SHARE, screen: 'screens/tw-as-like.jpg', scrollTo: 1600, smells: { cue: 'smells' },
    lines: [lead('his #1 in', 'number', 'Scent Atlas', 'Scent', HL.gold, 150), big('what smells closest?', 'smells', HL.twist, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: "Angels' Share. Obviously.", clip: C('tj-loves-me'), credit: H,
    lines: [big('Your "sleep next to it" bottle?', 'sleep', HL.twist, 110)] }),
]
