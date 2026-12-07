// The cover kit: a designed thumbnail for every post (owner, 2026-12-07: "super engaging covers that are
// thumbnail-like… separate from the frames in the video"). A still, 1080x1920, in the light studio look.
//
// Instagram shows a reel 9:16 in the Reels tab but crops it to 3:4 (1080x1440, the centre: y 240-1680) on the profile
// grid and in Explore, so everything that sells the click lives in SAFE (y 260-1660) and reads at ~120 px wide: a huge
// 2-3 line headline (the twist word on an ember block), ONE dominant hero (a creator as a sticker cutout, or a real
// bottle standing big on the stage), at most one supporting element, and a small series tag. Our signature: ember dust.
import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Img, staticFile } from 'remotion'
import { Logo } from '../engine/components/brand'
import { emberColor, rand } from '../engine/components/dust'
import { capsWidth } from '../engine/components/lines'
import { Bottle, Stage, aspect, type Light } from '../engine/components/studio'
import { font } from '../engine/fonts'
import { ember, sand } from '../engine/theme'

export const COVER = { w: 1080, h: 1920, safeTop: 260, safeBottom: 1660 }

/** What the cover is built around. Faces come from scripts/cover_faces.py (public/img/covers/<key>.png). */
export type Hero =
  | { kind: 'face'; key: string; w: number; x?: number; bottom?: number; rotate?: number; fade?: number }
  | { kind: 'bottle'; id: number | string; h: number; x?: number; floor?: number; tilt?: number }
  | { kind: 'vs'; left: number | string; right: number | string; h: number; floor?: number; labels: [string, string]; notes?: [string, string] }
  | { kind: 'object'; src: string; w: number; x?: number; y: number; rotate?: number; shadow?: boolean }
  | { kind: 'stand'; src: string; h: number; x: number; floor: number; aspect: number; blur?: number }

/** At most one or two small things beside the hero. */
export type Extra =
  | { kind: 'badge'; big: string; small?: string; x: number; y: number; rotate?: number; tone?: 'ember' | 'white'; size?: number }
  | { kind: 'wall'; ids: (number | string)[]; floor?: number; spread?: number }
  | { kind: 'bottle'; id: number | string; h: number; x: number; floor: number; tilt?: number; blur?: number }
  | { kind: 'sticker'; key: string; w: number; x: number; y: number; rotate?: number }
  | { kind: 'bubble'; text: string; x: number; y: number; rotate?: number; size?: number; tail?: 'left' | 'right' }
  | { kind: 'arrow'; from: [number, number]; to: [number, number]; bend?: number }
  | { kind: 'neon'; text: string; x: number; y: number; size: number; rotate?: number }
  /** a cut-out PNG that isn't in img/cut (a brand's own bottle shots) standing on the floor */
  | { kind: 'stand'; src: string; h: number; x: number; floor: number; aspect: number; blur?: number }

export type CoverProps = {
  /** "Behind the Nose", "The most-copied"… (omit for a standalone) */
  series?: string
  ep?: number | string
  /** a short lead-in above the headline (sentence case) */
  kicker?: string
  /** 2-3 short lines, '\n' between lines, the twist word in *stars* */
  headline: string
  /** max headline size in px (each line is fitted to 960 px) */
  size?: number
  /** top of the kicker/headline block */
  top?: number
  hero: Hero
  extras?: Extra[]
  light?: Light
  /** the ember disc behind the hero (centre y, radius); false = none */
  disc?: { y: number; r: number } | false
  dust?: { cx: number; cy: number; rx: number; ry: number; count?: number; seed?: number }
  horizon?: number
}

const INK = sand[900]
const SHADOW = '0 26px 46px -22px rgba(60,35,15,.5)'

// ------------------------------------------------------------------------------------------------ headline
type Seg = { t: string; hl: boolean }
const parse = (line: string): Seg[] => line.split(/(\*[^*]+\*)/).filter(Boolean).map((t) => (t.startsWith('*') ? { t: t.slice(1, -1), hl: true } : { t, hl: false }))

