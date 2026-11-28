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
        <Taps rec={rec} idx={idx} speed={speed} />
      </div>
    </AbsoluteFill>
  )
}

/**
 * Split-screen window onto a recording: the recording is shown at full width inside a panel (top..top+height) and
 * pans so the part that matters stays in view. `pan` = [recording frame, css y at the top of the window] stops,
 * in recording frames (the same numbers as the manifest's taps), so changing `speed` keeps them in sync.
 */
export function RecWindow({ rec, from = 1, speed = 1, top, height, pan }: {
  rec: RecManifest; from?: number; speed?: number; top: number; height: number; pan: [number, number][]
}) {
  const frame = useCurrentFrame()
  const pos = from + frame * speed
  const idx = Math.max(1, Math.min(rec.frames, Math.floor(pos)))
  const scale = FRAME.w / rec.width
  const cssToPx = (rec.width / 430) * scale
  const y = pan.length > 1
    ? interpolate(pos, pan.map((p) => p[0]), pan.map((p) => p[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut })
    : pan[0][1]
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, height, overflow: 'hidden', borderRadius: '48px 48px 0 0',
      boxShadow: '0 -18px 40px -24px rgba(32,28,25,.35)', border: '2px solid #ebe4dc', borderBottom: 'none', background: '#fdfbf9' }}>
      <div style={{ position: 'absolute', left: 0, top: -y * cssToPx, width: FRAME.w, height: rec.height * scale }}>
        <Img src={staticFile(`rec/${rec.flow}/${String(idx).padStart(4, '0')}.jpg`)} style={{ width: '100%', height: '100%' }} />
        <Taps rec={rec} idx={idx} speed={speed} />
      </div>
    </div>
  )
}

function Taps({ rec, idx, speed }: { rec: RecManifest; idx: number; speed: number }) {
  return (
    <>
      {rec.taps.map((t) => {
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
    </>
  )
}
