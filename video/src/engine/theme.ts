// Scent Atlas design tokens for video, mirrored from web/src/index.css (keep in sync; see docs/DESIGN.md).
// Same colour budget as the app: sand canvas, ink for emphasis, ember only for brand moments and
// at most one call to action, data colours (accords, notes, house tags) only as small marks.

export const ember = {
  50: '#fff7f0', 100: '#ffecdb', 200: '#ffd5b3', 300: '#ffb983', 400: '#ff9b52',
  500: '#f77f2f', 600: '#e0651f', 700: '#b94e18', 800: '#923f19', 900: '#763518',
} as const

export const sand = {
  25: '#fdfbf9', 50: '#faf7f3', 100: '#f4efe9', 200: '#ebe4dc', 300: '#dbd2c8', 400: '#b6aca1',
  500: '#8f857a', 600: '#6f665d', 700: '#554d46', 800: '#39332e', 850: '#2a2521', 900: '#201c19', 950: '#151210',
} as const

export type Tone = 'light' | 'dark' | 'brand'

/** Semantic colours per tone. `brand` is the ember surface (logo, end card) and uses white type. */
export const tones = {
  light: {
    bg: sand[25], card: '#ffffff', fg: sand[900], muted: sand[600], border: sand[200], subtle: sand[100],
    accent: ember[600], accentSoft: ember[100],
  },
  dark: {
    bg: sand[950], card: '#1b1714', fg: '#f6f1eb', muted: '#a69c92', border: '#2e2824', subtle: '#241f1c',
    accent: ember[400], accentSoft: '#3a2416',
  },
  brand: {
    bg: ember[500], card: 'rgba(255,255,255,.14)', fg: '#ffffff', muted: 'rgba(255,255,255,.78)',
    border: 'rgba(255,255,255,.28)', subtle: 'rgba(255,255,255,.12)', accent: '#ffffff', accentSoft: 'rgba(255,255,255,.18)',
  },
} as const

export const status = { success: '#2b9a66', warning: '#c98a12', destructive: '#dc3d3a', info: '#3b7fd9' }
export const medals = { gold: '#d9a52c', silver: '#9aa3b0', bronze: '#c47f4a' }
export const noteLayer = { top: '#c99212', middle: '#cb5276', base: '#96643c', general: '#5a7a99' }
export const houseTag: Record<string, { label: string; color: string }> = {
  niche: { label: 'Niche', color: '#7a4fb0' },
  designer: { label: 'Designer', color: '#2d6aa6' },
  dupe: { label: 'Dupe house', color: '#b4561e' },
  middle_eastern: { label: 'Middle Eastern', color: '#1f7f63' },
  middle_eastern_original: { label: 'ME original', color: '#357f2d' },
  middle_eastern_dupe: { label: 'ME dupe', color: '#8d6a0b' },
}

export const gradients = {
  brand: 'linear-gradient(135deg, #ff9a4d 0%, #f77f2f 50%, #e0651f 100%)',
  /** bottle backdrop (bg-mat): warm, a touch lighter in the middle */
  mat: 'radial-gradient(circle at 50% 42%, #fbf8f2, #ece4d5)',
  /** dark scenes: a directional shift only, no glow */
  dark: `linear-gradient(170deg, ${sand[900]} 0%, ${sand[950]} 70%)`,
  /** mesh-soft: personal / summary moments, at most one per video */
  meshSoft: [
    'radial-gradient(60% 90% at 0% 0%, #f9dccb 0%, transparent 70%)',
    'radial-gradient(50% 80% at 100% 10%, #f6dde2 0%, transparent 70%)',
    'radial-gradient(60% 90% at 70% 100%, #fae3cf 0%, transparent 70%)',
    'radial-gradient(50% 80% at 20% 100%, #f5dfe0 0%, transparent 70%)',
  ].join(','),
}

export const radius = { sm: 8, md: 10, lg: 14, xl: 20, '2xl': 26, squircle: '23%' }

/** 1080x1920 vertical. Keep anything important inside SAFE (Reels / TikTok / Shorts UI covers the rest). */
export const FRAME = { w: 1080, h: 1920, fps: 30 }
export const SAFE = { top: 250, bottom: 1520, left: 72, right: 960 }
