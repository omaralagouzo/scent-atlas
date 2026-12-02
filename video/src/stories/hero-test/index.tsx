// Test bench for the Atlas Hero (not a post): the gesture library in one take, on the owner's Amber plate.
import { HeroStage, SHOTS } from '../../engine/hero/stage'
import type { Performance } from '../../engine/hero/poses'
import type { Beat } from '../../engine/story'

const PLATE = 'persona/backdrops/amber-desk.png'

const perf: Performance = {
  keys: [
    { at: 0, pose: { L: 'flat', R: 'flat' } },
    { at: 30, pose: { R: 'explain', yaw: -0.08, lean: 0.16 }, blend: 14 },
    { at: 78, pose: { L: 'palmUp', R: 'palmUp', shrug: 0.12, pitch: -0.02, lean: 0.08 }, blend: 14 },
    { at: 122, pose: { L: 'flat', R: 'point', shrug: 0, lean: 0.2, pitch: 0.04 }, blend: 12 },
    { at: 165, pose: { L: 'present', R: 'flat', turn: 0.12, yaw: 0.45, pitch: -0.12, lean: 0.1 }, blend: 18 },
    { at: 215, pose: { L: 'flat', R: 'chin', turn: 0, yaw: -0.05, pitch: 0.04, roll: 0.12, lean: 0.18 }, blend: 16 },
    { at: 262, pose: { L: 'flat', R: 'flat', roll: 0, pitch: 0.06, yaw: 0 }, blend: 16 },
  ],
  talk: [[24, 150], [175, 205]],
}
/** the reference pose: hands resting on the desk, looking straight ahead */
const still: Performance = { keys: [{ at: 0, pose: { L: 'flat', R: 'flat', lean: 0.06, pitch: 0 } }], blinks: [] }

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
