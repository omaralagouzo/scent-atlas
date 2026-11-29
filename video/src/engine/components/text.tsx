import type { CSSProperties } from 'react'
import { useCurrentFrame } from 'remotion'
import { font, type } from '../fonts'
import { easeOut, prog } from '../motion'
import { tones, type Tone } from '../theme'

type Kind = 'plain' | 'accent' | 'strike' | 'muted' | 'serif'
interface Word { text: string; kind: Kind }

/**
 * Markup for kinetic lines:  *word* = accent (ember),  ~word~ = struck through,  _word_ = muted,
 * ^word^ = Instrument Serif italic (editorial accent),  newline = line break. Markers may span words: "*not a fluke*".
 */
export function parse(text: string): Word[][] {
  return text.split('\n').map((line) => {
    const out: Word[] = []
    let kind: Kind = 'plain'
    for (const raw of line.split(' ').filter(Boolean)) {
      let w = raw
      let k: Kind = kind
      const open = { '*': 'accent', '~': 'strike', _: 'muted', '^': 'serif' } as const
      const first = w[0] as keyof typeof open
      if (open[first] && kind === 'plain') { k = open[first]; w = w.slice(1); kind = k }
      const last = w.replace(/[.,!?:;]+$/, '').slice(-1) as keyof typeof open
      if (open[last] && open[last] === kind) {
        const punct = w.match(/[.,!?:;]+$/)?.[0] ?? ''
        w = w.slice(0, w.length - punct.length - 1) + punct
        kind = 'plain'
      }
      out.push({ text: w, kind: k })
    }
    return out
  })
}

export interface KineticProps {
  text: string
  start?: number
  /** frames between words */
  stagger?: number
  size?: number
  tone?: Tone
  align?: 'left' | 'center'
  weight?: number
  lineHeight?: number
  style?: CSSProperties
  /** frame at which the whole block leaves (fade + rise) */
  out?: number
}

/** Words rise out of a mask one after another: the house style for on-screen lines. */
export function Kinetic({ text, start = 0, stagger = 3, size = 92, tone = 'light', align = 'left', weight = 700, lineHeight = 1.04, style, out }: KineticProps) {
  const frame = useCurrentFrame()
  const t = tones[tone]
  const lines = parse(text)
  let i = 0
  const leave = out !== undefined ? prog(frame, out, 10) : 0
  return (
    <div style={{ ...type.display, fontSize: size, fontWeight: weight, lineHeight, textAlign: align, color: t.fg,
      opacity: 1 - leave, transform: `translateY(${-leave * 30}px)`, ...style }}>
      {lines.map((words, li) => (
        <div key={li} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.24 }}>
          {words.map((w, wi) => {
            const at = start + i++ * stagger
            const p = prog(frame, at, 14, easeOut)
            const color = w.kind === 'accent' ? t.accent : w.kind === 'muted' ? t.muted : t.fg
            const strike = w.kind === 'strike' ? prog(frame, at + 10, 10) : 0
            const serif = w.kind === 'serif'
            return (
              <span key={wi} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.12, marginBottom: -size * 0.12, position: 'relative' }}>
                <span style={{
                  display: 'inline-block', transform: `translateY(${(1 - p) * 105}%)`, color,
                  ...(serif ? { fontFamily: font.serif, fontWeight: 400, fontStyle: 'italic', letterSpacing: '-0.01em', fontSize: size * 1.08 } : {}),
                  opacity: w.kind === 'strike' ? 1 - strike * 0.55 : 1,
                }}>{w.text}</span>
                {w.kind === 'strike' && (
                  <span style={{ position: 'absolute', left: -4, right: -4, top: '50%', height: Math.max(6, size * 0.08), background: t.accent,
                    transform: `scaleX(${strike})`, transformOrigin: 'left center', borderRadius: 4 }} />
                )}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/** A number that counts up in Geist Mono. */
export function Counter({ from = 0, to, start = 0, dur = 30, decimals = 0, prefix = '', suffix = '', size = 160, color, style }: {
  from?: number; to: number; start?: number; dur?: number; decimals?: number; prefix?: string; suffix?: string; size?: number; color?: string; style?: CSSProperties
}) {
  const frame = useCurrentFrame()
  const v = from + (to - from) * prog(frame, start, dur, easeOut)
  const txt = v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span style={{ ...type.mono, fontSize: size, lineHeight: 1, color, fontWeight: 500, ...style }}>
      {prefix}{txt}{suffix}
    </span>
  )
}

/** Small uppercase-free label above a section ("Smells like", "Data: Scent Atlas catalog"). */
export function Label({ children, tone = 'light', size = 30, style }: { children: React.ReactNode; tone?: Tone; size?: number; style?: CSSProperties }) {
  return <div style={{ ...type.body, fontSize: size, color: tones[tone].muted, fontWeight: 500, ...style }}>{children}</div>
}
