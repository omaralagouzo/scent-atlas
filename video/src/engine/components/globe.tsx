// LightGlobe: the house globe for the light studio. An ivory, softly lit sphere with raised land dots, ember routes
// that draw themselves with a travelling head and an ember particle wake, and pins with HTML labels projected from
// 3D (so labels stay glued to the globe as it turns). Everything is a pure function of the frame.
import { useLayoutEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { interpolate, useCurrentFrame } from 'remotion'
import landDots from '../../data/land-dots.json'
import { font } from '../fonts'
import { ember, sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)

export interface GPin { lat: number; lon: number; at: number; label?: string; out?: number; dim?: number; big?: boolean; below?: boolean } // below: the label hangs under the pin (a neighbour's label is above)
export interface GRoute { from: [number, number]; to: [number, number]; at: number; dur?: number; out?: number; lift?: number }
export interface GView { at: number; lat: number; lon: number; dist: number }

const toXYZ = (lat: number, lon: number, r = 1) => {
  const p = (lat * Math.PI) / 180
  const l = (lon * Math.PI) / 180
  return new THREE.Vector3(Math.cos(p) * Math.sin(l) * r, Math.sin(p) * r, Math.cos(p) * Math.cos(l) * r)
}

function Rig({ cam }: { cam: THREE.PerspectiveCamera }) {
  const set = useThree((s) => s.set)
  useLayoutEffect(() => { set({ camera: cam }) }, [cam, set])
  return null
}

export function LightGlobe({ views, pins = [], routes = [], width = 1080, height = 1080, spin = 0 }: {
  views: GView[]; pins?: GPin[]; routes?: GRoute[]; width?: number; height?: number; spin?: number
}) {
  const frame = useCurrentFrame()
  const ats = views.map((v) => v.at)
  const iv = (k: 'lat' | 'lon' | 'dist') => (views.length > 1 ? interpolate(frame, ats, views.map((v) => v[k]), { ...clamp, easing: inOut }) : views[0][k])
  const lat = iv('lat')
  const lon = iv('lon') + frame * spin
  const dist = iv('dist')
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array((landDots as number[][]).length * 3)
    ;(landDots as number[][]).forEach(([la, lo], i) => { const v = toXYZ(la, lo, 1.003); pos.set([v.x, v.y, v.z], i * 3) })
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  const curves = useMemo(() => routes.map((r) => {
    const s = toXYZ(r.from[0], r.from[1], 1.006)
    const e = toXYZ(r.to[0], r.to[1], 1.006)
    const mid = s.clone().add(e).multiplyScalar(0.5)
    mid.normalize().multiplyScalar(1 + s.distanceTo(e) * (r.lift ?? 0.32))
    return new THREE.QuadraticBezierCurve3(s, mid, e)
  }), [routes])
  const rot = new THREE.Euler((lat * Math.PI) / 180, (-lon * Math.PI) / 180, 0, 'XYZ')
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 50), [width, height])
  cam.position.set(0, 0, dist)
  cam.lookAt(0, 0, 0)
  cam.updateMatrixWorld()
  const m = new THREE.Matrix4().makeRotationFromEuler(rot)
  const project = (v: THREE.Vector3) => {
    const w = v.clone().applyMatrix4(m)
    const facing = w.clone().normalize().dot(cam.position.clone().normalize())
    const p = w.clone().project(cam)
    return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height, facing }
  }
  return (
    <div style={{ position: 'relative', width, height }}>
      <ThreeCanvas width={width} height={height} gl={{ antialias: true, alpha: true }}>
        <Rig cam={cam} />
        <hemisphereLight args={['#ffffff', '#e9dcc9', 1.25]} />
        <directionalLight position={[-3, 4, 5]} intensity={1.4} />
        <group rotation={rot}>
          <mesh>
            <sphereGeometry args={[1, 96, 96]} />
            <meshStandardMaterial color="#fbf6ee" emissive="#f1e6d6" emissiveIntensity={0.55} roughness={0.95} metalness={0} />
          </mesh>
          <points geometry={geo}>
            <pointsMaterial color={sand[700]} size={0.016} sizeAttenuation transparent opacity={0.9} />
          </points>
          {curves.map((c, i) => {
            const r = routes[i]
            const t = inOut(interpolate(frame, [r.at, r.at + (r.dur ?? 30)], [0.001, 1], clamp))
            const fade = r.out !== undefined ? 1 - interpolate(frame, [r.out, r.out + 12], [0, 1], clamp) : 1
            if (fade <= 0) return null
            const n = Math.max(2, Math.round(80 * t))
            const pts = c.getPoints(80).slice(0, n)
            const head = c.getPoint(t)
            // the wake: ember specks shed behind the head, drifting up and fading
            const wake = Array.from({ length: 18 }, (_, k) => {
              const u = Math.max(0, t - k * 0.012)
              const q = c.getPoint(u).multiplyScalar(1 + k * 0.0016)
              return { q, a: (1 - k / 18) * fade }
            })
            return (
              <group key={i}>
                <mesh>
                  <tubeGeometry args={[new THREE.CatmullRomCurve3(pts), 64, 0.0055, 8, false]} />
                  <meshBasicMaterial color={ember[500]} transparent opacity={fade} />
                </mesh>
                {t < 0.999 && <mesh position={head}><sphereGeometry args={[0.02, 16, 16]} /><meshBasicMaterial color={ember[600]} /></mesh>}
                {t < 0.999 && wake.map((w, k) => (
                  <mesh key={k} position={w.q}><boxGeometry args={[0.008, 0.008, 0.008]} /><meshBasicMaterial color={k % 3 ? ember[400] : ember[300]} transparent opacity={w.a} /></mesh>
                ))}
              </group>
            )
          })}
          {pins.map((p, i) => {
            const s = out3(interpolate(frame, [p.at, p.at + 10], [0, 1], clamp))
            const dim = p.dim !== undefined ? interpolate(frame, [p.dim, p.dim + 12], [1, 0.25], clamp) : 1
            return (
              <group key={i} position={toXYZ(p.lat, p.lon, 1.008)}>
                <mesh scale={s * (p.big ? 1.6 : 1)}><sphereGeometry args={[0.017, 16, 16]} /><meshBasicMaterial color={dim < 1 ? sand[400] : ember[500]} transparent opacity={dim} /></mesh>
              </group>
            )
          })}
        </group>
      </ThreeCanvas>
      {pins.filter((p) => p.label).map((p, i) => {
        const pr = project(toXYZ(p.lat, p.lon, 1.01))
        const s = out3(interpolate(frame, [p.at + 4, p.at + 14], [0, 1], clamp))
        const out = p.out !== undefined ? interpolate(frame, [p.out, p.out + 8], [0, 1], clamp) : 0
        const dim = p.dim !== undefined ? interpolate(frame, [p.dim, p.dim + 12], [1, 0.4], clamp) : 1
        if (pr.facing < 0.15 || s <= 0) return null
        return (
          <div key={i} style={{ position: 'absolute', left: pr.x, top: pr.y, transform: `translate(-50%, ${p.below ? '50%' : '-150%'}) scale(${0.8 + 0.2 * s})`, opacity: s * (1 - out) * dim * Math.min(1, (pr.facing - 0.15) * 4),
            padding: '10px 20px', borderRadius: 999, background: 'rgba(255,255,255,.92)', boxShadow: '0 12px 26px -16px rgba(60,40,20,.5)', whiteSpace: 'nowrap',
            fontFamily: font.sans, fontWeight: 650, fontSize: p.big ? 34 : 28, letterSpacing: '-0.02em', color: sand[900],
            textDecoration: p.dim !== undefined && frame > p.dim ? 'line-through' : undefined, textDecorationColor: ember[500] }}>{p.label}</div>
        )
      })}
    </div>
  )
}
