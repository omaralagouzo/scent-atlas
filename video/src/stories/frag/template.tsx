// The fragrance-focused format (owner 2026-12-13, for the fragrances with fewer than ~5 twins): the very first words
// name the fragrance, the next line hooks, and ONE open loop is set up in the first seconds and kept on screen until
// the payoff closes it (a frosted mystery card that shrinks into a corner badge, its ring filling as the video runs).
// Beats: name (the bottle lands on its name; the loop is teased) -> story peaks (makePeak: framed clips, photos,
// bottles, pills) -> notes (top / heart / base, each landing on its word) -> twins (the few houses that copied it, a
// short row) -> payoff (the loop closes: the mystery card flies to the middle and sharpens) -> app -> CTA (last frame).
// Each episode passes a FragCfg; shared pieces come from ../twins/template.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { Lines, type Card } from '../../engine/components/lines'
import { Plinth } from '../../engine/components/props'
import { Bottle, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { makeApp, makeCta, makePeak, useAt, type AppCfg, type At, type CtaCfg, type PeakCfg, type Pill } from '../twins/template'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))

export interface FragCfg {
  /** the fragrance's cut-out id (img/cut/<id>.png) */
  hero: number | string
  script: Record<string, string>
  /** the open loop: a photo kept frosted until the payoff, with a short teaser on its badge */
  loop: { img: string; teaser: string; at: At }
  name: { lines: Card[]; plinth?: string; dust?: At }
  peaks: PeakCfg[]
  /** how many peaks play before the notes beat (default: all of them) */
  notesAfter?: number
  notes: { tiers: { tier: string; img: string; name: string; when: At }[]; lines: Card[] }
  /** the few houses that copied it (real cut-outs), in a row */
  twins?: { picks: { id: number | string; house: string; when: At }[]; lines: Card[]; pill?: Pill }
  payoff: { id?: string; pills: Pill[]; lines: Card[]; dust?: At; sfx?: { src: string; when: At; volume?: number }[] }
  app: AppCfg
  cta: CtaCfg
  /** the bottle beside the hero in the CTA (default: the hero twice is avoided: the first twin) */
  ctaLeft?: number | string
}

