// Geist (UI + headings), Geist Mono (anything that reads as a score), Instrument Serif (rare editorial accent).
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist'
import { loadFont as loadGeistMono } from '@remotion/google-fonts/GeistMono'
import { loadFont as loadSerif } from '@remotion/google-fonts/InstrumentSerif'

const sans = loadGeist('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] })
const mono = loadGeistMono('normal', { weights: ['400', '500', '600'], subsets: ['latin'] })
const serif = loadSerif('italic', { weights: ['400'], subsets: ['latin'] })

export const font = {
  sans: `${sans.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  mono: `${mono.fontFamily}, ui-monospace, monospace`,
  serif: `${serif.fontFamily}, Georgia, serif`,
}

/** Heading styles from the design system: 600-800 weight, negative tracking. */
export const type = {
  display: { fontFamily: font.sans, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 0.98 },
  h1: { fontFamily: font.sans, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.05 },
  h2: { fontFamily: font.sans, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.12 },
  body: { fontFamily: font.sans, fontWeight: 450, letterSpacing: '-0.005em', lineHeight: 1.3 },
  mono: { fontFamily: font.mono, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' as const },
} as const
