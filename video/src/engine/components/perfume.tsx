// Perfume building blocks for video, following the app's rules: the bottle is the hero (frameless photo
// multiplied onto the warm mat), scores in mono, data colours only as small marks.
import type { CSSProperties } from 'react'
import { Img, staticFile, useCurrentFrame } from 'remotion'
import { font, type } from '../fonts'
import { prog } from '../motion'
import { gradients, houseTag, medals, radius, status, tones, type Tone } from '../theme'

export interface PerfumeLite {
  id: number; name: string; brand: string; year?: number | null; votes?: number | null; rating?: number | null
  img?: string | null; tags?: string[]
}

/** The bottle photo on the warm mat. Never transform the <Img> itself (keeps multiply blending intact). */
export function BottleTile({ p, size = 300, round = radius.xl, style, pad = 0.9 }: { p: PerfumeLite; size?: number; round?: number; style?: CSSProperties; pad?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: round, background: gradients.mat, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, ...style }}>
      {p.img && <Img src={staticFile(p.img)} style={{ height: `${pad * 100}%`, width: `${pad * 100}%`, objectFit: 'contain', mixBlendMode: 'multiply' }} />}
    </div>
  )
}

/** Name + brand block. */
export function PerfumeTitle({ p, size = 54, tone = 'light', align = 'left' }: { p: PerfumeLite; size?: number; tone?: Tone; align?: 'left' | 'center' }) {
  const t = tones[tone]
  return (
    <div style={{ textAlign: align }}>
      <div style={{ ...type.body, fontSize: size * 0.48, color: t.muted, fontWeight: 500, marginBottom: size * 0.08 }}>{p.brand}</div>
      <div style={{ ...type.h1, fontSize: size, color: t.fg }}>{p.name}</div>
    </div>
  )
}

/** House-type pill (Niche / Designer / Dupe house / ME): 1px border + tinted text, like TagBadges. */
export function TagChip({ tag, size = 26 }: { tag: string; size?: number }) {
  const t = houseTag[tag]
  if (!t) return null
  return (
    <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: size, color: t.color, border: `2px solid ${t.color}55`,
      background: `${t.color}12`, borderRadius: 999, padding: `${size * 0.18}px ${size * 0.6}px`, whiteSpace: 'nowrap' }}>{t.label}</span>
  )
}

export function Chip({ children, size = 28, tone = 'light', active, style }: { children: React.ReactNode; size?: number; tone?: Tone; active?: boolean; style?: CSSProperties }) {
  const t = tones[tone]
  return (
    <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: size, borderRadius: 999, padding: `${size * 0.3}px ${size * 0.75}px`,
      background: active ? t.fg : t.card, color: active ? t.bg : t.fg, border: `2px solid ${active ? t.fg : t.border}`, whiteSpace: 'nowrap', ...style }}>{children}</span>
  )
}

/** Rank badge: medal colours for 1-3 only. */
export function Rank({ n, size = 56 }: { n: number; size?: number }) {
  const c = n === 1 ? medals.gold : n === 2 ? medals.silver : n === 3 ? medals.bronze : undefined
  return (
    <div style={{ width: size, height: size, borderRadius: 999, background: c ?? tones.light.subtle, color: c ? '#fff' : tones.light.muted,
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...type.mono, fontSize: size * 0.5, fontWeight: 600, flexShrink: 0 }}>{n}</div>
  )
}

/** Note photo in a circle with its name under it (the pyramid's NoteTile). */
export function NoteBubble({ name, img, size = 150, tone = 'light', label = true }: { name: string; img?: string | null; size?: number; tone?: Tone; label?: boolean }) {
  const t = tones[tone]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.1, width: size * 1.3 }}>
      <div style={{ width: size, height: size, borderRadius: 999, overflow: 'hidden', background: '#fff', border: `3px solid ${t.border}` }}>
        {img && <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
      </div>
      {label && <div style={{ ...type.body, fontSize: size * 0.2, color: t.fg, fontWeight: 500, textAlign: 'center', whiteSpace: 'nowrap' }}>{name}</div>}
    </div>
  )
}

/** ScoreRing: thin ring gauge, red (<=50%) -> yellow (~70%) -> green (>=90%). Draws itself from `start`. */
export function ScoreRing({ value, size = 220, start = 0, dur = 30, tone = 'light', stroke = 14 }: { value: number; size?: number; start?: number; dur?: number; tone?: Tone; stroke?: number }) {
  const frame = useCurrentFrame()
  const p = prog(frame, start, dur)
  const v = value * p
  const color = value >= 0.9 ? status.success : value >= 0.7 ? status.warning : status.destructive
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={tones[tone].subtle} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${c * v} ${c}`} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...type.mono, fontSize: size * 0.27, color: tones[tone].fg }}>
        {Math.round(v * 100)}%
      </div>
    </div>
  )
}

/** One horizontal bar (accords, shares). `fill` 0..1 animates from `start`. */
export function Bar({ fill, color, start = 0, dur = 24, height = 22, track, style }: { fill: number; color: string; start?: number; dur?: number; height?: number; track?: string; style?: CSSProperties }) {
  const frame = useCurrentFrame()
  const p = prog(frame, start, dur)
  return (
    <div style={{ height, borderRadius: 999, background: track ?? tones.light.subtle, overflow: 'hidden', ...style }}>
      <div style={{ height: '100%', width: `${fill * p * 100}%`, background: color, borderRadius: 999 }} />
    </div>
  )
}

/** Star + rating + votes in the app's style. */
export function Rating({ rating, votes, size = 30, tone = 'light' }: { rating?: number | null; votes?: number | null; size?: number; tone?: Tone }) {
  if (!rating) return null
  return (
    <span style={{ ...type.mono, fontSize: size, color: tones[tone].fg, display: 'inline-flex', alignItems: 'center', gap: size * 0.25 }}>
      <span style={{ color: medals.gold }}>★</span>{rating.toFixed(2)}
      {votes ? <span style={{ color: tones[tone].muted }}>({votes.toLocaleString('en-US')})</span> : null}
    </span>
  )
}
