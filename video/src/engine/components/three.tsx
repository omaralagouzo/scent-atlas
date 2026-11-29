// 3D scenes (three.js via @remotion/three), in the design system's terms: ember for the data that matters, sand for
// the rest, matte materials, no glow. Animated purely from the frame.
import { useLayoutEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import landDots from '../../data/land-dots.json'
import { easeInOut, easeOut } from '../motion'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

// ------------------------------------------------------------------------------------------------ columns
export interface Column { label: string; value: number; at: number; dur?: number; hot?: boolean }

/**
 * Columns rising out of a dark floor, the camera drifting round them. Each column grows from `at` over `dur` frames.
 * Labels (value on top, label below) are HTML, projected from the 3D positions so they stay glued to the columns.
 */
export function Columns3D({ columns, width = 1080, height = 900, max, orbit = 0.12, hotColor = ember[400], coolColor = '#6b4a35' }: {
  columns: Column[]; width?: number; height?: number; max?: number; orbit?: number; hotColor?: string; coolColor?: string
}) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const top = max ?? Math.max(...columns.map((c) => c.value))
  const H = 5 // world units for the tallest
  const gap = 1.35
  const x0 = -((columns.length - 1) * gap) / 2
  const ang = interpolate(frame, [0, durationInFrames], [-orbit, orbit * 0.4], clamp)
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 100), [width, height])
  cam.position.set(Math.sin(ang) * 14.5, 4, Math.cos(ang) * 14.5)
  cam.lookAt(0, 2.4, 0)
  cam.updateMatrixWorld()
  const grow = (c: Column) => interpolate(frame, [c.at, c.at + (c.dur ?? 14)], [0, 1], { ...clamp, easing: easeOut })
  const proj = (x: number, y: number) => {
    const v = new THREE.Vector3(x, y, 0).project(cam)
    return [((v.x + 1) / 2) * width, ((1 - v.y) / 2) * height]
  }
  return (
    <div style={{ position: 'relative', width, height }}>
      <ThreeCanvas width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <CameraRig cam={cam} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 9, 6]} intensity={1.3} />
        {columns.map((c, i) => {
          const h = Math.max(0.04, (c.value / top) * H * grow(c))
          return (
            <mesh key={c.label} position={[x0 + i * gap, h / 2, 0]}>
              <boxGeometry args={[0.95, h, 0.95]} />
              <meshStandardMaterial color={c.hot ? hotColor : coolColor} roughness={0.85} metalness={0} />
            </mesh>
          )
        })}
      </ThreeCanvas>
      {columns.map((c, i) => {
        const g = grow(c)
        const h = Math.max(0.04, (c.value / top) * H * g)
        const [tx, ty] = proj(x0 + i * gap, h + 0.35)
        const [bx, by] = proj(x0 + i * gap, -0.45)
        return (
          <div key={c.label}>
            <div style={{ position: 'absolute', left: tx, top: ty, transform: 'translate(-50%, -100%)', fontFamily: 'inherit', fontWeight: 700,
              fontSize: c.hot ? 52 : 34, color: c.hot ? hotColor : sand[300], opacity: g > 0.9 ? 1 : 0, fontVariantNumeric: 'tabular-nums' }}>
              {Math.round(c.value * g)}
            </div>
            <div style={{ position: 'absolute', left: bx, top: by, transform: 'translate(-50%, 0)', fontWeight: 600, fontSize: 26, color: sand[500], fontVariantNumeric: 'tabular-nums' }}>{c.label}</div>
          </div>
        )
      })}
    </div>
  )
}

/** Makes `cam` the scene camera, so 3D and the projected HTML labels use the very same camera. */
function CameraRig({ cam }: { cam: THREE.PerspectiveCamera }) {
  const set = useThree((st) => st.set)
  useLayoutEffect(() => { set({ camera: cam }) }, [cam, set])
  return null
}

// ------------------------------------------------------------------------------------------------ globe
export interface Pin { lat: number; lon: number; at: number; hot?: boolean }
export interface Arc { from: [number, number]; to: [number, number]; at: number; dur?: number }
export interface GlobeView { at: number; lat: number; lon: number; dist: number }

