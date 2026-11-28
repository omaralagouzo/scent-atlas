// The Scent Atlas mark (same geometry as web/src/components/brand.tsx), plus an animated "unfold".
import { useId } from 'react'
import { useCurrentFrame } from 'remotion'
import { font } from '../fonts'
import { prog, useSpringAt } from '../motion'

export const WINGS = [
  'M8 -8C13 -68 49 -118 99 -126C95 -68 63 -22 8 -8Z',
  'M8 8C11.3 47.6 35.06 80.6 68.06 85.88C65.42 47.6 44.3 17.24 8 8Z',
  'M-8 -8C-13 -68 -49 -118 -99 -126C-95 -68 -63 -22 -8 -8Z',
  'M-8 8C-11.3 47.6 -35.06 80.6 -68.06 85.88C-65.42 47.6 -44.3 17.24 -8 8Z',
]

/** The app-icon tile. With `animateFrom`, the tile springs in and the four wings unfold one by one. */
export function Logo({ size = 96, grain = true, animateFrom }: { size?: number; grain?: boolean; animateFrom?: number }) {
  const frame = useCurrentFrame()
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const animated = animateFrom !== undefined
  const tile = useSpringAt(animateFrom ?? 0, 'bouncy')
  const tileScale = animated ? tile : 1
  // wing order: upper right, upper left, lower right, lower left
  const order = [0, 2, 1, 3]
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} style={{ display: 'block', transform: `scale(${tileScale})` }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A4D" />
          <stop offset=".5" stopColor="#F77F2F" />
          <stop offset="1" stopColor="#E0651F" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <rect x="-100" y="-100" width="200" height="200" rx="46" />
        </clipPath>
        {grain && (
          <filter id={`n${id}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="3" intercept="-1" />
              <feFuncG type="linear" slope="3" intercept="-1" />
              <feFuncB type="linear" slope="3" intercept="-1" />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
          </filter>
        )}
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect x="-100" y="-100" width="200" height="200" fill={`url(#g${id})`} />
        {grain && <rect x="-100" y="-100" width="200" height="200" filter={`url(#n${id})`} opacity="0.15" />}
      </g>
      <g transform="translate(0 15.15) scale(0.7551)" fill="#fff">
        {WINGS.map((d, i) => {
          const t = animated ? prog(frame, (animateFrom ?? 0) + 6 + order.indexOf(i) * 3, 14) : 1
          return <path key={d} d={d} style={{ transform: `scale(${t}) rotate(${(1 - t) * (i < 2 ? -25 : 25)}deg)`, transformOrigin: '0 0', opacity: t }} />
        })}
      </g>
    </svg>
  )
}

/** The moth alone, in the current colour. */
export function Glyph({ size = 40, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg viewBox="-102 -129 204 218" height={size} width={(size * 204) / 218} fill={color} style={{ display: 'block' }}>
      {WINGS.map((d) => <path key={d} d={d} />)}
    </svg>
  )
}

export function Wordmark({ size = 48, color }: { size?: number; color?: string }) {
  return (
    <span style={{ fontFamily: font.sans, fontWeight: 600, letterSpacing: '-0.04em', fontSize: size, color, lineHeight: 1 }}>
      Scent Atlas
    </span>
  )
}

/** Logo + wordmark lockup. */
export function Lockup({ size = 56, color, animateFrom }: { size?: number; color?: string; animateFrom?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.32 }}>
      <Logo size={size} animateFrom={animateFrom} grain={size >= 24} />
      <Wordmark size={size * 0.62} color={color} />
    </div>
  )
}
