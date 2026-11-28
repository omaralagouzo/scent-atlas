// "Dupes smell exactly like the original" - reel #2, built from the Content Format Radar method:
// an open cell in the fragrance matrix (content style: myth vs truth  x  visual style: screen recording + data),
// instead of the crowded talking-head review / top-10 list cells. Numbers: src/data/dupe-myth.json.
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import data from '../../data/dupe-myth.json'
import rec from '../../data/rec/dupe-check.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Callout, Safe, Source, Watermark } from '../../engine/components/chrome'
import { Bar, BottleTile, NoteBubble, PerfumeTitle, type PerfumeLite } from '../../engine/components/perfume'
import { clipLocal, ScreenRec } from '../../engine/components/screenrec'
import { Counter, Kinetic, Label } from '../../engine/components/text'
import { font, type } from '../../engine/fonts'
import { enter, prog, useSpringAt } from '../../engine/motion'
import { Sfx, type Beat } from '../../engine/story'
import { script } from './script'
import { ember, noteLayer, sand, status, tones, type Tone } from '../../engine/theme'

const H = data.high
const pct = (v: number) => Math.round(v * 100)
const NOTES = noteLayer.general // notes: the note-layer data colour
const ACCORDS = '#3f9c8f' // accords: chart-2
const cdnim = data.cdnim_vs_aventus
const kh = data.khamrah_vs_angels

