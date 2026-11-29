// "The Middle Eastern takeover" - reel #1.
// Structure: hook -> reveal -> re-hook (trend) -> re-hook (volume) -> re-hook (twins) -> twist (Khamrah's twin)
// -> payoff (the playbook) -> product showcase -> call to action. Every number comes from src/data/middle-east.json.
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion'
import data from '../../data/middle-east.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Phone, Safe, Source, Watermark } from '../../engine/components/chrome'
import { Bar, BottleTile, Chip, NoteBubble, PerfumeTitle, Rank, ScoreRing, type PerfumeLite } from '../../engine/components/perfume'
import { Counter, Kinetic, Label } from '../../engine/components/text'
import { font, type } from '../../engine/fonts'
import { easeOut, enter, mix, prog, useSpringAt } from '../../engine/motion'
import { Sfx, type Beat } from '../../engine/story'
import { script } from './script'
import { ember, houseTag, sand, tones } from '../../engine/theme'

const ME = houseTag.middle_eastern.color
const fmt = (n: number) => n.toLocaleString('en-US')
const top5 = data.top_since_2020 as PerfumeLite[]
const khamrah = data.khamrah as unknown as PerfumeLite & { country: string }
const y2019 = data.by_year.find((y) => y.year === 2019)!
const y2025 = data.by_year.find((y) => y.year === 2025)!
const growth = y2025.me_releases / y2019.me_releases

// ------------------------------------------------------------------------------------------------ 1. hook
function LeaderRow({ p, rank, i, hidden, start }: { p: PerfumeLite; rank: number; i: number; hidden?: boolean; start: number }) {
  const frame = useCurrentFrame()
  const s = useSpringAt(start + i * 4, 'snappy')
  const t = tones.dark
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '14px 24px', borderRadius: 26, background: t.card, border: `2px solid ${hidden ? ember[400] : t.border}`,
      opacity: s, transform: `translateX(${(1 - s) * 120}px)` }}>
      <Rank n={rank} size={64} />
      {hidden
        ? <div style={{ width: 116, height: 116, borderRadius: 20, background: sand[850], display: 'flex', alignItems: 'center', justifyContent: 'center', ...type.mono, fontSize: 70, color: ember[400],
            transform: `scale(${1 + 0.06 * Math.sin((frame - start) / 4)})` }}>?</div>
        : <BottleTile p={p} size={116} round={20} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...type.body, fontSize: 28, color: t.muted }}>{hidden ? '???' : p.brand}</div>
        <div style={{ ...type.h2, fontSize: 42, color: t.fg, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{hidden ? 'Guess.' : p.name}</div>
      </div>
      <div style={{ ...type.mono, fontSize: 34, color: t.muted }}>{hidden ? '—' : fmt(p.votes ?? 0)}</div>
    </div>
  )
}

function Hook() {
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <Safe>
        <Kinetic tone="dark" size={86} stagger={3} text={"The most-rated\nperfume of the 2020s\nisn't from ~Paris.~"} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 48 }}>
          {top5.map((p, i) => <LeaderRow key={p.id} p={p} rank={i + 1} i={i === 0 ? 4 : i - 1} hidden={i === 0} start={30} />)}
        </div>
      </Safe>
      <Source tone="dark" start={40} top={1490}>Most-rated fragrances launched 2020-2025 · Scent Atlas catalog</Source>
      <Sfx at={0} src="impact-deep" volume={0.7} />
      <Sfx at={30} src="whoosh-air" volume={0.35} />
      <Sfx at={92} src="tick" volume={0.5} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 2. reveal
function Reveal() {
  const frame = useCurrentFrame()
  const s = useSpringAt(4, 'bouncy')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe style={{ alignItems: 'center' }}>
        <Kinetic size={96} align="center" stagger={4} text={"It's from the *UAE.*"} />
        <div style={{ marginTop: 50, transform: `scale(${mix(0.6, 1, s)})`, opacity: Math.min(1, s * 1.4), position: 'relative' }}>
          <BottleTile p={khamrah} size={600} round={40} />
          <div style={{ position: 'absolute', top: 24, left: 24, ...enter(frame, 26, 14) }}><Rank n={1} size={92} /></div>
        </div>
        <div style={{ marginTop: 40, ...enter(frame, 16) }}>
          <PerfumeTitle p={khamrah} size={86} align="center" />
        </div>
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 16, ...enter(frame, 24) }}>
          <Counter to={khamrah.votes ?? 0} start={24} dur={40} size={64} color={tones.light.fg} />
          <span style={{ ...type.body, fontSize: 34, color: tones.light.muted }}>ratings · {khamrah.year}</span>
        </div>
      </Safe>
      <Sfx at={4} src="glass-set-down" volume={0.7} />
      <Sfx at={24} src="counter-run" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 3. trend
