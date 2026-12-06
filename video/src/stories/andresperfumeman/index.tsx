// "Behind the Nose, Episode 7: Andrés Croxatto (@andresperfumeman)" (owner's pick, 2026-12-06). Voice first (script.ts,
// facts and sources there); beats from the shared kit (../nose/kit.tsx, the Flan layout). Opens cold on his own
// "espectacular". Croxatto Man's cutout is cut from the croxatto.com packshot (bottle and box), cropped to the bottle.
import { type Beat } from '../../engine/story'
import { appBeat, big, ctaBeat, HL, lead, montageBeat, profileBeat, reelBeat, seriesBeat } from '../nose/kit'
import { script } from './script'

const C = (f: string) => `clips/andresperfumeman/${f}.mp4`
const I = (f: string) => `img/andresperfumeman/${f}`
const H = '@andresperfumeman'
const CROXATTO_MAN = 68880

export const beats: Beat[] = [
  // beat: open (his own voice, no narration)
  montageBeat('open', { hits: [{ src: C('ap-espectacular-1'), len: 54, word: '¡ESPECTACULAR!' }, { src: C('ap-wow'), len: 42, word: 'WOW, WOW, WOW.' }], word: '', credit: H }),
  // beat: hook
  reelBeat('hook', script.hook, {
    shots: [{ src: C('ap-hello-senores'), when: { at: 0 }, credit: H }, { src: C('ap-blotter-sniff'), when: { cue: 'perfume', offset: -4 }, credit: H },
      { src: C('ap-first-impression-box'), when: { cue: 'Sixty', offset: -6 }, credit: H }, { src: C('ap-costa-beast'), when: { cue: 'fifty', offset: -4 }, credit: H }],
    pills: [{ text: '60 TikToks · 59 past 1M views', when: { cue: 'fifty' } }],
    lines: [big('¡Espectacular!', 'Espectacular', HL.gold, 150), big('Andrés Croxatto', 'watching', HL.twist, 150), big('59 of 60 videos: 1M+', 'fifty', HL.num, 120)],
    sfx: [{ src: 'impact-deep', when: { cue: 'watching' }, volume: 0.3 }, { src: 'counter-run', when: { cue: 'fifty' }, volume: 0.25, dur: 20 }],
  }),
  // beat: series
  seriesBeat(script.series, { episode: 7, name: { cue: 'seven' }, clip: C('ap-hello-senores'), credit: H }),
  // beat: start
  reelBeat('start', script.start, {
    shots: [{ src: C('ap-terre-hermes'), when: { at: 0 }, credit: H }, { src: I('ap-yt-first-video-prada-lhomme.jpg'), when: { cue: 'twenty', offset: -4 }, contain: true, zoom: [1.0, 1.04], credit: H, platform: 'YouTube' }],
    pills: [{ text: '2018 · his first videos', when: { cue: 'twenty' } }],
    lines: [lead('Chile →', 'Born', 'Valencia', 'Valencia', HL.blue, 160), big('Only his hands.', 'only', HL.twist, 140)],
    sfx: [{ src: 'card-swipe', when: { cue: 'twenty', offset: -4 }, volume: 0.25 }],
  }),
  // beat: bits
  reelBeat('bits', script.bits, {
    shots: [{ src: C('ap-first-impression-box'), when: { at: 0 }, credit: H }, { src: C('ap-wow'), when: { cue: 'live', offset: -2 }, credit: H },
      { src: C('ap-zara-all'), when: { cue: 'Zara', offset: -6 }, credit: H }, { src: C('ap-axe-all'), when: { cue: 'Axe', offset: -4 }, credit: H }],
    lines: [big('First impressions, live', 'first', HL.gold, 110), lead('all of', 'all', 'Zara. Axe.', 'Zara', HL.twist, 150)],
    sfx: [{ src: 'card-swipe', when: { cue: 'Zara', offset: -6 }, volume: 0.25 }, { src: 'pop', when: { cue: 'Axe' }, volume: 0.3 }],
  }),
  // beat: collection
  reelBeat('collection', script.collection, {
    shots: [{ src: C('ap-collection-shelves'), when: { at: 0 }, credit: H }, { src: C('ap-acqua-di-gio-2022'), when: { cue: 'heart', offset: -6 }, credit: H },
      { src: C('ap-adg-favourite-2026'), when: { cue: 'bought', offset: -4 }, credit: H }],
    lines: [big('800 perfumes', 'eight', HL.num, 160), lead('his heart:', 'heart', 'Acqua di Giò', 'Acqua', HL.blue, 150)],
    sfx: [{ src: 'counter-run', when: { cue: 'eight' }, volume: 0.25, dur: 18 }, { src: 'shimmer', when: { cue: 'Acqua' }, volume: 0.22 }],
  }),
  // beat: today
  profileBeat(script.today, {
    cards: [{ src: I('ap-youtube-stats.png'), when: { at: 0 }, top: 760, srcW: 1000, rings: [{ x: 214, y: 136, w: 258, h: 50, when: { cue: 'subscribers' } }] },
      { src: I('ap-tiktok-stats.png'), when: { cue: 'followers', offset: -10 }, top: 1060, srcW: 800, rings: [{ x: 182, y: 66, w: 208, h: 54, when: { cue: 'followers' } }] }],
    lines: [big('2.5M on YouTube', 'subscribers', HL.num, 150), big('2.5M on TikTok', 'followers', HL.twist, 150)],
    sfx: [{ src: 'counter-run', when: { cue: 'two' }, volume: 0.25, dur: 22 }, { src: 'pop', when: { cue: 'followers' }, volume: 0.3 }],
  }),
  // beat: own
  reelBeat('own', script.own, {
    shots: [{ src: I('ap-yt-launch-croxatto-man.jpg'), when: { at: 0 }, contain: true, zoom: [1.0, 1.04], credit: H, platform: 'YouTube' }, { src: I('ap-croxatto-man-ingredients.jpg'), when: { cue: 'Chris', offset: -4 }, zoom: [1.0, 1.08] },
      { src: I('ap-croxatto-man-shadow.jpg'), when: { cue: 'studio', offset: -4 }, zoom: [1.0, 1.08] }, { src: I('ap-croxatto-man-bottle.jpg'), when: { cue: 'thousand', offset: -4 }, zoom: [1.0, 1.08] }],
    pills: [{ text: 'by his count', when: { cue: 'count' } }],
    lines: [big('Croxatto Man', 'Croxatto', HL.gold, 150), big('1,000 in 18 minutes', 'thousand', HL.twist, 130)],
    sfx: [{ src: 'glass-set-down', when: { cue: 'Croxatto' }, volume: 0.3 }, { src: 'counter-run', when: { cue: 'thousand' }, volume: 0.25, dur: 20 }],
  }),
  // beat: oud
  reelBeat('oud', script.oud, {
    shots: [{ src: C('ap-oud-my-bottle'), when: { at: 0 }, credit: H }, { src: C('ap-oud-macro'), when: { cue: 'designed', offset: -4 }, credit: H },
      { src: C('ap-oud-750-units'), when: { cue: 'seven', offset: -6 }, credit: H }, { src: I('ap-croxatto-oud-bottles-wood.jpg'), when: { cue: 'gone', offset: -4 }, zoom: [1.0, 1.08] }],
    lines: [lead('a bottle', 'bottle', 'he designed', 'designed', HL.gold, 140), big('750, gone in hours', 'seven', HL.twist, 130)],
    dust: { cue: 'gone' },
    sfx: [{ src: 'stamp-thud', when: { cue: 'gone' }, volume: 0.3 }],
  }),
  // beat: app
  appBeat(script.app, {
    bottle: CROXATTO_MAN, screen: 'screens/ap-cm-like.jpg', scrollTo: 1400, smells: { cue: 'smells' },
    lines: [big('Croxatto Man', 'Croxatto', HL.gold, 150), lead('Scent Atlas:', 'Open', 'what smells closest?', 'smells', HL.gold, 120)],
  }),
  // beat: cta
  ctaBeat(script.cta, { comment: { cue: 'Comment' }, text: 'Terre d\'Hermès. ¡Espectacular!', clip: C('ap-espectacular-2'), credit: H,
    lines: [big('Which perfume…', 'perfume', HL.gold, 150), big('…espectacular?', 'espectacular', HL.twist, 150)] }),
]
