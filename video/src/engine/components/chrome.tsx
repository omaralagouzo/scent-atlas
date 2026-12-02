// Things that sit on top of every story: the watermark, the progress rail, source notes, captions, the phone.
import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { type } from '../fonts'
import { easeInOut, prog } from '../motion'
import { ember, sand, tones, type Tone } from '../theme'
import { Logo } from './brand'

/** Small logo + name, top left, inside the safe area. */
export function Watermark({ tone = 'light', chip = false }: { tone?: Tone; chip?: boolean }) {
  // chip: a frosted pill behind the logo, for full-screen photos
  return (
    <div style={{ position: 'absolute', top: chip ? 140 : 150, left: chip ? 60 : 72, display: 'flex', alignItems: 'center', gap: 14, opacity: 0.95,
      ...(chip ? { padding: '10px 22px 10px 12px', borderRadius: 999, background: 'rgba(253,250,245,.82)', boxShadow: '0 10px 24px -14px rgba(40,30,20,.5)', backdropFilter: 'blur(8px)' } : {}) }}>
      <Logo size={44} />
      <span style={{ ...type.h2, fontSize: 30, letterSpacing: '-0.04em', color: tones[tone].fg }}>Scent Atlas</span>
    </div>
  )
}

/** Thin progress rail under the watermark: tells viewers there is a payoff coming. */
export function ProgressRail() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const t = frame / (durationInFrames - 1)
  return (
    <div style={{ position: 'absolute', top: 216, left: 72, right: 72, height: 6, borderRadius: 999, background: 'rgba(143,133,122,.28)' }}>
      <div style={{ width: `${t * 100}%`, height: '100%', borderRadius: 999, background: ember[500] }} />
    </div>
  )
}

/** Data source line, bottom of the safe area. Every stat on screen names where it came from. */
export function Source({ children, tone = 'light', start = 0, top = 1470 }: { children: ReactNode; tone?: Tone; start?: number; top?: number }) {
  const frame = useCurrentFrame()
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top, ...type.body, fontSize: 24, color: tones[tone].muted, opacity: prog(frame, start, 12) * 0.9 }}>
      {children}
    </div>
  )
}

/**
 * A phone showing a full-page app screenshot (captured at 430 css px wide, 2.5x) that scrolls between stops.
 * stops: [frame, cssY] pairs - the page scrolls so that cssY sits at the top of the screen at that frame.
 */
export function Phone({ src, stops, width = 700, style, children }: { src: string; stops: [number, number][]; width?: number; style?: CSSProperties; children?: ReactNode }) {
  const frame = useCurrentFrame()
  const cssW = 430
  const scale = (width - 28) / cssW
  const height = width * 2.05
  const frames = stops.map((s) => s[0])
  const ys = stops.map((s) => s[1])
  const y = stops.length > 1 ? interpolate(frame, frames, ys, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut }) : ys[0]
  return (
    <div style={{ width, height, borderRadius: 86, background: sand[900], padding: 14, boxShadow: '0 40px 80px -30px rgba(32,28,25,.45), 0 12px 24px -12px rgba(32,28,25,.3)', ...style }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 72, overflow: 'hidden', position: 'relative', background: sand[25] }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: -y * scale, width: cssW * scale }} />
        <div style={{ position: 'absolute', top: 18, left: '50%', width: 150, height: 44, marginLeft: -75, borderRadius: 999, background: sand[950] }} />
        {children}
      </div>
    </div>
  )
}

/** Burned-in caption for the voiceover (bottom of the safe area). Shows the cue active at this frame. */
export function Captions({ cues, tone = 'light' }: { cues: { from: number; to: number; text: string }[]; tone?: Tone }) {
  const frame = useCurrentFrame()
  const cue = cues.find((c) => frame >= c.from && frame < c.to)
  if (!cue) return null
  const p = prog(frame, cue.from, 6)
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 1380, display: 'flex', justifyContent: 'center', opacity: p }}>
        <span style={{ ...type.h2, fontSize: 40, lineHeight: 1.25, textAlign: 'center', color: '#fff', background: 'rgba(21,18,16,.78)', padding: '10px 22px', borderRadius: 16,
          boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{cue.text}</span>
      </div>
    </AbsoluteFill>
  )
}

/** Wraps the main column of a scene inside the safe area. */
export function Safe({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: 'absolute', left: 72, right: 72, top: 270, bottom: 400, display: 'flex', flexDirection: 'column', ...style }}>{children}</div>
}

/** Ink callout card over a screen recording: pops in at `at`, leaves at `until`. */
export function Callout({ children, at = 0, until, top = 270, size = 50 }: { children: ReactNode; at?: number; until?: number; top?: number; size?: number }) {
  const frame = useCurrentFrame()
  const p = prog(frame, at, 10)
  const q = until !== undefined ? prog(frame, until, 8) : 0
  if (p <= 0 || q >= 1) return null
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top, display: 'flex', justifyContent: 'center', opacity: p * (1 - q),
      transform: `translateY(${(1 - p) * 24 - q * 16}px) scale(${0.96 + 0.04 * p})` }}>
      <div style={{ ...type.h1, fontSize: size, lineHeight: 1.12, color: '#fff', background: sand[900], padding: '26px 36px', borderRadius: 30, textAlign: 'center',
        boxShadow: '0 24px 48px -24px rgba(21,18,16,.6)' }}>{children}</div>
    </div>
  )
}
