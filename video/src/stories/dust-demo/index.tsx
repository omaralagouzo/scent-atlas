// A sampler of the "ember dust" signature (src/engine/components/dust.tsx), for review. Not a post.
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import data from '../../data/middle-east.json'
import { Logo, Wordmark } from '../../engine/components/brand'
import { Canvas } from '../../engine/components/canvas'
import { Safe, Watermark } from '../../engine/components/chrome'
import { DustBurst, DustField, DustLogo } from '../../engine/components/dust'
import { BottleTile, PerfumeTitle, Rank, type PerfumeLite } from '../../engine/components/perfume'
import { Counter, Kinetic, Label } from '../../engine/components/text'
import { font } from '../../engine/fonts'
import { enter, prog } from '../../engine/motion'
import { Sfx, type Beat } from '../../engine/story'
import { ember, tones } from '../../engine/theme'

const khamrah = data.khamrah as unknown as PerfumeLite

function Assemble() {
  const frame = useCurrentFrame()
  const crisp = prog(frame, 52, 10)
  return (
    <Canvas tone="dark">
      <DustField />
      <DustLogo cx={540} cy={820} size={420} start={4} dur={50} />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 610, opacity: crisp }}><Logo size={420} /></div>
        <div style={{ position: 'absolute', top: 1110, ...enter(frame, 58) }}><Wordmark size={96} color="#fff" /></div>
      </AbsoluteFill>
      <Sfx at={4} src="riser-soft" volume={0.4} />
      <Sfx at={54} src="sparkle-chime" volume={0.35} />
    </Canvas>
  )
}

function Reveal() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="light">
      <Watermark />
      <Safe style={{ alignItems: 'center' }}>
        <Kinetic size={92} align="center" stagger={4} start={6} text={"#1 of the *2020s*"} />
        <div style={{ marginTop: 50, position: 'relative', ...enter(frame, 4, 18) }}>
          <BottleTile p={khamrah} size={560} round={40} />
          <div style={{ position: 'absolute', top: 22, left: 22 }}><Rank n={1} size={88} /></div>
        </div>
        <div style={{ marginTop: 34 }}><PerfumeTitle p={khamrah} size={80} align="center" /></div>
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <Counter to={khamrah.votes ?? 0} start={14} dur={36} size={72} color={tones.light.fg} />
          <Label>ratings</Label>
        </div>
      </Safe>
      <DustBurst x={540} y={1395} start={50} />
      <Sfx at={50} src="glass-set-down" volume={0.5} />
    </Canvas>
  )
}

function Line() {
  return (
    <Canvas tone="dark">
      <DustField count={180} seed={5} />
      <Watermark tone="dark" />
      <Safe style={{ justifyContent: 'center', bottom: 480 }}>
        <Kinetic tone="dark" size={110} stagger={4} start={4} text={"And it isn't\nfrom ~Paris.~"} />
      </Safe>
    </Canvas>
  )
}

function End() {
  const frame = useCurrentFrame()
  return (
    <Canvas tone="brand">
      <DustField count={220} seed={9} opacity={0.9} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ marginTop: -120 }}><Logo size={200} animateFrom={2} /></div>
        <div style={{ marginTop: 36, ...enter(frame, 12) }}><Wordmark size={84} color="#fff" /></div>
        <div style={{ marginTop: 50, ...enter(frame, 24) }}>
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 38, background: '#fff', color: ember[700], padding: '20px 42px', borderRadius: 999 }}>Ember dust · v1</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.5} />
    </Canvas>
  )
}

export const beats: Beat[] = [
  { id: 'assemble', dur: 95, Comp: Assemble },
  { id: 'reveal', dur: 95, Comp: Reveal, enter: 'dust' },
  { id: 'line', dur: 70, Comp: Line, enter: 'dust' },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