// ----------------------------------------------------------------------------------------------- the open-loop badge
const BADGE = { right: 72, top: 128, d: 104 }
function LoopCard({ img, teaser, p, open, progress }: { img: string; teaser: string; p: number; open: number; progress: number }) {
  // p: 0 = big teaser card beside the bottle, 1 = the corner badge; open: 0 = frosted, 1 = sharp (the payoff)
  // beside the bottle (which steps left to x 350), never over it
  const big = { x: 735, y: 1010, w: 440, h: 540 }
  const bx = 1080 - BADGE.right - BADGE.d / 2
  const by = BADGE.top + BADGE.d / 2
  const x = big.x + (bx - big.x) * p
  const y = big.y + (by - big.y) * p
  const w = big.w + (BADGE.d - big.w) * p
  const h = big.h + (BADGE.d - big.h) * p
  const r = 36 + (BADGE.d / 2 - 36) * p
  const blur = (1 - open) * (14 - 6 * p)
  const C = 2 * Math.PI * (BADGE.d / 2 + 9)
  return (
    <>
      <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: r, overflow: 'hidden', background: '#efe7dc',
        boxShadow: '0 30px 50px -26px rgba(60,40,20,.55)', border: `${6 - 2 * p}px solid #fff` }}>
        <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `blur(${blur}px) saturate(${0.7 + 0.3 * open})`, transform: `scale(${1.08 - 0.08 * open})` }} />
        {open < 1 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - open,
            fontFamily: font.sans, fontWeight: 800, fontSize: 220 - 160 * p, color: 'rgba(255,255,255,.92)', textShadow: '0 6px 24px rgba(60,40,20,.35)' }}>?</div>
        )}
      </div>
      {/* the ring fills as the video runs: the payoff is coming */}
      {p > 0.98 && open < 0.02 && (
        <svg width={BADGE.d + 26} height={BADGE.d + 26} style={{ position: 'absolute', left: bx - BADGE.d / 2 - 13, top: by - BADGE.d / 2 - 13, transform: 'rotate(-90deg)' }}>
          <circle cx={BADGE.d / 2 + 13} cy={BADGE.d / 2 + 13} r={BADGE.d / 2 + 9} fill="none" stroke="rgba(143,133,122,.25)" strokeWidth={5} />
          <circle cx={BADGE.d / 2 + 13} cy={BADGE.d / 2 + 13} r={BADGE.d / 2 + 9} fill="none" stroke={ember[500]} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${C * progress} ${C}`} />
        </svg>
      )}
      {p > 0.98 && open < 0.02 && (
        <div style={{ position: 'absolute', right: BADGE.right + BADGE.d + 22, top: by - 22, height: 44, display: 'flex', alignItems: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 26,
          color: sand[700], whiteSpace: 'nowrap' }}>{teaser}</div>
      )}
    </>
  )
}

export function fragBeats(cfg: FragCfg): Beat[] {
  const H = cfg.hero
  const S = cfg.script
  // the loop's ring: beats before the payoff share the progress 0 -> 1
  const order: string[] = []

  /** wraps a beat so the loop badge sits in its corner, the ring at this beat's share of the run-up to the payoff */
  function withLoop(id: string, Comp: Beat['Comp']): Beat['Comp'] {
    function Looped({ dur }: { dur: number }) {
      const frame = useCurrentFrame()
      const i = order.indexOf(id)
      const n = order.length
      const progress = Math.min(1, (i + Math.min(1, frame / Math.max(1, dur))) / Math.max(1, n))
      return (
        <AbsoluteFill>
          <Comp dur={dur} />
          <LoopCard img={cfg.loop.img} teaser={cfg.loop.teaser} p={1} open={0} progress={progress} />
        </AbsoluteFill>
      )
    }
    Looped.displayName = `Looped_${id}`
    return Looped
  }

  function Name() {
    const frame = useCurrentFrame()
    const cLoop = useAt(cfg.loop.at, 70)
    const cDust = useAt(cfg.name.dust, 6)
    const d = useDrop(1, 300, 12)
    const tease = ramp(frame, cLoop - 6, cLoop + 8, out3)
    const fly = ramp(frame, cLoop + 34, cLoop + 52)
    // the bottle steps left while the mystery card is beside it, then back to the middle
    const shift = -190 * tease * (1 - fly)
    return (
      <Stage from="warm" to="neutral" t={0.3}>
        <Plinth x={540 + shift} top={1380} w={400} h={240} name={cfg.name.plinth} nameSize={40} at={0} />
        {d.visible && <Bottle id={H} x={540 + shift} floor={1382} h={480} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
        <DustBurst x={540} y={1150} start={cDust} count={200} radius={300} />
        {tease > 0 && (
          <div style={{ opacity: tease, transform: fly < 1 ? `translateX(${(1 - fly) * 200 * (1 - tease)}px)` : undefined }}>
            <LoopCard img={cfg.loop.img} teaser={cfg.loop.teaser} p={fly} open={0} progress={0} />
          </div>
        )}
        <Lines cards={cfg.name.lines} />
        <Watermark />
        <Sfx at={3} src="glass-set-down" volume={0.45} />
        <Sfx at={cLoop - 4} src="whoosh-air" volume={0.25} />
        <Sfx at={cLoop + 50} src="pop" volume={0.25} />
      </Stage>
    )
  }

  function Notes() {
    const frame = useCurrentFrame()
    const T = cfg.notes.tiers
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const times = T.map((t, i) => useAt(t.when, 20 + i * 30))
    const xs = T.length === 3 ? [200, 540, 880] : T.map((_, i) => 540 + (i - (T.length - 1) / 2) * 340)
    return (
      <Stage from="neutral" to="warm" t={0.4}>
        <Plinth x={540} top={1450} w={360} h={200} at={0} />
        <Bottle id={H} x={540} floor={1452} h={420} reflection={0} opacity={ramp(frame, 0, 8)} />
        {T.map((t, i) => {
          const p = ramp(frame, times[i] - 8, times[i] + 6, out3)
          const line = ramp(frame, times[i] + 2, times[i] + 14)
          return (
            <div key={i}>
              {/* a thin ember thread from the note down to the bottle */}
              <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
                <path d={`M ${xs[i]} 935 Q ${(xs[i] + 540) / 2} 1010 540 1040`} fill="none" stroke={ember[400]} strokeWidth={4} strokeLinecap="round"
                  strokeDasharray="600" strokeDashoffset={600 * (1 - line)} opacity={0.75} />
              </svg>
              <div style={{ position: 'absolute', left: xs[i] - 150, width: 300, top: 600 + (1 - p) * 70, textAlign: 'center', opacity: p }}>
                <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 24, letterSpacing: '0.16em', color: ember[600], textTransform: 'uppercase', marginBottom: 10 }}>{t.tier}</div>
                <Img src={staticFile(t.img)} style={{ width: 230, height: 230, borderRadius: 999, objectFit: 'cover', boxShadow: '0 30px 40px -24px rgba(60,40,20,.55)', border: '8px solid #fff' }} />
                <div style={{ marginTop: 10, fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[900], lineHeight: 1.1 }}>{t.name}</div>
              </div>
            </div>
          )
        })}
        <Lines cards={cfg.notes.lines} />
        <Watermark />
        {times.map((t, i) => <Sfx key={i} at={t} src="pop" volume={0.3} />)}
      </Stage>
    )
  }

  function Twins() {
    const W = cfg.twins!
    const frame = useCurrentFrame()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const times = W.picks.map((t, i) => useAt(t.when, 20 + i * 8))
    const cPill = useAt(W.pill?.when, 1e6)
    const n = W.picks.length
    const h = n <= 3 ? 330 : n <= 4 ? 290 : 240
    const gap = Math.min(250, 900 / n)
    const x0 = 540 - ((n - 1) * gap) / 2
    // the hero holds the plinth until the first copy drops (no empty stage while the line builds up to the names)
    const heroOut = ramp(frame, times[0] - 10, times[0] + 2)
    return (
      <Stage from="warm" to="neutral" t={0.35}>
        <Plinth x={540} top={1370} w={Math.min(980, gap * n + 80)} h={260} at={0} />
        {heroOut < 1 && <Bottle id={H} x={540} floor={1372} h={380} reflection={0} opacity={(1 - heroOut) * ramp(frame, 0, 8)} />}
        {W.picks.map((t, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const d = useDrop(times[i] + 2, 260, 12)
          const p = ramp(frame, times[i], times[i] + 10, out3)
          const x = x0 + i * gap
          return (
            <div key={i}>
              {d.visible && <Bottle id={t.id} x={x} floor={1372} h={Math.min(h, (gap - 30) / Math.max(0.3, aspect(t.id)))} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
              <div style={{ position: 'absolute', left: x - gap / 2, width: gap, top: 1400, textAlign: 'center', opacity: p, fontFamily: font.sans, fontWeight: 700, fontSize: n > 4 ? 26 : 30, color: sand[900], lineHeight: 1.1 }}>{t.house}</div>
            </div>
          )
        })}
        {W.pill && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1560, textAlign: 'center', opacity: ramp(frame, cPill - 4, cPill + 8, out3) }}>
            <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 36, color: sand[900] }}>{W.pill.text}</span>
          </div>
        )}
        <Lines cards={W.lines} />
        <Watermark />
        {times.map((t, i) => <Sfx key={i} at={t + 2} src="glass-set-down" volume={0.35} />)}
      </Stage>
    )
  }

  function Payoff() {
    const P = cfg.payoff
    const frame = useCurrentFrame()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const tPills = P.pills.map((pl) => useAt(pl.when, 40))
    const cDust = useAt(P.dust, 18)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const tSfx = (P.sfx ?? []).map((s) => useAt(s.when, 0))
    // the badge flies from its corner to the middle, then sharpens
    const fly = 1 - ramp(frame, 0, 16)
    const open = ramp(frame, 14, 30, out3)
    return (
      <Stage from="neutral" to="warm" t={0.4}>
        <LoopCard img={cfg.loop.img} teaser={cfg.loop.teaser} p={fly} open={open} progress={1} />
        {P.pills.map((pl, i) => {
          const p = ramp(frame, tPills[i] - 4, tPills[i] + 8, out3)
          return (
            <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: pl.top ?? 1360 + i * 96, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + 0.1 * p})` }}>
              <span style={{ display: 'inline-block', padding: '16px 32px', borderRadius: 999, background: i === 0 ? ember[500] : 'rgba(253,250,245,.96)', color: i === 0 ? '#fff' : sand[900],
                boxShadow: '0 24px 40px -22px rgba(30,20,10,.55)', fontFamily: font.sans, fontWeight: 750, fontSize: 42, fontVariantNumeric: 'tabular-nums' }}>{pl.text}</span>
            </div>
          )
        })}
        <DustBurst x={540} y={1010} start={cDust} count={240} radius={360} />
        <Lines cards={P.lines} />
        <Watermark />
        <Sfx at={2} src="whoosh-air" volume={0.3} />
        <Sfx at={18} src="sparkle-chime" volume={0.3} />
        {tPills.map((t, i) => <Sfx key={'p' + i} at={t} src={i === 0 ? 'stamp-thud' : 'pop'} volume={0.28} />)}
        {(P.sfx ?? []).map((s, i) => <Sfx key={'s' + i} at={tSfx[i]} src={s.src} volume={s.volume ?? 0.3} />)}
      </Stage>
    )
  }

  const beats: Beat[] = [{ id: 'name', dur: 30, Comp: Name, vo: S.name }]
  const peakBeats = cfg.peaks.map((pk): Beat => ({ id: pk.id, dur: 30, Comp: withLoop(pk.id, makePeak(pk, H)), enter: pk.enter ?? 'blur', enterDur: 8, vo: S[pk.id] }))
  const nBefore = cfg.notesAfter ?? peakBeats.length
  beats.push(...peakBeats.slice(0, nBefore), { id: 'notes', dur: 30, Comp: withLoop('notes', Notes), enter: 'blur', enterDur: 8, vo: S.notes }, ...peakBeats.slice(nBefore))
  if (cfg.twins) beats.push({ id: 'twins', dur: 30, Comp: withLoop('twins', Twins), enter: 'blur', enterDur: 8, vo: S.twins })
  order.push(...beats.slice(1).map((b) => b.id))
  const payId = cfg.payoff.id ?? 'payoff'
  beats.push(
    { id: payId, dur: 30, Comp: Payoff, enter: 'blur', enterDur: 8, vo: S[payId] },
    { id: 'app', dur: 30, Comp: makeApp(cfg.app), enter: 'blur', enterDur: 8, vo: S.app },
    // the last beat holds ~1 s after the last word so the comment posts, then the video ends (rule 13)
    { id: 'cta', dur: 136, Comp: makeCta(cfg.cta, cfg.ctaLeft ?? cfg.twins?.picks[0]?.id ?? H, H), enter: 'blur', enterDur: 8, vo: S.cta },
  )
  return beats
}
