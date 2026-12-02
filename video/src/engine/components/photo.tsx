// Full-screen photography (owner, 2026-12-02: "a lot more visual… images from the internet… freely covering the whole
// screen"). A FullBleed photo fills the 1080x1920 frame with a slow Ken Burns move; an ImageReel cuts between shots on
// their words (each shot lands on a cue, B-roll style, a new image every 1-2 s). A soft light grade keeps photos in the
// house look (no dark frames). Captions over photos use Lines' `plate`, the logo uses Watermark's `chip`.
// Photo credits go in the post caption, never on screen (playbook rule 9).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export interface Shot {
  src: string
  /** local frame the shot starts (usually a word cue) */
  at: number
  /** object-position at the start and end of the move, e.g. ['50% 30%', '50% 45%'] */
  focus?: [string, string]
  /** scale at the start and end (Ken Burns), e.g. [1.08, 1.18] */
  zoom?: [number, number]
  /** fit the whole image on a blurred copy of itself instead of cropping (for wide images, paintings) */
  contain?: boolean
}

/** One photo filling the frame from `from` to `to` (local frames), moving slowly. */
export function FullBleed({ src, from = 0, to, focus = ['50% 50%', '50% 50%'], zoom = [1.06, 1.16], contain = false, grade = 0.12, fadeIn = 0 }: {
  src: string; from?: number; to: number; focus?: [string, string]; zoom?: [number, number]; contain?: boolean; grade?: number; fadeIn?: number
}) {
  const frame = useCurrentFrame()
  if (frame < from - 1 || frame > to + 1) return null
  const t = inOut(interpolate(frame, [from, Math.max(from + 1, to)], [0, 1], clamp))
  const s = zoom[0] + (zoom[1] - zoom[0]) * t
  const lerpPos = (a: string, b: string) => {
    const pa = a.split(' ').map(parseFloat)
    const pb = b.split(' ').map(parseFloat)
    return `${pa[0] + (pb[0] - pa[0]) * t}% ${pa[1] + (pb[1] - pa[1]) * t}%`
  }
  const pos = lerpPos(focus[0], focus[1])
  const op = fadeIn > 0 ? interpolate(frame, [from, from + fadeIn], [0, 1], clamp) : 1
  const url = staticFile(src)
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: op, background: '#efe9e1' }}>
      {contain && <Img src={url} style={{ position: 'absolute', inset: -60, width: 'calc(100% + 120px)', height: 'calc(100% + 120px)', objectFit: 'cover', filter: 'blur(40px) brightness(1.08) saturate(.9)' }} />}
      <Img src={url} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: contain ? 'contain' : 'cover', objectPosition: pos, transform: `scale(${s})`, transformOrigin: pos }} />
      {/* a soft light grade: lifts shadows a touch toward the warm studio white so photos sit in the house look */}
      {grade > 0 && <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(253,250,245,.9) 0%, rgba(253,250,245,0) 34%, rgba(253,250,245,0) 78%, rgba(253,250,245,.55) 100%)', opacity: grade * 5 }} />}
    </AbsoluteFill>
  )
}

/** A run of full-screen shots, each starting on its `at` and holding until the next one (the last until `end`). */
export function ImageReel({ shots, end, xfade = 4 }: { shots: Shot[]; end: number; xfade?: number }) {
  return (
    <>
      {shots.map((s, i) => {
        const to = i + 1 < shots.length ? shots[i + 1].at + xfade : end
        return <FullBleed key={i} src={s.src} from={s.at} to={to} focus={s.focus} zoom={s.zoom} contain={s.contain} fadeIn={i === 0 ? 0 : xfade} />
      })}
    </>
  )
}
