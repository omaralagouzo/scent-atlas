// Full-screen photography (owner, 2026-12-02: "a lot more visual… images from the internet… freely covering the whole
// screen"). A FullBleed photo fills the 1080x1920 frame with a slow Ken Burns move; an ImageReel cuts between shots on
// their words (each shot lands on a cue, B-roll style, a new image every 1-2 s). A soft light grade keeps photos in the
// house look (no dark frames). Captions over photos use Lines' `plate`, the logo uses Watermark's `chip`.
// Photo credits go in the post caption, never on screen (playbook rule 9).
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { font } from '../fonts'
import { sand } from '../theme'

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
  /** with `contain`: a plain colour around the image instead of its blurred copy (product shots on white: '#fff') */
  fill?: string
  /** for a clip (.mp4): the handle shown on screen (clip credits stay on screen, playbook rule 9) */
  credit?: string
  /** for a clip: where it's from, shown after the handle */
  platform?: string
}

/** One photo filling the frame from `from` to `to` (local frames), moving slowly. */
export function FullBleed({ src, from = 0, to, focus = ['50% 50%', '50% 50%'], zoom = [1.06, 1.16], contain = false, fill, grade = 0.12, fadeIn = 0 }: {
  src: string; from?: number; to: number; focus?: [string, string]; zoom?: [number, number]; contain?: boolean; fill?: string; grade?: number; fadeIn?: number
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
    <AbsoluteFill style={{ overflow: 'hidden', opacity: op, background: fill ?? '#efe9e1' }}>
      {contain && !fill && <Img src={url} style={{ position: 'absolute', inset: -60, width: 'calc(100% + 120px)', height: 'calc(100% + 120px)', objectFit: 'cover', filter: 'blur(40px) brightness(1.08) saturate(.9)' }} />}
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
        if (s.src.endsWith('.mp4')) return <FullClip key={i} src={s.src} from={s.at} to={to} focus={s.focus} zoom={s.zoom} credit={s.credit} platform={s.platform} fadeIn={i === 0 ? 0 : xfade} />
        return <FullBleed key={i} src={s.src} from={s.at} to={to} focus={s.focus} zoom={s.zoom} contain={s.contain} fill={s.fill} fadeIn={i === 0 ? 0 : xfade} />
      })}
    </>
  )
}

/** The handle of a clip's creator, on a small frosted pill (bottom left, inside the safe area). */
export function ClipCredit({ credit, platform = 'TikTok', bottom = 300 }: { credit: string; platform?: string; bottom?: number }) {
  return (
    <div style={{ position: 'absolute', left: 72, bottom, padding: '10px 22px', borderRadius: 999, background: 'rgba(253,250,245,.88)', fontFamily: font.sans, fontWeight: 650, fontSize: 30,
      color: sand[900], whiteSpace: 'nowrap', boxShadow: '0 10px 24px -14px rgba(30,20,10,.5)' }}>{credit}{platform ? ` · ${platform}` : ''}</div>
  )
}

/**
 * A video clip filling the frame from `from` to `to` (local frames), muted, cover-cropped with an optional slow push
 * (`zoom`). Clips are pre-cut by scripts/fetch_media.py, so playback starts at the clip's own first frame on `from`.
 * Cut the clip at least as long as the window (it does not loop). The creator's handle stays on screen.
 */
export function FullClip({ src, from = 0, to, focus = ['50% 50%', '50% 50%'], zoom = [1.0, 1.04], credit, platform = 'TikTok', fadeIn = 0, grade = 0.08, volume }: {
  src: string; from?: number; to: number; focus?: [string, string]; zoom?: [number, number]; credit?: string; platform?: string; fadeIn?: number; grade?: number
  /** play the clip's own sound at this volume (default: muted) */
  volume?: number
}) {
  const frame = useCurrentFrame()
  if (frame < from - 1 || frame > to + 1) return null
  const t = inOut(interpolate(frame, [from, Math.max(from + 1, to)], [0, 1], clamp))
  const s = zoom[0] + (zoom[1] - zoom[0]) * t
  const pa = focus[0].split(' ').map(parseFloat)
  const pb = focus[1].split(' ').map(parseFloat)
  const pos = `${pa[0] + (pb[0] - pa[0]) * t}% ${pa[1] + (pb[1] - pa[1]) * t}%`
  const op = fadeIn > 0 ? interpolate(frame, [from, from + fadeIn], [0, 1], clamp) : 1
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: op, background: '#1b1a19' }}>
      <Sequence from={from} layout="none">
        <OffthreadVideo src={staticFile(src)} muted={volume === undefined} volume={volume} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${s})`, transformOrigin: pos }}
          delayRenderTimeoutInMilliseconds={60000} />
      </Sequence>
      {grade > 0 && <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(253,250,245,.9) 0%, rgba(253,250,245,0) 30%, rgba(253,250,245,0) 100%)', opacity: grade * 5 }} />}
      {credit && <ClipCredit credit={credit} platform={platform} />}
    </AbsoluteFill>
  )
}
