// Hand lab (not a post): the right hand held up in front of him, one pose per 10 frames, seen from the front and the
// side. Render stills at 0,10,...,70 of `hand-lab-front` and `hand-lab-side` to check every finger joint bends the
// human way.
import { HeroStage, type Shot } from '../../engine/hero/stage'
import type { HandPose } from '../../engine/hero/rig'
import type { Performance } from '../../engine/hero/poses'
import type { Beat } from '../../engine/story'

const at: HandPose['pos'] = [-0.2, 0.98, 0.2]
const H = (p: Partial<HandPose>): HandPose => ({ pos: at, dir: [0, 1, 0.1], palm: [0, 0, 1], curl: 0, pole: [-0.6, -1, 0], ...p })
export const LAB: [string, HandPose][] = [
  ['open palm to camera', H({})],
  ['relaxed (curl 0.35)', H({ curl: 0.35 })],
  ['half closed (0.7)', H({ curl: 0.7 })],
  ['fist', H({ curl: 1 })],
  ['pointing at camera', H({ dir: [0, 0.15, 1], palm: [1, -0.4, 0], curl: 1, point: 1 })],
  ['palm down, flat', H({ dir: [0, 0, 1], palm: [0, -1, 0], curl: 0.05 })],
  ['palm up', H({ dir: [0, 0.1, 1], palm: [0, 1, 0], curl: 0.15 })],
  ['side-on (karate)', H({ dir: [0, 0.35, 1], palm: [1, 0, 0], curl: 0.1 })],
]
const perf: Performance = {
  keys: LAB.map(([, h], i) => ({ at: i * 10, pose: { L: 'flat', R: h, lean: 0.08 }, blend: 1 })),
  blinks: [],
}
const FRONT: Shot = { pos: [-0.2, 1.06, 0.95], look: [-0.2, 1.06, 0.22], fov: 26 }
const SIDE: Shot = { pos: [-0.95, 1.06, 0.26], look: [-0.2, 1.06, 0.26], fov: 26 }
const Front = () => <HeroStage perf={perf} shot={FRONT} matte />
const Side = () => <HeroStage perf={perf} shot={SIDE} matte />
const Q34: Shot = { pos: [-0.7, 1.32, 0.78], look: [-0.2, 1.04, 0.22], fov: 26 }
const Three = () => <HeroStage perf={perf} shot={Q34} matte />
export const frontBeats: Beat[] = [{ id: 'front', dur: 80, Comp: Front }]
export const sideBeats: Beat[] = [{ id: 'side', dur: 80, Comp: Side }]
export const q34Beats: Beat[] = [{ id: 'q34', dur: 80, Comp: Three }]
