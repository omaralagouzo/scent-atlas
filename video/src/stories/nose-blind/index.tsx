// "Nose-blind" (SCIENCE-02): why you stop smelling your own perfume, hooked on Sauvage wearers. Voice first.
// Owner brief 2026-12-01: a slightly diabolical hook judging one exact choice (Sauvage as a signature) - the joke is the
// wearer's habit, never the perfume - on the modern story arc (rules 11-12): the bottle from frame 0, peaks every few
// seconds (the 2-minute fade curve, re-sprays -> #1 men's perfume, LVMH -> MID-VIDEO comment prompt "how many sprays?"
// -> coffee beans = plain air -> base molecules tuned out most -> the Ambroxan gene -> two weeks, two more weeks ->
// payoff), then the app (smells like / layers with) and a topic CTA (your signature scent).
// Counting / ticking sounds run exactly as long as their animation (Sfx `dur`).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import data from '../../data/nose-blind.json'
import { Wordmark } from '../../engine/components/brand'
import { Watermark } from '../../engine/components/chrome'
import { DustBurst, DustLogo } from '../../engine/components/dust'
import { Lines } from '../../engine/components/lines'
import { Bust, Helix, Plinth } from '../../engine/components/props'
import { CommentBox, Flow, FollowButton, IntensityCurve, PhoneMock } from '../../engine/components/showcase'
import { AccordTag, Bottle, Particles, Stage, aspect, useDrop } from '../../engine/components/studio'
import { font } from '../../engine/fonts'
import { Sfx, useCue, type Beat } from '../../engine/story'
import { ember, sand } from '../../engine/theme'
import { script } from './script'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ramp = (f: number, a: number, b: number, e = inOut) => e(interpolate(f, [a, b], [0, 1], clamp))
const HL = { blue: '#cfe0ef', gold: '#f2d6a8', num: '#e6dccd', twist: ember[200], grey: '#e3e0dc' }
const fmt = (n: number) => n.toLocaleString('en-US')
const SV = 31861
const CLIPS = 'clips/nose-blind'

/** The room: people standing around, each reached by a stream of scent from the bottle; `you` (front left) isn't. */
function Room({ at, youAt, bx = 540, by = 1060 }: { at: number; youAt: number; bx?: number; by?: number }) {
  const people = [{ x: 330, f: 1220, h: 230, t: 3 }, { x: 780, f: 1210, h: 230, t: 2 }, { x: 930, f: 1250, h: 260, t: 4 }, { x: 860, f: 1420, h: 300, t: 0 }]
  return (
    <>
      {people.map((p, i) => (
        <div key={i}>
          <Bust x={p.x} floor={p.f} h={p.h} tone={p.t} at={at + i * 3} />
          <Flow x1={bx} y1={by} x2={p.x} y2={p.f - p.h * 0.62} at={at + 4 + i * 3} bow={-120} count={22} color="#6f9cc4" line={false} seed={i + 3} />
        </div>
      ))}
      <Bust x={160} floor={1520} h={330} tone={1} at={youAt} />
    </>
  )
}