function Verdict({ kind, at = 0, tone = 'light' }: { kind: 'myth' | 'truth'; at?: number; tone?: Tone }) {
  const s = useSpringAt(at, 'bouncy')
  const c = kind === 'myth' ? status.destructive : status.success
  return (
    <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 14, padding: '12px 26px', borderRadius: 999, background: `${c}1f`,
      border: `3px solid ${c}`, color: tone === 'dark' && kind === 'myth' ? '#f0625d' : c, transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`, transformOrigin: 'left center',
      ...type.mono, fontSize: 40, fontWeight: 600, letterSpacing: '0.04em' }}>
      {kind === 'myth' ? '✕ MYTH' : '✓ TRUTH'}
    </div>
  )
}

function Histogram({ bins, color, start, height = 300, ghost }: { bins: number[]; color: string; start: number; height?: number; ghost?: number[] }) {
  const frame = useCurrentFrame()
  const max = Math.max(...bins, ...(ghost ?? []))
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height, borderBottom: `3px solid ${sand[300]}`, position: 'relative' }}>
        {bins.map((b, i) => (
          <div key={i} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', position: 'relative' }}>
            {ghost && <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: (ghost[i] / max) * height, borderRadius: '10px 10px 3px 3px', border: `3px dashed ${NOTES}66` }} />}
            <div style={{ width: '100%', height: (b / max) * height * prog(frame, start + i * 2, 22), borderRadius: '10px 10px 3px 3px', background: color, position: 'relative' }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, ...type.mono, fontSize: 24, color: tones.light.muted }}>
        <span>0%</span><span>50%</span><span>100% alike</span>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <Safe style={{ justifyContent: 'center', bottom: 480 }}>
        <Verdict kind="myth" at={2} tone="dark" />
        <div style={{ height: 40 }} />
        <Kinetic tone="dark" size={112} stagger={3} start={6} text={"A dupe smells\n*exactly* like\nthe original."} />
        <div style={{ marginTop: 56, ...type.h2, fontSize: 44, color: tones.dark.muted, ...enter(frame, 52) }}>
          We measured all <span style={{ ...type.mono, color: tones.dark.fg }}>{data.totals.dupe_links.toLocaleString('en-US')}</span> dupes in our atlas.
        </div>
      </Safe>
      <Sfx at={2} src="stamp-thud" volume={0.8} />
      <Sfx at={52} src="tick" volume={0.4} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 2-3. the screen recording
const tapCompare = rec.taps[2].frame // recording frame where "Compare notes" is tapped
const DEMO_END = 176 // recording frame where the demo hands over to the compare beat
function Demo({ dur }: { dur: number }) {
  return (
    <AbsoluteFill>
      <ScreenRec rec={rec} clip={{ from: 1, to: DEMO_END, dur }} />
      <Callout at={4} until={Math.round(dur * 0.38)}>Let's test the most-duped<br />perfume on earth.</Callout>
      <Callout at={Math.round(dur * 0.43)} until={dur - 10} top={1180}>Creed Aventus:<br /><span style={{ color: ember[300] }}>{data.aventus_alternatives} known alternatives</span></Callout>
      <Sfx at={0} src="whoosh-air" volume={0.3} />
      <Sfx at={4} src="card-swipe" volume={0.4} />
      <Sfx at={60} src="card-swipe" volume={0.4} />
    </AbsoluteFill>
  )
}

function Compare({ dur }: { dur: number }) {
  const clip = { from: DEMO_END, to: rec.frames, dur }
  return (
    <AbsoluteFill>
      <ScreenRec rec={rec} clip={clip} zoom={{ x: 0.12, y: 0.5, to: 1.32, start: 66, dur: 40 }} />
      <Callout at={6} until={60} top={1260}>Its closest dupe:<br />Club de Nuit Intense Man</Callout>
      <Callout at={76} top={270} size={58}><span style={{ ...type.mono, color: ember[300] }}>{pct(cdnim.score)}%</span> match.<br />Not 100.</Callout>
      <Sfx at={clipLocal(rec, clip, tapCompare)} src="tick" volume={0.5} />
      <Sfx at={76} src="impact-deep" volume={0.5} />
    </AbsoluteFill>
  )
}

// ------------------------------------------------------------------------------------------------ 4. truth 1
function TruthNotes() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Verdict kind="truth" at={2} />
        <div style={{ height: 30 }} />
        <Kinetic size={84} stagger={3} start={6} text={"Even the best dupes\nshare *less than half*\ntheir notes."} />
        <div style={{ marginTop: 44, display: 'flex', alignItems: 'baseline', gap: 22, ...enter(frame, 30) }}>
          <Counter to={pct(H.note_median)} suffix="%" start={30} dur={36} size={150} color={NOTES} />
          <span style={{ ...type.body, fontSize: 34, color: tones.light.muted, lineHeight: 1.2 }}>median note match,<br />{H.n} high-confidence dupes</span>
        </div>
        <div style={{ marginTop: 46 }}><Histogram bins={H.note_hist} color={NOTES} start={40} /></div>
        <Label style={{ marginTop: 16, ...enter(frame, 60) }}>Spread all over the place. {pct(H.two_notes_or_fewer)}% share two notes or fewer.</Label>
      </Safe>
      <Source start={40}>Note match = the Scent Atlas similarity score on the note pyramids · community-confirmed dupe links</Source>
      <Sfx at={2} src="stamp-thud" volume={0.6} />
      <Sfx at={30} src="counter-run" volume={0.3} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 5. truth 2
function TruthAccords() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={3} text={"What they copy\nis the *shape*."} />
        <Label size={34} style={{ marginTop: 14, ...enter(frame, 14) }}>Accords: sweet, woody, citrus, amber… the overall smell.</Label>
        <div style={{ marginTop: 44, display: 'flex', alignItems: 'baseline', gap: 22, ...enter(frame, 26) }}>
          <Counter to={pct(H.accord_median)} suffix="%" start={26} dur={36} size={150} color={ACCORDS} />
          <span style={{ ...type.body, fontSize: 34, color: tones.light.muted, lineHeight: 1.2 }}>median accord match,<br />same {H.n} dupes</span>
        </div>
        <div style={{ marginTop: 46 }}><Histogram bins={H.accord_hist} color={ACCORDS} start={36} ghost={H.note_hist} /></div>
        <div style={{ marginTop: 18, display: 'flex', gap: 30, ...type.body, fontSize: 28, color: tones.light.muted, ...enter(frame, 56) }}>
          <span><span style={{ display: 'inline-block', width: 22, height: 22, borderRadius: 6, background: ACCORDS, marginRight: 10, verticalAlign: -2 }} />accords</span>
          <span><span style={{ display: 'inline-block', width: 22, height: 22, borderRadius: 6, border: `3px dashed ${NOTES}`, marginRight: 10, verticalAlign: -4 }} />notes</span>
        </div>
      </Safe>
      <Source start={40}>Accord match = similarity of the two accord profiles · Scent Atlas</Source>
      <Sfx at={36} src="riser-soft" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 6. proof
function Proof() {
  const frame = useCurrentFrame()
  const a = kh.a as PerfumeLite
  const b = kh.b as PerfumeLite
  const sa = useSpringAt(8, 'soft')
  const sb = useSpringAt(16, 'soft')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={68} stagger={3} text={`Khamrah & Angels' Share\nhave just ${kh.shared.length} notes in common…`} />
        <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between' }}>
          {[a, b].map((p, i) => (
            <div key={p.id} style={{ opacity: i ? sb : sa, transform: `translateY(${(1 - (i ? sb : sa)) * 60}px)` }}>
              <BottleTile p={p} size={420} round={30} />
              <div style={{ marginTop: 14 }}><PerfumeTitle p={p} size={44} /></div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', gap: 6 }}>
          {kh.shared.map((n, i) => <div key={n.slug} style={{ ...enter(frame, 30 + i * 4, 12) }}><NoteBubble name={n.name} img={n.img} size={104} /></div>)}
        </div>
        <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[{ k: 'notes', v: kh.note_score, c: NOTES, at: 50 }, { k: 'accords', v: kh.accord_similarity, c: ACCORDS, at: 70 }].map((r) => (
            <div key={r.k} style={{ display: 'flex', alignItems: 'center', gap: 20, ...enter(frame, r.at) }}>
              <span style={{ ...type.h2, fontSize: 34, width: 150 }}>{r.k}</span>
              <Bar fill={r.v} color={r.c} start={r.at} height={26} style={{ flex: 1 }} />
              <span style={{ ...type.mono, fontSize: 40, width: 110, textAlign: 'right', color: r.c }}>{pct(r.v)}%</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 34 }}><Kinetic size={64} start={86} stagger={3} text={"…and still smell like *twins.*"} /></div>
      </Safe>
      <Sfx at={8} src="whoosh-air" volume={0.3} />
      <Sfx at={86} src="impact-deep" volume={0.4} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 7. payoff
function Payoff() {
  const frame = useCurrentFrame()
  const steps = ['Search your bottle', 'Open Dupes & originals', 'Tap Compare notes']
  return (
    <Canvas soft>
      <Watermark />
      <Safe>
        <Kinetic size={92} stagger={3} text={"Don't compare\n~ingredient lists.~\nCompare *accords.*"} />
        <Label size={36} style={{ marginTop: 56, ...enter(frame, 40) }}>Check any dupe in 5 seconds:</Label>
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '22px 28px', borderRadius: 26, background: 'rgba(255,255,255,.7)', border: `2px solid ${sand[200]}`, ...enter(frame, 48 + i * 7) }}>
              <span style={{ width: 58, height: 58, borderRadius: 999, background: sand[900], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', ...type.mono, fontSize: 30 }}>{i + 1}</span>
              <span style={{ ...type.h2, fontSize: 42 }}>{s}</span>
            </div>
          ))}
        </div>
      </Safe>
      {[0, 1, 2].map((i) => <Sfx key={i} at={48 + i * 7} src="tick" volume={0.35} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ 8. cta
function Cta() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="brand">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ marginTop: -160 }}><Logo size={200} animateFrom={2} /></div>
        <div style={{ marginTop: 36, ...enter(frame, 12) }}><Wordmark size={84} color="#fff" /></div>
        <div style={{ marginTop: 60 }}>
          <Kinetic tone="brand" size={68} align="center" weight={650} start={22} stagger={3} text={"Comment a fragrance.\nWe'll find its closest twin."} />
        </div>
        <div style={{ marginTop: 56, ...enter(frame, 48) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 38, background: '#fff', color: ember[700], padding: '20px 42px', borderRadius: 999 }}>Free · link in bio</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="glass-set-down" volume={0.7} />
      <Sfx at={2} src="sparkle-chime" volume={0.3} />
      <Sfx at={20} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 105, Comp: Hook, vo: script['hook'] },
  { id: 'demo', dur: 140, Comp: Demo, enter: 'slide-up', vo: script['demo'] },
  { id: 'compare', dur: 150, Comp: Compare, enter: 'cut', vo: script['compare'] },
  { id: 'truth-notes', dur: 165, Comp: TruthNotes, enter: 'slide-left', vo: script['truth-notes'] },
  { id: 'truth-accords', dur: 165, Comp: TruthAccords, enter: 'slide-left', vo: script['truth-accords'] },
  { id: 'proof', dur: 165, Comp: Proof, enter: 'slide-left', vo: script['proof'] },
  { id: 'payoff', dur: 135, Comp: Payoff, enter: 'fade', vo: script['payoff'] },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'wipe', vo: script['cta'] },
]
