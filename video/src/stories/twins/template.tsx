import type React from 'react'
// "The most-copied" series template, on the format of the Aventus video (the owner's best performer: "the structure +
// the popularity of the fragrance"), with the owner's notes of 2026-12-03:
// - every twin on screen is a different real twin from the catalogue (perfume_dupes, any confidence, good or bad);
// - short (45-55 s), content pace (fast-paced voice, tempo 1.25), and the video ENDS on the comment ask: no end card.
// Beats: hook (N real twins + the bottle) -> reveal (name, houses, countries on the globe) -> origin (year, perfumer, the
// two notes that define it) -> 1-2 fact peaks (photos / creator clips full screen) -> twist (the twin with more ratings,
// or a fact peak) -> yearly (each year's real twins stacked) -> app (all N, ranked) -> CTA (last frame).
// Each episode passes a TwinsCfg: its data (scripts/fetch_assets.py story_twins), voice lines, captions and cue words.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst } from '../../engine/components/dust'
import { LightGlobe } from '../../engine/components/globe'
import { Lines, type Card } from '../../engine/components/lines'
import { FramedReel, ImageReel, type Shot } from '../../engine/components/photo'
import { Plinth } from '../../engine/components/props'
import { CommentBox, FollowButton, MiniStacks, PhoneMock } from '../../engine/components/showcase'
import { Bottle, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const fmt = (n: number) => n.toLocaleString('en-US')

export const COUNTRY: Record<string, [number, number]> = {
  UAE: [25.2, 55.27], UK: [51.5, -0.13], Spain: [40.42, -3.7], Brazil: [-23.55, -46.63], USA: [40.71, -74], Pakistan: [24.86, 67.0], France: [48.86, 2.35],
  Italy: [45.46, 9.19], Poland: [52.23, 21.01], 'Arabia saudi': [24.71, 46.68], India: [19.08, 72.88], Sweden: [59.33, 18.07], 'Saudi Arabia': [24.71, 46.68], Australia: [-33.87, 151.21], Indonesia: [-6.2, 106.85],
}
const COUNTRY_NAME: Record<string, string> = { 'Arabia saudi': 'Saudi Arabia' }

export interface TwinRow { id: number | string; name: string; brand: string; country: string | null; year: number | null; votes: number; confidence: string }
export interface TwinsData {
  catalog_count: number
  original: { id: number; name: string; brand: string; year: number; gender: string; votes: number }
  gender_rank: number; twins: number; twin_houses: number; twin_countries: number; by_country: Record<string, number>
  first_twin_year: number | null; per_year: Record<string, number>; copied_rank: number; more_copied: number
  top_twin: TwinRow; top_twin_beats_original: boolean; twin_list: TwinRow[]; curated?: boolean; top3?: (number | string | null)[]
  /** twins counted but kept off every wall (no usable photo of their own bottle) */
  hidden?: (number | string)[]
}

/** a time on a beat's line: a cue word (+ offset), or a frame */
export interface At { cue?: string; nth?: number; offset?: number; at?: number }
export function useAt(a: At | undefined, fallback = 0) {
  const c = useCue(a?.cue ?? '\u0000', a?.at ?? fallback, { nth: a?.nth ?? 1 })
  return (a?.cue ? c : a?.at ?? fallback) + (a?.offset ?? 0)
}

export interface PeakShot extends Omit<Shot, 'at'> { when: At }
export interface Pill { text: string; when: At; top?: number }
export interface PeakCfg {
  id: string
  lines: Card[]
  /** full-screen photos / clips cut on their words; without shots the scene is the studio with the bottle */
  shots?: PeakShot[]
  pills?: Pill[]
  /** bottles dropped on the stage at their words (studio peaks) */
  bottles?: { id: number | string; x: number; h: number; when: At; label?: string; leave?: At }[]
  /** a wall of real twins (e.g. one house's) dropping in one by one at their word, instead of the hero bottle */
  wall?: { ids: (number | string)[]; when: At; cols?: number; h?: number; top?: number }
  dust?: At
  sfx?: { src: string; when: At; volume?: number; dur?: number }[]
  enter?: 'cut' | 'blur'
  /** shots in a rounded card in the safe middle on the studio stage (FramedReel, the safe-zone layout), not full screen */
  framed?: boolean
  /** a custom set piece (a 3D scene) on the studio stage in place of the hero bottle (owner, 2026-12-24: more 3D) */
  scene?: React.FC
}

export interface TwinsCfg {
  data: TwinsData
  script: Record<string, string>
  home: [number, number]
  hook: { num: At; thisOne: At; lines: Card[] }
  reveal: { name: At; twins: At; houses: At; countries: At; lines: Card[] }
  /** scene: a custom set piece in place of the bottle and two notes (e.g. NoteTiers3D: all three layers) */
  origin: { year: string; when: At; perfumer?: string; perfumerAt?: At; notes: { img: string; label: string; when: At }[]; lines: Card[]; scene?: React.FC }
  peaks: PeakCfg[]
  /** how many peaks play before the origin beat (default 0: origin right after the reveal) */
  originAfter?: number
  /** the favourite twins on a podium (owner 2026-12-08: the original's story, then the twins people love most) */
  /** podium ratings pills are off by default (owner, 2026-12-20: no rating counts in the ranking); stats: true shows them */
  /** lineup: no ranking (owner, 2026-12-24, City of Stars): equal plinths in a row, no numbers, no winner */
  favs?: { id?: string; stats?: boolean; lineup?: boolean; picks: { id: number | string; name: string; house: string; when: At; place: 1 | 2 | 3 | 4; tag?: string }[]; lines: Card[]
    /** the rest of the twins as tiny real bottles in a row at the top middle, between the caption and the podium (owner 2026-12-12);
     *  the podium drops are shortened so no falling bottle crosses the row */
    rest?: { ids: (number | string)[]; when: At; floor?: number; h?: number; gap?: number } }
  /** the twin with more ratings than the original (when the data has it) */
  twist?: { twin: At; ratings: At; win: At; lines: Card[]; names: [string, string] }
  /** each year's twins stacked (optional since 2026-12-08: the favourites podium can replace it) */
  yearly?: { start: At; lines: Card[]; label: string }
  app: { screen: string; dupes: string; scrollTo: number; all: At; card: At; lines: Card[] }
  cta: { comment: At; posted: At; follow?: At; text: string; lines: Card[] }
}

const plateOn = (shots?: PeakShot[]) => !!shots?.length

// ------------------------------------------------------------------------------------------------ the wall of real twins
function TwinWall({ ids, at, focusAt, cols: colsIn, top = 650, h = 112 }: { ids: (number | string)[]; at: number; focusAt: number; cols?: number; top?: number; h?: number }) {
  const frame = useCurrentFrame()
  // balanced rows: up to 8 in one row, else even rows of at most 7 (8 twins wrapped as 7 + a lone 1 on Ombre Nomade v2)
  const n = ids.length
  const cols = colsIn ?? (n <= 8 ? Math.max(n, 1) : Math.ceil(n / Math.ceil(n / 7)))
  const focus = ramp(frame, focusAt - 6, focusAt + 8)
  const gapX = 900 / cols
  return (
    <>
      {ids.map((id, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const t0 = at + i * 1.1
        const p = ramp(frame, t0, t0 + 8, out3)
        if (p <= 0) return null
        const w = h * aspect(id)
        return <Img key={id} src={staticFile(`img/cut/${id}.png`)} style={{ position: 'absolute', left: 90 + gapX * (c + 0.5) - w / 2, top: top + r * (h + 18) + (1 - p) * -40, width: w, height: h,
          opacity: p * (1 - focus * 0.6), filter: `drop-shadow(0 5px 5px rgba(60,40,20,.22)) blur(${focus * 3}px)` }} />
      })}
    </>
  )
}

export type AppCfg = TwinsCfg['app']
/** the app beat: the original's smells-like page scrolling in the phone, the twins card sliding in */
export function makeApp(app: AppCfg) {
  return function App() {
  const frame = useCurrentFrame()
  const cAll = useAt(app.all, 40)
  const cCard = useAt(app.card, 70)
  const ph = ramp(frame, 0, 16, out3)
  const card = ramp(frame, cCard - 10, cCard + 4, out3)
  return (
    <Stage from="warm">
      <div style={{ position: 'absolute', left: 80, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * -6}deg)`, opacity: ph }}>
        <PhoneMock w={450} screen={app.screen} stops={[[0, 0], [cAll - 12, 0], [cAll + 12, app.scrollTo]]} />
      </div>
      <Img src={staticFile(app.dupes)} style={{ position: 'absolute', left: 500, top: 980, width: 540, borderRadius: 22, boxShadow: '0 30px 50px -28px rgba(60,40,20,.5)', opacity: card,
        transform: `translateX(${(1 - card) * 60}px)` }} />
      <Lines cards={app.lines} />
      <Watermark />
      <Sfx at={cAll + 12} src="tick" volume={0.4} />
      <Sfx at={cCard} src="pop" volume={0.3} />
    </Stage>
  )
}
}

export type CtaCfg = TwinsCfg['cta']
/** the last beat: the comment ask over two bottles (owner 2026-12-03: the video ends here) */
export function makeCta(cta: CtaCfg, left: number | string, right: number | string) {
  return function Cta() {
  const cComment = useAt(cta.comment, 10)
  const cPosted = useAt(cta.posted, 50)
  const cFollow = useAt(cta.follow, 80)
  return (
    <Stage from="warm">
      <Bottle id={left} x={300} floor={1500} h={280} reflection={0.15} />
      <Bottle id={right} x={780} floor={1500} h={300} reflection={0.15} />
      <CommentBox x={90} y={800} w={900} word={cta.text} at={cComment} post={cPosted} handle="@you" />
      {cta.follow && <FollowButton x={540} y={1600} at={cFollow - 8} tap={cFollow + 6} />}
      <Lines cards={cta.lines} />
      <Watermark />
      <Sfx at={cPosted} src="pop" volume={0.35} />
      {cta.follow && <Sfx at={cFollow + 6} src="tick" volume={0.45} />}
    </Stage>
  )
}
}

/** a story peak (full-screen or framed shots, bottles, pills, a twin wall): shared by the twins and frag templates */
export function makePeak(pk: PeakCfg, O: number | string) {
  function Peak({ dur }: { dur: number }) {
    const frame = useCurrentFrame()
    // a fixed number of hooks per peak: resolve every timed thing up front
    const shotAts = (pk.shots ?? []).map((s) => s.when)
    const pillAts = (pk.pills ?? []).map((p) => p.when)
    const bottleAts = (pk.bottles ?? []).map((b) => b.when)
    const leaveAts = (pk.bottles ?? []).map((b) => b.leave ?? { at: 1e6 })
    const sfxAts = (pk.sfx ?? []).map((s) => s.when)
    const all = [...shotAts, ...pillAts, ...bottleAts, ...leaveAts, ...sfxAts, pk.dust, pk.wall?.when]
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const times = all.map((a) => useAt(a, 0))
    let k = 0
    const tShots = shotAts.map(() => times[k++])
    const tPills = pillAts.map(() => times[k++])
    const tBottles = bottleAts.map(() => times[k++])
    const tLeave = leaveAts.map(() => times[k++])
    const tSfx = sfxAts.map(() => times[k++])
    const tDust = times[k++]
    const tWall = times[k]
    const photo = plateOn(pk.shots) && !pk.framed
    const body = (
      <>
        {(pk.bottles ?? []).map((b, i) => {
          const at = tBottles[i]
          const q = ramp(frame, tLeave[i] - 2, tLeave[i] + 10, out3)
          const p = ramp(frame, at - 2, at + 10, out3) * (1 - q)
          return p > 0 ? (
            <div key={i}>
              <Bottle id={b.id} x={b.x} floor={1400} h={b.h} reflection={0.14} opacity={p} lift={(1 - p) * 200} blur={q * 6} />
              {b.label && <div style={{ position: 'absolute', left: b.x - 170, width: 340, top: 1430, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 30, color: sand[800], opacity: p }}>{b.label}</div>}
            </div>
          ) : null
        })}
        {(pk.pills ?? []).map((pl, i, arr) => {
          // a pill hands over to the next pill in the same spot (it fades out as that one comes in)
          const topOf = (x: Pill) => x.top ?? (photo ? 1400 : pk.framed ? 1580 : 1520)
          const j = arr.findIndex((x, n) => n > i && topOf(x) === topOf(pl))
          const gone = j < 0 ? 0 : ramp(frame, tPills[j] - 6, tPills[j] + 2)
          const p = ramp(frame, tPills[i] - 4, tPills[i] + 8, out3) * (1 - gone)
          return (
            <div key={'p' + i} style={{ position: 'absolute', left: 0, right: 0, top: topOf(pl), textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + 0.1 * p})` }}>
              <span style={{ display: 'inline-block', padding: '16px 32px', borderRadius: 999, background: 'rgba(253,250,245,.94)', boxShadow: '0 24px 40px -22px rgba(30,20,10,.55)', fontFamily: font.sans,
                fontWeight: 700, fontSize: 40, color: sand[900], fontVariantNumeric: 'tabular-nums' }}>{pl.text}</span>
            </div>
          )
        })}
        {pk.dust && <DustBurst x={540} y={1150} start={tDust} count={220} radius={320} />}
        <Lines plate={photo} cards={pk.lines} />
        <Watermark chip={photo} />
        {(pk.sfx ?? []).map((s, i) => <Sfx key={'s' + i} at={tSfx[i]} src={s.src} volume={s.volume ?? 0.3} dur={s.dur} />)}
      </>
    )
    if (photo) {
      const shots: Shot[] = (pk.shots ?? []).map((s, i) => ({ ...s, at: tShots[i] }))
      return (
        <AbsoluteFill style={{ background: '#fbf8f3' }}>
          <ImageReel end={dur} shots={shots} />
          {body}
        </AbsoluteFill>
      )
    }
    if (pk.framed && pk.shots?.length) {
      const shots: Shot[] = pk.shots.map((s, i) => ({ ...s, at: tShots[i] }))
      return (
        <Stage from="warm" to="neutral" t={0.3}>
          <FramedReel end={dur} shots={shots} />
          {body}
        </Stage>
      )
    }
    return (
      <Stage from="warm" to="neutral" t={0.3}>
        {pk.wall && <TwinWall ids={pk.wall.ids} at={tWall} focusAt={1e9} cols={pk.wall.cols} h={pk.wall.h} top={pk.wall.top} />}
        {pk.scene && <pk.scene />}
        {!pk.bottles?.length && !pk.scene && <Bottle id={O} x={540} floor={1400} h={480} reflection={0.18} opacity={ramp(frame, 0, 8) * (pk.wall ? 1 - ramp(frame, tWall - 10, tWall) : 1)} />}
        {body}
      </Stage>
    )
  }
  Peak.displayName = `Peak_${pk.id}`
  return Peak
}


