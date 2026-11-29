// Playback of scripted app recordings (scripts/record_app.cjs): full frame (ScreenRec) or as a split-screen panel
// (RecWindow), with touch indicators.
//
// Timing: a clip plays recording frames `from`..`to` in `dur` video frames. Scrolls (the manifest's `marks`) always
// play at real speed, one recording frame per video frame; only the rest (typing, pauses) is sped up or slowed down
// to fit. Resampling a fast scroll at a non-whole speed skips or repeats frames, and that judder reads as flicker.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { easeInOut, prog } from '../motion'
import { FRAME } from '../theme'

export interface RecManifest {
  flow: string; frames: number; width: number; height: number
  taps: { frame: number; x: number; y: number }[]
  marks?: { kind: string; start: number; end: number }[]
}

/** Which part of a recording to play, and in how many video frames. */
export interface Clip { from: number; to: number; dur: number }

/** Keyframes [video frame, recording frame] for a clip: scroll marks 1:1, everything else evenly stretched. */
export function clipKeys(rec: RecManifest, { from, to, dur }: Clip): [number, number][] {
  const scrolls = (rec.marks ?? []).filter((m) => m.kind === 'scroll' && m.start >= from && m.end <= to)
  const fixed = scrolls.reduce((a, m) => a + (m.end - m.start), 0)
  const restRec = Math.max(1, to - from - fixed)
  const k = Math.max(0.25, (dur - fixed) / restRec) // video frames per recording frame outside scrolls
  const keys: [number, number][] = [[0, from]]
  let local = 0
  let cur = from
  for (const m of scrolls) {
    local += (m.start - cur) * k
    keys.push([local, m.start])
    local += m.end - m.start
    keys.push([local, m.end])
    cur = m.end
  }
  keys.push([local + (to - cur) * k, to])
  return keys
}

function useClip(rec: RecManifest, clip: Clip) {
  const frame = useCurrentFrame()
  const keys = clipKeys(rec, clip)
  const opt = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
  const pos = interpolate(frame, keys.map((p) => p[0]), keys.map((p) => p[1]), opt)
  const idx = Math.max(1, Math.min(rec.frames, Math.round(pos)))
  /** video frame (in this clip) at which a recording frame is shown */
  const localOf = (recFrame: number) => interpolate(recFrame, keys.map((p) => p[1]), keys.map((p) => p[0]), opt)
  return { frame, idx, localOf }
}

const src = (rec: RecManifest, idx: number) => staticFile(`rec/${rec.flow}/${String(idx).padStart(4, '0')}.jpg`)

export function ScreenRec({ rec, clip, zoom }: {
  rec: RecManifest
  clip: Clip
  /** push in: scale `to` around (x, y) (0..1 of the frame) between video frames `start` and `start + dur` of the clip */
  zoom?: { x: number; y: number; to: number; start: number; dur: number }
}) {
  const { frame, idx, localOf } = useClip(rec, clip)
  const z = zoom ? interpolate(prog(frame, zoom.start, zoom.dur, easeInOut), [0, 1], [1, zoom.to]) : 1
  const h = (FRAME.w / rec.width) * rec.height
  return (
    <AbsoluteFill style={{ background: '#fdfbf9', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: (FRAME.h - h) / 2, width: FRAME.w, height: h, transform: `scale(${z})`,
        transformOrigin: zoom ? `${zoom.x * 100}% ${zoom.y * 100}%` : 'center' }}>
        <Img src={src(rec, idx)} style={{ width: '100%', height: '100%' }} />
        <Taps rec={rec} frame={frame} localOf={localOf} />
      </div>
    </AbsoluteFill>
  )
}

/**
 * Split-screen window onto a recording: the recording is shown at full width inside a panel (top..top+height),
 * offset so that css y `y` of the app sits at the top of the window. The window does not move: never pan while the
 * recording scrolls, two opposing motions read as flicker.
 */
export function RecWindow({ rec, clip, top, height, y }: { rec: RecManifest; clip: Clip; top: number; height: number; y: number }) {
  const { frame, idx, localOf } = useClip(rec, clip)
  const scale = FRAME.w / rec.width
  const cssToPx = (rec.width / 430) * scale
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, height, overflow: 'hidden', borderRadius: '48px 48px 0 0',
      boxShadow: '0 -18px 40px -24px rgba(32,28,25,.35)', border: '2px solid #ebe4dc', borderBottom: 'none', background: '#fdfbf9' }}>
      <div style={{ position: 'absolute', left: 0, top: -y * cssToPx, width: FRAME.w, height: rec.height * scale }}>
        <Img src={src(rec, idx)} style={{ width: '100%', height: '100%' }} />
        <Taps rec={rec} frame={frame} localOf={localOf} />
      </div>
    </div>
  )
}

/** Touch indicator: a finger press for 6 frames before the tap, then a ring expanding for 14. In video frames. */
function Taps({ rec, frame, localOf }: { rec: RecManifest; frame: number; localOf: (r: number) => number }) {
  return (
    <>
      {rec.taps.map((t) => {
        const local = frame - localOf(t.frame)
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

/** The video frame (within the clip) at which a recording frame is shown: for syncing graphics and sounds. */
export function clipLocal(rec: RecManifest, clip: Clip, recFrame: number) {
  const keys = clipKeys(rec, clip)
  return Math.round(interpolate(recFrame, keys.map((p) => p[1]), keys.map((p) => p[0]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
}
