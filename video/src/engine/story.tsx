// A story = an ordered list of beats (scenes) joined by transitions, plus an optional music bed and voiceover.
// Each beat is a component that animates against its own local frame 0..dur, so beats can be re-timed
// (e.g. stretched to fit a voiceover line) without touching their internals.
import { createContext, useContext, type FC } from 'react'
import library from '../../public/sfx-library/library.json'
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from 'remotion'
import { linearTiming, TransitionSeries, type TransitionPresentation } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { slide } from '@remotion/transitions/slide'
import { wipe } from '@remotion/transitions/wipe'

export type TransitionKind = 'fade' | 'slide-up' | 'slide-left' | 'wipe' | 'cut'

export interface Beat {
  id: string
  dur: number
  /** receives its (possibly voiceover-stretched) duration */
  Comp: FC<{ dur: number }>
  /** how this beat enters (ignored for the first one) */
  enter?: TransitionKind
  enterDur?: number
  /** voiceover line for this beat (scripts/voiceover.mts renders public/vo/<story>/<id>.mp3 from it) */
  vo?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const presentation = (k: TransitionKind): TransitionPresentation<any> => {
  switch (k) {
    case 'slide-up': return slide({ direction: 'from-bottom' })
    case 'slide-left': return slide({ direction: 'from-right' })
    case 'wipe': return wipe({ direction: 'from-bottom' })
    default: return fade()
  }
}

const tDur = (b: Beat) => (b.enter === 'cut' ? 0 : b.enterDur ?? 12)

/** Frame at which each beat starts on the master timeline (transitions overlap the previous beat). */
export function beatStarts(beats: Beat[]) {
  const out: Record<string, number> = {}
  let t = 0
  beats.forEach((b, i) => {
    if (i > 0) t -= tDur(b)
    out[b.id] = t
    t += b.dur
  })
  return { starts: out, total: t }
}

export function Story({ beats, bed, bedVolume = 0.18, voFolder }: { beats: Beat[]; bed?: string; bedVolume?: number; voFolder?: string }) {
  const { starts } = beatStarts(beats)
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {beats.flatMap((b, i) => {
          const seq = (
            <TransitionSeries.Sequence key={b.id} durationInFrames={b.dur}>
              <b.Comp dur={b.dur} />
            </TransitionSeries.Sequence>
          )
          if (i === 0 || b.enter === 'cut') return [seq]
          return [
            <TransitionSeries.Transition key={b.id + '-t'} presentation={presentation(b.enter ?? 'fade')} timing={linearTiming({ durationInFrames: tDur(b) })} />,
            seq,
          ]
        })}
      </TransitionSeries>
      {bed && <Bed src={bed} volume={bedVolume} />}
      {voFolder && beats.filter((b) => b.vo).map((b) => (
        <Sequence key={b.id + '-vo'} from={starts[b.id] + 4}>
          <Audio src={staticFile(`${voFolder}/${b.id}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}

/** Music bed with a fade in/out. */
function Bed({ src, volume }: { src: string; volume: number }) {
  const { durationInFrames } = useVideoConfig()
  return (
    <Audio src={staticFile(src)} volume={(f) => interpolate(f, [0, 15, durationInFrames - 30, durationInFrames], [0, volume, volume, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
  )
}

/** Effects play quieter when a voiceover is on (set by the composition). */
export const SfxGain = createContext(1)

const LIB: Record<string, string> = Object.fromEntries(library.map((e) => [e.id, `sfx-library/${e.file}`]))

/**
 * A one-shot sound effect at a local frame of the current beat. `src` is an id from the sound library
 * (public/sfx-library, scripts/sfx_library.mts) or a synthesised kit sound (public/sfx, scripts/sfx.py: tick, ticks...).
 */
export function Sfx({ at, src, volume = 0.6 }: { at: number; src: string; volume?: number }) {
  const gain = useContext(SfxGain)
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(LIB[src] ?? `sfx/${src}.wav`)} volume={volume * gain} />
    </Sequence>
  )
}