const toXYZ = (lat: number, lon: number, r = 1) => {
  const p = (lat * Math.PI) / 180
  const l = (lon * Math.PI) / 180
  return new THREE.Vector3(Math.cos(p) * Math.sin(l) * r, Math.sin(p) * r, Math.cos(p) * Math.cos(l) * r)
}

/**
 * A dotted globe (land only) that turns between `views` (lat/lon facing the camera, distance), with pins that pop on
 * their frame and arcs that draw themselves.
 */
export function Globe3D({ views, pins = [], arcs = [], width = 1080, height = 1080, dotColor = sand[300], bg = 'transparent' }: {
  views: GlobeView[]; pins?: Pin[]; arcs?: Arc[]; width?: number; height?: number; dotColor?: string; bg?: string
}) {
  const frame = useCurrentFrame()
  const at = views.map((v) => v.at)
  const iv = (k: 'lat' | 'lon' | 'dist') => (views.length > 1 ? interpolate(frame, at, views.map((v) => v[k]), { ...clamp, easing: easeInOut }) : views[0][k])
  const lat = iv('lat')
  const lon = iv('lon')
  const dist = iv('dist')
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array((landDots as number[][]).length * 3)
    ;(landDots as number[][]).forEach(([la, lo], i) => {
      const v = toXYZ(la, lo, 1)
      pos.set([v.x, v.y, v.z], i * 3)
    })
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  const curves = useMemo(() => arcs.map((a) => {
    const s = toXYZ(a.from[0], a.from[1], 1.005)
    const e = toXYZ(a.to[0], a.to[1], 1.005)
    const mid = s.clone().add(e).multiplyScalar(0.5)
    const lift = 1 + s.distanceTo(e) * 0.45
    mid.normalize().multiplyScalar(lift)
    return new THREE.QuadraticBezierCurve3(s, mid, e)
  }), [arcs])
  const rotY = (-lon * Math.PI) / 180
  const rotX = (lat * Math.PI) / 180
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 50), [width, height])
  cam.position.set(0, 0, dist)
  cam.lookAt(0, 0, 0)
  cam.updateMatrixWorld()
  return (
    // edges fade out, so a close-up globe never shows the canvas' square edge
    <div style={{ width, height, background: bg, WebkitMaskImage: 'radial-gradient(closest-side, #000 82%, transparent 100%)', maskImage: 'radial-gradient(closest-side, #000 82%, transparent 100%)' }}>
    <ThreeCanvas width={width} height={height}>
      <CameraRig cam={cam} />
      <ambientLight intensity={0.9} />
      <group rotation={new THREE.Euler(rotX, rotY, 0, 'XYZ')}>
        <mesh>
          <sphereGeometry args={[0.985, 64, 64]} />
          <meshBasicMaterial color={sand[900]} />
        </mesh>
        <points geometry={geo}>
          <pointsMaterial color={dotColor} size={0.009} sizeAttenuation transparent opacity={0.9} />
        </points>
        {pins.map((p, i) => {
          const s = interpolate(frame, [p.at, p.at + 10], [0, 1], { ...clamp, easing: easeOut })
          const v = toXYZ(p.lat, p.lon, 1.01)
          return (
            <mesh key={i} position={v} scale={s * (p.hot ? 1.5 : 1)}>
              <sphereGeometry args={[0.018, 16, 16]} />
              <meshBasicMaterial color={p.hot ? ember[400] : ember[300]} />
            </mesh>
          )
        })}
        {curves.map((c, i) => {
          const a = arcs[i]
          const t = interpolate(frame, [a.at, a.at + (a.dur ?? 24)], [0.001, 1], { ...clamp, easing: easeInOut })
          const pts = c.getPoints(60).slice(0, Math.max(2, Math.round(61 * t)))
          return (
            <mesh key={i}>
              <tubeGeometry args={[new THREE.CatmullRomCurve3(pts), 48, 0.0045, 6, false]} />
              <meshBasicMaterial color={ember[400]} />
            </mesh>
          )
        })}
      </group>
    </ThreeCanvas>
    </div>
  )
}