function Trend() {
  const frame = useCurrentFrame()
  const years = data.by_year
  const max = 32
  const chartH = 560
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={96} stagger={4} text={"And it's\n*not a fluke.*"} />
        <div style={{ marginTop: 40, display: 'flex', alignItems: 'baseline', gap: 22, ...enter(frame, 18) }}>
          <Counter from={y2019.vote_share} to={y2025.vote_share} decimals={1} suffix="%" start={34} dur={60} size={150} color={ME} />
          <span style={{ ...type.body, fontSize: 32, color: tones.light.muted, lineHeight: 1.2 }}>of all ratings<br />on 2025 launches</span>
        </div>
        <Label style={{ marginTop: 10, ...enter(frame, 22) }}>went to Middle Eastern houses. In 2019: {y2019.vote_share}%.</Label>
        <div style={{ marginTop: 50, height: chartH, display: 'flex', alignItems: 'flex-end', gap: 14, borderBottom: `3px solid ${sand[300]}` }}>
          {years.map((y, i) => {
            const t = prog(frame, 26 + i * 3, 26)
            const h = (y.vote_share / max) * chartH * t
            const hl = y.year === 2019 || y.year === 2025
            return (
              <div key={y.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                <div style={{ ...type.mono, fontSize: 24, color: hl ? ME : tones.light.muted, opacity: hl ? prog(frame, 60, 10) : 0, marginBottom: 8 }}>{y.vote_share}%</div>
                <div style={{ width: '100%', height: h, borderRadius: '12px 12px 4px 4px', background: y.year >= 2020 ? ME : `${ME}55` }} />
              </div>
            )
          })}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 12 }}>
          {years.map((y) => <div key={y.year} style={{ flex: 1, textAlign: 'center', ...type.mono, fontSize: 21, color: tones.light.muted }}>{`'${String(y.year).slice(2)}`}</div>)}
        </div>
      </Safe>
      <Source start={30}>Share of community ratings by launch year · {fmt(data.totals.perfumes)} fragrances · Scent Atlas</Source>
      <Sfx at={26} src="riser-soft" volume={0.45} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 4. volume
