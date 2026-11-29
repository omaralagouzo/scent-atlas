// "Bujairami" v2 - brand feature, voice first (script.ts), every reveal landing on its word (useCue).
// Signature: section titles made of ember dust that morph from one section to the next (beat.title), spoken key
// phrases spelled in dust, 3D for the big ideas (growth columns, the globe), animated metaphors instead of charts.
// Facts: script.ts header; numbers: src/data/bujairami.json.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/bujairami.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Source, Watermark } from '../../engine/components/chrome'
import { DustBurst, DustField, DustLogo } from '../../engine/components/dust'
import { DustWords } from '../../engine/components/dusttext'
import { CrowdLine, FlipCard, HeartStream, useLand } from '../../engine/components/effects'
import { ClipCard } from '../../engine/components/media'
import { BottleTile, Rank, type PerfumeLite } from '../../engine/components/perfume'
import { Columns3D, Globe3D } from '../../engine/components/three'
import { Counter, Label } from '../../engine/components/text'
import { font, type } from '../../engine/fonts'
import { prog } from '../../engine/motion'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, houseTag, medals, sand, tones } from '../../engine/theme'
import { script } from './script'

const DUPE = '#ee9b63'
const DUPE_LIGHT = houseTag.dupe.color
const clip = (n: string) => `clips/bujairami/${n}.mp4`
const bj = (n: string) => `img/bj/${n}.jpg`
const TOP_Y = 460 // content starts under the dust title

