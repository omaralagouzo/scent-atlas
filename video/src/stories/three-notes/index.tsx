// "Can 3 notes find a perfume?" - reel #3, from the Content Format Radar skill's matrix:
// content style EXPERIMENT x visual style SPLIT SCREEN (motion graphics over a live recording of the Scent pyramid
// builder). Two rounds: one that works (Aventus, #1) and one with a twist (Baccarat Rouge 540's twin beats it).
// Numbers: src/data/three-notes.json (same query and filter as the recording).
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import data from '../../data/three-notes.json'
import recA from '../../data/rec/pyramid-aventus.json'
import recB from '../../data/rec/pyramid-br540.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Safe, Source, Watermark } from '../../engine/components/chrome'
import { BottleTile, NoteBubble, PerfumeTitle, Rank, ScoreRing, TagChip, type PerfumeLite } from '../../engine/components/perfume'
import { RecWindow, type RecManifest } from '../../engine/components/screenrec'
import { Kinetic, Label } from '../../engine/components/text'
import { font, type } from '../../engine/fonts'
import { enter, mix, prog, useSpringAt } from '../../engine/motion'
import { Sfx, type Beat } from '../../engine/story'
import { ember, noteLayer, sand, tones } from '../../engine/theme'
import { script } from './script'

const [r1, r2] = data.rounds
const known = data.totals.known.toLocaleString('en-US')
const LAYER_LABEL: Record<string, string> = { top: 'Top', middle: 'Heart', base: 'Base' }
const LAYER_COLOR: Record<string, string> = { top: noteLayer.top, middle: noteLayer.middle, base: noteLayer.base }

// What the recording types for each note (scripts/record_app.cjs); a note is "added" when Enter is pressed:
// tap + 4 frames finger-down + 2 after + 3 frames per typed character + 8 held = the frame of the Enter.
const enterFrames = (rec: RecManifest, typed: string[]) => rec.taps.map((t, i) => t.frame + 6 + typed[i].length * 3 + 8)
const R1_ENTERS = enterFrames(recA, ['black curr', 'pineapple', 'birch'])
const R2_ENTERS = enterFrames(recB, ['saffron', 'jasmine', 'amberwood'])
const RESULTS_AT = (enters: number[]) => enters[2] + 2 + 16 + 40 // + settle, hold, scroll = results in view

