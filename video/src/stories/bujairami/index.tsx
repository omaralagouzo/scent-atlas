// "Bujairami" - a brand feature (story x motion graphics + social clips), built on its voiceover (script.ts):
// every reveal lands on its word with useCue. Facts: script.ts header; numbers from src/data/bujairami.json.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/bujairami.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Safe, Source, Watermark } from '../../engine/components/chrome'
import { DustBurst, DustField } from '../../engine/components/dust'
import { ClipCard } from '../../engine/components/media'
import { Bar, BottleTile, Rank, type PerfumeLite } from '../../engine/components/perfume'
import { Counter, Kinetic, Label } from '../../engine/components/text'
import { font, type } from '../../engine/fonts'
import { enter, mix, prog, useSpringAt } from '../../engine/motion'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, houseTag, medals, sand, tones } from '../../engine/theme'
import { script } from './script'

const DUPE = '#ee9b63' // the dupe-house data colour (dark-mode value, readable on both)
const DUPE_LIGHT = houseTag.dupe.color
const years = data.by_year.filter((y) => y.year <= 2025)
const n2020 = years.find((y) => y.year === 2020)!.n
const n2025 = years.find((y) => y.year === 2025)!.n
const clip = (n: string) => `clips/bujairami/${n}.mp4`
const bj = (n: string) => `img/bj/${n}.jpg`