/** Ink or ember pill that lands on `at`. */
function Pill({ at, until, children, size = 44, accent }: { at: number; until?: number; children: React.ReactNode; size?: number; accent?: boolean }) {
  const frame = useCurrentFrame()
  const p = useLand(at, 9)
  const q = until !== undefined ? prog(frame, until, 7) : 0
  if (p <= 0 || q >= 1) return null
  return (
    <div style={{ display: 'inline-block', ...type.h1, fontSize: size, lineHeight: 1.15, color: accent ? '#fff' : sand[900], background: accent ? ember[600] : '#fff',
      padding: '14px 26px', borderRadius: 24, boxShadow: '0 18px 40px -22px rgba(21,18,16,.5)', opacity: p * (1 - q),
      transform: `translateY(${(1 - p) * 18 - q * 10}px) scale(${0.95 + 0.05 * p})` }}>{children}</div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const cFour = useCue('FOUR', 50)
  const c2025 = useCue('twenty-five', 130)
  const c76 = useCue('SEVENTY', 185)
  const ys = data.by_year.filter((y) => y.year <= 2025)
  const cols = ys.map((y, i) => ({
    label: String(y.year), value: y.n, hot: y.year === 2020 || y.year === 2025,
    at: y.year === 2020 ? cFour - 12 : y.year === 2025 ? c2025 : c2025 - 18 + i * 3, dur: y.year === 2025 ? c76 - c2025 : 12,
  }))
  return (
    <Canvas tone="dark">
      <DustField count={140} seed={21} opacity={0.35} />
      <Watermark tone="dark" />
      <div style={{ position: 'absolute', top: 410, left: 0, right: 0, textAlign: 'center', ...enterAt(useLand(cFour - 6, 12)) }}>
        <Label tone="dark" size={30}>new fragrances a year · Scent Atlas catalog</Label>
      </div>
      <div style={{ position: 'absolute', top: TOP_Y + 40, left: 0 }}><Columns3D columns={cols} width={1080} height={980} /></div>
      <DustBurst x={760} y={TOP_Y + 200} start={c76} count={300} radius={320} />
      <Sfx at={cFour} src="tick" volume={0.5} />
      <Sfx at={c2025} src="riser-soft" volume={0.35} />
      <Sfx at={c76} src="impact-deep" volume={0.6} />
    </Canvas>
  )
}
const enterAt = (p: number) => ({ opacity: p, transform: `translateY(${(1 - p) * 20}px)` })

// ------------------------------------------------------------------------------------------------ 2. origin
function Origin({ dur }: { dur: number }) {
  const cRef = useCue('refugees', 40)
  const cCovid = useCue('COVID', 60)
  const cRoots = useCue('roots', 110)
  const cGrand = useCue('grandfather', 130)
  const c2020 = useCue('2020', 160)
  const cBox = useCue('box', 200)
  const cWest = useCue('west', 220)
  return (
    <Canvas tone="light">
      <Watermark />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: TOP_Y }}>
          <ClipCard video={clip('interview-work')} credit="@mikescolognesandkicks" at={0} until={c2020 - 8} width={580} height={900} focus="50% 30%" />
        </div>
        <div style={{ position: 'absolute', top: TOP_Y }}>
          <ClipCard video={clip('storefront')} credit="@ksperfumeparadise" at={c2020 - 6} width={580} height={900} focus="50% 60%" />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 1180, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
        <Pill at={cRef} until={cRoots - 6}>Worked with refugees</Pill>
        <Pill at={cCovid} until={cRoots - 6} accent>Then COVID hit</Pill>
        <Pill at={cRoots} until={c2020 - 6}>Back to the family roots</Pill>
        <Pill at={cGrand} until={c2020 - 6} accent>Grandpa made perfume</Pill>
        <Pill at={cBox} accent>2020 · one small box store</Pill>
        <Pill at={cWest}>Sydney's west</Pill>
      </div>
      <Source start={10}>Adam Bujairami to Colognes & Kicks (TikTok, Jul 2025) · company register, Aug 2020</Source>
      <Sfx at={cCovid} src="stamp-thud" volume={0.35} />
      <Sfx at={c2020} src="whoosh-air" volume={0.3} />
      <Sfx at={Math.min(dur - 20, cBox)} src="glass-set-down" volume={0.45} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 3. formula
/** A bottle outline that fills with ember liquid, landing full on `at`. */
function FillBottle({ at, height = 380 }: { at: number; height?: number }) {
  const fill = useLand(at, 22)
  const w = height * 0.62
  return (
    <svg width={w} height={height} viewBox="0 0 62 100">
      <defs>
        <clipPath id="bottle"><path d="M22 2h18v12h-18z M8 20c0-4 4-6 8-6h30c4 0 8 2 8 6v72c0 4-3 6-7 6H15c-4 0-7-2-7-6z" /></clipPath>
        <linearGradient id="juice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF9A4D" /><stop offset="1" stopColor="#E0651F" /></linearGradient>
      </defs>
      <g clipPath="url(#bottle)">
        <rect x="0" y="0" width="62" height="100" fill={sand[100]} />
        <rect x="0" y={98 - 76 * fill} width="62" height={76 * fill + 2} fill="url(#juice)" />
      </g>
      <path d="M22 2h18v12h-18z M8 20c0-4 4-6 8-6h30c4 0 8 2 8 6v72c0 4-3 6-7 6H15c-4 0-7-2-7-6z" fill="none" stroke={sand[900]} strokeWidth="1.6" />
      <text x="31" y="66" textAnchor="middle" fontFamily={font.sans} fontWeight={700} fontSize="12" fill="#fff" opacity={fill > 0.6 ? 1 : 0}>100 ml</text>
    </svg>
  )
}

function Formula() {
  const frame = useCurrentFrame()
  const cHundred = useCue('hundred', 30)
  const cFifty = useCue('fifty', 66)
  const cName = useCue('name', 132)
  const cExact = useCue('EXACTLY', 156)
  const cNine = useCue('nine', 243)
  const tag = useLand(cFifty, 14)
  const out = 1 - prog(frame, cNine - 22, 10)
  return (
    <Canvas tone="light">
      <Watermark />
      <div style={{ position: 'absolute', top: TOP_Y + 10, left: 110, display: 'flex', alignItems: 'center', gap: 60, opacity: out }}>
        <div style={{ ...enterAt(useLand(cHundred - 8, 12)) }}><FillBottle at={cHundred + 6} height={400} /></div>
        <div style={{ transform: `rotate(${(1 - tag) * -40 + 8}deg) translateY(${(1 - tag) * -120}px)`, opacity: tag, transformOrigin: '10% 0%' }}>
          <div style={{ background: '#fff', border: `3px solid ${sand[900]}`, borderRadius: 22, padding: '26px 34px', boxShadow: '0 24px 50px -24px rgba(21,18,16,.45)' }}>
            <div style={{ ...type.body, fontSize: 26, color: tones.light.muted }}>about</div>
            <div style={{ ...type.mono, fontSize: 104, color: DUPE_LIGHT, lineHeight: 1 }}>A$50</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 960, left: 72, width: 520, ...enterAt(useLand(cName, 12) * out) }}>
        <Label size={26}>every listing reads like this</Label>
        <div style={{ marginTop: 12, background: '#fff', border: `2px solid ${sand[200]}`, borderRadius: 24, padding: '24px 26px' }}>
          <div style={{ ...type.h1, fontSize: 48 }}>Hectic</div>
          <div style={{ ...type.h2, fontSize: 34, marginTop: 6 }}>
            <span style={{ color: DUPE_LIGHT, background: `${DUPE_LIGHT}${prog(frame, cExact - 4, 8) > 0 ? '22' : '00'}`, borderRadius: 8, padding: '0 6px', marginLeft: -6 }}>inspired by</span><br />Louis Vuitton Imagination
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 900, right: 72, opacity: out }}>
        <ClipCard video={clip('side-by-side')} credit="@ksperfumeparadise" at={cExact - 8} width={340} height={560} radius={28} />
      </div>
      <DustWords keys={[{ at: cNine + 6, text: '900+' }]} cy={820} size={360} maxWidth={900} />
      <div style={{ position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', ...enterAt(useLand(cNine + 10, 10)) }}>
        <Label size={34}>fragrances, by their count</Label>
      </div>
      <Source start={20}>Prices and names: bujairami.com.au · 900+: Bujairami (TFWA 2026 listing)</Source>
      <Sfx at={cHundred + 6} src="glass-set-down" volume={0.4} />
      <Sfx at={cFifty} src="card-swipe" volume={0.45} />
      <Sfx at={cExact} src="tick" volume={0.4} />
      <Sfx at={cNine + 6} src="sparkle-chime" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 4. top 3
const TOP = [
  { key: 'hectic', name: 'Hectic', img: bj('hectic'), cue: 'Hectic', orig: 'Imagination', fb: [30, 90] },
  { key: 'too-damn-good', name: 'Too Damn Good', img: bj('too-damn-good'), cue: 'Too', orig: 'Afrique', fb: [135, 200] },
  { key: 'boss-life', name: 'Boss Life', img: bj('boss-life'), cue: 'Boss', orig: 'Outlands', fb: [240, 290] },
] as const

function TopCard({ i, at, flip }: { i: number; at: number; flip: number }) {
  const frame = useCurrentFrame()
  const t = TOP[i]
  const o = data.originals[t.key]
  const s = useLand(at, 12)
  const shown = prog(frame, flip - 6, 8) > 0.5 && prog(frame, flip + 34, 8) < 0.5 // which name to show under the card
  const card = (p: PerfumeLite, back?: boolean) => (
    <div style={{ width: '100%', height: '100%', borderRadius: 28, background: '#fff', border: `2px solid ${back ? DUPE_LIGHT : sand[200]}`, padding: 14, boxSizing: 'border-box' }}>
      <BottleTile p={p} size={268} round={20} pad={back ? 0.9 : 1} />
      <div style={{ ...type.body, fontSize: 22, color: back ? DUPE_LIGHT : tones.light.muted, marginTop: 12, textAlign: 'center', fontWeight: 600 }}>{back ? 'the original' : 'Bujairami'}</div>
    </div>
  )
  return (
    <div style={{ width: 296, opacity: s, transform: `translateY(${(1 - s) * 80}px)` }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}><Rank n={i + 1} size={64} /></div>
      <FlipCard width={296} height={350} flips={[flip, flip + 40]}
        front={card({ id: i, name: t.name, brand: 'Bujairami', img: t.img } as PerfumeLite)}
        back={card(o as PerfumeLite, true)} />
      <div style={{ ...type.h2, fontSize: 36, marginTop: 18, textAlign: 'center' }}>{t.name}</div>
      <div style={{ ...type.body, fontSize: 24, textAlign: 'center', marginTop: 6, minHeight: 64, color: shown ? DUPE_LIGHT : tones.light.muted }}>
        {shown ? `${o.brand} ${o.name}` : 'inspired by…'}
      </div>
    </div>
  )
}

function Top3() {
  const frame = useCurrentFrame()
  const at = [useCue(TOP[0].cue, TOP[0].fb[0]), useCue(TOP[1].cue, TOP[1].fb[0]), useCue(TOP[2].cue, TOP[2].fb[0])]
  const flip = [useCue(TOP[0].orig, TOP[0].fb[1]), useCue(TOP[1].orig, TOP[1].fb[1]), useCue(TOP[2].orig, TOP[2].fb[1])]
  return (
    <Canvas tone="light">
      <Watermark />
      <div style={{ position: 'absolute', top: TOP_Y + 20, left: 72, right: 72, display: 'flex', justifyContent: 'space-between' }}>
        {[0, 1, 2].map((i) => <TopCard key={i} i={i} at={at[i]} flip={flip[i]} />)}
      </div>
      <div style={{ position: 'absolute', top: 1260, left: 72, right: 72, display: 'flex', justifyContent: 'center', ...enterAt(prog(frame, flip[0] + 10, 10)) }}>
        <span style={{ ...type.mono, fontSize: 32, background: '#fff', border: `2px solid ${sand[200]}`, borderRadius: 999, padding: '12px 26px' }}>
          <span style={{ color: medals.gold }}>★</span> Hectic {data.hectic.rating} <span style={{ color: tones.light.muted }}>· {data.hectic.votes.toLocaleString('en-US')} ratings on Scent Atlas</span>
        </span>
      </div>
      <Source start={30}>Scent Atlas picks · inspirations as named by Bujairami · rating: Scent Atlas catalog</Source>
      {at.map((c, i) => <Sfx key={'a' + i} at={c} src="glass-set-down" volume={0.4} />)}
      {flip.map((c, i) => <Sfx key={'f' + i} at={c} src="card-swipe" volume={0.4} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 5. going viral
function Viral() {
  const frame = useCurrentFrame()
  const cTik = useCue('TikTok', 8)
  const cLikes = useCue('likes', 90)
  const cMel = useCue('Melbourne', 126)
  const cThou = useCue('thousand', 168)
  const cJer = useCue('Jeremy', 219)
  const a = 1 - prog(frame, cMel - 8, 8)
  const b = prog(frame, cMel - 4, 10)
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <HeartStream start={cTik} end={cMel} count={90} />
      <div style={{ position: 'absolute', top: TOP_Y, left: 0, right: 0, textAlign: 'center', opacity: a }}>
        <Counter to={4979186} start={cTik - 4} dur={cLikes - cTik + 4} size={118} color="#fff" />
        <div style={{ ...type.h2, fontSize: 40, color: DUPE }}>likes on TikTok</div>
      </div>
      <div style={{ position: 'absolute', top: TOP_Y + 260, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: a }}>
        <ClipCard video={clip('brand-tiktok')} credit="@bujairamiperfumes" at={cTik + 6} width={420} height={700} />
      </div>
      <div style={{ position: 'absolute', top: TOP_Y - 10, left: 72, right: 72, opacity: b }}>
        <Label tone="dark" size={30}>Melbourne opening · Anzac Day 2026</Label>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 4 }}>
          <Counter from={0} to={1000} start={cMel} dur={cThou - cMel} suffix="+" size={130} color={DUPE} />
          <span style={{ ...type.h2, fontSize: 42, color: '#fff' }}>lined up</span>
        </div>
        <CrowdLine count={1000} start={cMel} dur={cThou - cMel} width={936} height={560} style={{ marginTop: 20 }} />
      </div>
      <div style={{ position: 'absolute', top: TOP_Y + 260, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <ClipCard video={clip('jeremy')} credit="@jeremyfragrance" at={cJer} width={460} height={760} focus="50% 25%" />
      </div>
      <Source tone="dark" start={cMel}>TikTok @bujairamiperfumes, 28 Nov 2026 · attendance as reported by the opening team</Source>
      <Sfx at={cLikes} src="impact-deep" volume={0.35} />
      <Sfx at={cThou} src="counter-run" volume={0.3} />
      <Sfx at={cJer} src="whoosh-air" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 6. today (globe)
const STORES: [number, number][] = [[-33.85, 150.99], [-33.85, 150.9], [-33.78, 151.12], [-33.92, 151.03], [-37.77, 144.92], [-28.05, 153.43], [-27.5, 153.05], [-31.95, 115.86]]
const DXB: [number, number] = [25.2, 55.27]
const WORLD: [number, number][] = [[51.5, -0.12], [43.65, -79.38], [40.7, -74], [48.85, 2.35], [1.35, 103.82], [-33.87, 151.21]]

function Today() {
  const cEight = useCue('Eight', 16)
  const cStates = useCue('states', 60)
  const cDubai = useCue('Dubai', 108)
  const cWorld = useCue('worldwide', 138)
  const step = Math.max(2, Math.floor((cStates - cEight) / 8))
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <div style={{ position: 'absolute', top: TOP_Y - 20, left: 0 }}>
        <Globe3D width={1080} height={1080}
          views={[{ at: 0, lat: -27, lon: 136, dist: 3.4 }, { at: cEight, lat: -29, lon: 138, dist: 2.7 }, { at: cStates + 8, lat: -29, lon: 138, dist: 2.7 }, { at: cDubai - 12, lat: -10, lon: 100, dist: 3.4 }, { at: cDubai + 6, lat: 22, lon: 60, dist: 3.2 }, { at: cWorld + 30, lat: 25, lon: 25, dist: 4.6 }]}
          pins={[...STORES.map(([lat, lon], i) => ({ lat, lon, at: cEight + i * step, hot: i === 0 })), { lat: DXB[0], lon: DXB[1], at: cDubai, hot: true }]}
          arcs={WORLD.map((to, i) => ({ from: DXB, to, at: cWorld - 4 + i * 4, dur: 22 }))} />
      </div>
      <div style={{ position: 'absolute', top: 1280, left: 72, right: 72, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        <Pill at={cEight} size={36}>8 stores · 4 states</Pill>
        <Pill at={cDubai} size={36}>Factory · Dubai</Pill>
        <Pill at={cWorld} size={36} accent>Ships worldwide</Pill>
      </div>
      <Source tone="dark" start={20}>Stores: bujairami.com.au/pages/locations · factory: Adam Bujairami (Jul 2025) · bujairami.ae</Source>
      <Sfx at={cEight} src="glass-set-down" volume={0.4} />
      <Sfx at={cDubai} src="tick" volume={0.45} />
      <Sfx at={cWorld} src="whoosh-air" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 7. loved + originals
const ORIGS = [
  { name: "G'Day", img: bj('gday'), cue: "G'Day", fb: 118 },
  { name: 'Gold Coast Shiraz', img: bj('gold-coast-shiraz'), cue: 'Gold', fb: 153 },
  { name: 'Midnight in Melbourne', img: bj('midnight-in-melbourne'), cue: 'Midnight', fb: 198 },
]
const MARKETS = ['Australia', 'UAE', 'Canada', 'Europe', 'UK', 'USA']

function Originals() {
  const frame = useCurrentFrame()
  const cLove = useCue('love', 27)
  const cOrig = useCue('originals', 81)
  const cues = [useCue(ORIGS[0].cue, ORIGS[0].fb), useCue(ORIGS[1].cue, ORIGS[1].fb), useCue(ORIGS[2].cue, ORIGS[2].fb)]
  const slide = interpolate(frame, [0, 400], [0, -900])
  return (
    <Canvas soft>
      <Watermark />
      <div style={{ position: 'absolute', top: TOP_Y - 10, left: 0, right: 0, overflow: 'hidden', ...enterAt(useLand(cLove, 10)) }}>
        <div style={{ display: 'flex', gap: 14, transform: `translateX(${slide + 60}px)`, width: 4000 }}>
          {[...MARKETS, ...MARKETS, ...MARKETS].map((m, i) => (
            <span key={i} style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 40, padding: '12px 28px', borderRadius: 999, background: 'rgba(255,255,255,.8)', border: `2px solid ${sand[200]}`, whiteSpace: 'nowrap' }}>{m}</span>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', top: TOP_Y + 110, left: 0, right: 0, textAlign: 'center', ...enterAt(useLand(cOrig, 10)) }}>
        <Label size={36} style={{ color: sand[900], fontWeight: 700 }}>and now, their own originals</Label>
      </div>
      <div style={{ position: 'absolute', top: TOP_Y + 200, left: 40, right: 40, display: 'flex', justifyContent: 'center', perspective: 1800 }}>
        {ORIGS.map((o, i) => {
          const s = useLandStatic(frame, cues[i])
          const rot = (i - 1) * 16
          return (
            <div key={o.name} style={{ width: 330, margin: '0 -10px', opacity: s, transform: `translateY(${(1 - s) * 140}px) rotateY(${rot * (1.4 - 0.4 * s)}deg) rotateZ(${(i - 1) * 3}deg) scale(${0.9 + 0.1 * s})`, zIndex: i === 1 ? 2 : 1 }}>
              <div style={{ borderRadius: 30, overflow: 'hidden', height: 560, boxShadow: '0 34px 60px -30px rgba(21,18,16,.55)' }}>
                <Img src={staticFile(o.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ ...type.h2, fontSize: 32, marginTop: 14, textAlign: 'center' }}>{o.name}</div>
            </div>
          )
        })}
      </div>
      <Source start={30}>Bujairami Original Niche collection · stockists: bujairami.com.au, .ae, .ca, .eu, UK and US retailers</Source>
      {cues.map((c, i) => <Sfx key={i} at={c} src="glass-set-down" volume={0.35} />)}
    </Canvas>
  )
}
const useLandStatic = (frame: number, at: number) => interpolate(frame, [at - 12, at], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

// ------------------------------------------------------------------------------------------------ 8. payoff (dust words)
function Payoff() {
  const cFrom = useCue('From', 6)
  const cWorld = useCue('world', 57)
  const cBuj = useCue('Bujairami', 90)
  return (
    <Canvas tone="dark">
      <DustField count={220} seed={44} opacity={0.5} />
      <DustWords keys={[{ at: cFrom + 14, text: 'From one\nbox store…' }, { at: cWorld, text: '…to the\nworld.' }, { at: cBuj + 4, text: 'Bujairami,\nbaby!' }]} cy={900} size={170} maxWidth={940} morph={18} />
      <DustBurst x={540} y={900} start={cBuj + 4} count={360} radius={460} />
      <Sfx at={cWorld} src="riser-soft" volume={0.3} />
      <Sfx at={cBuj + 4} src="impact-deep" volume={0.55} />
      <Sfx at={cBuj + 8} src="sparkle-chime" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 9. call to action
function Cta() {
  const frame = useCurrentFrame()
  const cNext = useCue('next', 60)
  const cComment = useCue('Comment', 70)
  const crisp = prog(frame, 34, 8)
  return (
    <Canvas tone="dark">
      <DustField count={200} seed={9} opacity={0.6} />
      <DustLogo cx={540} cy={640} size={300} start={0} dur={36} />
      <div style={{ position: 'absolute', top: 490, left: 390, opacity: crisp }}><Logo size={300} /></div>
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 830, ...enterAt(prog(frame, 30, 10)) }}><Wordmark size={76} color="#fff" /></div>
        <div style={{ position: 'absolute', top: 960, textAlign: 'center', ...type.h1, fontSize: 60, color: '#fff', ...enterAt(useLand(cNext, 10)) }}>Which Bujairami<br />should we smell next?</div>
        <div style={{ position: 'absolute', top: 1160, ...enterAt(useLand(cComment, 10)) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 44, background: ember[500], color: '#fff', padding: '20px 46px', borderRadius: 999 }}>Comment it</span>
        </div>
        <div style={{ position: 'absolute', top: 1290, ...type.body, fontSize: 30, color: tones.dark.muted, textAlign: 'center', ...enterAt(useLand(cComment + 12, 10)) }}>
          Every Bujairami and what it's inspired by<br />on Scent Atlas · link in bio
        </div>
      </AbsoluteFill>
      <Sfx at={0} src="riser-soft" volume={0.3} />
      <Sfx at={34} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 120, Comp: Hook, vo: script.hook, title: 'Bujairami', titleCue: 'Bujairami' },
  { id: 'origin', dur: 200, Comp: Origin, enter: 'dust', vo: script.origin, title: 'The origin' },
  { id: 'formula', dur: 200, Comp: Formula, enter: 'fade', vo: script.formula, title: 'The formula', titleCue: 'formula' },
  { id: 'top3', dur: 200, Comp: Top3, enter: 'fade', vo: script.top3, title: 'Our top 3', titleCue: 'top' },
  { id: 'melbourne', dur: 200, Comp: Viral, enter: 'dust', vo: script.melbourne, title: 'Going viral', titleCue: 'TikTok' },
  { id: 'now', dur: 150, Comp: Today, enter: 'fade', vo: script.now, title: 'Today', titleCue: 'Today' },
  { id: 'originals', dur: 180, Comp: Originals, enter: 'fade', vo: script.originals, title: 'Loved everywhere', titleCue: 'People' },
  { id: 'payoff', dur: 120, Comp: Payoff, enter: 'fade', vo: script.payoff, title: null },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'dust', vo: script.cta },
]
