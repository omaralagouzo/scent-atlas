// The fragrance-focused format, episode 1 (the LV line, 2026-12-13): Louis Vuitton Heures d'Absence, the prototype for the
// owner's approval. The name first; the open loop is the 1927 bottle, frosted in a corner badge ("What did it smell like?")
// until the payoff; then the 1927 design, the lost formula, the 2020 blank page and its street test, the notes, the three
// houses that copied it, the payoff, the app and the comment ask. Template in ../frag; sources in script.ts.
import { HL } from '../twins/lines'
import { fragBeats } from '../frag/template'
import { script } from './script'

const I = (f: string) => `img/frag-heures-dabsence/${f}.jpg`

export const beats = fragBeats({
  hero: 59485,
  script,
  loop: { img: I('old1927'), teaser: 'What did it smell like?', at: { cue: 'nobody' } },
  // beat: name
  name: { plinth: 'Louis Vuitton', dust: { cue: 'Heures' },
    lines: [
      { segs: [{ t: "Heures d'Absence.", big: true, hl: HL.rose, cue: 'Heures' }], size: 140 },
      { segs: [{ t: 'Their first perfume,', cue: 'first' }, { t: '1927.', big: true, hl: HL.num, cue: 'nineteen', br: true }], size: 150 },
      { segs: [{ t: 'Nobody alive knows', cue: 'nobody' }, { t: 'what it smelled like.', big: true, hl: HL.twist, cue: 'smelled', br: true }], size: 110 },
    ] },
  peaks: [
    // beat: design
    { id: 'design', framed: true,
      shots: [{ src: I('archive'), when: { at: 0 }, focus: ['38% 60%', '50% 60%'], zoom: [1.05, 1.2] }],
      pills: [{ text: 'an airplane on the glass', when: { cue: 'airplane' } }, { text: 'a roadside marker', when: { cue: 'marker' }}],
      lines: [
        { segs: [{ t: 'Engraved with', cue: 'engraved' }, { t: 'an airplane.', big: true, hl: HL.blue, cue: 'airplane', br: true }], size: 140 },
        { segs: [{ t: 'For the new age of', cue: 'new' }, { t: 'cars and planes.', big: true, hl: HL.gold, cue: 'cars', br: true }], size: 120 },
      ],
      sfx: [{ src: 'pop', when: { cue: 'airplane' }, volume: 0.28 }, { src: 'pop', when: { cue: 'marker' }, volume: 0.24 }] },
    // beat: lost
    { id: 'lost', framed: true,
      shots: [{ src: I('ad-case'), when: { at: 0 }, contain: true, fill: '#e9e3d6', zoom: [1.0, 1.1] }],
      pills: [{ text: 'no trace in the archives', when: { cue: 'trace' } }, { text: 'about 70 years', when: { cue: 'seventy' }}],
      lines: [
        { segs: [{ t: 'Then the formula', cue: 'formula' }, { t: 'vanished.', big: true, hl: HL.twist, cue: 'vanished', br: true }], size: 150 },
        { segs: [{ t: 'No perfume for', cue: 'perfume' }, { t: '70 years.', big: true, hl: HL.num, cue: 'seventy', br: true }], size: 150 },
      ],
      sfx: [{ src: 'stamp-thud', when: { cue: 'vanished' }, volume: 0.22 }] },
    // beat: rebuild
    { id: 'rebuild',
      bottles: [{ id: 59485, x: 540, h: 520, when: { at: 0 }, label: "Heures d'Absence · 2020" }],
      pills: [{ text: 'a blank page', when: { cue: 'blank' } }, { text: '3 years', when: { cue: 'three' }}],
      lines: [
        { segs: [{ t: 'He kept', cue: 'kept' }, { t: 'only the name.', big: true, hl: HL.gold, cue: 'only', br: true }], size: 140 },
        { segs: [{ t: 'And started from', cue: 'wrote' }, { t: 'a blank page.', big: true, hl: HL.twist, cue: 'blank', br: true }], size: 140 },
      ],
      sfx: [{ src: 'card-swipe', when: { cue: 'blank' }, volume: 0.2 }] },
    // beat: test
    { id: 'test',
      bottles: [{ id: 59485, x: 540, h: 520, when: { at: -20 }, label: "Heures d'Absence · 2020" }],
      pills: [{ text: 'his wife · his daughter', when: { cue: 'wife' } }, { text: 'strangers stopped them', when: { cue: 'did' }}],
      lines: [
        { segs: [{ t: 'Tested on his', cue: 'tested' }, { t: 'wife and daughter.', big: true, hl: HL.rose, cue: 'wife', br: true }], size: 130 },
        { segs: [{ t: 'Strangers stopped them?', cue: 'strangers' }, { t: 'They did.', big: true, hl: HL.twist, cue: 'did', br: true }], size: 150 },
      ],
      dust: { cue: 'did' },
      sfx: [{ src: 'sparkle-chime', when: { cue: 'did' }, volume: 0.25 }] },
  ],
  // beat: notes
  notes: {
    tiers: [
      { tier: 'Top', img: 'img/notes/jasmine.jpg', name: 'Jasmine · May rose', when: { cue: 'jasmine' } },
      { tier: 'Heart', img: 'img/notes/mimosa.jpg', name: 'Mimosa · raspberry', when: { cue: 'mimosa' } },
      { tier: 'Base', img: 'img/notes/sandalwood.jpg', name: 'Sandalwood · musk', when: { cue: 'sandalwood' } },
    ],
    lines: [
      { segs: [{ t: 'Jasmine and May rose', big: true, hl: HL.rose, cue: 'jasmine' }, { t: 'from Grasse.', cue: 'Grasse', br: true }], size: 110 },
      { segs: [{ t: 'In his words:', cue: 'words' }, { t: '“in service of the flowers.”', big: true, hl: HL.citrus, cue: 'service', br: true }], size: 100 },
    ] },
  // beat: twins
  twins: {
    picks: [
      { id: 'x-bujairami-dreamy-escape', house: 'Bujairami', when: { cue: 'Bujairami' } },
      { id: 'x-dua-absent-in-bloom', house: 'The Dua Brand', when: { cue: 'Dua' } },
      { id: 'x-scent-room-heures-dabsence', house: 'Scent Room', when: { cue: 'Scent' } },
    ],
    lines: [{ segs: [{ t: 'Only a few', cue: 'Only' }, { t: 'copies.', big: true, hl: HL.twist, cue: 'copied', br: true }], size: 150 }],
  },
  // beat: payoff
  payoff: {
    pills: [{ text: '1927 · the formula lost', when: { cue: 'Nobody' } }, { text: 'only the bottle survived', when: { cue: 'survived' } }],
    lines: [
      { segs: [{ t: 'What did the first one', cue: 'what' }, { t: 'smell like?', big: true, hl: HL.rose, cue: 'smell', br: true }], size: 140 },
      { segs: [{ t: 'Nobody', big: true, hl: HL.twist, cue: 'Nobody' }, { t: 'knows.', big: true, hl: HL.twist, cue: 'knows' }], size: 160 },
    ],
    dust: { cue: 'survived' } },
  // beat: app
  app: { screen: 'screens/hda-like.jpg', dupes: 'screens/hda-ui-like.png', scrollTo: 1423, all: { cue: 'notes' }, card: { cue: 'closest' },
    lines: [
      { segs: [{ t: 'Open it in', cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
      { segs: [{ t: 'see what', cue: 'what' }, { t: 'smells closest.', big: true, hl: HL.gold, cue: 'smells', br: true }], size: 120 },
    ] },
  // beat: cta
  cta: { comment: { cue: 'comment' }, posted: { cue: 'shelf', offset: 6 }, follow: { cue: 'Follow' }, text: 'Shalimar, from 1925.',
    lines: [
      { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
      { segs: [{ t: 'And comment the', cue: 'comment' }, { t: 'oldest perfume on your shelf.', big: true, hl: HL.twist, cue: 'oldest', br: true }], size: 100 },
    ] },
})