function Headline({ text, size, top, kicker }: { text: string; size: number; top: number; kicker?: string }) {
  const lines = text.split('\n').map(parse)
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center' }}>
      {kicker && <div style={{ fontFamily: font.sans, fontWeight: 650, fontSize: 54, letterSpacing: '-0.025em', color: sand[700], marginBottom: 14 }}>{kicker}</div>}
      {lines.map((segs, i) => {
        const plain = segs.map((s) => s.t).join('')
        // fitted to 930 px with the measured caps widths, plus the ember block's padding on the twist word
        const pad = segs.filter((s) => s.hl).length * 0.3 * size
        const fs = Math.min(size, Math.floor((size * 930) / Math.max(1, capsWidth(plain, size) + pad)))
        return (
          <div key={i} style={{ fontFamily: font.sans, fontWeight: 800, fontSize: fs, lineHeight: 1.02, letterSpacing: '-0.045em', color: INK,
            textTransform: 'uppercase', whiteSpace: 'nowrap', marginTop: i ? 10 : 0, textShadow: '0 3px 0 rgba(255,255,255,.9)' }}>
            {segs.map((s, j) =>
              s.hl ? (
                <span key={j} style={{ display: 'inline-block', color: '#fff', background: `linear-gradient(135deg, ${ember[400]}, ${ember[600]})`, padding: '0.02em 0.14em 0.06em',
                  margin: '0 0.02em', borderRadius: '0.1em', transform: 'rotate(-2deg)', boxShadow: '0 18px 30px -16px rgba(185,78,24,.75)', textShadow: 'none' }}>{s.t}</span>
              ) : (
                <span key={j}>{s.t}</span>
              ),
            )}
          </div>
        )
      })}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ chrome
function SeriesTag({ series, ep }: { series?: string; ep?: number | string }) {
  return (
    <div style={{ position: 'absolute', top: 268, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '10px 26px 10px 12px', borderRadius: 999, background: '#fff', boxShadow: '0 14px 30px -18px rgba(60,35,15,.45)' }}>
        <Logo size={46} />
        <span style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 30, letterSpacing: '0.08em', color: sand[800], textTransform: 'uppercase' }}>
          {series ?? 'Scent Atlas'}
          {ep !== undefined && <span style={{ color: ember[600] }}>{`  ·  ${typeof ep === 'number' ? `Ep ${ep}` : ep}`}</span>}
        </span>
      </div>
    </div>
  )
}

/** Our signature: a still scatter of ember dust around the hero. */
function Dust({ cx, cy, rx, ry, count = 220, seed = 11 }: NonNullable<CoverProps['dust']>) {
  const r = rand(seed)
  const parts: ReactNode[] = []
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2
    const d = 0.72 + Math.pow(r(), 0.6) * 0.55 // a ring, densest at its inner edge
    const s = 3 + r() * 7
    parts.push(<rect key={i} x={cx + Math.cos(a) * rx * d} y={cy + Math.sin(a) * ry * d} width={s} height={s} fill={emberColor(r(), r() * 2 - 1, 0.55 + r() * 0.45)} transform={`rotate(${r() * 90} ${cx + Math.cos(a) * rx * d} ${cy + Math.sin(a) * ry * d})`} />)
  }
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{parts}</svg>
}

function Disc({ y, r }: { y: number; r: number }) {
  return (
    <>
      <div style={{ position: 'absolute', left: 540 - r - 26, top: y - r - 26, width: (r + 26) * 2, height: (r + 26) * 2, borderRadius: '50%', border: `4px solid ${ember[200]}` }} />
      <div style={{ position: 'absolute', left: 540 - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%',
        background: `linear-gradient(160deg, ${ember[100]} 0%, ${ember[200]} 100%)` }} />
    </>
  )
}