export function twinsBeats(cfg: TwinsCfg): Beat[] {
  // hidden twins stay in the counts (D.twins) but come off every wall
  const D = { ...cfg.data, twin_list: cfg.data.twin_list.filter((t) => !(cfg.data.hidden ?? []).includes(t.id)) }
  const O = D.original.id
  const twinIds = D.twin_list.map((t) => t.id)

  function Hook() {
    const frame = useCurrentFrame()
    const cNum = useAt(cfg.hook.num, 8)
    const cThis = useAt(cfg.hook.thisOne, 70)
    const count = Math.round(D.twins * ramp(frame, cNum, cNum + 18, out3))
    const rows = Math.ceil(D.twins / 7)
    const h = rows > 5 ? 100 : 112
    return (
      <Stage from="neutral" to="warm" t={0.2}>
        <TwinWall ids={twinIds} at={cNum - 4} focusAt={cThis} h={h} />
        <Bottle id={O} x={540} floor={1560} h={500} reflection={0.2} opacity={1} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontFamily: font.sans, fontWeight: 750, fontSize: 60, color: sand[900], fontVariantNumeric: 'tabular-nums',
          opacity: ramp(frame, cNum - 4, cNum + 4) }}>{count} <span style={{ fontSize: 32, fontWeight: 600, color: sand[600] }}>twins</span></div>
        <Lines cards={cfg.hook.lines} />
        <Watermark />
        <Sfx at={2} src="glass-set-down" volume={0.35} />
        <Sfx at={cNum - 4} src="ticks" volume={0.25} dur={Math.round(D.twins * 1.1) + 8} />
      </Stage>
    )
  }

  function Reveal({ dur }: { dur: number }) {
    const frame = useCurrentFrame()
    const cName = useAt(cfg.reveal.name, 10)
    const cTwins = useAt(cfg.reveal.twins, 50)
    const cHouses = useAt(cfg.reveal.houses, 80)
    const cCountries = useAt(cfg.reveal.countries, 110)
    const countries = (Object.entries(D.by_country) as [string, number][]).filter(([c]) => COUNTRY[c])
    const d = useDrop(cName + 2, 300, 12)
    return (
      <Stage from="warm" to="neutral" t={0.3}>
        <div style={{ position: 'absolute', left: 0, top: 600 }}>
          <LightGlobe width={1080} height={940} views={[{ at: 0, lat: 30, lon: 10, dist: 3.7 }, { at: dur, lat: 24, lon: 18, dist: 4.4 }]}
            pins={[{ lat: cfg.home[0], lon: cfg.home[1], at: 4, label: D.original.brand, big: true },
              ...countries.slice(0, 5).map(([c, n], i) => ({ lat: COUNTRY[c][0], lon: COUNTRY[c][1], at: cCountries - 8 + i * 4, label: `${COUNTRY_NAME[c] ?? c} ${n}`,
                below: Math.hypot(COUNTRY[c][0] - cfg.home[0], COUNTRY[c][1] - cfg.home[1]) < 10 && COUNTRY[c][0] !== cfg.home[0] }))]}
            routes={countries.filter(([c]) => COUNTRY[c][0] !== cfg.home[0]).map(([c], i) => ({ from: cfg.home, to: COUNTRY[c], at: cHouses - 10 + i * 5, dur: 22, lift: 0.3 }))} />
        </div>
        {d.visible && <Bottle id={O} x={880} floor={1500} h={300} lift={d.lift} scaleY={d.scaleY} reflection={0.15} />}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center', gap: 16 }}>
          {([[`${D.twins}`, 'twins', cTwins], [`${D.twin_houses}`, 'houses', cHouses], [`${D.twin_countries}`, D.twin_countries === 1 ? 'country' : 'countries', cCountries]] as [string, string, number][]).map(([n, l, at]) => {
            const p = ramp(frame, at - 4, at + 8, out3)
            return (
              <span key={l} style={{ padding: '14px 26px', borderRadius: 24, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
                <b style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 50, color: ember[600], fontVariantNumeric: 'tabular-nums' }}>{n}</b>
                <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600], marginLeft: 10 }}>{l}</span>
              </span>
            )
          })}
        </div>
        <DustBurst x={880} y={1300} start={cName + 2} count={180} radius={240} />
        <Lines cards={cfg.reveal.lines} />
        <Watermark />
        <Sfx at={cName} src="impact-deep" volume={0.3} />
        <Sfx at={cName + 2} src="glass-set-down" volume={0.4} />
        <Sfx at={cHouses - 10} src="whoosh-air" volume={0.22} />
        <Sfx at={cTwins} src="pop" volume={0.3} />
        <Sfx at={cCountries} src="pop" volume={0.3} />
      </Stage>
    )
  }

  function Origin() {
    const frame = useCurrentFrame()
    const cYear = useAt(cfg.origin.when, 10)
    const cPerf = useAt(cfg.origin.perfumerAt, 60)
    const n0 = useAt(cfg.origin.notes[0]?.when, 90)
    const n1 = useAt(cfg.origin.notes[1]?.when, 120)
    const d = useDrop(2, 320, 12) // the bottle is on stage from the first frames; the year lands on its word
    const note = (i: number, at: number) => {
      const n = cfg.origin.notes[i]
      if (!n) return null
      const p = ramp(frame, at - 8, at + 6, out3)
      const x = i === 0 ? 70 : 730
      return (
        <div key={i} style={{ position: 'absolute', left: x, top: 880 + (1 - p) * 80, width: 280, textAlign: 'center', opacity: p }}>
          <Img src={staticFile(n.img)} style={{ width: 260, height: 260, borderRadius: 999, objectFit: 'cover', boxShadow: '0 30px 40px -24px rgba(60,40,20,.55)', border: '8px solid #fff' }} />
          <div style={{ marginTop: 12, fontFamily: font.sans, fontWeight: 700, fontSize: 34, color: sand[900] }}>{n.label}</div>
        </div>
      )
    }
    return (
      <Stage from="neutral" to="warm" t={0.4}>
        {cfg.origin.scene ? <cfg.origin.scene /> : <>
        <Plinth x={540} top={1360} w={380} h={220} name={cfg.origin.year} nameSize={40} at={0} />
        {d.visible && <Bottle id={O} x={540} floor={1362} h={440} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
        {cfg.origin.perfumer && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1640, textAlign: 'center', opacity: ramp(frame, cPerf - 4, cPerf + 8, out3) }}>
            <span style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 34, color: sand[900] }}>by {cfg.origin.perfumer}</span>
          </div>
        )}
        {note(0, n0)}
        {note(1, n1)}
        </>}
        <DustBurst x={540} y={1150} start={cYear} count={180} radius={260} />
        <Lines cards={cfg.origin.lines} />
        <Watermark />
        <Sfx at={4} src="glass-set-down" volume={0.45} />
        <Sfx at={cYear} src="pop" volume={0.25} />
        <Sfx at={n0} src="pop" volume={0.3} />
        <Sfx at={n1} src="pop" volume={0.3} />
      </Stage>
    )
  }

  function Twist() {
    const t = cfg.twist!
    const frame = useCurrentFrame()
    const cTwin = useAt(t.twin, 40)
    const cRatings = useAt(t.ratings, 90)
    const cWin = useAt(t.win, 130)
    const TW = D.top_twin.id
    const d = useDrop(cTwin + 2, 340, 12)
    const run = ramp(frame, cRatings - 6, cRatings + 30, out3)
    const win = ramp(frame, cWin - 4, cWin + 8, out3)
    const col = (x: number, votes: number, label: string, hot: boolean) => (
      <div style={{ position: 'absolute', left: x - 220, width: 440, top: 1340, textAlign: 'center', opacity: ramp(frame, cRatings - 8, cRatings + 2) }}>
        <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 72, letterSpacing: '-0.04em', color: hot && win > 0.5 ? ember[600] : sand[900], fontVariantNumeric: 'tabular-nums' }}>{fmt(Math.round(votes * run))}</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, color: sand[600] }}>ratings · {label}</div>
      </div>
    )
    return (
      <Stage from="warm" split>
        <Plinth x={300} top={1150} w={330} h={170} at={0} />
        <Bottle id={O} x={300} floor={1152} h={380} reflection={0} opacity={ramp(frame, 0, 8)} />
        <Plinth x={780} top={1150} w={330} h={170} at={cTwin - 6} />
        {d.visible && <Bottle id={TW} x={780} floor={1152} h={380} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
        {col(300, D.original.votes, t.names[0], false)}
        {col(780, D.top_twin.votes, t.names[1], true)}
        <div style={{ position: 'absolute', left: 640, top: 690, opacity: win, transform: `scale(${0.8 + 0.2 * win}) rotate(-4deg)` }}>
          <span style={{ display: 'inline-block', padding: '12px 26px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 750, fontSize: 36, fontVariantNumeric: 'tabular-nums' }}>
            +{fmt(D.top_twin.votes - D.original.votes)}
          </span>
        </div>
        <DustBurst x={780} y={950} start={cWin} count={200} radius={260} />
        <Lines cards={t.lines} />
        <Watermark />
        <Sfx at={cTwin + 2} src="glass-set-down" volume={0.45} />
        <Sfx at={cRatings - 6} src="counter-run" volume={0.3} dur={36} />
        <Sfx at={cWin} src="stamp-thud" volume={0.4} />
      </Stage>
    )
  }

  // the podium: three real twins land on marble plinths (#1 centre and tallest), each with its house and ratings count
  function Favs() {
    const F = cfg.favs!
    const frame = useCurrentFrame()
    const ats = F.picks.map((pk) => pk.when)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const times = ats.map((a) => useAt(a, 20))
    // four places (owner's top 4, 2026-12-16): a staircase rising left to right, #4 to #1, so the countdown climbs
    const FOUR = F.picks.some((pk) => pk.place === 4)
    const POS: Record<number, { x: number; top: number }> = FOUR
      ? { 4: { x: 190, top: 1250 }, 3: { x: 420, top: 1200 }, 2: { x: 650, top: 1140 }, 1: { x: 880, top: 1070 } }
      : { 1: { x: 540, top: 1080 }, 2: { x: 225, top: 1170 }, 3: { x: 855, top: 1220 } }
    const LINE = !!F.picks.length && F.lineup === true
    const NL = F.picks.length
    const PW = LINE ? Math.min(200, 860 / NL - 14) : FOUR ? 210 : 270 // plinth width (#1 gets 30 more, except in a lineup)
    const at_ = (pk: { place: number }, i: number) => (LINE ? { x: 110 + (860 / NL) * (i + 0.5), top: 1180 } : POS[pk.place])
    const wide = (pk: { place: number }) => (!LINE && pk.place === 1 ? PW + 30 : PW)
    const LW = FOUR ? 220 : 340 // label width
    const votes = (id: number | string) => D.twin_list.find((t) => t.id === id)?.votes ?? 0
    const R = F.rest
    const cRest = useAt(R?.when ?? { at: 0 }, 6)
    const rFloor = R?.floor ?? 702
    const rGap = R?.gap ?? 44
    // the row fits inside the safe width (x 100-980): a long row of wide bottles shrinks instead of running off screen
    const rAsp = (R?.ids ?? []).reduce<number>((a, id) => a + aspect(id), 0)
    const rH = Math.min(R?.h ?? 120, rAsp ? (880 - rGap * Math.max(0, (R?.ids.length ?? 1) - 1)) / rAsp : 120)
    const rW = (R?.ids ?? []).map((id) => rH * aspect(id))
    const rX0 = 540 - (rW.reduce((a, b) => a + b, 0) + rGap * Math.max(0, rW.length - 1)) / 2
    const rX = rW.map((w, i) => rX0 + rW.slice(0, i).reduce((a, b) => a + b + rGap, 0) + w / 2)
    return (
      <Stage from="neutral" to="warm" t={0.35}>
        {/* the rest of the twins: tiny real bottles popping in one by one at the top middle */}
        {R && R.ids.map((id, i) => {
          const p = ramp(frame, cRest + i * 3, cRest + i * 3 + 10, out3)
          return <Bottle key={'r' + i} id={id} x={rX[i]} floor={rFloor} h={rH} lift={(1 - p) * 22} opacity={p} reflection={0} />
        })}
        {/* the plinths stand from the first frame; the twins land on their names */}
        {F.picks.map((pk, i) => {
          const { x, top } = at_(pk, i)
          return <Plinth key={'pl' + i} x={x} top={top} w={wide(pk)} h={1700 - top} name={LINE ? '' : `${pk.place}`} nameSize={46} at={LINE ? i * 2 : Math.max(0, (3 - pk.place) * 4)} />
        })}
        {F.picks.map((pk, i) => {
          const at = times[i]
          const { x, top } = at_(pk, i)
          const h = LINE ? 230 : FOUR ? (pk.place === 1 ? 290 : 240) : pk.place === 1 ? 330 : 270
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const d = useDrop(at + 2, R ? Math.max(30, Math.min(300, top + 2 - h - rFloor - 6)) : 300, 12)
          const p = ramp(frame, at, at + 10, out3)
          const run = ramp(frame, at + 2, at + 24, out3)
          return (
            <div key={'b' + i}>
              {d.visible && <Bottle id={pk.id} x={x} floor={top + 2} h={h} lift={d.lift} scaleY={d.scaleY} reflection={0} />}
              {/* the label stays inside its plinth (owner, 2026-12-24: "Jean Lowe Immortal" ran wider than its block): long
                  names wrap onto balanced lines at the plinth's width */}
              <div style={{ position: 'absolute', left: x - wide(pk) / 2 + (LINE ? 2 : 10), width: wide(pk) - (LINE ? 4 : 20), top: top + (LINE ? 40 : 110), textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
                <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: LINE ? (pk.name.length > 10 ? 26 : 30) : FOUR ? (pk.name.length > 12 ? 28 : 34) : pk.name.length > 12 ? 34 : 40, letterSpacing: '-0.02em', color: sand[900], lineHeight: 1.05, whiteSpace: 'normal', textWrap: 'balance', overflowWrap: 'anywhere' }}>{pk.name}</div>
                <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: LINE ? 22 : 26, color: sand[600], marginTop: 6, whiteSpace: 'normal', textWrap: 'balance' }}>{pk.house}</div>
                <div style={{ display: 'inline-block', marginTop: 14, padding: '8px 18px', borderRadius: 999, background: pk.place === 1 ? ember[500] : '#fff', color: pk.place === 1 ? '#fff' : sand[900],
                  boxShadow: '0 16px 28px -18px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 28, fontVariantNumeric: 'tabular-nums',
                  visibility: pk.tag || (F.stats === true && votes(pk.id) >= 25) ? 'visible' : 'hidden' }}>{pk.tag ?? `${fmt(Math.round(votes(pk.id) * run))} ratings`}</div>
              </div>
              {!LINE && pk.place === 1 && <DustBurst x={x} y={top - 160} start={at + 2} count={200} radius={260} />}
            </div>
          )
        })}
        <Lines cards={F.lines} />
        <Watermark />
        {F.picks.map((pk, i) => <Sfx key={'g' + i} at={times[i] + 2} src="glass-set-down" volume={0.4} />)}
        {R && <Sfx at={cRest} src="ticks" volume={0.2} dur={R.ids.length * 3 + 6} />}
        {!LINE && F.picks.map((pk, i) => <Sfx key={'c' + i} at={times[i] + 2} src="counter-run" volume={0.18} dur={22} />)}
      </Stage>
    )
  }

  function Yearly() {
    const frame = useCurrentFrame()
    const Y = cfg.yearly!
    const cStart = useAt(Y.start, 20)
    const years = Object.keys(D.per_year).sort()
    const columns = years.map((y) => D.twin_list.filter((t) => String(t.year) === y).map((t) => t.id))
    const heights = columns.map((c) => c.length)
    const gap = Math.min(100, 860 / years.length)
    const x0 = 540 - ((years.length - 1) * gap) / 2
    const tall = Math.max(...heights)
    const bh = Math.min(66, 560 / (tall * 0.9))
    const build = (years.length - 1) * 4 + tall * 1.2 + 10
    return (
      <Stage from="neutral" to="warm" t={0.3}>
        <MiniStacks ids={twinIds} columns={columns} heights={heights} at={cStart - 4} x={x0} floor={1460} gap={gap} bh={bh} labels={years.map((y) => `'${y.slice(2)}`)} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, textAlign: 'center', opacity: ramp(frame, cStart, cStart + 10, out3) }}>
          <span style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[900] }}>{Y.label}</span>
        </div>
        <Lines cards={Y.lines} />
        <Watermark />
        <Sfx at={cStart - 4} src="ticks" volume={0.25} dur={Math.round(build)} />
      </Stage>
    )
  }

  // the last beat: the video ends on the comment ask (owner, 2026-12-03)
  // the twin the comment names: the podium's #1 when there is one, else the most-rated twin
  const ctaTwin = cfg.favs?.picks.find((p) => p.place === 1)?.id ?? D.top_twin.id
  const S = cfg.script
  const beats: Beat[] = [
    { id: 'hook', dur: 30, Comp: Hook, vo: S.hook },
    { id: 'reveal', dur: 30, Comp: Reveal, enter: 'blur', enterDur: 8, vo: S.reveal },
  ]
  const peakBeats = cfg.peaks.map((pk): Beat => ({ id: pk.id, dur: 30, Comp: makePeak(pk, O), enter: pk.enter ?? 'blur', enterDur: 8, vo: S[pk.id] }))
  const nBefore = cfg.originAfter ?? 0
  beats.push(...peakBeats.slice(0, nBefore), { id: 'origin', dur: 30, Comp: Origin, enter: 'blur', enterDur: 8, vo: S.origin }, ...peakBeats.slice(nBefore))
  if (cfg.favs) beats.push({ id: cfg.favs.id ?? 'favs', dur: 30, Comp: Favs, enter: 'blur', enterDur: 8, vo: S[cfg.favs.id ?? 'favs'] })
  if (cfg.twist) beats.push({ id: 'twist', dur: 30, Comp: Twist, enter: 'blur', enterDur: 8, vo: S.twist })
  if (cfg.yearly) beats.push({ id: 'yearly', dur: 30, Comp: Yearly, enter: 'blur', enterDur: 8, vo: S.yearly })
  beats.push(
    { id: 'app', dur: 30, Comp: makeApp(cfg.app), enter: 'blur', enterDur: 8, vo: S.app },
    // the last beat holds ~1 s after the last word so the comment posts, then the video ends
    { id: 'cta', dur: 136, Comp: makeCta(cfg.cta, ctaTwin, O), enter: 'blur', enterDur: 8, vo: S.cta },
  )
  return beats
}
