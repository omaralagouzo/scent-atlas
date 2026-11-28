// Motion vocabulary. Same rules as the app, scaled up for video: ease-out for state changes,
// a spring only for "game" moments (ranks, counters landing, votes). No glows, no lens flares.
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1) // fast in, long settle
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1)
export const easeIn = Easing.bezier(0.5, 0, 0.75, 0)

/** 0 -> 1 between `start` and `start + dur` frames (clamped, eased). */
export function prog(frame: number, start: number, dur: number, easing = easeOut) {
  return interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing,
  })
}

export function mix(a: number, b: number, t: number) {
  return a + (b - a) * t
}

/** A spring that starts at `delay` frames. `bouncy` is the game-moment spring (ease-spring overshoot). */
export function useSpringAt(delay: number, kind: 'soft' | 'bouncy' | 'snappy' = 'soft') {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const config = {
    soft: { damping: 200, stiffness: 120, mass: 1 },
    bouncy: { damping: 12, stiffness: 160, mass: 0.8 },
    snappy: { damping: 24, stiffness: 260, mass: 0.6 },
  }[kind]
  return spring({ frame: frame - delay, fps, config })
}

/** Standard "enter" for any element: rise 40px + fade, ease-out. Returns a style object. */
export function enter(frame: number, start: number, dur = 16, dist = 40) {
  const t = prog(frame, start, dur)
  return { opacity: t, transform: `translateY(${(1 - t) * dist}px)` }
}

/** Standard "exit": fade + drift up. Apply on top of enter when a scene hands over to the next beat. */
export function exit(frame: number, start: number, dur = 10, dist = 30) {
  const t = prog(frame, start, dur, easeIn)
  return { opacity: 1 - t, transform: `translateY(${-t * dist}px)` }
}

export function seconds(s: number, fps = 30) {
  return Math.round(s * fps)
}