// ------------------------------------------------------------------------------------------------ heroes
/** a key from faces.json (img/covers/<key>.png), or a path under public/ */
const sticker = (key: string) => staticFile(key.includes('/') ? key : `img/covers/${key}.png`)

function Face({ h }: { h: Extract<Hero, { kind: 'face' }> }) {
  const { w, x = 540, bottom = 1920, rotate = 0, fade = 0 } = h
  // fade: the cut's flat bottom edge dissolves into the stage over `fade` px (for a hero raised off the frame's bottom)
  const mask = fade ? `linear-gradient(180deg, #000 calc(100% - ${fade}px), transparent)` : undefined
  return (
    <div style={{ position: 'absolute', left: x - w / 2, bottom: 1920 - bottom, width: w, transform: `rotate(${rotate}deg)`, transformOrigin: '50% 100%',
      filter: 'drop-shadow(0 30px 40px rgba(60,35,15,.35))' }}>
      <Img src={sticker(h.key)} style={{ width: w, display: 'block', WebkitMaskImage: mask, maskImage: mask }} />
    </div>
  )
}

function Pill({ children, x, y, tone = 'white', size = 34 }: { children: ReactNode; x: number; y: number; tone?: 'white' | 'ember'; size?: number }) {
  return (
    <div style={{ position: 'absolute', left: x - 300, width: 600, top: y, display: 'flex', justifyContent: 'center' }}>
      <span style={{ padding: '12px 26px', borderRadius: 999, fontFamily: font.sans, fontWeight: 750, fontSize: size, letterSpacing: '-0.01em', whiteSpace: 'nowrap',
        background: tone === 'ember' ? ember[500] : '#fff', color: tone === 'ember' ? '#fff' : sand[800], boxShadow: SHADOW }}>{children}</span>
    </div>
  )
}