/** Ink caption pill that appears on a cue and stays until `until`. */
function Pill({ at, until, children, size = 46, accent }: { at: number; until?: number; children: React.ReactNode; size?: number; accent?: boolean }) {
  const frame = useCurrentFrame()
  const p = prog(frame, at, 9)
  const q = until !== undefined ? prog(frame, until, 7) : 0
  if (p <= 0 || q >= 1) return null
  return (
    <div style={{ display: 'inline-block', ...type.h1, fontSize: size, lineHeight: 1.15, color: accent ? '#fff' : sand[900],
      background: accent ? ember[600] : '#fff', padding: '16px 28px', borderRadius: 26, boxShadow: '0 18px 40px -22px rgba(21,18,16,.5)',
      opacity: p * (1 - q), transform: `translateY(${(1 - p) * 18 - q * 10}px) scale(${0.95 + 0.05 * p})` }}>{children}</div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const frame = useCurrentFrame()
  const cName = useCue('Bujairami', 8)
  const cFour = useCue('FOUR', 50)
  const c2025 = useCue('2025', 130)
  const c76 = useCue('SEVENTY', 185)
  const max = n2025
  const H = 560
  return (
    <Canvas tone="dark">
      <DustField count={160} seed={21} opacity={0.4} />
      <Watermark tone="dark" />
      <Safe>
        <div style={{ ...enter(frame, cName - 4, 14) }}>
          <Label tone="dark" size={32}>Sydney · est. 2020</Label>
          <div style={{ ...type.display, fontSize: 132, color: '#fff', marginTop: 6 }}>Bujairami</div>
        </div>
        <div style={{ marginTop: 40, display: 'flex', alignItems: 'baseline', gap: 26, height: 190 }}>
          <div style={{ opacity: prog(frame, cFour, 8), transform: `scale(${mix(0.7, 1, prog(frame, cFour, 10))})`, transformOrigin: 'left bottom' }}>
            <Counter to={n2020} start={cFour} dur={6} size={150} color={tones.dark.muted} />
            <Label tone="dark">in 2020</Label>
          </div>
          <div style={{ ...type.mono, fontSize: 90, color: tones.dark.muted, opacity: prog(frame, c2025, 8) }}>→</div>
          <div style={{ opacity: prog(frame, c2025, 8) }}>
            <Counter from={n2020} to={n2025} start={c2025 + 6} dur={c76 - c2025 - 4} size={190} color={DUPE} style={{ fontWeight: 600 }} />
            <Label tone="dark">in 2025</Label>
          </div>
        </div>
        <div style={{ marginTop: 60, height: H, display: 'flex', alignItems: 'flex-end', gap: 22, borderBottom: `3px solid ${sand[800]}` }}>
          {years.map((y, i) => {
            const isFirst = y.year === 2020
            const isLast = y.year === 2025
            const t = isFirst ? prog(frame, cFour, 12) : isLast ? prog(frame, c2025 + 4, c76 - c2025, (x) => x * x) : prog(frame, c2025 + i * 3, 12)
            const h = Math.max(6, (y.n / max) * (H - 50) * t)
            return (
              <div key={y.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                <div style={{ ...type.mono, fontSize: 28, color: isLast ? DUPE : tones.dark.muted, marginBottom: 8, opacity: t > 0.95 ? 1 : 0 }}>{y.n}</div>
                <div style={{ width: '100%', height: h, borderRadius: '12px 12px 4px 4px', background: isLast || isFirst ? DUPE : `${DUPE}66` }} />
                <div style={{ ...type.mono, fontSize: 24, color: tones.dark.muted, marginTop: 10, marginBottom: -44 }}>{y.year}</div>
              </div>
            )
          })}
        </div>
      </Safe>
      <DustBurst x={760} y={720} start={c76} count={260} radius={300} />
      <Source tone="dark" start={20}>Bujairami fragrances by launch year · Scent Atlas catalog</Source>
      <Sfx at={cFour} src="tick" volume={0.5} />
      <Sfx at={c2025} src="riser-soft" volume={0.35} />
      <Sfx at={c76} src="impact-deep" volume={0.6} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 2. origin
function Origin({ dur }: { dur: number }) {
  const frame = useCurrentFrame()
  const cRef = useCue('refugees', 40)
  const cCovid = useCue('COVID', 60)
  const cRoots = useCue('roots', 110)
  const cGrand = useCue('grandfather', 130)
  const c2020 = useCue('2020', 160, { nth: 1 })
  const cStore = useCue('box', 200)
  const cWest = useCue('west', 220)
  return (
    <Canvas tone="light">
      <Watermark />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 260 }}>
          <ClipCard video={clip('interview-work')} credit="@mikescolognesandkicks" at={2} until={c2020 - 6} width={620} height={1000} focus="50% 30%" />
        </div>
        <div style={{ position: 'absolute', top: 260 }}>
          <ClipCard video={clip('storefront')} credit="@ksperfumeparadise" at={c2020 - 4} width={620} height={1000} focus="50% 60%" />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 1110, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
        <Pill at={cRef - 2} until={cRoots - 4}>Worked with refugees</Pill>
        <Pill at={cCovid} until={cRoots - 4} accent>Then COVID hit.</Pill>
        <Pill at={cRoots - 2} until={c2020 - 4}>Back to his family's roots</Pill>
        <Pill at={cGrand} until={c2020 - 4} accent>Grandpa made perfume</Pill>
        <Pill at={c2020} size={64} accent>2020</Pill>
        <Pill at={cStore - 2}>One small box store</Pill>
        <Pill at={cWest - 4}>Sydney's west</Pill>
      </div>
      <Source start={10}>Adam Bujairami to Colognes & Kicks (TikTok, Jul 2025) · ABN register, Aug 2020</Source>
      <Sfx at={c2020} src="glass-set-down" volume={0.5} />
      <Sfx at={Math.min(dur - 20, cStore)} src="tick" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 3. formula
function Formula() {
  const frame = useCurrentFrame()
  const cHundred = useCue('hundred', 30, { nth: 1 })
  const cFifty = useCue('fifty', 66)
  const cName = useCue('name', 132)
  const cExact = useCue('EXACTLY', 156)
  const cNine = useCue('nine', 243)
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={3} text={"The *formula*"} />
        <div style={{ marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 26 }}>
          <div style={{ ...enter(frame, cHundred - 2) }}><span style={{ ...type.mono, fontSize: 140, color: sand[900] }}>100</span><span style={{ ...type.h2, fontSize: 52 }}> ml</span></div>
          <div style={{ ...enter(frame, cFifty - 2) }}>
            <span style={{ ...type.mono, fontSize: 64, color: tones.light.muted }}>≈ </span>
            <span style={{ ...type.mono, fontSize: 140, color: DUPE_LIGHT }}>A$50</span>
          </div>
        </div>
        <div style={{ marginTop: 40, display: 'flex', gap: 30, alignItems: 'flex-start' }}>
          <div style={{ flex: 1, ...enter(frame, cName - 2) }}>
            <Label size={28}>Every listing reads like this:</Label>
            <div style={{ marginTop: 14, background: '#fff', border: `2px solid ${sand[200]}`, borderRadius: 26, padding: '26px 28px' }}>
              <div style={{ ...type.h1, fontSize: 50 }}>Hectic</div>
              <div style={{ ...type.h2, fontSize: 38, marginTop: 6 }}>
                <span style={{ color: DUPE_LIGHT, background: prog(frame, cExact, 8) > 0 ? `${DUPE_LIGHT}1c` : 'transparent', borderRadius: 8, padding: '0 6px', marginLeft: -6 }}>inspired by</span>
                <br />Louis Vuitton Imagination
              </div>
            </div>
            <div style={{ marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 16, ...enter(frame, cNine - 4) }}>
              <Counter from={100} to={900} start={cNine - 2} dur={18} suffix="+" size={110} color={sand[900]} />
              <Label size={30}>fragrances,<br />by their count</Label>
            </div>
          </div>
          <ClipCard video={clip('side-by-side')} credit="@ksperfumeparadise" at={cExact - 4} width={380} height={640} radius={30} />
        </div>
      </Safe>
      <Source start={20}>Prices and product names: bujairami.com.au · 900+: Bujairami (TFWA 2026 listing)</Source>
      <Sfx at={cFifty} src="tick" volume={0.4} />
      <Sfx at={cNine} src="counter-run" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 4. top 3
const TOP = [
  { key: 'hectic', name: 'Hectic', img: bj('hectic'), cue: 'Hectic', fb: 30 },
  { key: 'too-damn-good', name: 'Too Damn Good', img: bj('too-damn-good'), cue: 'Too', fb: 135 },
  { key: 'boss-life', name: 'Boss Life', img: bj('boss-life'), cue: 'Boss', fb: 240 },
] as const

function TopRow({ i, at }: { i: number; at: number }) {
  const frame = useCurrentFrame()
  const t = TOP[i]
  const o = data.originals[t.key]
  const s = useSpringAt(at, 'snappy')
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '18px 22px', background: '#fff', border: `2px solid ${sand[200]}`, borderRadius: 30,
      opacity: s, transform: `translateX(${(1 - s) * 140}px)` }}>
      <Rank n={i + 1} size={70} />
      <BottleTile p={{ id: i, name: t.name, brand: 'Bujairami', img: t.img } as PerfumeLite} size={220} round={24} pad={1} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...type.h1, fontSize: 52 }}>{t.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, opacity: prog(frame, at + 10, 10) }}>
          <BottleTile p={o as PerfumeLite} size={96} round={16} />
          <div style={{ ...type.body, fontSize: 28, color: tones.light.muted, lineHeight: 1.2 }}>
            inspired by<br /><span style={{ color: sand[900], fontWeight: 600 }}>{o.brand} {o.name}</span>
          </div>
        </div>
        {i === 0 && (
          <div style={{ marginTop: 12, ...type.mono, fontSize: 28, opacity: prog(frame, at + 22, 10) }}>
            <span style={{ color: medals.gold }}>★</span> {data.hectic.rating} <span style={{ color: tones.light.muted }}>· {data.hectic.votes.toLocaleString('en-US')} ratings on Scent Atlas</span>
          </div>
        )}
      </div>
    </div>
  )
}

