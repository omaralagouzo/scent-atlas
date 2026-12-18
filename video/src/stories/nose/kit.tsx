// Behind the Nose: the shared kit (2026-12-06), lifted from Episode 2 (Fragrance Flan, src/stories/flan), the layout the
// owner set on 2026-12-04: their clips and stills play in a rounded card in the safe middle (FramedReel) on the studio
// stage, never top to bottom; captions only stress a name, a number or a turn (the apps auto-caption the voice); content
// pace; the comment ask ends the video, no end card. Each episode is a list of these beats with its own media and cues.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { Lines, type Card } from '../../engine/components/lines'
import { ClipCredit, FramedReel, FullClip, type Shot } from '../../engine/components/photo'
import { Note } from '../../engine/components/props'
import { SeriesCard } from '../../engine/components/series'
import { CommentBox, PhoneMock } from '../../engine/components/showcase'
import { Bottle, Particles, Stage } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))

export const HL = { gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], green: '#cfe3cf', blue: '#cfe0ef', rose: '#f3d3d8', amber: '#f2c98e' }

/** One emphasis card: a few words, big, landing on their word (captions don't transcribe). */
export const big = (t: string, cue: string, hl = HL.gold, size = 140, nth?: number): Card => ({ segs: [{ t, big: true, hl, cue, nth }], size })
/** A small lead-in + big words. */
export const lead = (small: string, smallCue: string, t: string, cue: string, hl = HL.gold, size = 130, nth?: number): Card => ({ segs: [{ t: small, cue: smallCue }, { t, big: true, hl, cue, br: true, nth }], size })

/** a time on a beat's line: a cue word (+ offset, nth occurrence) or a fixed frame */
export interface At { cue?: string; nth?: number; offset?: number; at?: number }
function useAt(a: At | undefined, fallback = 0) {
  const c = useCue(a?.cue ?? '\u0000', a?.at ?? fallback, { nth: a?.nth ?? 1 })
  return (a?.cue ? c : a?.at ?? fallback) + (a?.offset ?? 0)
}
/** resolve a fixed-length list of times (hooks stay unconditional) */
function useAts(list: (At | undefined)[]) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return list.map((a) => useAt(a, 0))
}

