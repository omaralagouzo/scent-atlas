// CountryMap: one country drawn from Natural Earth (world-atlas 50m), island by island, west to east, on the light
// stage: warm fill, a drawn-on ember coastline, pins with labels, and an optional ember swarm that bursts from a pin
// and settles into a counted dot grid (n things, "172 stores"), the house dust language for a number.
import { useMemo } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection, MultiPolygon, Polygon, Feature } from 'geojson'
import { interpolate, useCurrentFrame } from 'remotion'
import world from 'world-atlas/countries-50m.json'
import { rand } from './dust'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export interface MapPin { lat: number; lon: number; at: number; label: string; side?: 'left' | 'right' | 'top' | 'bottom' }

/**
 * `id` = ISO numeric country code (Indonesia = "360"). The map fits x/y/w/h. `drawAt` starts the island reveal.
 * `swarm` = { from: pin index, at, n, grid: [x, y, cols, gap] } ember specks leave the pin and settle as n dots.
 */
export function CountryMap({ id = '360', x = 40, y = 700, w = 1000, h = 520, drawAt = 0, pins = [], swarm, tilt = 0, minArea = 0.6 }: {
  id?: string; x?: number; y?: number; w?: number; h?: number; drawAt?: number; pins?: MapPin[]
  swarm?: { from: number; at: number; n: number; grid: [number, number, number, number]; dur?: number }; tilt?: number; minArea?: number
}) {
  const frame = useCurrentFrame()
  const { polys, proj } = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fc = feature(world as any, (world as any).objects.countries) as unknown as FeatureCollection
    const f = fc.features.find((ff) => String(ff.id) === id) as Feature<MultiPolygon | Polygon>
    const pr = geoMercator().fitExtent([[0, 0], [w, h]], f)
    const path = geoPath(pr)
    const rings = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]
    const ps = rings.map((poly) => {
      const g = { type: 'Polygon', coordinates: poly } as Polygon
      const d = path(g) ?? ''
      const [[x0], [x1]] = path.bounds(g)
      return { d, cx: (x0 + x1) / 2, area: path.area(g) }
    }).filter((p) => p.area > minArea).sort((a, b) => a.cx - b.cx)
    return { polys: ps, proj: pr }
  }, [id, w, h, minArea])
  const pinXY = pins.map((p) => proj([p.lon, p.lat]) ?? [0, 0])
  const sw = useMemo(() => {
    if (!swarm) return []
    const r = rand(31)
    return Array.from({ length: swarm.n }, (_, i) => ({ d: r() * 0.35, ang: r() * Math.PI * 2, rad: 60 + r() * 220, i, j: r() }))
  }, [swarm])
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: tilt ? `perspective(1600px) rotateX(${tilt}deg)` : undefined, transformOrigin: '50% 60%' }}>
      <svg width={w} height={h} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="landfill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e6d2" /><stop offset="1" stopColor="#e6d2b5" /></linearGradient>
          <filter id="landshadow" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#6b4f30" floodOpacity="0.18" /></filter>
        </defs>
        {polys.map((p, i) => {
          const at = drawAt + (p.cx / w) * 26
          const s = out3(interpolate(frame, [at, at + 14], [0, 1], clamp))
          const line = inOut(interpolate(frame, [at, at + 22], [0, 1], clamp))
          return (
            <g key={i} opacity={s} filter="url(#landshadow)">
              <path d={p.d} fill="url(#landfill)" transform={`translate(0 ${(1 - s) * 18})`} />
              <path d={p.d} fill="none" stroke={ember[500]} strokeWidth={1.6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - line} transform={`translate(0 ${(1 - s) * 18})`} />
            </g>
          )
        })}
        {pins.map((p, i) => {
          const s = out3(interpolate(frame, [p.at, p.at + 12], [0, 1], clamp))
          const [px, py] = pinXY[i]
          const ring = interpolate(frame, [p.at, p.at + 30], [0, 1], clamp)
          return (
            <g key={i} transform={`translate(${px} ${py})`} opacity={s}>
              <circle r={10 + ring * 30} fill="none" stroke={ember[400]} strokeWidth={2} opacity={1 - ring} />
              <circle r={11 * s} fill={ember[500]} stroke="#fff" strokeWidth={4} />
            </g>
          )
        })}
      </svg>
      {pins.map((p, i) => {
        const s = out3(interpolate(frame, [p.at + 6, p.at + 18], [0, 1], clamp))
        const [px, py] = pinXY[i]
        const side = p.side ?? 'top'
        const tr = side === 'top' ? 'translate(-50%, -150%)' : side === 'bottom' ? 'translate(-50%, 60%)' : side === 'left' ? 'translate(-112%, -50%)' : 'translate(14%, -50%)'
        return (
          <div key={i} style={{ position: 'absolute', left: px, top: py, transform: `${tr} scale(${0.85 + 0.15 * s})`, opacity: s, padding: '10px 20px', borderRadius: 999,
            background: '#fff', boxShadow: '0 12px 26px -16px rgba(60,40,20,.5)', fontFamily: font.sans, fontWeight: 650, fontSize: 30, letterSpacing: '-0.02em', color: sand[900], whiteSpace: 'nowrap' }}>{p.label}</div>
        )
      })}
      {swarm && sw.map((d) => {
        const [sx, sy] = pinXY[swarm.from]
        const [gx, gy, cols, gap] = swarm.grid
        const tx = gx - x + (d.i % cols) * gap
        const ty = gy - y + Math.floor(d.i / cols) * gap
        const t = interpolate(frame, [swarm.at + d.d * 30, swarm.at + d.d * 30 + (swarm.dur ?? 34)], [0, 1], clamp)
        if (t <= 0) return null
        const e = inOut(t)
        // out from the pin on a curl, then home into the grid
        const ox = sx + Math.cos(d.ang) * d.rad * Math.sin(e * Math.PI)
        const oy = sy + Math.sin(d.ang) * d.rad * Math.sin(e * Math.PI)
        const px = ox + (tx - ox) * e
        const py = oy + (ty - oy) * e
        const c = d.j < 0.33 ? ember[400] : d.j < 0.66 ? ember[500] : ember[600]
        return <div key={d.i} style={{ position: 'absolute', left: px - 6, top: py - 6, width: 12, height: 12, borderRadius: e > 0.95 ? 3 : 2, background: c, opacity: 0.4 + 0.6 * e }} />
      })}
    </div>
  )
}