function HeroView({ hero }: { hero: Hero }) {
  if (hero.kind === 'face') return <Face h={hero} />
  if (hero.kind === 'stand') return <ExtraView e={hero} />
  if (hero.kind === 'bottle') return <Bottle id={hero.id} x={hero.x ?? 540} floor={hero.floor ?? 1580} h={hero.h} tilt={hero.tilt} reflection={0.25} />
  if (hero.kind === 'object') {
    return <Img src={staticFile(hero.src)} style={{ position: 'absolute', left: (hero.x ?? 540) - hero.w / 2, top: hero.y, width: hero.w, transform: `rotate(${hero.rotate ?? 0}deg)`,
      filter: hero.shadow === false ? undefined : 'drop-shadow(0 34px 34px rgba(60,35,15,.32))' }} />
  }
  const floor = hero.floor ?? 1560
  const fit = (id: number | string) => Math.min(hero.h, 430 / aspect(id)) // wide bottles shrink to their half
  return (
    <>
      <Bottle id={hero.left} x={290} floor={floor} h={fit(hero.left)} reflection={0.2} />
      <Bottle id={hero.right} x={790} floor={floor} h={fit(hero.right)} reflection={0.2} />
      <div style={{ position: 'absolute', left: 540 - 78, top: floor - Math.min(fit(hero.left), fit(hero.right)) * 0.5 - 78, width: 156, height: 156, borderRadius: '50%', background: `linear-gradient(135deg, ${ember[400]}, ${ember[600]})`,
        border: '8px solid #fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font.sans, fontWeight: 800, fontSize: 64, color: '#fff', letterSpacing: '-0.04em' }}>VS</div>
      <Pill x={290} y={floor + 22}>{hero.labels[0]}</Pill>
      <Pill x={790} y={floor + 22} tone="ember">{hero.labels[1]}</Pill>
      {hero.notes && (
        <>
          <div style={{ position: 'absolute', left: 90, width: 400, top: floor + 98, textAlign: 'center', fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[600] }}>{hero.notes[0]}</div>
          <div style={{ position: 'absolute', left: 590, width: 400, top: floor + 98, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 30, color: ember[700] }}>{hero.notes[1]}</div>
        </>
      )}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ extras
/** The real twins as a crowd behind the hero: two rows, the back one smaller and softer (depth). */
function Wall({ ids, floor = 1500, spread = 980 }: { ids: (number | string)[]; floor?: number; spread?: number }) {
  const back = ids.slice(0, Math.ceil(ids.length * 0.55))
  const front = ids.slice(back.length)
  const row = (list: (number | string)[], fl: number, h: number, blur: number, op: number, shift: number) =>
    list.map((id, i) => {
      const x = 540 - spread / 2 + ((i + 0.5 + shift) / list.length) * spread
      return <Bottle key={`${fl}-${id}`} id={id} x={x} floor={fl} h={h * Math.min(1, 0.55 / Math.max(0.3, aspect(id)) * 0.9 + 0.1)} blur={blur} opacity={op} reflection={0} shadow={0.6} />
    })
  return (
    <>
      {row(back, floor - 110, 230, 3, 0.85, 0)}
      {row(front, floor, 290, 1.8, 0.95, 0.5)}
    </>
  )
}

function Badge({ e }: { e: Extract<Extra, { kind: 'badge' }> }) {
  const ember_ = e.tone !== 'white'
  const size = e.size ?? 120
  return (
    <div style={{ position: 'absolute', left: e.x, top: e.y, transform: `translate(-50%, -50%) rotate(${e.rotate ?? 6}deg)`, padding: '18px 34px 22px', borderRadius: 34, textAlign: 'center',
      background: ember_ ? `linear-gradient(135deg, ${ember[400]}, ${ember[600]})` : '#fff', border: '7px solid #fff', boxShadow: SHADOW, whiteSpace: 'nowrap' }}>
      <div style={{ fontFamily: font.sans, fontWeight: 800, fontSize: size, lineHeight: 0.95, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums', color: ember_ ? '#fff' : ember[600] }}>{e.big}</div>
      {e.small && <div style={{ fontFamily: font.sans, fontWeight: 700, fontSize: Math.round(size * 0.3), letterSpacing: '0.02em', textTransform: 'uppercase', marginTop: 6, color: ember_ ? 'rgba(255,255,255,.92)' : sand[700] }}>{e.small}</div>}
    </div>
  )
}

function Bubble({ e }: { e: Extract<Extra, { kind: 'bubble' }> }) {
  const size = e.size ?? 84
  const right = e.tail === 'right'
  return (
    <div style={{ position: 'absolute', left: e.x, top: e.y, transform: `translate(-50%, -50%) rotate(${e.rotate ?? -6}deg)` }}>
      <div style={{ position: 'relative', padding: '20px 40px 26px', borderRadius: 60, background: '#fff', boxShadow: SHADOW, fontFamily: font.sans, fontWeight: 800, fontSize: size,
        letterSpacing: '-0.04em', color: ember[600], whiteSpace: 'nowrap', textTransform: 'uppercase' }}>
        {e.text}
        <svg width={70} height={60} style={{ position: 'absolute', bottom: -44, [right ? 'right' : 'left']: 50 } as CSSProperties}>
          <path d={right ? 'M10 0 L60 0 L66 56 Z' : 'M10 0 L60 0 L4 56 Z'} fill="#fff" />
        </svg>
      </div>
    </div>
  )
}

/** A hand-drawn ember arrow with a white keyline, pointing at the hero. */
function Arrow({ e }: { e: Extract<Extra, { kind: 'arrow' }> }) {
  const [x0, y0] = e.from
  const [x1, y1] = e.to
  const bend = e.bend ?? 120
  const mx = (x0 + x1) / 2 - ((y1 - y0) / Math.hypot(x1 - x0, y1 - y0)) * bend
  const my = (y0 + y1) / 2 + ((x1 - x0) / Math.hypot(x1 - x0, y1 - y0)) * bend
  const ang = Math.atan2(y1 - my, x1 - mx)
  const head = (s: number) => [ang + 2.6, ang - 2.6].map((a) => `M${x1} ${y1} L${x1 + Math.cos(a) * s} ${y1 + Math.sin(a) * s}`).join(' ')
  const d = `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <path d={d + ' ' + head(70)} stroke="#fff" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d + ' ' + head(70)} stroke={ember[500]} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Neon({ e }: { e: Extract<Extra, { kind: 'neon' }> }) {
  return (
    <div style={{ position: 'absolute', left: e.x, top: e.y, transform: `translate(-50%, -50%) rotate(${e.rotate ?? 0}deg)`, fontFamily: font.sans, fontWeight: 800, fontSize: e.size,
      lineHeight: 1, letterSpacing: '-0.05em', color: '#fff', WebkitTextStroke: `10px ${ember[500]}`, paintOrder: 'stroke fill', filter: `drop-shadow(0 18px 24px rgba(185,78,24,.45))` }}>{e.text}</div>
  )
}

function ExtraView({ e }: { e: Extra }) {
  if (e.kind === 'badge') return <Badge e={e} />
  if (e.kind === 'bubble') return <Bubble e={e} />
  if (e.kind === 'arrow') return <Arrow e={e} />
  if (e.kind === 'neon') return <Neon e={e} />
  if (e.kind === 'stand') {
    const w = e.h * e.aspect
    return (
      <div style={{ position: 'absolute', left: e.x - w / 2, top: e.floor - e.h, width: w, height: e.h, filter: e.blur ? `blur(${e.blur}px)` : undefined }}>
        <div style={{ position: 'absolute', left: -w * 0.05, top: e.h * 0.965, width: w * 1.1, height: e.h * 0.07, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(58,44,30,.42), rgba(58,44,30,0))', filter: 'blur(5px)' }} />
        <Img src={staticFile(e.src)} style={{ position: 'absolute', inset: 0, width: w, height: e.h }} />
      </div>
    )
  }
  if (e.kind === 'bottle') return <Bottle id={e.id} x={e.x} floor={e.floor} h={e.h} tilt={e.tilt} blur={e.blur} reflection={0.15} />
  if (e.kind === 'sticker') {
    return <Img src={sticker(e.key)} style={{ position: 'absolute', left: e.x - e.w / 2, top: e.y, width: e.w, transform: `rotate(${e.rotate ?? 0}deg)`, filter: 'drop-shadow(0 22px 28px rgba(60,35,15,.35))' }} />
  }
  return null // the wall is drawn behind the hero
}

// ------------------------------------------------------------------------------------------------ the cover
export function Cover(p: CoverProps) {
  const extras = p.extras ?? []
  const wall = extras.find((e): e is Extract<Extra, { kind: 'wall' }> => e.kind === 'wall')
  const disc = p.disc === undefined ? { y: 1250, r: 400 } : p.disc
  return (
    <AbsoluteFill>
      <Stage from={p.light ?? 'warm'} horizon={p.horizon ?? 1420} />
      {disc && <Disc {...disc} />}
      {p.dust !== undefined ? <Dust {...p.dust} /> : disc && <Dust cx={540} cy={disc.y} rx={disc.r * 1.25} ry={disc.r * 1.15} />}
      {wall && <Wall {...wall} />}
      {/* standing objects are further back than the hero (drawn first); stickers, badges and arrows sit in front */}
      {extras.filter((e) => e.kind === 'bottle' || e.kind === 'stand').map((e, i) => <ExtraView key={i} e={e} />)}
      <HeroView hero={p.hero} />
      {extras.filter((e) => !['wall', 'bottle', 'stand'].includes(e.kind)).map((e, i) => <ExtraView key={i} e={e} />)}
      <Headline text={p.headline} size={p.size ?? 150} top={p.top ?? 372} kicker={p.kicker} />
      <SeriesTag series={p.series} ep={p.ep} />
    </AbsoluteFill>
  )
}
