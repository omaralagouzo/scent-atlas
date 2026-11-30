import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill } from 'remotion'
import { gradients, tones, type Tone } from '../theme'
import { font } from '../fonts'

/** 15% monochrome static, for brand (ember) surfaces only (docs/DESIGN.md "No glare"). */
export function Grain({ opacity = 0.15 }: { opacity?: number }) {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity }}>
      <svg width="100%" height="100%">
        <filter id="grain-f" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-f)" />
      </svg>
    </AbsoluteFill>
  )
}

const bgFor: Record<Tone, string> = {
  light: tones.light.bg,
  dark: gradients.dark,
  brand: gradients.brand,
}

/** A full-frame scene background in one of the three tones. `soft` = mesh-soft (one summary moment per video). */
export function Canvas({ tone = 'light', soft, children, style }: { tone?: Tone; soft?: boolean; children?: ReactNode; style?: CSSProperties }) {
  const background = soft ? `${gradients.meshSoft}, #fbe6d6` : bgFor[tone]
  return (
    <AbsoluteFill style={{ background, color: tones[tone].fg, fontFamily: font.sans, ...style }}>
      {children}
      {tone === 'brand' && <Grain />}
    </AbsoluteFill>
  )
}