export function Pill({ text, at, top = 1490, tone = 'light' }: { text: string; at: number; top?: number; tone?: 'light' | 'ember' }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 4, at + 8, out3)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.9 + 0.1 * p})` }}>
      <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: tone === 'ember' ? ember[500] : '#fff', color: tone === 'ember' ? '#fff' : sand[900],
        boxShadow: '0 22px 36px -22px rgba(40,25,10,.55)', fontFamily: font.sans, fontWeight: 750, fontSize: 38, fontVariantNumeric: 'tabular-nums', maxWidth: 900 }}>{text}</span>
    </div>
  )
}

export function Stamp({ text, at, top = 1180 }: { text: string; at: number; top?: number }) {
  const frame = useCurrentFrame()
  const p = ramp(frame, at - 2, at + 4)
  if (p <= 0) return null
  const s = interpolate(frame, [at - 2, at + 4, at + 10], [2.2, 0.92, 1], clamp)
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: p, transform: `scale(${s}) rotate(-7deg)` }}>
      <span style={{ display: 'inline-block', padding: '14px 34px', borderRadius: 16, border: `7px solid ${ember[600]}`, color: ember[600], background: 'rgba(255,255,255,.92)', fontFamily: font.sans,
        fontWeight: 800, fontSize: 76, letterSpacing: '0.05em', boxShadow: '0 20px 40px -20px rgba(0,0,0,.45)' }}>{text}</span>
    </div>
  )
}

const beat = (id: string, vo: string, Comp: Beat['Comp'], first = false, dur = 30): Beat =>
  (first ? { id, dur, Comp, vo } : { id, dur, Comp, enter: 'blur', enterDur: 8, vo })

// ------------------------------------------------------------------------------------------------ a framed reel beat
export interface ReelShot extends Omit<Shot, 'at'> { when: At }
export interface ReelCfg {
  shots: ReelShot[]
  lines: Card[]
  pills?: { text: string; when: At; top?: number; tone?: 'light' | 'ember' }[]
  stamp?: { text: string; when: At; top?: number }
  note?: { quote: string; by: string; when: At }
  dust?: At
  sfx?: { src: string; when: At; volume?: number; dur?: number }[]
  /** the card's box (default SAFE_BOX); a note under it wants a shorter card */
  box?: { x: number; y: number; w: number; h: number }
}
export function reelBeat(id: string, vo: string, cfg: ReelCfg, first = false): Beat {
  function Reel({ dur }: { dur: number }) {
    const shotT = useAts(cfg.shots.map((s) => s.when))
    const pillT = useAts((cfg.pills ?? []).map((p) => p.when))
    const sfxT = useAts((cfg.sfx ?? []).map((s) => s.when))
    const [stampT, noteT, dustT] = useAts([cfg.stamp?.when, cfg.note?.when, cfg.dust])
    const shots: Shot[] = cfg.shots.map(({ when: _w, ...s }, i) => ({ ...s, at: shotT[i] }))
    const box = cfg.box ?? (cfg.note ? { x: 190, y: 600, w: 700, h: 640 } : undefined)
    return (
      <Stage from="warm" to="neutral" t={0.2}>
        <FramedReel shots={shots} end={dur} at={first ? 0 : -12} box={box} />
        {cfg.note && <Note x={150} y={1180} w={780} rot={-2} at={noteT} quote={cfg.note.quote} by={cfg.note.by} />}
        {(cfg.pills ?? []).map((p, i) => <Pill key={i} text={p.text} at={pillT[i]} top={p.top ?? 1410} tone={p.tone} />)}
        {cfg.stamp && <Stamp text={cfg.stamp.text} at={stampT} top={cfg.stamp.top} />}
        {cfg.dust && <DustBurst x={540} y={1240} start={dustT} count={200} radius={300} />}
        <Lines cards={cfg.lines} />
        <Watermark />
        {(cfg.sfx ?? []).map((s, i) => <Sfx key={i} at={sfxT[i]} src={s.src} volume={s.volume ?? 0.3} dur={s.dur} />)}
      </Stage>
    )
  }
  Reel.displayName = `Reel_${id}`
  return beat(id, vo, Reel, first)
}

// ------------------------------------------------------------------------------------------------ the series line
export function seriesBeat(vo: string, cfg: { episode: number; name: At; clip: string; credit: string }): Beat {
  function Series() {
    const frame = useCurrentFrame()
    const cBehind = useCue('Behind', 19)
    const cName = useAt(cfg.name, 83)
    const ph = ramp(frame, cName - 16, cName - 2, out3)
    return (
      <Stage from="neutral" to="warm" t={0.4}>
        <Particles kind="mist" count={40} seed={6} start={0} area={[100, 700, 980, 1400]} opacity={0.6} />
        <SeriesCard name="Behind the Nose" episode={cfg.episode} at={cBehind + 2} hold={Math.max(36, cName - cBehind - 26)} tagline="the people behind the fragrance internet" />
        <div style={{ position: 'absolute', left: 540 - 180, top: 640, opacity: ph, transform: `translateY(${(1 - ph) * 300}px)` }}>
          <PhoneMock w={360} video={cfg.clip} at={cName - 16} credit={cfg.credit} />
        </div>
        <Watermark />
        <Sfx at={cBehind + 2} src="riser-soft" volume={0.25} dur={26} fade={8} />
        <Sfx at={cName} src="card-swipe" volume={0.3} />
      </Stage>
    )
  }
  return beat('series', vo, Series)
}

// ------------------------------------------------------------------------------------------------ their page today
/** profile captures sliding in, with ember rings on the counts (ring boxes in the capture's own pixels) */
export interface ProfileCard { src: string; when: At; top: number; width?: number; /** the capture's pixel width (ring boxes are in its pixels) */ srcW?: number; rings: { x: number; y: number; w: number; h: number; when: At }[] }
/** `id`: the beat id, which must match the script key (its voice file and word cues); 'today' by default */
export function profileBeat(vo: string, cfg: { cards: ProfileCard[]; lines: Card[]; sfx?: { src: string; when: At; volume?: number; dur?: number }[]; id?: string }): Beat {
  function Profile() {
    const frame = useCurrentFrame()
    const cardT = useAts(cfg.cards.map((c) => c.when))
    const ringT = useAts(cfg.cards.flatMap((c) => c.rings.map((r) => r.when)))
    const sfxT = useAts((cfg.sfx ?? []).map((s) => s.when))
    let k = 0
    return (
      <Stage from="neutral" to="warm" t={0.3}>
        {cfg.cards.map((c, i) => {
          const W = c.width ?? 900
          const s = W / (c.srcW ?? 1030)
          const p = ramp(frame, cardT[i] - 8, cardT[i] + 6, out3)
          return (
            <div key={i} style={{ position: 'absolute', left: 540 - W / 2, top: c.top, width: W, opacity: p, transform: `translateY(${(1 - p) * 160}px)` }}>
              <div style={{ position: 'relative', borderRadius: 30, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 70px -36px rgba(60,40,20,.5)' }}>
                <Img src={staticFile(c.src)} style={{ display: 'block', width: W }} />
                {c.rings.map((r, j) => {
                  const t = ringT[k++]
                  const q = ramp(frame, t - 4, t + 6, out3)
                  return <div key={j} style={{ position: 'absolute', left: r.x * s - 8, top: r.y * s - 6, width: r.w * s + 16, height: r.h * s + 12, borderRadius: 16, border: `5px solid ${ember[500]}`, opacity: q, transform: `scale(${1.3 - 0.3 * q})` }} />
                })}
              </div>
            </div>
          )
        })}
        <Lines cards={cfg.lines} />
        <Watermark />
        {(cfg.sfx ?? []).map((s, i) => <Sfx key={i} at={sfxT[i]} src={s.src} volume={s.volume ?? 0.3} dur={s.dur} />)}
      </Stage>
    )
  }
  return beat(cfg.id ?? 'today', vo, Profile)
}

// ------------------------------------------------------------------------------------------------ their taste: yes / no
/** `intro`: a framed clip on stage from frame 0 that steps aside (fades and shrinks) as the first chip lands, so the
 *  stage is never empty while the voice leads in */
export function tasteBeat(id: string, vo: string, cfg: { chips: { img: string; label: string; yes: boolean; when: At }[]; lines: Card[]; intro?: ReelShot[] }): Beat {
  function Taste({ dur }: { dur: number }) {
    const frame = useCurrentFrame()
    const at = useAts(cfg.chips.map((c) => c.when))
    const introT = useAts((cfg.intro ?? []).map((s) => s.when))
    const n = cfg.chips.length
    const out = ramp(frame, at[0] - 14, at[0] + 2)
    return (
      <Stage from="warm">
        {cfg.intro && out < 1 && (
          <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 - 0.12 * out})` }}>
            <FramedReel shots={cfg.intro.map(({ when: _w, ...s }, i) => ({ ...s, at: introT[i] }))} end={dur} at={-12} />
          </AbsoluteFill>
        )}
        {cfg.chips.map((c, i) => {
          const p = ramp(frame, at[i] - 8, at[i] + 6, out3)
          const x = i % 2 === 0 ? 150 : 590
          const y = n <= 2 ? 820 : i < 2 ? 640 : 1100
          return (
            <div key={i} style={{ position: 'absolute', left: x, top: y + (1 - p) * 60, width: 340, textAlign: 'center', opacity: p }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Img src={staticFile(c.img)} style={{ width: 280, height: 280, borderRadius: 999, objectFit: 'cover', border: '8px solid #fff', boxShadow: '0 30px 40px -26px rgba(60,40,20,.55)',
                  filter: !c.yes && frame > at[i] + 6 ? 'grayscale(.6)' : undefined }} />
                <div style={{ position: 'absolute', right: -6, top: -6, width: 86, height: 86, borderRadius: 99, background: c.yes ? '#3f8f5a' : ember[600], color: '#fff', textAlign: 'center', lineHeight: '86px',
                  fontFamily: font.sans, fontWeight: 800, fontSize: 52, transform: `scale(${ramp(frame, at[i] + 2, at[i] + 10, out3)})` }}>{c.yes ? '✓' : '✕'}</div>
              </div>
              <div style={{ marginTop: 10, fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>{c.label}</div>
            </div>
          )
        })}
        <Lines cards={cfg.lines} />
        <Watermark />
        {cfg.chips.map((c, i) => <Sfx key={i} at={at[i] + 2} src={c.yes ? 'pop' : 'tick'} volume={0.3} />)}
      </Stage>
    )
  }
  return beat(id, vo, Taste)
}

