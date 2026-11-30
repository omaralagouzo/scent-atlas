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
import { dustSweep } from './components/dust'
import { DustTitles } from './components/dusttext'
import { blurDissolve } from './components/studio'

export type TransitionKind = 'fade' | 'slide-up' | 'slide-left' | 'wipe' | 'dust' | 'cut' | 'blur'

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
  /** the dust headline for this section (DustTitles): a string forms it, null clears it, undefined keeps the last */
  title?: string | null
  /** the word in the voiceover on which the title lands (default: 10 frames into the beat) */
  titleCue?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const presentation = (k: TransitionKind): TransitionPresentation<any> => {
  switch (k) {
    case 'slide-up': return slide({ direction: 'from-bottom' })
    case 'slide-left': return slide({ direction: 'from-right' })
    case 'wipe': return wipe({ direction: 'from-bottom' })
    case 'dust': return dustSweep()
    case 'blur': return blurDissolve()
    default: return fade()
  }
}

export const tDur = (b: Beat) => (b.enter === 'cut' ? 0 : b.enterDur ?? (b.enter === 'dust' ? 26 : b.enter === 'blur' ? 14 : 12))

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

export function Story({ beats, bed, bedVolume = 0.18, voFolder, cues = {} }: { beats: Beat[]; bed?: string; bedVolume?: number; voFolder?: string; cues?: Record<string, VoWord[]> }) {
  const { starts } = beatStarts(beats)
  return (
    <AbsoluteFill style={{ background: '#fbf8f3' }}>
      <TransitionSeries>
        {beats.flatMap((b, i) => {
          const seq = (
            <TransitionSeries.Sequence key={b.id} durationInFrames={b.dur}>
              <CueContext.Provider value={{ words: cues[b.id] ?? [], offset: VO_OFFSET }}>
                <b.Comp dur={b.dur} />
              </CueContext.Provider>
            </TransitionSeries.Sequence>
          )
          if (i === 0 || b.enter === 'cut') return [seq]
          return [
            <TransitionSeries.Transition key={b.id + '-t'} presentation={presentation(b.enter ?? 'fade')} timing={linearTiming({ durationInFrames: tDur(b) })} />,
            seq,
          ]
        })}
      </TransitionSeries>
      {beats.some((b) => b.title !== undefined) && (
        <DustTitles items={beats.filter((b) => b.title !== undefined).map((b) => {
          const w = b.titleCue ? (cues[b.id] ?? []).find((x) => x.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(b.titleCue!.toLowerCase())) : undefined
          // never before the beat's own transition has finished (+ the morph time), or the next section's title
          // would start forming over the previous scene
          const earliest = starts[b.id] + tDur(b) + 22
          return { at: Math.max(earliest, starts[b.id] + (w ? VO_OFFSET + Math.round(w.start * 30) : 10)), text: b.title ?? null }
        })} />
      )}
      {bed && <Bed src={bed} volume={bedVolume} />}
      {voFolder && beats.filter((b) => b.vo).map((b) => (
        <Sequence key={b.id + '-vo'} from={starts[b.id] + VO_OFFSET}>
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

/** Word timings of the current beat's voiceover line (seconds), set by Story. */
export type VoWord = { w: string; start: number; end: number }
const CueContext = createContext<{ words: VoWord[]; offset: number }>({ words: [], offset: 0 })
const VO_OFFSET = 4 // the line starts this many frames into its beat (see Story)

const normWord = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

/**
 * The local frame at which the voice says `word` in this beat (the n-th time, 1-based), so a reveal lands on its
 * word. Matches the start of words, ignoring case and punctuation ("thirty" matches "thirty-eight,").
 * Without a voiceover (or no match) it returns `fallback`. Use `edge: 'end'` for the end of the word.
 */
export function useCue(word: string, fallback: number, { nth = 1, edge = 'start' }: { nth?: number; edge?: 'start' | 'end' } = {}) {
  const { words, offset } = useContext(CueContext)
  const { fps } = useVideoConfig()
  const target = normWord(word)
  let seen = 0
  for (const w of words) {
    if (normWord(w.w).startsWith(target) && ++seen === nth) return offset + Math.round((edge === 'end' ? w.end : w.start) * fps)
  }
  return fallback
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