function Volume() {
  const frame = useCurrentFrame()
  const years = data.by_year.filter((y) => y.year >= 2016)
  const max = Math.max(...years.map((y) => y.me_releases))
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <Safe>
        <Kinetic tone="dark" size={96} stagger={4} text={`They also launch\n*${growth.toFixed(1)}× more.*`} />
        <div style={{ marginTop: 70, display: 'flex', alignItems: 'flex-end', gap: 40, ...enter(frame, 14) }}>
          <div>
            <Label tone="dark">2019</Label>
            <Counter to={y2019.me_releases} start={14} dur={20} size={110} color={tones.dark.muted} />
          </div>
          <div style={{ ...type.mono, fontSize: 80, color: tones.dark.muted, paddingBottom: 10 }}>→</div>
          <div>
            <Label tone="dark">2025</Label>
            <Counter from={y2019.me_releases} to={y2025.me_releases} start={24} dur={40} size={150} color={tones.dark.fg} />
          </div>
        </div>
        <Label tone="dark" style={{ marginTop: 14, ...enter(frame, 30) }}>new fragrances a year from Middle Eastern houses</Label>
        <div style={{ marginTop: 70, display: 'flex', alignItems: 'flex-end', gap: 18, height: 330 }}>
          {years.map((y, i) => (
            <div key={y.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
              <div style={{ height: (y.me_releases / max) * 300 * prog(frame, 20 + i * 3, 24), borderRadius: 10, background: y.year >= 2020 ? ME : `${ME}55` }} />
              <div style={{ textAlign: 'center', marginTop: 10, ...type.mono, fontSize: 22, color: tones.dark.muted }}>{y.year}</div>
            </div>
          ))}
        </div>
      </Safe>
      <Source tone="dark" start={30}>{data.totals.me_brands} houses tagged Middle Eastern in the Scent Atlas catalog</Source>
      <Sfx at={24} src="counter-run" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 5. twins
function Twins() {
  const frame = useCurrentFrame()
  const dupes = data.aventus_me_dupes as PerfumeLite[]
  const center = useSpringAt(8, 'soft')
  // 12 tiles around the original: 4 on top, 4 at the bottom, 2 on each side
  const slots: [number, number][] = [
    [0, 0], [1, 0], [2, 0], [3, 0],
    [0, 1], [3, 1], [0, 2], [3, 2],
    [0, 3], [1, 3], [2, 3], [3, 3],
  ]
  const cell = 184
  const gap = 16
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={92} stagger={4} text={"Their secret weapon?\n*Twins.*"} />
        <div style={{ position: 'relative', marginTop: 50, width: 4 * cell + 3 * gap, height: 4 * cell + 3 * gap, alignSelf: 'center' }}>
          {dupes.slice(0, 12).map((p, i) => {
            const [cx, cy] = slots[i]
            const s = prog(frame, 40 + i * 3, 14, easeOut)
            return (
              <div key={p.id} style={{ position: 'absolute', left: cx * (cell + gap), top: cy * (cell + gap), opacity: s, transform: `scale(${mix(0.4, 1, s)})` }}>
                <BottleTile p={p} size={cell} round={20} />
              </div>
            )
          })}
          <div style={{ position: 'absolute', left: cell + gap, top: cell + gap, width: 2 * cell + gap, height: 2 * cell + gap, transform: `scale(${mix(0.7, 1, center)})`, opacity: center,
            borderRadius: 30, outline: `4px solid ${sand[900]}`, overflow: 'hidden' }}>
            <BottleTile p={data.aventus as PerfumeLite} size={2 * cell + gap} round={30} />
            <div style={{ position: 'absolute', left: 18, bottom: 16, ...type.h2, fontSize: 34, color: sand[900] }}>Creed Aventus</div>
          </div>
        </div>
        <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 24, ...enter(frame, 50) }}>
          <Counter to={data.aventus_me_dupes_total} start={50} dur={34} size={120} color={ME} />
          <span style={{ ...type.h2, fontSize: 40 }}>Middle Eastern twins<br /><span style={{ color: tones.light.muted, fontWeight: 500 }}>of Creed Aventus alone</span></span>
        </div>
      </Safe>
      <Source start={60}>Known dupe links · Baccarat Rouge 540 has {data.br540_me_dupes_total} more · Scent Atlas</Source>
      <Sfx at={0} src="impact-deep" volume={0.5} />
      {Array.from({ length: 12 }, (_, i) => <Sfx key={i} at={40 + i * 3} src="tick" volume={0.25} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 6. twist
function Twist() {
  const frame = useCurrentFrame()
  const a = data.khamrah as unknown as PerfumeLite
  const b = data.angels_share as PerfumeLite
  const shared = data.khamrah_vs_angels.shared
  const sa = useSpringAt(16, 'soft')
  const sb = useSpringAt(26, 'soft')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={88} stagger={4} text={"Plot twist: Khamrah\nhas a twin *too.*"} />
        <div style={{ marginTop: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ opacity: sa, transform: `translateX(${(1 - sa) * -80}px)` }}>
            <BottleTile p={a} size={400} round={30} />
            <div style={{ marginTop: 16 }}><PerfumeTitle p={a} size={46} /></div>
          </div>
          <div style={{ ...type.mono, fontSize: 90, color: tones.light.muted, opacity: prog(frame, 30, 10) }}>≈</div>
          <div style={{ opacity: sb, transform: `translateX(${(1 - sb) * 80}px)` }}>
            <div style={{ position: 'relative' }}>
              <BottleTile p={b} size={400} round={30} />
              <div style={{ position: 'absolute', top: 16, left: 16, ...enter(frame, 44, 12) }}><Rank n={4} size={72} /></div>
            </div>
            <div style={{ marginTop: 16 }}><PerfumeTitle p={b} size={46} /></div>
          </div>
        </div>
        <div style={{ marginTop: 46, display: 'flex', alignItems: 'center', gap: 34 }}>
          <div style={{ ...enter(frame, 70) }}><ScoreRing value={data.khamrah_vs_angels.accord_similarity} size={190} start={70} dur={36} /></div>
          <div style={{ display: 'flex', gap: 4 }}>
            {shared.map((n, i) => (
              <div key={n.slug} style={{ ...enter(frame, 60 + i * 5, 14) }}><NoteBubble name={n.name} img={n.img} size={118} /></div>
            ))}
          </div>
        </div>
        <Label style={{ marginTop: 8, ...enter(frame, 76) }}>accord match · shared notes</Label>
      </Safe>
      <Source start={50}>Angels' Share is #4 on that same list · twin link: {data.khamrah_vs_angels.basis}</Source>
      <Sfx at={16} src="whoosh-air" volume={0.35} />
      <Sfx at={70} src="riser-soft" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 7. payoff
function Playbook() {
  const frame = useCurrentFrame()
  const acc = data.accords_2024_25
  return (
    <Canvas soft>
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={3} text={"The playbook:\ntake what the world\nalready loves…"} />
        <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 26 }}>
          {acc.map((a, i) => (
            <div key={a.name} style={{ ...enter(frame, 22 + i * 5) }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', ...type.h2, fontSize: 34, marginBottom: 10 }}>
                <span>{a.name}</span>
                <span style={{ ...type.mono, fontSize: 30, color: ME }}>{a.me}% <span style={{ color: tones.light.muted }}>vs {a.rest}%</span></span>
              </div>
              <Bar fill={a.me / 34} color={ME} start={26 + i * 5} height={20} track="rgba(255,255,255,.6)" />
              <Bar fill={a.rest / 34} color={sand[400]} start={30 + i * 5} height={12} track="transparent" style={{ marginTop: 6 }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 50 }}>
          <Kinetic size={84} start={78} stagger={3} text={"…turn it up,\nand price it *for everyone.*"} />
        </div>
      </Safe>
      <Source start={30}>Top-3 accord of 2024-25 launches · Middle Eastern houses vs everyone else</Source>
      <Sfx at={78} src="impact-deep" volume={0.45} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 8. product
const FEATURES = [
  { at: 0, label: 'Every fragrance', sub: 'notes, accords, ratings' },
  { at: 75, label: 'Smells like', sub: 'closest matches, scored' },
  { at: 150, label: 'Layering', sub: 'what to wear together' },
  { at: 215, label: 'Dupes & originals', sub: `${fmt(data.totals.dupe_links)} known links` },
  { at: 290, label: 'Your shelf', sub: 'rank what you own' },
]

function Showcase() {
  const frame = useCurrentFrame()
  const cur = [...FEATURES].reverse().find((f) => frame >= f.at) ?? FEATURES[0]
  const ci = FEATURES.indexOf(cur)
  const pop = prog(frame, cur.at, 10)
  const phone = useSpringAt(6, 'soft')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={4} text={"We mapped *all of it.*"} />
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 14, opacity: pop, transform: `translateY(${(1 - pop) * 16}px)` }}>
          <span style={{ ...type.h1, fontSize: 52 }}>{cur.label}</span>
          <span style={{ ...type.body, fontSize: 32, color: tones.light.muted }}>{cur.sub}</span>
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
          {FEATURES.map((f, i) => <div key={f.label} style={{ flex: 1, height: 6, borderRadius: 999, background: i <= ci ? sand[900] : sand[200] }} />)}
        </div>
      </Safe>
      <div style={{ position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - phone) * 300}px)`, opacity: phone }}>
        <Sequence durationInFrames={215} layout="none">
          <Phone src="screens/app-khamrah.jpg" width={640} stops={[[0, 0], [30, 0], [62, 900], [80, 3300], [140, 3300], [158, 4682], [215, 4682]]} />
        </Sequence>
        <Sequence from={215} durationInFrames={75} layout="none">
          <Phone src="screens/app-aventus.jpg" width={640} stops={[[0, 4700], [20, 4960], [75, 4960]]} />
        </Sequence>
        <Sequence from={290} layout="none">
          <Phone src="screens/app-collection.jpg" width={640} stops={[[0, 260], [100, 260]]} />
        </Sequence>
      </div>
      {FEATURES.map((f) => <Sfx key={f.label} at={f.at + 2} src="tick" volume={0.35} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 9. cta
function Cta() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="brand">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ marginTop: -140, borderRadius: '23%', boxShadow: '0 30px 60px -30px rgba(80,30,5,.6)' }}><Logo size={220} animateFrom={2} /></div>
        <div style={{ marginTop: 40, ...enter(frame, 14) }}><Wordmark size={92} color="#fff" /></div>
        <div style={{ marginTop: 60 }}>
          <Kinetic tone="brand" size={70} align="center" weight={650} start={24} stagger={3} text={"Find the twin of\nthe bottle you love."} />
        </div>
        <div style={{ marginTop: 60, ...enter(frame, 46) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 40, background: '#fff', color: ember[700], padding: '22px 44px', borderRadius: 999 }}>
            Free · link in bio
          </span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="glass-set-down" volume={0.7} />
      <Sfx at={2} src="sparkle-chime" volume={0.3} />
      <Sfx at={20} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ the story
export const beats: Beat[] = [
  { id: 'hook', dur: 120, Comp: Hook, vo: script['hook'] },
  { id: 'reveal', dur: 120, Comp: Reveal, enter: 'slide-up', vo: script['reveal'] },
  { id: 'trend', dur: 165, Comp: Trend, enter: 'slide-left', vo: script['trend'] },
  { id: 'volume', dur: 120, Comp: Volume, enter: 'wipe', vo: script['volume'] },
  { id: 'twins', dur: 165, Comp: Twins, enter: 'slide-up', vo: script['twins'] },
  { id: 'twist', dur: 180, Comp: Twist, enter: 'slide-left', vo: script['twist'] },
  { id: 'playbook', dur: 180, Comp: Playbook, enter: 'fade', vo: script['playbook'] },
  { id: 'showcase', dur: 380, Comp: Showcase, enter: 'slide-up', vo: script['showcase'] },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'wipe', vo: script['cta'] },
]