// ------------------------------------------------------------------------------------------------ their bottles on the floor
/** real cutouts standing on the stage as they're named (the series' recurring "their favourite bottles") */
export function shelfBeat(id: string, vo: string, cfg: { bottles: { id: number; when: At; label?: string; pill?: string }[]; lines: Card[]; h?: number }): Beat {
  function Shelf() {
    const frame = useCurrentFrame()
    const at = useAts(cfg.bottles.map((b) => b.when))
    const n = cfg.bottles.length
    const gap = 860 / n
    const h = cfg.h ?? (n <= 2 ? 520 : n === 3 ? 440 : 360)
    return (
      <Stage from="warm" to="neutral" t={0.3}>
        {cfg.bottles.map((b, i) => {
          const p = ramp(frame, at[i] - 2, at[i] + 10, out3)
          const x = 110 + gap * (i + 0.5)
          return p > 0 ? (
            <div key={i}>
              <Bottle id={b.id} x={x} floor={1380} h={h} reflection={0.16} opacity={p} lift={(1 - p) * 220} />
              {b.label && <div style={{ position: 'absolute', left: x - gap / 2 - 20, width: gap + 40, top: 1410, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: n > 3 ? 28 : 32, lineHeight: 1.15, color: sand[900], opacity: p, whiteSpace: 'normal', textWrap: 'balance', padding: '0 24px', boxSizing: 'border-box' }}>{b.label}</div>}
            </div>
          ) : null
        })}
        {cfg.bottles.map((b, i) => b.pill ? <Pill key={'p' + i} text={b.pill} at={at[i] + 8} top={1500} /> : null)}
        <Lines cards={cfg.lines} />
        <Watermark />
        {cfg.bottles.map((_, i) => <Sfx key={i} at={at[i] + 8} src="glass-set-down" volume={0.3} />)}
      </Stage>
    )
  }
  return beat(id, vo, Shelf)
}