// ------------------------------------------------------------------------------------------------ 1. hook
function Hook() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="dark">
      <Watermark tone="dark" />
      <Safe style={{ justifyContent: 'center', bottom: 460 }}>
        <Label tone="dark" size={36} style={{ ...enter(frame, 0) }}>An experiment</Label>
        <div style={{ height: 18 }} />
        <Kinetic tone="dark" size={124} stagger={4} start={4} text={"Can *3 notes*\nfind a perfume?"} />
        <div style={{ marginTop: 70, display: 'flex', gap: 34 }}>
          {[0, 1, 2].map((i) => {
            const s = prog(frame, 30 + i * 6, 14)
            return (
              <div key={i} style={{ width: 170, height: 170, borderRadius: 999, border: `4px dashed ${sand[600]}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                ...type.mono, fontSize: 80, color: ember[400], opacity: s, transform: `scale(${mix(0.5, 1, s)}) rotate(${(1 - s) * -30}deg)` }}>?</div>
            )
          })}
        </div>
        <div style={{ marginTop: 56, ...type.h2, fontSize: 40, color: tones.dark.muted, ...enter(frame, 50) }}>
          Typed into the <span style={{ ...type.mono, color: tones.dark.fg }}>{known}</span> best-known perfumes in our atlas.
        </div>
      </Safe>
      <Sfx at={2} src="impact-deep" volume={0.6} />
      {[0, 1, 2].map((i) => <Sfx key={i} at={30 + i * 6} src="tick" volume={0.35} />)}
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ build (split screen)
function NoteSlot({ n, at }: { n: { name: string; img?: string | null; layer: string }; at: number }) {
  const frame = useCurrentFrame()
  const s = useSpringAt(at, 'bouncy')
  const shown = frame >= at
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...type.body, fontSize: 26, fontWeight: 600, color: tones.light.muted }}>
        <span style={{ width: 14, height: 14, borderRadius: 999, background: LAYER_COLOR[n.layer] }} />{LAYER_LABEL[n.layer]}
      </div>
      <div style={{ width: 200, height: 200, position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 999, border: `4px dashed ${sand[300]}`, opacity: shown ? 0 : 1 }} />
        {shown && <div style={{ position: 'absolute', inset: -20, transform: `scale(${s})` }}><NoteBubble name={n.name} img={n.img} size={200} /></div>}
      </div>
    </div>
  )
}

function Build({ dur, rec, round, enters, title, n }: { dur: number; rec: RecManifest; round: typeof r1; enters: number[]; title: string; n: number }) {
  const end = RESULTS_AT(enters) + 50 // hold on the results the app returns
  const speed = (end - 1) / dur
  const local = (recFrame: number) => Math.round((recFrame - 1) / speed)
  return (
    <Canvas tone="light">
      <Watermark />
      <div style={{ position: 'absolute', top: 262, left: 72, right: 72 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <span style={{ ...type.mono, fontSize: 34, color: ember[600], fontWeight: 600 }}>ROUND {n}</span>
          <Kinetic size={50} stagger={2} weight={650} text={title} />
        </div>
        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
          {round.notes.map((note, i) => <NoteSlot key={note.slug} n={note} at={local(enters[i])} />)}
        </div>
      </div>
      <RecWindow rec={rec} speed={speed} top={720} height={1200} pan={[[1, 100], [enters[2], 100], [RESULTS_AT(enters) - 30, 20], [999, 20]]} />
      {enters.map((e, i) => <Sfx key={i} at={local(e)} src="glass-set-down" volume={0.35} />)}
      <Sfx at={local(RESULTS_AT(enters) - 30)} src="whoosh-air" volume={0.3} />
    </Canvas>
  )
}

const Build1 = ({ dur }: { dur: number }) => <Build dur={dur} rec={recA} round={r1} enters={R1_ENTERS} title="black currant, pineapple, birch" n={1} />
const Build2 = ({ dur }: { dur: number }) => <Build dur={dur} rec={recB} round={r2} enters={R2_ENTERS} title="Baccarat Rouge 540's notes" n={2} />

// ------------------------------------------------------------------------------------------------ results
function Result1() {
  const frame = useCurrentFrame()
  const win = r1.top[0] as PerfumeLite & { score: number }
  const twin = r1.top[2] as PerfumeLite & { score: number }
  const s = useSpringAt(10, 'bouncy')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe style={{ alignItems: 'center' }}>
        <Kinetic size={84} align="center" stagger={3} text={`#1 out of ${known}:`} />
        <div style={{ marginTop: 40, position: 'relative', transform: `scale(${mix(0.6, 1, s)})`, opacity: Math.min(1, s * 1.5) }}>
          <BottleTile p={win} size={540} round={40} />
          <div style={{ position: 'absolute', top: 22, left: 22 }}><Rank n={1} size={92} /></div>
          <div style={{ position: 'absolute', bottom: -40, right: -40, background: '#fff', borderRadius: 999, padding: 10, boxShadow: '0 12px 30px -12px rgba(32,28,25,.35)' }}>
            <ScoreRing value={win.score} size={170} start={24} />
          </div>
        </div>
        <div style={{ marginTop: 34, ...enter(frame, 18) }}><PerfumeTitle p={win} size={80} align="center" /></div>
        <Kinetic size={60} align="center" start={40} stagger={3} text={"*First try.*"} style={{ marginTop: 14 }} />
        <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 20, padding: '16px 26px', borderRadius: 26, border: `2px solid ${sand[200]}`, background: '#fff', ...enter(frame, 60) }}>
          <Rank n={3} size={58} />
          <BottleTile p={twin} size={96} round={16} />
          <div>
            <div style={{ ...type.body, fontSize: 26, color: tones.light.muted }}>and its twin</div>
            <div style={{ ...type.h2, fontSize: 34 }}>{twin.name}</div>
          </div>
        </div>
      </Safe>
      <Source start={30}>Scent pyramid builder · same-layer matches · perfumes with {data.min_votes.toLocaleString('en-US')}+ ratings</Source>
      <Sfx at={10} src="impact-deep" volume={0.5} />
      <Sfx at={40} src="sparkle-chime" volume={0.3} />
      <Sfx at={60} src="card-swipe" volume={0.35} />
    </Canvas>
  )
}

function Result2() {
  const frame = useCurrentFrame()
  const twin = r2.top[0] as PerfumeLite & { score: number }
  const orig = r2.top[1] as PerfumeLite & { score: number }
  const sa = useSpringAt(40, 'bouncy')
  const sb = useSpringAt(30, 'soft')
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe>
        <Kinetic size={88} stagger={3} text={"But #1 isn't\n*the original.*"} />
        <div style={{ marginTop: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {[{ p: twin, r: 1, s: sa, big: true }, { p: orig, r: 2, s: sb, big: false }].map(({ p, r, s, big }) => (
            <div key={p.id} style={{ width: 440, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 80}px)` }}>
              <div style={{ position: 'relative' }}>
                <BottleTile p={p} size={big ? 440 : 400} round={32} />
                <div style={{ position: 'absolute', top: 18, left: 18 }}><Rank n={r} size={80} /></div>
                <div style={{ position: 'absolute', bottom: -30, right: -20, background: '#fff', borderRadius: 999, padding: 8, boxShadow: '0 12px 30px -12px rgba(32,28,25,.35)' }}>
                  <ScoreRing value={p.score} size={140} start={r === 1 ? 46 : 36} />
                </div>
              </div>
              <div style={{ marginTop: 26 }}><PerfumeTitle p={p} size={44} /></div>
              <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>{(p.tags ?? []).filter((t) => t !== 'middle_eastern').slice(0, 2).map((t) => <TagChip key={t} tag={t} size={24} />)}</div>
            </div>
          ))}
        </div>
        <Kinetic size={64} start={70} stagger={3} text={"The copy beat *the original.*"} style={{ marginTop: 50 }} />
      </Safe>
      <Source start={40}>Same query, same filter as the recording · Scent Atlas</Source>
      <Sfx at={30} src="card-swipe" volume={0.35} />
      <Sfx at={40} src="impact-deep" volume={0.55} />
      <Sfx at={70} src="stamp-thud" volume={0.4} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ payoff
function Payoff() {
  const frame = useCurrentFrame()
  const orig = r2.target
  const twin = r2.top[0]
  const kept = new Set(twin.notes)
  return (
    <Canvas soft>
      <Watermark />
      <Safe>
        <Kinetic size={84} stagger={3} text={"Why? A shorter list\nmakes a *sharper match.*"} />
        {[{ p: orig, label: `${orig.name} · ${orig.notes.length} notes`, at: 20 }, { p: twin, label: `${twin.name} · ${twin.notes.length} notes`, at: 50 }].map(({ p, label, at }) => (
          <div key={p.id} style={{ marginTop: 44, ...enter(frame, at) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16 }}>
              <BottleTile p={p as PerfumeLite} size={84} round={16} />
              <span style={{ ...type.h2, fontSize: 36 }}>{label}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {p.notes.map((nm, i) => {
                const hit = kept.has(nm)
                return (
                  <span key={nm} style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 32, padding: '9px 22px', borderRadius: 999, opacity: prog(frame, at + 4 + i * 2, 8),
                    background: hit ? '#fff' : 'transparent', border: `2px ${hit ? 'solid' : 'dashed'} ${hit ? sand[400] : sand[300]}`, color: hit ? sand[900] : sand[500] }}>{nm}</span>
                )
              })}
            </div>
          </div>
        ))}
        <Label size={34} style={{ marginTop: 46, color: tones.light.fg, ...enter(frame, 84) }}>
          The twin keeps {twin.notes.length} of the original's {orig.notes.length} notes and drops the rest. Three notes go further in a short list.
        </Label>
      </Safe>
      <Sfx at={20} src="tick" volume={0.35} />
      <Sfx at={50} src="tick" volume={0.35} />
    </Canvas>
  )
}

// ------------------------------------------------------------------------------------------------ cta
function Cta() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="brand">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ marginTop: -160 }}><Logo size={200} animateFrom={2} /></div>
        <div style={{ marginTop: 36, ...enter(frame, 12) }}><Wordmark size={84} color="#fff" /></div>
        <div style={{ marginTop: 60 }}>
          <Kinetic tone="brand" size={68} align="center" weight={650} start={22} stagger={3} text={"Comment 3 notes.\nWe'll find your perfume."} />
        </div>
        <div style={{ marginTop: 56, ...enter(frame, 48) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 38, background: '#fff', color: ember[700], padding: '20px 42px', borderRadius: 999 }}>Try it free · link in bio</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="glass-set-down" volume={0.6} />
      <Sfx at={20} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 110, Comp: Hook, vo: script.hook },
  { id: 'round1', dur: 150, Comp: Build1, enter: 'slide-up', vo: script.round1 },
  { id: 'result1', dur: 135, Comp: Result1, enter: 'wipe', vo: script.result1 },
  { id: 'round2', dur: 150, Comp: Build2, enter: 'slide-left', vo: script.round2 },
  { id: 'result2', dur: 165, Comp: Result2, enter: 'wipe', vo: script.result2 },
  { id: 'payoff', dur: 165, Comp: Payoff, enter: 'fade', vo: script.payoff },
  { id: 'cta', dur: 120, Comp: Cta, enter: 'wipe', vo: script.cta },
]
