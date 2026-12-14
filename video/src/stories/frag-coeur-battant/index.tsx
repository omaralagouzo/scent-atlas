// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Cœur Battant (2019). The open loop: LV took over the Louvre's
// courtyard and turned it into what? (the Cour Carrée, frosted in the corner badge) until the payoff: a field of white
// blossoms, like the jasmine at its heart. Peaks: 'beating heart', the tenth women's perfume (the row), Egyptian jasmine
// opened by a pear, a hidden sea note; three twins on stage (the fourth, Velixir's, is said, never shown: its name is a
// deity name). Only the no-person crops of the courtyard are shown (owner: no campaign star images). Sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-coeur-battant/${f}.jpg`

export const beats = fragBeats({
  hero: 57129,
  script,
  loop: { img: I('louvre-flowerfield-crop-left-noperson'), teaser: 'Into what?', at: { cue: 'what' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Battant' },
    lines: [
      { segs: [{ t: 'Cœur Battant.', big: true, hl: HL.rose, cue: 'Battant' }], size: 160 },
      { segs: [{ t: 'They took over', cue: 'took' }, { t: 'the Louvre.', big: true, hl: HL.gold, cue: 'Louvre', br: true }], size: 160 },
    ] },
  peaks: [
    // beat: tenth
    { id: 'tenth', framed: true,
      shots: [
        { src: I('lv-coeurbattant-hero-2009x2560'), when: { at: 0 }, focus: ['50% 50%', '50% 45%'], zoom: [1.05, 1.15] },
        { src: I('lv-ten-womens-fragrances-row'), when: { cue: 'tenth' }, focus: ['50% 50%', '50% 50%'], zoom: [1.0, 1.06], contain: true },
      ],
      lines: [
        { segs: [{ t: 'It means', cue: 'means' }, { t: 'beating heart.', big: true, hl: HL.rose, cue: 'beating', br: true }], size: 150 },
        { segs: [{ t: 'Women’s perfume', cue: 'perfume' }, { t: 'number ten.', big: true, hl: HL.num, cue: 'tenth', br: true }], size: 150 },
      ] },
    // beat: pear
    { id: 'pear', framed: true,
      shots: [{ src: I('lv-pear-jasmine-narcissus-crop'), when: { at: 0 }, focus: ['50% 45%', '50% 40%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'the flower fields of Grasse', when: { cue: 'Grasse' } }, { text: 'Egyptian jasmine · a crisp pear', when: { cue: 'pear' } }],
      lines: [
        { segs: [{ t: 'Its soul:', cue: 'soul' }, { t: 'Egyptian jasmine.', big: true, hl: HL.rose, cue: 'Egyptian', br: true }], size: 140 },
        { segs: [{ t: 'Opened by a', cue: 'opened' }, { t: 'pear.', big: true, hl: HL.green, cue: 'pear', br: true }], size: 160 },
      ] },
    // beat: sea
    { id: 'sea', framed: true,
      shots: [{ src: 'img/notes/sea-notes.jpg', when: { at: 0 }, focus: ['50% 50%', '45% 50%'], zoom: [1.05, 1.18] }],
      pills: [{ text: 'a modern molecule', when: { cue: 'molecule' } }],
      lines: [
        { segs: [{ t: 'A hidden', cue: 'there' }, { t: 'sea note.', big: true, hl: HL.blue, cue: 'sea', br: true }], size: 160 },
        { segs: [{ t: 'It smells of', cue: 'smells' }, { t: 'water.', big: true, hl: HL.blue, cue: 'water', br: true }], size: 160 },
      ] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/pear.jpg', name: 'Pear', when: { cue: 'Pear' } },
      { tier: 'Heart', img: 'img/notes/jasmine.jpg', name: 'Jasmine · narcissus', when: { cue: 'jasmine' } },
      { tier: 'Base', img: 'img/notes/patchouli.jpg', name: 'Moss · patchouli', when: { cue: 'moss' } },
    ],
    lines: [
      { segs: [{ t: 'Jasmine and', cue: 'jasmine' }, { t: 'narcissus.', big: true, hl: HL.rose, cue: 'narcissus', br: true }], size: 160 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-coeur-battant-bujairami', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-coeur-battant-riiffs', house: 'Riiffs', when: { cue: 'Riffs' } },
      { id: 'x-coeur-battant-nuscent', house: 'Nü Scent', when: { cue: 'Nu' } },
    ],
    pill: { text: 'Bujairami’s is called Heart Beat', when: { cue: 'Heart' } },
    lines: [
      { segs: [{ t: 'Four houses', big: true, hl: HL.twist, cue: 'Four' }, { t: 'have copied it.', cue: 'copied', br: true }], size: 150 },
    ],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: 'the Louvre’s oldest courtyard', when: { cue: 'oldest' } }, { text: 'white blossoms, like the jasmine', when: { cue: 'jasmine' } }],
    lines: [
      { segs: [{ t: 'Into a', cue: 'Into' }, { t: 'field of flowers.', big: true, hl: HL.rose, cue: 'field', br: true }], size: 150 },
      { segs: [{ t: 'Like the', cue: 'like' }, { t: 'jasmine.', big: true, hl: HL.gold, cue: 'jasmine', br: true }], size: 160 },
    ],
    dust: { cue: 'field' } },
  // beat: app
  app: { screen: 'screens/frag-cb-like.jpg', dupes: 'screens/frag-cb-ui-like.png', scrollTo: 1474, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'faster', offset: 6 }, follow: { cue: 'Follow' }, text: 'Delina.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment a perfume', cue: 'comment' }, { t: 'heart beat faster.', big: true, hl: HL.rose, cue: 'heart', br: true }], size: 130 },
    ] },
})
