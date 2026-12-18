// "Behind the Nose, Episode 10: Neeb, from Aromatix" (2026-12-18). Voice first (script.ts, facts and sources there); beats
// from the shared kit (../nose/kit.tsx): his clips in a safe-zone card, emphasis-only captions, his own voice on the
// montages, the comment ask last. Person first: the hospital's cologne guy; D.C. and Yemen, perfume oils and bakhoor; the
// tripod and his first review; his vibe and his for-life bottles; "check this one out… or don't"; his own line; Dubai,
// Grasse and a heritage line; the app. No view, like or follower counts, no age. His line has its own video (../aromatix).
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, reelBeat, seriesBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/neeb/${f}.mp4`
const H = '@aromatix.neeb'
const PLATINE_BLANC = 106068
const WIDE: [number, number] = [1.6, 1.66] // his landscape story video, cropped to him
const W = (f: string) => ({ src: C(f), zoom: WIDE, focus: '50% 45%' })

export const beats: Beat[] = [
  // beat: open (his own voice)
  montageBeat('open', { hits: [{ ...W('nb-cologne-guy'), len: 48, word: '"THE COLOGNE GUY."' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('nb-they-are-me'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('nb-cologne-guy'), when: { cue: 'hospital', offset: -6 }, zoom: WIDE, credit: H },
      { src: C('nb-my-vibe'), when: { cue: 'cologne', offset: -6 }, credit: H }],
    lines: [big('Neeb · Aromatix', 'Neeb', HL.twist, 140), lead('hospital shifts:', 'hospital', 'the cologne guy', 'cologne', HL.gold, 140)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Neeb' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'cologne', offset: -6 }, volume: 0.25 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 10, name: { cue: 'Neeb', offset: 0 }, clip: C('nb-begun'), credit: H }),
  // beat: roots
  reelBeat('roots', script.roots, {
    shots: [{ src: C('nb-yemen'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('nb-bakhoor-burn'), when: { cue: 'perfume', offset: -6 }, credit: H },
      { src: C('nb-heritage'), when: { cue: 'bakhoor', offset: -4 }, zoom: WIDE, credit: H }],
    pills: [{ text: 'Washington, D.C. · Yemen', when: { cue: 'Yemen' } }],
    lines: [big('Washington, D.C.', 'Washington', HL.blue, 140), big('roots in Yemen', 'Yemen', HL.gold, 150), big('oils & bakhoor', 'oils', HL.amber, 150)],
    sfx: [{ src: 'card-swipe', when: { cue: 'perfume', offset: -6 }, volume: 0.25 }],
  }),
  // beat: proud (his own voice)
  montageBeat('proud', { hits: [{ src: C('nb-yemen'), len: 62, word: '"YEMEN."', focus: '50% 40%' }, { ...W('nb-bakhoor-child'), len: 28, word: '"SINCE I WAS A CHILD."' }], word: '', credit: H }),
  // beat: start (the tripod, his first review)
  reelBeat('start', script.start, {
    shots: [{ src: C('nb-name'), when: { at: 0 }, zoom: WIDE, credit: H }, { src: C('nb-first-tiktok'), when: { cue: 'review', offset: -6 }, credit: H },
      { src: C('nb-day-one'), when: { cue: 'Stronger', offset: -4 }, credit: H }],
    lines: [lead('TJ Maxx:', 'Maxx', 'a tripod', 'tripod', HL.num, 160), lead('first review:', 'first', 'Stronger With You', 'Stronger', HL.rose, 120)],
    sfx: [{ src: 'pop', when: { cue: 'tripod' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'Stronger', offset: -4 }, volume: 0.25 }],
  }),
  // beat: life (his own voice: oud is his life)
  montageBeat('life', { hits: [{ ...W('nb-oud-life'), len: 36, word: '"THAT\'S MY LIFE."' }, { ...W('nb-obsess'), len: 42, word: '"I OBSESS."' }], word: '', credit: H }),
  // beat: taste
  tasteBeat('taste', script.taste, {
    chips: [{ img: 'img/notes/oud.jpg', label: 'Oud', yes: true, when: { cue: 'Oud' } }, { img: 'img/notes/cardamom.jpg', label: 'Cardamom', yes: true, when: { cue: 'cardamom' } },
      { img: 'img/notes/caramel.jpg', label: 'Caramel', yes: true, when: { cue: 'caramel' } }, { img: 'img/notes/amber.jpg', label: 'Ambery & woody', yes: true, when: { cue: 'ambery' } }],
    lines: [big('His vibe', 'vibe', HL.gold, 150), lead('for life:', 'life', 'Dior Homme Parfum · Dylan Blue', 'Dior', HL.blue, 100)],
  }),
  // beat: hate (the question, then his own sign-off joke)
  reelBeat('hate', script.hate, {
    shots: [{ src: C('nb-my-vibe'), when: { at: 0 }, credit: H }],
    lines: [big('Not for him?', 'isn', HL.twist, 160)],
  }),
  montageBeat('ordont', { hits: [{ src: C('nb-or-dont'), len: 66, word: '"…OR DON\'T."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: brand (his own line)
  reelBeat('brand', script.brand, {
    shots: [{ src: C('nb-close-nose'), when: { at: 0 }, credit: H }, { src: C('nb-bottles-car'), when: { cue: 'Aromatix', offset: -6 }, credit: H },
      { src: 'img/aromatix/carnal-desire.png', when: { cue: 'Carnal', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] },
      { src: 'img/aromatix/royal-taboo.png', when: { cue: 'Royal', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.78, 0.84] }],
    lines: [big('before it was cool', 'cool', HL.gold, 140), lead('his own:', 'own', 'Aromatix × French Avenue', 'Aromatix', HL.twist, 110)],
    sfx: [{ src: 'shimmer', when: { cue: 'Aromatix' }, volume: 0.25 }, { src: 'pop', when: { cue: 'Carnal' }, volume: 0.3 }, { src: 'pop', when: { cue: 'Royal' }, volume: 0.3 }],
  }),
  // beat: me (his own voice)
  montageBeat('me', { hits: [{ src: C('nb-they-are-me'), len: 68, word: '"THEY ARE ME."', focus: '50% 40%' }], word: '', credit: H }),
  // beat: dubai
  reelBeat('dubai', script.dubai, {
    shots: [{ src: C('nb-event'), when: { at: 0 }, focus: ['50% 40%', '50% 42%'], credit: H }, { src: C('nb-grasse'), when: { cue: 'Grasse', offset: -6 }, zoom: WIDE, credit: H }],
    pills: [{ text: 'Dubai, 2025', when: { cue: 'Dubai' } }, { text: 'Grasse, France', when: { cue: 'Grasse' } }],
    lines: [big('Dubai', 'Dubai', HL.gold, 170), big('Grasse', 'Grasse', HL.green, 170)],
    sfx: [{ src: 'whoosh-air', when: { cue: 'Dubai', offset: -4 }, volume: 0.25 }, { src: 'whoosh-air', when: { cue: 'Grasse', offset: -4 }, volume: 0.25 }],
  }),
  // beat: heritage
  reelBeat('heritage', script.heritage, {
    shots: [{ src: C('nb-heritage'), when: { at: 0 }, zoom: WIDE, credit: H }, { src: C('nb-bakhoor-burn'), when: { cue: 'kishr', offset: -6 }, credit: H }],
    lines: [big('a heritage line', 'heritage', HL.twist, 150), big('bakhoor · qishr coffee', 'bakhoor', HL.amber, 120)],
    sfx: [{ src: 'sparkle-chime', when: { cue: 'heritage' }, volume: 0.2 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: PLATINE_BLANC, screen: 'screens/ax-pb-like.jpg', scrollTo: 1450, smells: { cue: 'smells' },
    lines: [lead('his own', 'own', 'Platine Blanc', 'Platine', HL.green, 150), big('what smells closest?', 'smells', HL.twist, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Dylan Blue. Every shift.', clip: C('nb-or-dont'), credit: H,
    lines: [big('The cologne guy at work?', 'cologne', HL.twist, 120)] }),
]
