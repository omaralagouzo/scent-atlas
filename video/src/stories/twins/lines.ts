// Captions shared by every episode of the most-copied series (the voice lines follow the same pattern).
import type { Card } from '../../engine/components/lines'
import { ember } from '../../engine/theme'

export const HL = { num: '#e6dccd', gold: '#f2d6a8', twist: ember[200], blue: '#cfe0ef', smoke: '#d9d4cc', citrus: '#f6e7a4', rose: '#f3d3d8', amber: '#f2c98e', green: '#d3eac0' }

/** "37 perfumes… all trying to smell like this one bottle." */
export const hookLines = (n: number, numCue: string, thing = 'bottle', hl = HL.gold): Card[] => [
  { segs: [{ t: `${n} perfumes…`, big: true, hl: HL.num, cue: numCue }], size: 150 },
  { segs: [{ t: 'all trying to smell like', cue: 'all' }, { t: `this one ${thing}.`, big: true, hl, cue: 'this', br: true }], size: 120 },
]

/** "It's <name>. 37 twins, from 26 houses, in 8 countries." */
export const revealLines = (name: string, nameCue: string, n: number, numCue: string, rest: string, hl = HL.gold): Card[] => [
  { segs: [{ t: "It's", cue: "It's" }, { t: `${name}.`, big: true, hl, cue: nameCue, br: true }], size: 130 },
  { segs: [{ t: `${n} twins,`, big: true, hl: HL.twist, cue: numCue }, { t: rest, cue: 'from', br: true }], size: 130 },
]

/** "But here's the twist. <Twin>, about $45, now has more ratings in our catalogue than <Original> itself." */
export const twistLines = (house: string, houseCue: string, twin: string, twinCue: string, price: string, original: string): Card[] => [
  { segs: [{ t: "But here's the", cue: 'But' }, { t: 'twist.', big: true, hl: HL.twist, cue: 'twist' }], size: 150 },
  { segs: [{ t: house, cue: houseCue }, { t: `${twin},`, big: true, hl: HL.gold, cue: twinCue, br: true }, { t: price, cue: 'about', br: true }], size: 130 },
  { segs: [{ t: 'now has more ratings in our catalogue than', cue: 'now' }, { t: `${original} itself.`, big: true, hl: HL.twist, cue: 'than', br: true }], size: 120 },
]

/** "Open <name> in Scent Atlas, and see all 37, ranked by how sure we are." */
export const appLines = (name: string, n: number): Card[] => [
  { segs: [{ t: `Open ${name} in`, cue: 'Open' }, { t: 'Scent Atlas,', big: true, hl: HL.twist, cue: 'Scent', br: true }], size: 130 },
  { segs: [{ t: `and see all ${n}, ranked by`, cue: 'see' }, { t: 'how sure we are.', big: true, hl: HL.gold, cue: 'how', br: true }], size: 110 },
]

/** The last words of every episode: follow, then the comment ask (the video ends here). */
export const ctaLines = (): Card[] => [
  { segs: [{ t: 'Follow for the', cue: 'Follow' }, { t: 'next one.', big: true, hl: HL.gold, cue: 'next', br: true }], size: 140 },
  { segs: [{ t: 'And comment the twin you think', cue: 'comment' }, { t: 'smells closest.', big: true, hl: HL.twist, cue: 'smells', br: true }], size: 120 },
]
export const ctaCues = { comment: { cue: 'comment' }, posted: { cue: 'closest', offset: 6 }, follow: { cue: 'Follow' } }
