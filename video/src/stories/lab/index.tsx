// Scratch bench for new effects (not a post).
import { AbsoluteFill } from 'remotion'
import { Canvas } from '../../engine/components/canvas'
import { DustWords } from '../../engine/components/dusttext'
import { Columns3D, Globe3D } from '../../engine/components/three'
import type { Beat } from '../../engine/story'

function Cols() {
  return (
    <Canvas tone="dark">
      <AbsoluteFill style={{ top: 520 }}>
        <Columns3D columns={[2020, 2021, 2022, 2023, 2024, 2025].map((y, i) => ({ label: String(y), value: [4, 4, 4, 6, 15, 76][i], at: 10 + i * 6, dur: y === 2025 ? 40 : 14, hot: y === 2020 || y === 2025 }))} />
      </AbsoluteFill>
      <DustWords keys={[{ at: 20, text: 'Bujairami' }, { at: 80, text: '4 → 76' }]} cy={330} size={130} />
    </Canvas>
  )
}
function Globe() {
  const syd: [number, number] = [-33.87, 151.21]
  const dxb: [number, number] = [25.2, 55.27]
  return (
    <Canvas tone="dark">
      <AbsoluteFill style={{ top: 420 }}>
        <Globe3D views={[{ at: 0, lat: -26, lon: 134, dist: 3.2 }, { at: 60, lat: -26, lon: 134, dist: 3.0 }, { at: 100, lat: 22, lon: 60, dist: 3.6 }, { at: 140, lat: 20, lon: 20, dist: 4.4 }]}
          pins={[{ lat: -33.85, lon: 150.98, at: 20, hot: true }, { lat: -37.77, lon: 144.92, at: 24 }, { lat: -27.5, lon: 153.05, at: 28 }, { lat: -28.03, lon: 153.43, at: 30 }, { lat: -31.95, lon: 115.86, at: 34 }, { lat: 25.2, lon: 55.27, at: 96, hot: true }]}
          arcs={[{ from: dxb, to: [43.65, -79.38], at: 120 }, { from: dxb, to: [51.5, -0.12], at: 124 }, { from: dxb, to: [40.7, -74], at: 128 }, { from: dxb, to: syd, at: 132 }]} />
      </AbsoluteFill>
      <DustWords keys={[{ at: 10, text: 'Today' }, { at: 90, text: 'Dubai' }, { at: 130, text: 'Worldwide' }]} cy={330} size={120} />
    </Canvas>
  )
}
export const beats: Beat[] = [
  { id: 'cols', dur: 130, Comp: Cols },
  { id: 'globe', dur: 170, Comp: Globe, enter: 'dust' },
]
