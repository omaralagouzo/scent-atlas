// Kinetic voiceover lines (the studied "explainer" caption grammar, in our type): the spoken phrase builds on screen
// as it is said. A small lowercase lead-in, then the stressed word(s) in big caps that snap from blurred to sharp,
// with a marker highlight wiping in behind them a beat later. The whole card leaves with blur + drift when the next
// one starts. Highlight colours carry meaning: an accord's own colour when the word is an accord, ember-soft for the
// twist, sand for numbers.
import { Fragment } from 'react'
import { interpolate, useCurrentFrame } from 'remotion'
import { font } from '../fonts'
import { useCue } from '../story'
import { sand } from '../theme'
import capsWidths from '../../data/caps-widths.json'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const expo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

export interface Seg {
  /** the text; big segments are set in caps */
  t: string
  big?: boolean
  /** marker colour behind a big segment */
  hl?: string
  /** the spoken word it lands on (default: its first word), nth occurrence */
  cue?: string
  nth?: number
  /** fixed local frame instead of a cue */
  at?: number
  /** start a new line before this segment */
  br?: boolean
  /** font size override */
  size?: number
}
export interface Card { segs: Seg[]; size?: number; until?: number }

const firstWord = (t: string) => t.replace(/^[^A-Za-z0-9]+/, '').split(/[\s,.:?!]+/)[0]

function useTimes(cards: Card[]) {
  // hooks run in a fixed order (cards and segments are static per beat)
  let prev = 4
  return cards.map((c) => c.segs.map((s) => {
    const at = s.at ?? useCue(s.cue ?? firstWord(s.t), prev + 8, { nth: s.nth ?? 1 }) // eslint-disable-line react-hooks/rules-of-hooks
    prev = at
    return at - 3 // start a touch before the word so it is sharp as it is said
  }))
}

export function Lines({ cards, top = 300, width = 960, align = 'center', plate = false }: { cards: Card[]; top?: number; width?: number; align?: 'center' | 'left'; plate?: boolean }) {
  const frame = useCurrentFrame()
  const times = useTimes(cards)
  return (
    <>
      {cards.map((card, ci) => {
        const start = times[ci][0]
        const end = card.until ?? (ci + 1 < cards.length ? times[ci + 1][0] - 1 : Infinity)
        if (frame < start - 2 || frame > end + 1) return null
        const out = Number.isFinite(end) ? interpolate(frame, [end - 7, end], [0, 1], clamp) : 0
        const big = card.size ?? 112
        // segments grouped into lines
        const lines: { s: Seg; at: number }[][] = [[]]
        card.segs.forEach((s, i) => {
          if (s.br && lines[lines.length - 1].length) lines.push([])
          lines[lines.length - 1].push({ s, at: times[ci][i] })
        })
        return (
          <div key={ci} style={{ position: 'absolute', top, left: (1080 - width) / 2, width, textAlign: align,
            opacity: 1 - out, filter: out > 0 ? `blur(${out * 14}px)` : undefined, transform: `translateY(${-out * 30}px)`,
            // plate: a frosted card behind the words, so captions read over full-screen photos
            ...(plate ? { boxSizing: 'border-box', padding: '22px 30px 26px', borderRadius: 34, background: 'rgba(253,250,245,.86)', boxShadow: '0 24px 50px -30px rgba(30,20,10,.55)', backdropFilter: 'blur(10px)' } : {}) }}>
            {lines.map((line, li) => (
              <div key={li} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', alignItems: 'baseline', columnGap: 18, marginTop: li ? 6 : 0 }}>
                {line.map(({ s, at }, si) => <Fragment key={si}>{s.big ? <Big s={s} at={at} size={s.size ?? big} frame={frame} fit={plate ? Math.min(FIT, width - 90) : FIT} /> : <Small s={s} at={at} frame={frame} />}</Fragment>)}
              </div>
            ))}
          </div>
        )
      })}
    </>
  )
}

function Small({ s, at, frame }: { s: Seg; at: number; frame: number }) {
  const p = expo(interpolate(frame, [at, at + 9], [0, 1], clamp))
  return (
    <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: s.size ?? 46, letterSpacing: '-0.02em', color: sand[800], lineHeight: 1.15,
      opacity: p, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, transform: `translateY(${(1 - p) * 14}px)`, display: 'inline-block' }}>{s.t}</span>
  )
}

/**
 * Big phrases never leave the frame (owner, 2026-12-01). Each big segment is set on one line (nowrap), so its size is
 * capped to fit `FIT` px using the measured advance widths of the caption face (src/data/caps-widths.json, from
 * scripts/measure_caps.cjs). FIT leaves room for the marker overhang and the 1.16x snap-in, so even the entrance stays
 * inside 1080 px. The table slightly overestimates (no kerning), so the fit errs small.
 */
const FIT = 900
const W = capsWidths as Record<string, number>
export function capsWidth(text: string, size: number) {
  let w = 0
  for (const c of text.toUpperCase()) w += W[c] ?? 0.66
  return (w + 0.16) * size // + the marker's 0.08em overhang on each side
}
export function fitSize(text: string, size: number, max = FIT) {
  const w = capsWidth(text, size)
  return w > max ? Math.floor((size * max) / w) : size
}

function Big({ s, at, size: wanted, frame, fit = FIT }: { s: Seg; at: number; size: number; frame: number; fit?: number }) {
  const size = fitSize(s.t, wanted, fit)
  const p = expo(interpolate(frame, [at, at + 8], [0, 1], clamp))
  const h = interpolate(frame, [at + 4, at + 13], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) })
  return (
    <span style={{ position: 'relative', display: 'inline-block', opacity: p, filter: p < 1 ? `blur(${(1 - p) * 16}px)` : undefined,
      transform: `scale(${1.16 - 0.16 * p}) translateY(${(1 - p) * 10}px)`, transformOrigin: '50% 70%' }}>
      {s.hl && (
        <span style={{ position: 'absolute', left: '-0.08em', right: '-0.08em', bottom: '-0.15em', height: '0.6em', background: s.hl, borderRadius: '0.06em',
          transform: `scaleX(${h})`, transformOrigin: '0 50%' }} />
      )}
      <span style={{ position: 'relative', fontFamily: font.sans, fontWeight: 800, fontSize: size, letterSpacing: '-0.05em', lineHeight: 0.98, color: sand[950],
        textTransform: 'uppercase', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{s.t}</span>
    </span>
  )
}
