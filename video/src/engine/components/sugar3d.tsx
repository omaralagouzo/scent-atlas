// Sugar cubes in 3D (three.js via @remotion/three) on a light stage: the metaphor for "sweet" data. Matte, granular
// sugar and glossy caramel, a soft key light with real contact shadows on a transparent floor (the studio Stage shows
// through). Everything is a pure function of the frame.
import { useLayoutEffect, useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { interpolate, useCurrentFrame } from 'remotion'
import { rand } from './dust'
import { font } from '../fonts'
import { sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Granular noise, shared: bump for the sugar grain, a little roughness variation. */
function useGrain() {
  return useMemo(() => {
    const n = 256
    const d = new Uint8Array(n * n * 4)
    const r = rand(5)
    for (let i = 0; i < n * n; i++) {
      const v = 150 + Math.floor(r() * 105)
      d.set([v, v, v, 255], i * 4)
    }
    const t = new THREE.DataTexture(d, n, n)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(2, 2)
    t.needsUpdate = true
    return t
  }, [])
}

function useMaterials() {
  const grain = useGrain()
  return useMemo(() => ({
    sugar: new THREE.MeshStandardMaterial({ color: '#fbf7ef', roughness: 0.92, metalness: 0, bumpMap: grain, bumpScale: 0.9 }),
    caramel: new THREE.MeshPhysicalMaterial({ color: '#b46c26', roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.18, bumpMap: grain, bumpScale: 0.25, sheen: 0.4, sheenColor: new THREE.Color('#f3b46a') }),
    caramelLight: new THREE.MeshPhysicalMaterial({ color: '#d9a565', roughness: 0.38, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.25, bumpMap: grain, bumpScale: 0.3 }),
  }), [grain])
}

function Rig({ cam }: { cam: THREE.PerspectiveCamera }) {
  const set = useThree((s) => s.set)
  useLayoutEffect(() => { set({ camera: cam }) }, [cam, set])
  return null
}

function Lights() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#e8d9c4', 1.15]} />
      <directionalLight position={[-6, 14, 8]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[8, 5, -4]} intensity={0.5} color="#fff1df" />
    </>
  )
}

/** The floor: invisible except for the shadows it catches. */
function ShadowFloor({ y = 0 }: { y?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <shadowMaterial opacity={0.2} />
    </mesh>
  )
}

// ------------------------------------------------------------------------------------------------ grid of 100
/**
 * 100 sugar cubes = 100 popular launches. They drop in as a wave from `at`, then on each `flips[k].at` the cubes up to
 * `flips[k].count` (cumulative) tumble over and come down caramel. `pick` = which cubes turn (scattered, seeded).
 */
export function SugarGrid({ at = 0, flips, width = 1080, height = 1000, seed = 9, yaw = [-0.18, 0.12], dur = 240 }: {
  at?: number; flips: { at: number; count: number }[]; width?: number; height?: number; seed?: number; yaw?: [number, number]; dur?: number
}) {
  const frame = useCurrentFrame()
  const mats = useMaterials()
  const geo = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 4, 0.14), [])
  const order = useMemo(() => {
    const r = rand(seed)
    const idx = Array.from({ length: 100 }, (_, i) => i)
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
    return idx
  }, [seed])
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 200), [width, height])
  const a = interpolate(frame, [0, dur], yaw, clamp)
  const dist = interpolate(frame, [0, dur], [33, 30], clamp)
  cam.position.set(Math.sin(a) * dist * 0.62, dist * 0.78, Math.cos(a) * dist * 0.62)
  cam.lookAt(0, -0.6, 0.4)
  cam.updateMatrixWorld()
  // when does cube i flip (if at all)?
  const flipAt = new Map<number, number>()
  let done = 0
  flips.forEach((f) => {
    for (let k = done; k < f.count; k++) flipAt.set(order[k], f.at - 6 + (k - done) * 1.6)
    done = Math.max(done, f.count)
  })
  const gap = 1.24
  return (
    <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }} gl={{ antialias: true, alpha: true }}>
      <Rig cam={cam} />
      <Lights />
      <ShadowFloor y={-0.5} />
      {Array.from({ length: 100 }, (_, i) => {
        const row = Math.floor(i / 10)
        const col = i % 10
        const delay = at + (row + col) * 0.9
        const drop = out3(interpolate(frame, [delay, delay + 14], [0, 1], clamp))
        const f = flipAt.get(i)
        const fp = f === undefined ? 0 : inOut(interpolate(frame, [f, f + 14], [0, 1], clamp))
        const mat = fp > 0.5 ? mats.caramel : mats.sugar
        return (
          <mesh key={i} geometry={geo} material={mat} castShadow receiveShadow
            position={[(col - 4.5) * gap, (1 - drop) * 7 + Math.sin(fp * Math.PI) * 1.4, (row - 4.5) * gap]}
            rotation={[fp * Math.PI, (1 - drop) * 0.8, fp * Math.PI * 0.5]} scale={drop > 0 ? 1 : 0.0001} />
        )
      })}
    </ThreeCanvas>
  )
}

