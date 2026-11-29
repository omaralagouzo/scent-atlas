// Third-party media inside our frame: a short social clip (or a still) in a rounded card, always credited.
// Clips are muted (our voice plays over them), short (2-4 s) and cut to public/clips/<story>/ (not committed).
import type { CSSProperties } from 'react'
import { Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { font, type } from '../fonts'
import { prog } from '../motion'
import { sand } from '../theme'

export function Credit({ handle, where = 'TikTok', light }: { handle: string; where?: string; light?: boolean }) {
  return (
    <span style={{ ...type.body, fontFamily: font.sans, fontWeight: 600, fontSize: 24, color: light ? sand[900] : '#fff',
      background: light ? 'rgba(255,255,255,.85)' : 'rgba(21,18,16,.62)', padding: '6px 14px', borderRadius: 999, whiteSpace: 'nowrap' }}>
      {handle} · {where}
    </span>
  )
}

/**
 * A clip (or still) card that pops in at `at`. `video` plays from its start when the card appears.
 * Cover-fits the box; `focus` sets object-position (e.g. '50% 30%').
 */
export function ClipCard({ video, still, credit, where, at = 0, until, width, height, radius = 36, focus = '50% 50%', style, rate = 1 }: {
  video?: string; still?: string; credit?: string; where?: string; at?: number; until?: number
  width: number; height: number; radius?: number; focus?: string; style?: CSSProperties; rate?: number
}) {
  const frame = useCurrentFrame()
  if (frame < at - 1 || (until !== undefined && frame > until + 8)) return null
  const p = prog(frame, at, 12)
  const q = until !== undefined ? prog(frame, until, 8) : 0
  const fit: CSSProperties = { width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus }
  return (
    <div style={{ width, height, borderRadius: radius, overflow: 'hidden', position: 'relative', background: sand[900],
      boxShadow: '0 30px 60px -30px rgba(21,18,16,.55)', opacity: p * (1 - q), transform: `translateY(${(1 - p) * 40}px) scale(${0.96 + 0.04 * p})`, ...style }}>
      {video && (
        // the clip starts (frame 0) when the card appears
        <Sequence from={Math.max(0, at)} layout="none">
          <OffthreadVideo src={staticFile(video)} muted playbackRate={rate} style={fit} delayRenderTimeoutInMilliseconds={60000} />
        </Sequence>
      )}
      {still && <Img src={staticFile(still)} style={fit} />}
      {credit && <div style={{ position: 'absolute', left: 18, bottom: 18 }}><Credit handle={credit} where={where} /></div>}
    </div>
  )
}
