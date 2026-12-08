// "Behind the Nose, Episode 5: ScentTakes", v2 (owner, 2026-12-07): person-first. Who she is and what she loves come
// first, in her own voice where we can ("…my absolute panic", "I have a perfume addiction", "…in my entire collection"),
// then how she started, the scent room and her trips; the followers are one line at the end. Modest media only
// (rule 18): every clip and still was checked at 2 fps; the excluded ones are listed in media-v2.json.
// Beats from the shared kit (../nose/kit.tsx). Facts and sources in script.ts.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, profileBeat, reelBeat, seriesBeat, tasteBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/scenttakes/${f}.mp4`
const I = (f: string) => `img/scenttakes/${f}`
const H = '@scenttakes'
const BIANCO_LATTE = 64757
const IEC = '…IN MY ENTIRE COLLECTION.'

export const beats: Beat[] = [
  // beat: hook (frame 0: her in her scent room; her name in the first words)
  reelBeat('hook', script.hook, {
    shots: [{ src: C('stk-v2-room-pride'), when: { at: 0 }, credit: H }, { src: C('stk-v2-paris-bag'), when: { cue: 'packing', offset: -4 }, credit: H }],
    lines: [lead('Meet', 'Meet', 'ScentTakes', 'Scent', HL.twist, 160), big('A week in Paris', 'week', HL.blue, 140), big('This bag.', 'bag', HL.gold, 170)],
    sfx: [{ src: 'impact-deep', when: { cue: 'Scent' }, volume: 0.3 }, { src: 'card-swipe', when: { cue: 'packing', offset: -4 }, volume: 0.25 }],
  }, true),
  // beat: panic (her own voice)
  montageBeat('panic', { hits: [{ src: C('stk-v2-paris-panic'), len: 130, word: 'REALLY INTO PERFUME', focus: '50% 40%' }], word: '', credit: H }),
  // beat: addiction (her own voice from a video we don't show, over her room)
  montageBeat('addiction', { hits: [{ src: C('stk-v2-addict-a'), len: 94, word: 'A PERFUME ADDICTION' }, { src: C('stk-v2-addict-b'), len: 88, word: 'FRAGRANTICA, 30× A DAY' }], word: '', credit: H }),
  // beat: loves
  tasteBeat('loves', script.loves, {
    chips: [{ img: 'img/notes/orange-blossom.jpg', label: 'Orange blossom', yes: true, when: { cue: 'orange' } }, { img: 'img/notes/neroli.jpg', label: 'Neroli', yes: true, when: { cue: 'neroli' } },
      { img: 'img/notes/vanilla.jpg', label: 'Vanilla', yes: true, when: { cue: 'vanilla' } }, { img: 'img/notes/cupcake.jpg', label: "A kid's birthday cake", yes: false, when: { cue: 'birthday' } }],
    lines: [big('What she loves', 'loves', HL.gold, 150), big('Sweet. Never a cake.', 'Sweet', HL.twist, 130)],
    intro: [{ src: C('stk-spray'), when: { at: 0 }, credit: H }],
  }),
  // beat: fav
  reelBeat('fav', script.fav, {
    shots: [{ src: C('stk-collection-1'), when: { at: 0 }, credit: H }, { src: `img/cut/${BIANCO_LATTE}.png`, when: { cue: 'Bianco', offset: -4 }, contain: true, fill: '#f4efe8', zoom: [0.82, 0.88] },
      { src: C('stk-marfa-collection'), when: { cue: 'every', offset: -4 }, credit: H }],
    lines: [big('Could not live without', 'could', HL.twist, 110), big('Bianco Latte', 'Bianco', HL.gold, 160)],
    sfx: [{ src: 'shimmer', when: { cue: 'Bianco' }, volume: 0.25 }],
  }),
  // beat: montage (her own voice: "…in my entire collection")
  montageBeat('montage', { hits: [{ src: C('stk-iec-marfa'), len: 46, word: IEC }, { src: C('stk-iec-paris'), len: 43, word: IEC }, { src: C('stk-iec-count'), len: 44, word: IEC }], word: '', credit: H }),
  // beat: series
  seriesBeat(script.series, { episode: 5, name: { cue: 'Scent' }, clip: C('stk-paris-awards'), credit: H }),
  // beat: start
  reelBeat('start', script.start, {
    shots: [{ src: C('stk-v2-saks'), when: { at: 0 }, credit: H }, { src: C('stk-v2-saks-hall'), when: { cue: 'peace', offset: -4 }, credit: H },
      { src: C('stk-v2-london'), when: { cue: 'first', offset: -4 }, credit: H }, { src: C('stk-v2-london-smell'), when: { cue: 'shopping', offset: -2 }, credit: H }],
    pills: [{ text: 'June 2024 · London', when: { cue: 'London' } }],
    lines: [lead('British, lives in', 'British', 'LA', 'LA', HL.blue, 170), big('Peace and comfort', 'peace', HL.rose, 140), big('Perfume shopping', 'shopping', HL.gold, 140)],
    sfx: [{ src: 'card-swipe', when: { cue: 'first', offset: -4 }, volume: 0.25 }],
  }),
  // beat: room
  reelBeat('room', script.room, {
    shots: [{ src: C('stk-v2-room-build'), when: { at: 0 }, credit: H }, { src: C('stk-v2-room-shelves'), when: { cue: 'scared', offset: -4 }, credit: H },
      { src: C('stk-v2-room-wide'), when: { cue: 'pride', offset: -4 }, credit: H }, { src: C('stk-v2-room-samples-b'), when: { cue: 'thousand', offset: -8 }, credit: H }],
    lines: [big('A scent room', 'scent', HL.gold, 160), big('Scared to go live', 'scared', HL.twist, 130), big('Her pride and joy', 'pride', HL.rose, 130), big('1,000 samples', 'thousand', HL.num, 160)],
    sfx: [{ src: 'counter-run', when: { cue: 'thousand' }, volume: 0.25, dur: 16 }],
  }),
  // beat: travel
  reelBeat('travel', script.travel, {
    shots: [{ src: C('stk-v2-turbulence'), when: { at: 0 }, zoom: [1.3, 1.34], focus: ['50% 20%', '50% 20%'], credit: H }, { src: C('stk-v2-paris-arrive'), when: { cue: 'Paris', offset: -4 }, credit: H },
      { src: C('stk-v2-nyc-sx'), when: { cue: 'New', offset: -4 }, credit: H }, { src: C('stk-v2-travel-day'), when: { cue: 'perfume', offset: -4 }, zoom: [1.3, 1.34], focus: ['50% 20%', '50% 20%'], credit: H }],
    lines: [big('Terrified of turbulence', 'terrified', HL.twist, 120), big('Paris · New York · Tokyo', 'Paris', HL.blue, 110)],
    dust: { cue: 'perfume' },
    sfx: [{ src: 'whoosh-air', when: { cue: 'Paris' }, volume: 0.25 }],
  }),
  // beat: moments
  reelBeat('moments', script.moments, {
    shots: [{ src: C('stk-v2-nyc-shelves'), when: { at: 0 }, credit: H }, { src: I('stk-yt-selena-rare.jpg'), when: { cue: 'Selena', offset: -6 }, zoom: [1.0, 1.05], focus: ['50% 50%', '50% 45%'], credit: H },
      { src: I('stk-kurkdjian-jadore.jpg'), when: { cue: "J'adore", offset: -6 }, zoom: [1.0, 1.06], focus: ['50% 45%', '50% 45%'], credit: H }],
    lines: [lead('an interview with', 'interview', 'Selena Gomez', 'Selena', HL.rose, 140), lead("J'adore, with", "J'adore", 'Francis Kurkdjian', 'Francis', HL.gold, 120)],
    sfx: [{ src: 'card-swipe', when: { cue: 'Selena', offset: -6 }, volume: 0.25 }, { src: 'card-swipe', when: { cue: "J'adore", offset: -6 }, volume: 0.25 }],
  }),
  // beat: award
  reelBeat('award', script.award, {
    shots: [{ src: C('stk-v2-guerlain-go'), when: { at: 0 }, credit: H }, { src: I('stk-v2-guerlain-trip.jpg'), when: { cue: 'Guerlain', offset: -4 }, zoom: [1.0, 1.05], focus: ['50% 40%', '50% 40%'], credit: H },
      { src: C('stk-v2-nyc-scentbar'), when: { cue: 'fans', offset: -6 }, credit: H }, { src: I('stk-award-scentxplore.jpg'), when: { cue: 'Digital', offset: -6 }, contain: true, fill: '#1f4d3f', zoom: [1.0, 1.04], credit: H }],
    lines: [lead('her first brand trip', 'first', 'Guerlain', 'Guerlain', HL.gold, 160), big('Digital Voice of the Year', 'Digital', HL.gold, 110)],
    dust: { cue: 'Digital' },
    sfx: [{ src: 'card-swipe', when: { cue: 'Guerlain', offset: -4 }, volume: 0.25 }, { src: 'sparkle-chime', when: { cue: 'Digital' }, volume: 0.22 }],
  }),
  // beat: cherry (the numbers, one line)
  profileBeat(script.cherry, {
    id: 'cherry',
    cards: [{ src: I('stk-tiktok-stats.png'), when: { at: 0 }, top: 840, srcW: 800, rings: [{ x: 228, y: 66, w: 244, h: 54, when: { cue: 'half' } }] }],
    lines: [big('The cherry on top', 'cherry', HL.rose, 130), big('Half a million', 'half', HL.num, 150)],
    sfx: [{ src: 'pop', when: { cue: 'half' }, volume: 0.3 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: BIANCO_LATTE, screen: 'screens/stk-bl-like.jpg', scrollTo: 1500, smells: { cue: 'smells' },
    lines: [big('Bianco Latte', 'Bianco', HL.gold, 160), lead('Scent Atlas:', 'open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Bianco Latte. Could not live without it.', clip: C('stk-collection-2'), credit: H,
    lines: [big('Your entire collection', 'entire', HL.gold, 120), big('Could not live without?', 'could', HL.twist, 110)] }),
]