// ------------------------------------------------------------------------------------------------ stacks by year
/**
 * One stack of caramel cubes per year (a cube = one percentage point). Stacks build bottom-up; `hot` stacks use the
 * deep caramel and build on their own cue. Value and year labels are HTML projected from 3D, glued to the stacks.
 */
export function SugarStacks({ cols, width = 1080, height = 1000, dur = 120 }: {
  cols: { label: string; value: number; at: number; hot?: boolean }[]; width?: number; height?: number; dur?: number
}) {
  const frame = useCurrentFrame()
  const mats = useMaterials()
  const s = 0.42
  const geo = useMemo(() => new RoundedBoxGeometry(s, s * 0.92, s, 3, 0.06), [])
  const gap = 0.92
  const x0 = -((cols.length - 1) * gap) / 2
  const cam = useMemo(() => new THREE.PerspectiveCamera(28, width / height, 0.1, 200), [width, height])
  const push = inOut(interpolate(frame, [0, dur], [0, 1], clamp))
  cam.position.set(-3.5 + push * 4.2, 6.2 - push * 0.6, 27 - push * 2.5)
  cam.lookAt(0.3 + push * 0.9, 4.2, 0)
  cam.updateMatrixWorld()
  const proj = (x: number, y: number) => {
    const v = new THREE.Vector3(x, y, 0).project(cam)
    return [((v.x + 1) / 2) * width, ((1 - v.y) / 2) * height]
  }
  const built = (c: (typeof cols)[number], k: number) => out3(interpolate(frame, [c.at + k * (c.hot ? 0.9 : 0.45), c.at + k * (c.hot ? 0.9 : 0.45) + 8], [0, 1], clamp))
  return (
    <div style={{ position: 'absolute', inset: 0, width, height }}>
      <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }} gl={{ antialias: true, alpha: true }}>
        <Rig cam={cam} />
        <Lights />
        <ShadowFloor y={0} />
        {cols.flatMap((c, ci) => Array.from({ length: Math.round(c.value) }, (_, k) => {
          const b = built(c, k)
          if (b <= 0) return null
          return (
            <mesh key={`${ci}-${k}`} geometry={geo} material={c.hot ? mats.caramel : mats.caramelLight} castShadow receiveShadow
              position={[x0 + ci * gap, s * 0.5 + k * s * 0.94 + (1 - b) * 2.2, 0]} rotation={[0, (1 - b) * 0.6 + ((k * 37) % 7) * 0.012, 0]} />
          )
        }))}
      </ThreeCanvas>
      {cols.map((c, ci) => {
        const n = Math.round(c.value)
        const top = built(c, n - 1)
        const [tx, ty] = proj(x0 + ci * gap, s * 0.94 * n + 0.35)
        const [bx, by] = proj(x0 + ci * gap, -0.25)
        return (
          <div key={c.label}>
            <div style={{ position: 'absolute', left: tx, top: ty, transform: 'translate(-50%, -100%)', fontFamily: font.sans, fontWeight: 700, letterSpacing: '-0.03em',
              fontSize: c.hot ? 46 : 28, color: c.hot ? '#8a4d17' : sand[500], opacity: top, fontVariantNumeric: 'tabular-nums' }}>{c.value.toFixed(0)}%</div>
            <div style={{ position: 'absolute', left: bx, top: by, transform: 'translate(-50%, 0)', fontFamily: font.sans, fontWeight: 600, fontSize: c.hot ? 23 : 20,
              color: c.hot ? sand[900] : sand[500], fontVariantNumeric: 'tabular-nums', opacity: interpolate(frame, [c.at - 6, c.at + 4], [0, 1], clamp) }}>{c.label}</div>
          </div>
        )
      })}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------ one cube, close up
/** A single sugar cube, macro: turning slowly in the light while it half-melts to caramel (`melt` 0..1). */
export function SugarMacro({ width = 1080, height = 1100, melt = 0 }: { width?: number; height?: number; melt?: number }) {
  const frame = useCurrentFrame()
  const mats = useMaterials()
  const geo = useMemo(() => new RoundedBoxGeometry(2.2, 2.2, 2.2, 6, 0.22), [])
  const cam = useMemo(() => new THREE.PerspectiveCamera(26, width / height, 0.1, 100), [width, height])
  cam.position.set(0, 3.2, 11)
  cam.lookAt(0, 0.6, 0)
  cam.updateMatrixWorld()
  const mix = useMemo(() => mats.caramel.clone(), [mats])
  mix.color.set('#fbf7ef').lerp(new THREE.Color('#b46c26'), melt)
  mix.roughness = 0.92 - melt * 0.6
  mix.clearcoat = melt
  return (
    <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }} gl={{ antialias: true, alpha: true }}>
      <Rig cam={cam} />
      <Lights />
      <ShadowFloor y={-1.1} />
      <mesh geometry={geo} material={mix} castShadow position={[0, 0.2 + Math.sin(frame * 0.05) * 0.12, 0]} rotation={[0.35 + frame * 0.004, 0.6 + frame * 0.012, 0.12]} />
    </ThreeCanvas>
  )
}
