// Full-frame playback of a scripted app recording (scripts/record_app.cjs) with touch indicators and an optional
// slow push-in ("zoom") toward a point of interest. The recording is 1075x1910 (9:16), so it fills the frame.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { easeInOut, prog } from '../motion'
import { FRAME } from '../theme'

export interface RecManifest { flow: string; frames: number; width: number; height: number; taps: { frame: number; x: number; y: number }[] }

export function ScreenRec({ rec, from = 1, speed = 1, zoom }: {
  rec: RecManifest
  /** first recording frame to show (1-based) */
  from?: number
  speed?: number
  /** push in: scale `to` around (x, y) (0..1 of the frame) between local frames `start` and `start + dur` */
  zoom?: { x: number; y: number; to: number; start: number; dur: number }
}) {
  const frame = useCurrentFrame()
  const idx = Math.max(1, Math.min(rec.frames, Math.floor(from + frame * speed)))
  const z = zoom ? interpolate(prog(frame, zoom.start, zoom.dur, easeInOut), [0, 1], [1, zoom.to]) : 1
  const h = (FRAME.w / rec.width) * rec.height
  return (
    <AbsoluteFill style={{ background: '#fdfbf9', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: (FRAME.h - h) / 2, width: FRAME.w, height: h, transform: `scale(${z})`,
        transformOrigin: zoom ? `${zoom.x * 100}% ${zoom.y * 100}%` : 'center' }}>
        <Img src={staticFile(`rec/${rec.flow}/${String(idx).padStart(4, '0')}.jpg`)} style={{ width: '100%', height: '100%' }} />
        {rec.taps.map((t) => {
          // the tap is recorded at t.frame; show the touch from 4 frames before to 10 after, in recording time
          const local = (idx - t.frame) / speed
          if (local < -6 || local > 14) return null
          const p = prog(local, -6, 6)
          const r = prog(local, 0, 14)
          return (
            <div key={t.frame} style={{ position: 'absolute', left: `${t.x * 100}%`, top: `${t.y * 100}%` }}>
              <div style={{ position: 'absolute', width: 84, height: 84, marginLeft: -42, marginTop: -42, borderRadius: 999,
                background: 'rgba(32,28,25,.28)', border: '3px solid rgba(255,255,255,.9)', opacity: p * (1 - r), transform: `scale(${1 - 0.2 * p})` }} />
              <div style={{ position: 'absolute', width: 84, height: 84, marginLeft: -42, marginTop: -42, borderRadius: 999,
                border: '4px solid rgba(32,28,25,.5)', opacity: (1 - r) * (local > 0 ? 1 : 0), transform: `scale(${1 + r * 1.4})` }} />
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}
