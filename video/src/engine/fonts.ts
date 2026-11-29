// Geist (UI, headings and numbers), Instrument Serif (rare editorial accent).
// Numbers: Geist with tabular figures (fixed width, so counters don't jiggle). Not Geist Mono: its slashed zero
// was rejected by the owner (2026-11-29).
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist'
import { loadFont as loadSerif } from '@remotion/google-fonts/InstrumentSerif'

const sans = loadGeist('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] })
const serif = loadSerif('italic', { weights: ['400'], subsets: ['latin'] })

export const font = {
  sans: `${sans.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  /** numbers that read as a score: Geist, tabular figures (see `type.mono`) */
  mono: `${sans.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  serif: `${serif.fontFamily}, Georgia, serif`,
}

/** Heading styles from the design system: 600-800 weight, negative tracking. */
export const type = {
  display: { fontFamily: font.sans, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 0.98 },
  h1: { fontFamily: font.sans, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.05 },
  h2: { fontFamily: font.sans, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.12 },
  body: { fontFamily: font.sans, fontWeight: 450, letterSpacing: '-0.005em', lineHeight: 1.3 },
  mono: { fontFamily: font.mono, fontWeight: 600, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' as const, fontFeatureSettings: '"tnum" 1, "zero" 0' },
} as const
