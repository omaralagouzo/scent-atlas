// The hero test performances, in a plain module so scripts/hero_pose.mts can import them outside the browser.
import type { Performance } from '../../engine/hero/poses'

export const perf: Performance = {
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
export const still: Performance = { keys: [{ at: 0, pose: { L: 'flat', R: 'flat', lean: 0.06, pitch: 0 } }], blinks: [] }

export const PERFORMANCES: Record<string, Performance> = { 'hero-test': perf, 'hero-ref': still }
