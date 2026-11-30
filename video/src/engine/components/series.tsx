// SeriesCard: the recurring opener of a series episode, said at the bridge (never first, see the skill, section 4).
// Ember dust forms the series name on a frosted band; an "Episode N" pill lands under it; then the dust scatters
// and the band lifts away. ~1.5-2s, identical in every episode so the series reads as a show.
// Use it as an overlay inside the bridge scene: <SeriesCard name="Behind the Nose" episode={3} at={cue} />
import { interpolate, useCurrentFrame } from 'remotion'
import { DustWords } from './dusttext'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)

export function SeriesCard({ name, episode, at, hold = 40, cy = 1000, tagline }: { name: string; episode: number; at: number; hold?: number; cy?: number; tagline?: string }) {
  const frame = useCurrentFrame()
  if (frame < at - 24 || frame > at + hold + 30) return null
  const band = out3(interpolate(frame, [at - 18, at - 4], [0, 1], clamp)) * (1 - interpolate(frame, [at + hold + 4, at + hold + 18], [0, 1], clamp))
  const pill = out3(interpolate(frame, [at + 4, at + 14], [0, 1], clamp)) * (1 - interpolate(frame, [at + hold, at + hold + 10], [0, 1], clamp))
  return (
    <>
      <div style={{ position: 'absolute', left: 40, right: 40, top: cy - 170, height: 340, borderRadius: 40, opacity: band,
        background: 'linear-gradient(160deg, rgba(255,255,255,.88), rgba(250,243,234,.82))', boxShadow: '0 40px 70px -40px rgba(120,60,20,.35), inset 0 0 0 1.5px rgba(255,255,255,.9)',
        transform: `translateY(${(1 - band) * 30}px) scale(${0.97 + 0.03 * band})` }} />
      <DustWords keys={[{ at, text: name }, { at: at + hold + 14, text: null }]} cx={540} cy={cy - 30} size={118} weight={780} maxWidth={900} step={3} morph={18} scatter={420} seed={23} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: cy + 70, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', opacity: pill,
        transform: `translateY(${(1 - pill) * 16}px)` }}>
        <span style={{ padding: '10px 24px', borderRadius: 999, background: ember[500], color: '#fff', fontFamily: font.sans, fontWeight: 700, fontSize: 32, letterSpacing: '0.02em',
          fontVariantNumeric: 'tabular-nums' }}>Episode {episode}</span>
        {tagline && <span style={{ fontFamily: font.sans, fontWeight: 550, fontSize: 30, color: sand[700] }}>{tagline}</span>}
      </div>
    </>
  )
}