function Top3() {
  const cTop = useCue('top', 4)
  const cues = [useCue(TOP[0].cue, TOP[0].fb), useCue(TOP[1].cue, TOP[1].fb), useCue(TOP[2].cue, TOP[2].fb)]
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={88} stagger={3} start={cTop - 4} text={"Our *top 3*"} />
        <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {cues.map((c, i) => <TopRow key={i} i={i} at={c - 3} />)}
        </div>
      </Safe>
      <Source start={30}>Scent Atlas picks · inspirations as named by Bujairami · rating: Scent Atlas catalog</Source>
      {cues.map((c, i) => <Sfx key={i} at={c - 3} src="card-swipe" volume={0.4} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 5. TikTok + Melbourne
function Melbourne() {
  const frame = useCurrentFrame()
  const cTik = useCue('TikTok', 8)
  const cFive = useCue('FIVE', 64)
  const cMel = useCue('Melbourne', 126)
  const cThou = useCue('thousand', 168)
  const cJer = useCue('Jeremy', 219)
  return (
    <Canvas tone="dark">
      <DustField count={140} seed={33} opacity={0.35} />
      <Watermark tone="dark" />
      <Safe>
        <div style={{ display: 'flex', gap: 34, alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ opacity: 1 - prog(frame, cMel - 6, 8) }}>
              <Label tone="dark" size={32} style={{ ...enter(frame, cTik - 2) }}>On TikTok</Label>
              <div style={{ ...enter(frame, cTik) }}>
                <Counter to={4979186} start={cTik + 2} dur={cFive - cTik + 14} size={92} color={'#fff'} />
                <div style={{ ...type.h2, fontSize: 40, color: DUPE }}>likes</div>
              </div>
              <div style={{ marginTop: 26, ...enter(frame, cFive + 6) }}>
                <Counter to={219346} start={cFive + 6} dur={20} size={64} color={tones.dark.muted} />
                <div style={{ ...type.h2, fontSize: 32, color: tones.dark.muted }}>followers</div>
              </div>
            </div>
          </div>
          <ClipCard video={clip('brand-tiktok')} credit="@bujairamiperfumes" at={cTik - 2} until={cMel - 6} width={440} height={780} />
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, opacity: prog(frame, cMel - 4, 10) }}>
          <Label tone="dark" size={32}>Melbourne opening · Anzac Day 2026</Label>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 8 }}>
            <Counter from={0} to={1000} start={cThou - 10} dur={16} suffix="+" size={150} color={DUPE} />
            <span style={{ ...type.h2, fontSize: 44, color: '#fff' }}>lined up</span>
          </div>
        </div>
        <div style={{ position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <ClipCard video={clip('jeremy')} credit="@jeremyfragrance" at={cJer - 3} width={560} height={900} focus="50% 25%" />
        </div>
      </Safe>
      <Source tone="dark" start={cMel}>TikTok @bujairamiperfumes, 28 Nov 2026 · attendance as reported by the opening team</Source>
      <Sfx at={cFive} src="counter-run" volume={0.3} />
      <Sfx at={cThou} src="tick" volume={0.4} />
      <Sfx at={cJer - 3} src="whoosh-air" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 6. today
const STATES = [{ s: 'NSW', n: 4 }, { s: 'QLD', n: 2 }, { s: 'VIC', n: 1 }, { s: 'WA', n: 1 }]
function Now() {
  const frame = useCurrentFrame()
  const cEight = useCue('Eight', 16)
  const cDubai = useCue('Dubai', 108)
  const cWorld = useCue('worldwide', 138)
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={3} text={"Today"} />
        <div style={{ marginTop: 26, display: 'flex', gap: 30 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, ...enter(frame, cEight - 2) }}>
              <Counter to={8} start={cEight} dur={10} size={150} color={DUPE_LIGHT} />
              <span style={{ ...type.h2, fontSize: 44 }}>stores<br /><span style={{ color: tones.light.muted, fontWeight: 500 }}>4 states</span></span>
            </div>
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {STATES.map((st, i) => (
                <div key={st.s} style={{ display: 'flex', alignItems: 'center', gap: 16, ...enter(frame, cEight + 8 + i * 4) }}>
                  <span style={{ ...type.mono, fontSize: 30, width: 76 }}>{st.s}</span>
                  <Bar fill={st.n / 4} color={DUPE_LIGHT} start={cEight + 10 + i * 4} height={22} style={{ flex: 1 }} />
                  <span style={{ ...type.mono, fontSize: 30, width: 30, textAlign: 'right' }}>{st.n}</span>
                </div>
              ))}
            </div>
          </div>
          <ClipCard video={clip('brisbane-store')} credit="@bujairamiperfumes" at={4} width={380} height={640} radius={30} />
        </div>
        <div style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <Pill at={cDubai - 2}>Factory · Dubai</Pill>
          <Pill at={cWorld - 2} accent>Ships worldwide · UAE store</Pill>
        </div>
      </Safe>
      <Source start={20}>Store list: bujairami.com.au/pages/locations · factory: Adam Bujairami (Jul 2025) · bujairami.ae</Source>
      <Sfx at={cEight} src="glass-set-down" volume={0.45} />
      <Sfx at={cWorld} src="whoosh-air" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 7. originals
const ORIGS = [
  { name: "G'Day", img: bj('gday'), cue: "G'Day", fb: 118 },
  { name: 'Gold Coast Shiraz', img: bj('gold-coast-shiraz'), cue: 'Gold', fb: 153 },
  { name: 'Midnight in Melbourne', img: bj('midnight-in-melbourne'), cue: 'Midnight', fb: 198 },
]
function Originals() {
  const frame = useCurrentFrame()
  const cLove = useCue('love', 27)
  const cOrig = useCue('originals', 81)
  const cues = [useCue(ORIGS[0].cue, ORIGS[0].fb), useCue(ORIGS[1].cue, ORIGS[1].fb), useCue(ORIGS[2].cue, ORIGS[2].fb)]
  const markets = ['Australia', 'UAE', 'Canada', 'Europe', 'UK', 'USA']
  return (
    <Canvas soft>
      <Watermark />
      <Safe>
        <Kinetic size={80} stagger={3} start={cLove - 18} text={"Loved *everywhere*"} />
        <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {markets.map((m, i) => (
            <span key={m} style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28, padding: '8px 20px', borderRadius: 999, background: 'rgba(255,255,255,.75)', border: `2px solid ${sand[200]}`, ...enter(frame, cLove + i * 3, 10, 16) }}>{m}</span>
          ))}
        </div>
        <Label size={34} style={{ marginTop: 40, color: sand[900], fontWeight: 600, ...enter(frame, cOrig - 4) }}>…and now, their own originals</Label>
        <div style={{ marginTop: 22, display: 'flex', gap: 18 }}>
          {ORIGS.map((o, i) => {
            const s = prog(frame, cues[i] - 3, 12)
            return (
              <div key={o.name} style={{ flex: 1, opacity: s, transform: `translateY(${(1 - s) * 60}px) rotate(${(i - 1) * 2 * s}deg)` }}>
                <div style={{ borderRadius: 26, overflow: 'hidden', height: 470, boxShadow: '0 24px 50px -28px rgba(21,18,16,.5)' }}>
                  <Img src={staticFile(o.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ ...type.h2, fontSize: 30, marginTop: 12, textAlign: 'center' }}>{o.name}</div>
              </div>
            )
          })}
        </div>
      </Safe>
      <Source start={30}>Bujairami Original Niche collection · stockists: bujairami.com.au, .ae, .ca, .eu, UK and US retailers</Source>
      {cues.map((c, i) => <Sfx key={i} at={c - 3} src="glass-set-down" volume={0.3} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 8. payoff
function Payoff() {
  const cWorld = useCue('world', 57)
  const cBuj = useCue('Bujairami', 90)
  return (
    <Canvas tone="dark">
      <DustField count={240} seed={44} opacity={0.6} />
      <Safe style={{ justifyContent: 'center', bottom: 460 }}>
        <Kinetic tone="dark" size={92} stagger={3} start={2} text={"From one box store…"} />
        <Kinetic tone="dark" size={92} stagger={3} start={cWorld - 8} text={"…to *the world.*"} style={{ marginTop: 10 }} />
        <div style={{ marginTop: 70 }}>
          <Kinetic tone="dark" size={150} weight={800} stagger={5} start={cBuj - 2} text={"*Bujairami,*\nbaby!"} />
        </div>
      </Safe>
      <DustBurst x={420} y={1180} start={cBuj + 6} count={320} radius={380} />
      <Sfx at={cWorld} src="riser-soft" volume={0.3} />
      <Sfx at={cBuj} src="impact-deep" volume={0.55} />
      <Sfx at={cBuj + 4} src="sparkle-chime" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 9. call to action
function Cta() {
  const frame = useCurrentFrame()
  const cNext = useCue('next', 60)
  const cComment = useCue('Comment', 70)
  return (
    <Canvas tone="brand">
      <DustField count={200} seed={9} opacity={0.9} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ marginTop: -180 }}><Logo size={180} animateFrom={2} /></div>
        <div style={{ marginTop: 30, ...enter(frame, 10) }}><Wordmark size={76} color="#fff" /></div>
        <div style={{ marginTop: 56 }}>
          <Kinetic tone="brand" size={66} align="center" weight={650} start={6} stagger={3} text={"Which Bujairami\nshould we smell next?"} />
        </div>
        <div style={{ marginTop: 40, ...enter(frame, cComment - 2) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 44, background: '#fff', color: ember[700], padding: '20px 46px', borderRadius: 999 }}>Comment it</span>
        </div>
        <div style={{ marginTop: 40, ...type.body, fontSize: 30, color: 'rgba(255,255,255,.9)', textAlign: 'center', ...enter(frame, cNext + 8) }}>
          Every Bujairami and what it's inspired by<br />on Scent Atlas · link in bio
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 230, Comp: Hook, vo: script.hook },
  { id: 'origin', dur: 390, Comp: Origin, enter: 'dust', vo: script.origin },
  { id: 'formula', dur: 300, Comp: Formula, enter: 'slide-left', vo: script.formula },
  { id: 'top3', dur: 330, Comp: Top3, enter: 'slide-up', vo: script.top3 },
  { id: 'melbourne', dur: 280, Comp: Melbourne, enter: 'dust', vo: script.melbourne },
  { id: 'now', dur: 210, Comp: Now, enter: 'slide-left', vo: script.now },
  { id: 'originals', dur: 260, Comp: Originals, enter: 'slide-up', vo: script.originals },
  { id: 'payoff', dur: 150, Comp: Payoff, enter: 'fade', vo: script.payoff },
  { id: 'cta', dur: 130, Comp: Cta, enter: 'dust', vo: script.cta },
]