// ------------------------------------------------------------------------------------------------ catchphrase montage (their voice)
/** a run of short hits of them saying it, each with the word stamped; plays the clips' own sound (media.json "audio": true) */
export function montageBeat(id: string, cfg: { hits: { src: string; len: number; zoom?: [number, number]; focus?: string; word?: string }[]; word: string; credit: string; vo?: string }): Beat {
  const total = cfg.hits.reduce((a, h) => a + h.len, 0)
  function Montage() {
    const frame = useCurrentFrame()
    let t = 0
    const hits = cfg.hits.map((h) => { const at = t; t += h.len; return { ...h, at } })
    return (
      <Stage from="warm">
        {hits.map((h, i) => (
          <div key={i} style={{ position: 'absolute', left: 130, top: 600, width: 820, height: 940, borderRadius: 44, overflow: 'hidden', opacity: frame >= h.at && frame < h.at + h.len ? 1 : 0,
            boxShadow: '0 50px 80px -40px rgba(40,25,10,.5)' }}>
            <FullClip src={h.src} from={h.at} to={h.at + h.len} zoom={h.zoom ?? [1.0, 1.04]} focus={[h.focus ?? '50% 45%', h.focus ?? '50% 45%']} volume={0.6} grade={0} />
          </div>
        ))}
        {hits.map((h, i) => {
          const p = interpolate(frame, [h.at, h.at + 3, h.at + h.len - 2, h.at + h.len], [0, 1, 1, 0], clamp)
          const s = interpolate(frame, [h.at, h.at + 4], [1.5, 1], clamp)
          const last = i === hits.length - 1
          return p > 0 ? (
            <div key={'t' + i} style={{ position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', opacity: p, transform: `scale(${s}) rotate(${i % 2 ? 3 : -3}deg)` }}>
              <span style={{ fontFamily: font.sans, fontWeight: 800, fontSize: (h.word ?? cfg.word).length > 18 ? 96 : last ? 130 : 110, lineHeight: 1.05, letterSpacing: '-0.03em', color: ember[600],
                textShadow: '0 4px 0 #fff, 0 16px 34px rgba(60,30,10,.25)' }}>{h.word ?? cfg.word}</span>
            </div>
          ) : null
        })}
        <ClipCredit credit={cfg.credit} bottom={400} />
        <Watermark />
      </Stage>
    )
  }
  return { id, dur: total, Comp: Montage, enter: 'cut', vo: cfg.vo } as Beat
}

// ------------------------------------------------------------------------------------------------ the app: smells-like on their bottle
export function appBeat(vo: string, cfg: { bottle: number; screen: string; scrollTo: number; smells: At; pill?: { text: string; when: At }; lines: Card[] }): Beat {
  function App() {
    const frame = useCurrentFrame()
    const [cSmells, cPill] = useAts([cfg.smells, cfg.pill?.when])
    const ph = ramp(frame, 0, 16, out3)
    return (
      <Stage from="warm">
        <Bottle id={cfg.bottle} x={240} floor={1480} h={460} reflection={0.18} opacity={1} />
        <div style={{ position: 'absolute', left: 470, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
          <PhoneMock w={450} screen={cfg.screen} stops={[[0, 0], [cSmells - 12, 0], [cSmells + 12, cfg.scrollTo]]} />
        </div>
        {cfg.pill && <Pill text={cfg.pill.text} at={cPill} top={1520} tone="ember" />}
        <Lines cards={cfg.lines} />
        <Watermark />
        <Sfx at={cSmells + 12} src="tick" volume={0.4} />
        {cfg.pill && <Sfx at={cPill} src="pop" volume={0.3} />}
      </Stage>
    )
  }
  return beat('app', vo, App)
}

// ------------------------------------------------------------------------------------------------ the ask: the last frame of the video
export function ctaBeat(vo: string, cfg: { comment: At; text: string; clip: string; credit: string; lines: Card[] }): Beat {
  function Cta() {
    const [cComment] = useAts([cfg.comment])
    return (
      <Stage from="warm">
        <Particles kind="mist" count={30} seed={8} start={0} area={[100, 700, 980, 1400]} opacity={0.5} />
        <CommentBox x={90} y={660} w={900} word={cfg.text} at={cComment} post={cComment + 26} handle="@you" />
        <FramedReel shots={[{ src: cfg.clip, at: 0, credit: cfg.credit }]} end={160} at={-12} box={{ x: 300, y: 1000, w: 480, h: 540 }} radius={36} />
        <Lines cards={cfg.lines} />
        <Watermark />
        <Sfx at={cComment + 26} src="pop" volume={0.35} />
      </Stage>
    )
  }
  // the last beat holds ~1 s after the ask, then the video ends (no end card)
  return { id: 'cta', dur: 130, Comp: Cta, enter: 'blur', enterDur: 8, vo }
}

export { AbsoluteFill }