// ------------------------------------------------------------------------------------------------ 1. hook: everyone knows, except you
function Hook() {
  const frame = useCurrentFrame()
  const cSauvage = useCue('Sauvage', 49)
  const cEveryone = useCue('everyone', 86)
  const cExcept = useCue('Except', 138)
  const room = ramp(frame, cEveryone - 8, cEveryone + 4)
  const q = ramp(frame, cExcept - 2, cExcept + 8, out3)
  return (
    <Stage from="cool">
      <div style={{ transform: `scale(${1 - room * 0.32}) translateY(${room * -140}px)`, transformOrigin: '540px 1500px' }}>
        <Bottle id={SV} x={540} floor={1500} h={640} reflection={0.2} opacity={ramp(frame, 0, 5)} />
      </div>
      <Particles kind="mist" count={70} seed={4} start={0} area={[220, 700, 860, 1300]} rise={1.2} />
      {room > 0 && <div style={{ opacity: room }}><Room at={cEveryone} youAt={cExcept - 4} by={1000} /></div>}
      {/* the one who can't smell it: a question mark over "you" */}
      <div style={{ position: 'absolute', left: 112, top: 1080, opacity: q, transform: `scale(${0.6 + 0.4 * q}) rotate(${(1 - q) * -20}deg)` }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 96, borderRadius: 99, background: '#fff', boxShadow: '0 16px 30px -16px rgba(60,40,20,.5)',
          fontFamily: font.sans, fontWeight: 800, fontSize: 60, color: ember[600] }}>?</span>
      </div>
      <div style={{ position: 'absolute', left: 80, top: 1530, width: 160, textAlign: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[800], opacity: q }}>you</div>
      <Lines cards={[
        { segs: [{ t: 'If your signature scent is', cue: 'If' }, { t: 'Sauvage…', big: true, hl: HL.blue, cue: 'Sauvage', br: true }], size: 150 },
        { segs: [{ t: 'everyone in the room', cue: 'everyone' }, { t: 'knows.', big: true, hl: HL.num, cue: 'knows', br: true }, { t: 'Except you.', big: true, hl: HL.twist, cue: 'Except', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={2} src="perfume-spray" volume={0.35} dur={20} />
      <Sfx at={cEveryone} src="whoosh-air" volume={0.25} />
      <Sfx at={cExcept} src="stamp-thud" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 2. two minutes: the fade, and the re-sprays
function Fade() {
  const cAbout = useCue('About', 6)
  const cBackground = useCue('background', 106)
  const cSpray = useCue('spray', 136, { nth: 2 })
  const cAgain = useCue('again', 173, { nth: 2 })
  const resets = [cSpray, cAgain]
  return (
    <Stage from="cool" to="neutral" t={0.3}>
      <IntensityCurve x={90} y={680} w={900} h={600} at={cAbout} dur={cBackground - cAbout + 6} resets={resets} resetDur={22} you="what you smell" steady="what everyone else smells" />
      <Bottle id={SV} x={900} floor={1520} h={200} reflection={0.15} />
      <Lines cards={[
        { segs: [{ t: 'About', cue: 'About' }, { t: '2 minutes', big: true, hl: HL.num, cue: 'two' }, { t: 'after you spray, your brain files it as', cue: 'after', br: true }, { t: 'background.', big: true, hl: HL.grey, cue: 'background', br: true }], size: 120 },
        { segs: [{ t: 'So you spray', cue: 'So' }, { t: 'again.', big: true, hl: HL.twist, cue: 'again' }, { t: 'And again.', big: true, hl: HL.twist, cue: 'And', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cAbout} src="riser-soft" volume={0.2} dur={cBackground - cAbout} fade={12} />
      {resets.map((r, i) => <Sfx key={i} at={r} src="perfume-spray" volume={0.4} dur={18} />)}
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 3. sprayed a lot: #1 men's perfume in our catalogue; LVMH
function Famous() {
  const frame = useCurrentFrame()
  const cSprayed = useCue('sprayed', 37)
  const cMost = useCue('most-rated', 84)
  const cLVMH = useCue('LVMH', 152)
  const votes = Math.round(data.sauvage_votes * ramp(frame, cMost - 4, cMost + 26, out3))
  const ph = ramp(frame, cSprayed - 12, cSprayed + 4, out3)
  return (
    <Stage from="neutral" to="cool" t={0.4}>
      <div style={{ position: 'absolute', left: 70, top: 680, opacity: ph, transform: `rotate(-5deg) translateY(${(1 - ph) * 260}px)` }}>
        <PhoneMock w={340} video={`${CLIPS}/sauvage-spray-mist.mp4`} at={cSprayed - 12} credit="@comedicscents" />
      </div>
      <Plinth x={760} top={1240} w={360} h={220} name="No. 1 · men's" nameSize={30} at={cMost - 6} />
      <Bottle id={SV} x={760} floor={1242} h={420} reflection={0} opacity={ramp(frame, 0, 8)} />
      <div style={{ position: 'absolute', left: 560, width: 400, top: 1480, textAlign: 'center', opacity: ramp(frame, cMost - 4, cMost + 6) }}>
        <div style={{ fontFamily: font.sans, fontWeight: 750, fontSize: 64, letterSpacing: '-0.04em', color: sand[900], fontVariantNumeric: 'tabular-nums' }}>{fmt(votes)}</div>
        <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 26, color: sand[600] }}>ratings in Scent Atlas</div>
      </div>
      <div style={{ position: 'absolute', left: 520, top: 690, width: 480, opacity: ramp(frame, cLVMH - 4, cLVMH + 10, out3), transform: `translateY(${(1 - ramp(frame, cLVMH - 4, cLVMH + 10, out3)) * 30}px) rotate(2deg)`,
        padding: '22px 26px', borderRadius: 8, background: '#fffdf8', boxShadow: '0 26px 40px -24px rgba(60,40,20,.4)', borderTop: `6px solid ${ember[500]}` }}>
        <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 34, lineHeight: 1.15, color: sand[900] }}>“the world's best-selling men's fragrance”</div>
        <div style={{ marginTop: 10, fontFamily: font.sans, fontWeight: 550, fontSize: 22, color: sand[500] }}>LVMH, full-year results, 2025</div>
      </div>
      <Lines cards={[
        { segs: [{ t: 'And Sauvage gets', cue: 'And' }, { t: 'sprayed a lot.', big: true, hl: HL.blue, cue: 'sprayed', br: true }], size: 140 },
        { segs: [{ t: "It's the", cue: "It's" }, { t: "most-rated men's perfume", big: true, hl: HL.num, cue: 'most-rated', br: true }, { t: 'in our catalogue,', cue: 'in', br: true }], size: 72 },
        { segs: [{ t: "and LVMH says it's the world's", cue: 'LVMH' }, { t: 'best-selling', big: true, hl: HL.gold, cue: 'best-selling', br: true }, { t: "men's fragrance.", cue: 'fragrance', br: true }], size: 130 },
      ]} />
      <Watermark />
      <Sfx at={cMost - 4} src="counter-run" volume={0.3} dur={30} />
      <Sfx at={cLVMH} src="card-swipe" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 4. MID-VIDEO comment prompt: how many sprays?
function Poll() {
  const frame = useCurrentFrame()
  const cHow = useCue('how', 40)
  const cComment = useCue('Comment', 72)
  const ph = ramp(frame, 0, 14, out3)
  // a tally of sprays counting up beside the phone
  const n = Math.min(12, Math.floor(interpolate(frame, [cHow, cComment + 10], [0, 12], clamp)))
  return (
    <Stage from="cool">
      <div style={{ position: 'absolute', left: 90, top: 640, opacity: ph, transform: `rotate(-4deg) translateY(${(1 - ph) * 220}px)` }}>
        <PhoneMock w={330} video={`${CLIPS}/sauvage-how-many-sprays.mp4`} at={0} credit="@gentsscents" />
      </div>
      <div style={{ position: 'absolute', left: 500, top: 700, width: 500, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ width: 66, height: 66, borderRadius: 99, background: i < n ? '#8fb3d3' : 'rgba(255,255,255,.7)', boxShadow: 'inset 0 0 0 2px rgba(80,110,140,.25)',
            transform: `scale(${i < n ? 1 : 0.7})`, opacity: i < n + 1 ? 1 : 0.4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font.sans, fontWeight: 700, fontSize: 26, color: '#fff' }}>{i < n ? i + 1 : ''}</div>
        ))}
      </div>
      <CommentBox x={90} y={1290} w={900} word="9. Don't judge." at={cComment} post={cComment + 30} handle="@you" />
      <Lines cards={[
        { segs: [{ t: 'So be honest:', cue: 'So' }, { t: 'how many sprays?', big: true, hl: HL.blue, cue: 'how', br: true }], size: 104 },
        { segs: [{ t: 'Comment the', cue: 'Comment' }, { t: 'number.', big: true, hl: HL.twist, cue: 'number', br: true }], size: 150 },
      ]} />
      <Watermark />
      <Sfx at={cHow} src="ticks" volume={0.25} dur={cComment + 10 - cHow} />
      <Sfx at={cComment + 30} src="pop" volume={0.35} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 5. coffee beans = plain air
function Beans() {
  const frame = useCurrentFrame()
  const cCoffee = useCue('coffee', 26)
  const cStudy = useCue('study', 96)
  const cBetter = useCue('better', 150)
  const swap = ramp(frame, cStudy - 10, cStudy + 6)
  const stamp = ramp(frame, cBetter - 2, cBetter + 6)
  const obj = (src: string, x: number, label: string, at: number, w = 260) => {
    const p = ramp(frame, at - 6, at + 8, out3)
    return (
      <div style={{ position: 'absolute', left: x - w / 2, top: 1000 + (1 - p) * 60, width: w, opacity: p, textAlign: 'center' }}>
        {src ? <Img src={staticFile(src)} style={{ width: w, filter: 'drop-shadow(0 18px 18px rgba(60,40,20,.28))' }} />
          : <div style={{ width: w * 0.62, height: w * 0.78, margin: '0 auto', borderRadius: '18px 18px 30px 30px', border: '4px solid rgba(160,180,195,.7)', background: 'linear-gradient(90deg, rgba(255,255,255,.2), rgba(255,255,255,.7), rgba(255,255,255,.2))' }} />}
        <div style={{ marginTop: 14, fontFamily: font.sans, fontWeight: 700, fontSize: 32, color: sand[800] }}>{label}</div>
      </div>
    )
  }
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <div style={{ opacity: 1 - swap, filter: swap > 0 ? `blur(${swap * 12}px)` : undefined }}>
        <div style={{ position: 'absolute', left: 90, top: 680, transform: 'rotate(-4deg)' }}><PhoneMock w={340} video={`${CLIPS}/coffee-jar-sniff.mp4`} at={0} credit="@fragranceadventures" /></div>
        <div style={{ position: 'absolute', left: 600, top: 740, transform: `rotate(4deg) translateY(${(1 - ramp(frame, cCoffee - 8, cCoffee + 6, out3)) * 300}px)` }}>
          <PhoneMock w={340} video={`${CLIPS}/coffee-beans-glass.mp4`} at={cCoffee - 8} credit="@scentmethod" />
        </div>
      </div>
      {swap > 0 && (
        <div style={{ opacity: swap }}>
          {obj('img/cut/note-coffee.png', 200, 'coffee beans', cStudy)}
          {obj('img/cut/note-lemon.png', 540, 'lemon', cStudy + 8)}
          {obj('', 880, 'plain air', cStudy + 16)}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: stamp, transform: `scale(${interpolate(frame, [cBetter - 2, cBetter + 4, cBetter + 10], [2, 0.92, 1], clamp)}) rotate(-5deg)` }}>
            <span style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 14, border: `6px solid ${ember[600]}`, color: ember[600], background: 'rgba(255,255,255,.85)', fontFamily: font.sans, fontWeight: 800, fontSize: 56, letterSpacing: '0.04em' }}>NO BETTER</span>
          </div>
        </div>
      )}
      <Lines cards={[
        { segs: [{ t: 'Because those', cue: 'Because' }, { t: 'coffee beans', big: true, hl: '#e2cdb6', cue: 'coffee', br: true }, { t: 'at the perfume counter?', cue: 'at', br: true }], size: 140 },
        { segs: [{ t: 'In the one study that tested them, they did', cue: 'In' }, { t: 'no better than plain air.', big: true, hl: HL.twist, cue: 'no', br: true }], size: 78 },
      ]} />
      <Watermark />
      <Sfx at={cCoffee - 8} src="card-swipe" volume={0.3} />
      <Sfx at={cStudy} src="pop" volume={0.25} />
      <Sfx at={cBetter + 2} src="stamp-thud" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 6. the base molecules: tuned out the most
function Base() {
  const frame = useCurrentFrame()
  const cWorse = useCue('worse', 24)
  const cWoody = useCue('woody', 56)
  const cTunes = useCue('tunes', 176)
  const tags = [
    { n: 'Ambroxan', c: '#c9a46b', x: 280, y: 860, base: true },
    { n: 'Cedar', c: '#8a6a4a', x: 800, y: 900, base: true },
    { n: 'Labdanum', c: '#b07a4a', x: 300, y: 1080, base: true },
    { n: 'Bergamot', c: '#f4e04d', x: 790, y: 1100, base: false },
  ]
  const tune = ramp(frame, cTunes - 4, cTunes + 22)
  return (
    <Stage from="neutral" to="warm" t={0.3}>
      <Bottle id={SV} x={540} floor={1480} h={460} reflection={0.2} opacity={ramp(frame, 0, 8)} />
      {tags.map((t, i) => {
        const fade = t.base ? tune : 0
        return (
          <div key={t.n} style={{ opacity: 1 - fade * 0.82, filter: fade > 0 ? `blur(${fade * 7}px)` : undefined, transform: `translateY(${fade * 20}px)` }}>
            <AccordTag name={t.n} color={t.c} at={cWoody + i * 6} x={t.x} y={t.y} size={40} />
          </div>
        )
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', opacity: ramp(frame, cTunes + 10, cTunes + 22), fontFamily: font.sans, fontWeight: 650, fontSize: 30, color: sand[600] }}>
        woody and musky bases: tuned out most
      </div>
      <Lines cards={[
        { segs: [{ t: 'It gets', cue: 'It' }, { t: 'worse.', big: true, hl: HL.twist, cue: 'worse' }], size: 150 },
        { segs: [{ t: 'The woody, musky molecules in modern perfume bases are among the ones your brain', cue: 'The' }, { t: 'tunes out the most.', big: true, hl: HL.grey, cue: 'tunes', br: true }], size: 94 },
      ]} />
      <Watermark />
      <Sfx at={cWorse} src="impact-deep" volume={0.3} />
      <Sfx at={cTunes} src="whoosh-air" volume={0.25} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 7. the Ambroxan gene
function Genes() {
  const frame = useCurrentFrame()
  const cAmb = useCue('Ambroxan', 86)
  const cGene = useCue('gene', 146)
  const pill = ramp(frame, cAmb - 4, cAmb + 8, out3)
  return (
    <Stage from="warm" to="cool" t={ramp(frame, cGene - 10, cGene + 20) * 0.6}>
      <Bottle id={SV} x={300} floor={1480} h={460} reflection={0.2} opacity={ramp(frame, 0, 8)} />
      <div style={{ position: 'absolute', left: 140, top: 900, opacity: pill, transform: `translateY(${(1 - pill) * 30}px)` }}>
        <span style={{ display: 'inline-block', padding: '14px 30px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 34px -22px rgba(60,40,20,.5), inset 0 0 0 3px #e2c99a', fontFamily: font.sans, fontWeight: 750, fontSize: 44, color: sand[900] }}>Ambroxan</span>
      </div>
      <Helix cx={740} top={720} h={760} w={230} at={cGene - 14} markAt={cGene + 4} mark={0.5} label="OR7A17" />
      <Lines cards={[
        { segs: [{ t: 'And the molecule at the base of', cue: 'And' }, { t: 'Sauvage?', big: true, hl: HL.blue, cue: 'Sauvage', br: true }], size: 140 },
        { segs: [{ t: "It's called", cue: "It's" }, { t: 'Ambroxan.', big: true, hl: HL.gold, cue: 'Ambroxan', br: true }], size: 140 },
        { segs: [{ t: 'Scientists found a gene that changes', cue: 'Scientists' }, { t: 'how good it', big: true, hl: HL.twist, cue: 'how', br: true }, { t: 'smells to you.', big: true, hl: HL.twist, cue: 'smells', br: true }], size: 104 },
      ]} />
      <Watermark />
      <Sfx at={cAmb} src="pop" volume={0.3} />
      <Sfx at={cGene - 14} src="riser-soft" volume={0.25} dur={22} fade={8} />
      <Sfx at={cGene + 4} src="shimmer" volume={0.3} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 8. two weeks with one scent, two more weeks dulled
function Weeks() {
  const frame = useCurrentFrame()
  const cWear = useCue('Wear', 8)
  const cTwo = useCue('two', 142)
  const cMore = useCue('more', 236, { nth: 2 })
  const W = 7
  const cell = 118
  const fillA = { at: cTwo - 6, dur: 28 }
  const fillB = { at: cMore - 10, dur: 22 }
  return (
    <Stage from="neutral" to="warm" t={0.2}>
      <div style={{ position: 'absolute', left: 90, top: 690, width: 900, fontFamily: font.sans, fontWeight: 650, fontSize: 28, color: sand[600], display: 'flex', justifyContent: 'space-between', opacity: ramp(frame, cWear, cWear + 12) }}>
        <span>weeks 1–2: the same scent</span><span style={{ opacity: ramp(frame, fillB.at, fillB.at + 10) }}>weeks 3–4: still dulled</span>
      </div>
      {Array.from({ length: 28 }, (_, i) => {
        const r = Math.floor(i / W)
        const c = i % W
        const first = i < 14
        const at = first ? fillA.at + (i / 14) * fillA.dur : fillB.at + ((i - 14) / 14) * fillB.dur
        const p = ramp(frame, at, at + 8, out3)
        const base = ramp(frame, cWear + i * 0.6, cWear + 8 + i * 0.6)
        return (
          <div key={i} style={{ position: 'absolute', left: 110 + c * (cell + 6), top: 750 + r * (cell + 10), width: cell, height: cell, borderRadius: 22, opacity: base,
            background: p > 0 ? (first ? `rgba(143,179,211,${0.25 + 0.6 * p})` : `rgba(200,192,182,${0.3 + 0.5 * p})`) : 'rgba(255,255,255,.7)', boxShadow: 'inset 0 0 0 2px rgba(143,133,122,.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {first && p > 0 && <Img src={staticFile(`img/cut/${SV}.png`)} style={{ height: cell * 0.7 * p, width: cell * 0.7 * p * aspect(SV) }} />}
            {!first && p > 0 && <span style={{ fontFamily: font.sans, fontWeight: 800, fontSize: 40, color: sand[500], opacity: p }}>–</span>}
          </div>
        )
      })}
      <Lines cards={[
        { segs: [{ t: 'Wear the same scent every day, and it fades', cue: 'Wear' }, { t: 'even more.', big: true, hl: HL.grey, cue: 'even', br: true }], size: 140 },
        { segs: [{ t: 'In one study, two weeks with one scent dulled people to it…', cue: 'In' }, { t: 'for up to 2 more weeks.', big: true, hl: HL.twist, cue: 'for', br: true }], size: 82 },
      ]} />
      <Watermark />
      <Sfx at={fillA.at} src="ticks" volume={0.25} dur={fillA.dur + 8} />
      <Sfx at={fillB.at} src="ticks" volume={0.2} dur={fillB.dur + 8} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 9. payoff: it didn't fade on you
function Payoff() {
  const frame = useCurrentFrame()
  const cEveryone = useCue('Everyone', 118)
  const cSpray = useCue('spray', 164)
  const room = ramp(frame, cEveryone - 10, cEveryone + 4)
  return (
    <Stage from="warm" to="cool" t={room * 0.6}>
      <div style={{ transform: `scale(${1 - room * 0.32}) translateY(${room * -140}px)`, transformOrigin: '540px 1500px' }}>
        <Bottle id={SV} x={540} floor={1500} h={560} reflection={0.2} />
      </div>
      {room > 0 && <div style={{ opacity: room }}><Room at={cEveryone} youAt={cEveryone + 10} by={1000} /></div>}
      <Particles kind="mist" count={80} seed={9} start={cEveryone} area={[100, 700, 1000, 1400]} rise={1.2} />
      <DustBurst x={540} y={1000} start={cSpray} count={260} radius={380} />
      <Lines cards={[
        { segs: [{ t: 'So Sauvage', cue: 'So' }, { t: "didn't fade on you.", big: true, hl: HL.blue, cue: "didn't", br: true }], size: 120 },
        { segs: [{ t: 'Your nose just', cue: 'Your' }, { t: 'stopped telling you.', big: true, hl: HL.grey, cue: 'stopped', br: true }], size: 110 },
        { segs: [{ t: 'Everyone else? Still getting', cue: 'Everyone' }, { t: 'every spray.', big: true, hl: HL.twist, cue: 'every', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cEveryone} src="whoosh-air" volume={0.25} />
      <Sfx at={cSpray} src="perfume-spray" volume={0.35} dur={22} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 10. the app: smells like + layers with
function App() {
  const frame = useCurrentFrame()
  const cSmells = useCue('smells', 96)
  const cLayers = useCue('layers', 146)
  const ph = ramp(frame, 0, 18, out3)
  return (
    <Stage from="cool" to="warm" t={0.5}>
      <Bottle id={SV} x={230} floor={1480} h={420} reflection={0.2} opacity={ramp(frame, 0, 10)} />
      <div style={{ position: 'absolute', left: 470, top: 600, transform: `translateY(${(1 - ph) * 200}px) rotate(${(1 - ph) * 6}deg)`, opacity: ph }}>
        <PhoneMock w={470} screen="screens/sv-perfume.jpg" stops={[[0, 0], [cSmells - 14, 0], [cSmells + 12, 2790], [cLayers - 10, 2790], [cLayers + 12, 4220]]} />
      </div>
      <Lines cards={[
        { segs: [{ t: 'Give your nose', cue: 'Give' }, { t: 'something new.', big: true, hl: HL.blue, cue: 'something', br: true }], size: 130 },
        { segs: [{ t: 'Scent Atlas shows what', cue: 'Scent' }, { t: 'smells like Sauvage,', big: true, hl: HL.gold, cue: 'smells', br: true }, { t: 'and what', cue: 'and', br: true }, { t: 'layers well with it.', big: true, hl: HL.twist, cue: 'layers' }], size: 96 },
      ]} />
      <Watermark />
      <Sfx at={cSmells + 12} src="tick" volume={0.4} />
      <Sfx at={cLayers + 12} src="tick" volume={0.4} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ 11. the ask (topic CTA)
function Cta() {
  const cComment = useCue('comment', 14)
  const cScent = useCue('scent', 43)
  const cFollow = useCue('follow', 72)
  return (
    <Stage from="warm">
      <CommentBox x={90} y={780} w={900} word="Sauvage. 12 sprays." at={cComment + 2} post={cScent + 16} handle="@you" />
      <FollowButton x={540} y={1240} at={cFollow - 8} tap={cFollow + 6} />
      <Lines cards={[
        { segs: [{ t: 'Now comment your', cue: 'Now' }, { t: 'signature scent.', big: true, hl: HL.blue, cue: 'signature', br: true }], size: 108 },
        { segs: [{ t: 'And follow for the', cue: 'follow' }, { t: 'next one.', big: true, hl: HL.twist, cue: 'next', br: true }], size: 140 },
      ]} />
      <Watermark />
      <Sfx at={cScent + 16} src="pop" volume={0.35} />
      <Sfx at={cFollow + 6} src="tick" volume={0.45} />
    </Stage>
  )
}

// ------------------------------------------------------------------------------------------------ end card
function End() {
  const frame = useCurrentFrame()
  const w = ramp(frame, 32, 48, out3)
  return (
    <Stage from="warm">
      <DustLogo cx={540} cy={820} size={330} start={0} dur={40} />
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 1040, opacity: w, transform: `translateY(${(1 - w) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Wordmark size={76} />
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 34, color: sand[600], letterSpacing: '-0.01em' }}>What's your signature scent?</span>
        </div>
      </AbsoluteFill>
      <Sfx at={2} src="perfume-spray" volume={0.4} />
      <Sfx at={38} src="sparkle-chime" volume={0.35} />
    </Stage>
  )
}

export const beats: Beat[] = [
  { id: 'hook', dur: 170, Comp: Hook, vo: script.hook },
  { id: 'fade', dur: 190, Comp: Fade, enter: 'blur', vo: script.fade },
  { id: 'famous', dur: 250, Comp: Famous, enter: 'blur', vo: script.famous },
  { id: 'poll', dur: 110, Comp: Poll, enter: 'blur', vo: script.poll },
  { id: 'beans', dur: 200, Comp: Beans, enter: 'blur', enterDur: 10, vo: script.beans },
  { id: 'base', dur: 220, Comp: Base, enter: 'blur', vo: script.base },
  { id: 'genes', dur: 220, Comp: Genes, enter: 'blur', vo: script.genes },
  { id: 'weeks', dur: 260, Comp: Weeks, enter: 'blur', vo: script.weeks },
  { id: 'payoff', dur: 190, Comp: Payoff, enter: 'blur', vo: script.payoff },
  { id: 'app', dur: 190, Comp: App, enter: 'blur', vo: script.app },
  { id: 'cta', dur: 110, Comp: Cta, enter: 'blur', vo: script.cta },
  { id: 'end', dur: 75, Comp: End, enter: 'dust' },
]
