// Test bench for the Atlas Hero (not a post): the gesture library in one take, on the owner's Amber plate.
import { HeroStage, SHOTS } from '../../engine/hero/stage'
import type { Beat } from '../../engine/story'

const PLATE = 'persona/backdrops/amber-desk.png'

import { perf, still } from './perf'

const Scene = () => <HeroStage perf={perf} backdrop={PLATE} />
const Hands = () => <HeroStage perf={perf} shot={SHOTS.hands} />
const Matte = () => <HeroStage perf={still} matte />
const Ref = () => <HeroStage perf={still} backdrop={PLATE} />
const DeskSide = () => <HeroStage perf={still} matte bones shot={{ pos: [-1.3, 0.95, 0.15], look: [-0.1, 0.8, 0.1], fov: 30 }} />

export const beats: Beat[] = [{ id: 'hero', dur: 300, Comp: Scene }]
/** the same take, framed on the hands (for checking poses) */
export const handsBeats: Beat[] = [{ id: 'hands', dur: 300, Comp: Hands }]
/** the reference pose on magenta (silhouette measurement) and on the plate */
export const matteBeats: Beat[] = [{ id: 'matte', dur: 30, Comp: Matte }]
export const refBeats: Beat[] = [{ id: 'ref', dur: 30, Comp: Ref }]
export const deskSideBeats: Beat[] = [{ id: 'deskside', dur: 30, Comp: DeskSide }]
