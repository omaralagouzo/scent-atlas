// Glass set pieces in 3D (three.js via @remotion/three) on the light stage. Everything is a pure function of the frame.
//
// NoteTiers3D: a perfume's pyramid as a real glass pyramid in three tiers (top, heart, base), each tier in its accord's
//   colour, sliding into place on its word while the whole piece turns; the note photos sit beside their tier, glued to
//   it by projecting the tier's centre through the camera (owner, 2026-12-24, Sedley: "you only showed the top and base").
// Fizz3D: a soda tumbler with ice, a citrus wheel and carbonation that never stops rising ("Sprite in a bottle").
import { useLayoutEffect, useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { rand } from './dust'
import { font } from '../fonts'
import { sand } from '../theme'

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out3 = (t: number) => 1 - Math.pow(1 - t, 3)
const outBack = (t: number) => { const c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
const ramp = (f: number, a: number, b: number, e: (t: number) => number = (t) => t) => e(interpolate(f, [a, b], [0, 1], clamp))

function Rig({ cam }: { cam: THREE.PerspectiveCamera }) {
  const set = useThree((s) => s.set)
  useLayoutEffect(() => { set({ camera: cam }) }, [cam, set])
  return null
}

function Lights({ warm = '#fff1df' }: { warm?: string }) {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#e8d9c4', 1.2]} />
      <directionalLight position={[-6, 14, 8]} intensity={2.2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[8, 5, -4]} intensity={0.7} color={warm} />
      <pointLight position={[0, 6, 6]} intensity={14} distance={30} color="#ffffff" />
    </>
  )
}

function ShadowFloor({ y = 0, opacity = 0.18 }: { y?: number; opacity?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <shadowMaterial opacity={opacity} />
    </mesh>
  )
}

// ------------------------------------------------------------------------------------------------ note tiers
export interface Tier { label: string; color: string; at: number; notes: { img: string; name: string }[] }

/**
 * The pyramid: tiers[0] = top, [1] = heart, [2] = base. Each tier glides in on its `at` (top from above, heart from the
 * side, base from below) and its notes pop in beside it. `top` / `height` place the canvas in the 1080 x 1920 frame.
 */
export function NoteTiers3D({ tiers, top = 600, height = 1000, width = 1080, spin = 0.011 }: { tiers: Tier[]; top?: number; height?: number; width?: number; spin?: number }) {
  const frame = useCurrentFrame()
  const H = 6 // apex height
  const R = 3.1 // base radius (square pyramid: 4 radial segments)
  const cuts = [H, 4.05, 2.15, 0] // tier boundaries from the apex down: top 4.05-6, heart 2.15-4.05, base 0-2.15
  const rAt = (y: number) => R * (1 - y / H)
  const geos = useMemo(() => [0, 1, 2].map((i) => {
    const y1 = cuts[i], y0 = cuts[i + 1]
    const g = new THREE.CylinderGeometry(Math.max(0.02, rAt(y1)) * 0.985, rAt(y0) * 0.985, (y1 - y0) * 0.96, 4, 1, false).toNonIndexed()
    g.rotateY(Math.PI / 4)
    g.computeVertexNormals() // flat faces: smooth normals on 4 segments reflected black at the silhouette
    return g
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [])
  const edges = useMemo(() => geos.map((g) => new THREE.EdgesGeometry(g)), [geos])
  const mats = useMemo(() => tiers.map((t) => new THREE.MeshPhysicalMaterial({
    color: t.color, roughness: 0.32, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.2, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.FrontSide,
    flatShading: true, emissive: new THREE.Color(t.color), emissiveIntensity: 0.18,
  })), [tiers])
  const edgeMat = useMemo(() => new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 }), [])
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 100), [width, height])
  const dolly = interpolate(frame, [0, 240], [22.5, 20.5], clamp)
  cam.position.set(0, 4.6, dolly)
  cam.lookAt(0, 2.75, 0)
  cam.updateMatrixWorld()
  const yaw = 0.35 + frame * spin
  // each tier's arrival: top from above, heart from the right, base from below
  const arrive = tiers.map((t) => ramp(frame, t.at - 4, t.at + 14, out3))
  const offs: [number, number, number][] = [[0, 5, 0], [7, 0, 0], [0, -4, 0]]
  // project each tier's centre so the notes stay glued to it on screen
  const screenY = [0, 1, 2].map((i) => {
    const v = new THREE.Vector3(0, (cuts[i] + cuts[i + 1]) / 2, 0).project(cam)
    return top + (1 - (v.y + 1) / 2) * height
  })
  const motes = useMemo(() => {
    const r = rand(17)
    return Array.from({ length: 36 }, (_, k) => ({ tier: k % 3, a: r() * Math.PI * 2, rr: 0.6 + r() * 1.1, sp: 0.02 + r() * 0.03, dy: r() - 0.5, s: 0.05 + r() * 0.06 }))
  }, [])
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top, width, height }}>
        <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }} gl={{ antialias: true, alpha: true }}>
          <Rig cam={cam} />
          <Lights />
          <ambientLight intensity={0.9} />
          <directionalLight position={[7, 6, 9]} intensity={1.1} color="#fff8ef" />
          <group rotation={[0, yaw, 0]}>
            {/* the empty pyramid is drawn in fine glass lines from the first frame; each tier fills it on its word */}
            {[0, 1, 2].map((i) => (
              <lineSegments key={'g' + i} geometry={edges[i]} position={[0, (cuts[i] + cuts[i + 1]) / 2, 0]}>
                <lineBasicMaterial color={sand[500]} transparent opacity={0.85 * (1 - arrive[i])} />
              </lineSegments>
            ))}
            {[0, 1, 2].map((i) => (arrive[i] < 1 ? (
              <mesh key={'gf' + i} geometry={geos[i]} position={[0, (cuts[i] + cuts[i + 1]) / 2, 0]}>
                <meshPhysicalMaterial color="#ffffff" roughness={0.1} transparent opacity={0.28 * (1 - arrive[i])} depthWrite={false} clearcoat={0.4} flatShading />
              </mesh>
            ) : null))}
            {[0, 1, 2].map((i) => {
              const p = arrive[i]
              if (p <= 0) return null
              const y = (cuts[i] + cuts[i + 1]) / 2
              const o = offs[i]
              const bob = p >= 1 ? Math.sin(frame * 0.06 + i) * 0.04 : 0
              return (
                <group key={i} position={[o[0] * (1 - p), y + o[1] * (1 - p) + bob, o[2] * (1 - p)]} scale={0.6 + 0.4 * p}>
                  <mesh geometry={geos[i]} material={mats[i]} />
                  <lineSegments geometry={edges[i]} material={edgeMat} />
                </group>
              )
            })}
            {motes.map((m, k) => {
              const p = arrive[m.tier]
              if (p < 1) return null
              const y = (cuts[m.tier] + cuts[m.tier + 1]) / 2 + m.dy * 1.2
              const a = m.a + frame * m.sp
              const rr = rAt(y) + 0.5 + m.rr * 0.6
              return (
                <mesh key={'m' + k} position={[Math.cos(a) * rr, y + Math.sin(frame * 0.05 + k) * 0.15, Math.sin(a) * rr]}>
                  <sphereGeometry args={[m.s, 12, 12]} />
                  <meshStandardMaterial color={tiers[m.tier].color} roughness={0.3} emissive={tiers[m.tier].color} emissiveIntensity={0.25} />
                </mesh>
              )
            })}
          </group>
        </ThreeCanvas>
      </div>
      <div style={{ position: 'absolute', left: 540 - 260, width: 520, top: top + (1 - (new THREE.Vector3(0, 0, R * 0.7).project(cam).y + 1) / 2) * height - 34, height: 60, borderRadius: '50%',
        background: 'radial-gradient(closest-side, rgba(70,50,30,.28), rgba(70,50,30,0))', opacity: arrive[2] }} />
      {tiers.map((t, i) => {
        const p = ramp(frame, t.at + 2, t.at + 14, outBack)
        const q = ramp(frame, t.at + 2, t.at + 12)
        const y = screenY[1] + (i - 1) * 245
        return (
          <div key={'t' + i} style={{ position: 'absolute', left: 0, top: y - 95, width: 1080, height: 190, opacity: q }}>
            {t.notes.slice(0, 2).map((n, j) => (
              <div key={j} style={{ position: 'absolute', left: j === 0 ? 40 : 820, top: 0, width: 220, textAlign: 'center', transform: `scale(${0.6 + 0.4 * p}) translateX(${(1 - q) * (j === 0 ? -60 : 60)}px)` }}>
                <Img src={staticFile(n.img)} style={{ width: 150, height: 150, borderRadius: 999, objectFit: 'cover', border: '6px solid #fff', outline: `5px solid ${t.color}`, boxShadow: '0 22px 30px -20px rgba(60,40,20,.55)' }} />
                <div style={{ marginTop: 4, fontFamily: font.sans, fontWeight: 700, fontSize: 28, color: sand[900] }}>{n.name}</div>
              </div>
            ))}
            <div style={{ position: 'absolute', left: 0, right: 0, top: screenY[i] - y + 95 - 20, textAlign: 'center' }}>
              <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 999, background: t.color, color: '#fff', fontFamily: font.sans, fontWeight: 800, fontSize: 22, letterSpacing: '0.08em', boxShadow: '0 12px 22px -14px rgba(30,20,10,.6)' }}>{t.label}</span>
            </div>
          </div>
        )
      })}
    </>
  )
}

// ------------------------------------------------------------------------------------------------ fizz
function citrusTexture(): THREE.Texture {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')!
  g.fillStyle = '#f2d233'; g.beginPath(); g.arc(256, 256, 254, 0, Math.PI * 2); g.fill() // peel
  g.fillStyle = '#fbf3c8'; g.beginPath(); g.arc(256, 256, 226, 0, Math.PI * 2); g.fill() // pith
  for (let k = 0; k < 10; k++) {
    const a0 = (k / 10) * Math.PI * 2 + 0.05, a1 = ((k + 1) / 10) * Math.PI * 2 - 0.05
    const grd = g.createRadialGradient(256, 256, 20, 256, 256, 210)
    grd.addColorStop(0, '#fff6b0'); grd.addColorStop(1, '#f7dc4a')
    g.fillStyle = grd
    g.beginPath(); g.moveTo(256 + Math.cos((a0 + a1) / 2) * 16, 256 + Math.sin((a0 + a1) / 2) * 16); g.arc(256, 256, 206, a0, a1); g.closePath(); g.fill()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** A soda tumbler: rising bubbles from `at`, two ice cubes, a citrus wheel and a mint sprig; the camera circles slowly. */
export function Fizz3D({ at = 0, top = 600, height = 1000, width = 1080, tint = '#cdeea0' }: { at?: number; top?: number; height?: number; width?: number; tint?: string }) {
  const frame = useCurrentFrame()
  const GH = 4.2, GR = 1.45 // glass height and radius
  const glassGeo = useMemo(() => {
    const pts = [new THREE.Vector2(0, 0.0), new THREE.Vector2(GR * 0.86, 0.0), new THREE.Vector2(GR * 0.9, 0.18), new THREE.Vector2(GR, GH)]
    return new THREE.LatheGeometry(pts, 64)
  }, [])
  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.04, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.22, side: THREE.DoubleSide }), [])
  const fill = 3.3
  const liqGeo = useMemo(() => new THREE.CylinderGeometry(GR * 0.965, GR * 0.86, fill - 0.2, 64, 1, false), [])
  const liqMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.1, transparent: true, opacity: 0.5, clearcoat: 1 }), [tint])
  const iceGeo = useMemo(() => new RoundedBoxGeometry(0.95, 0.95, 0.95, 4, 0.12), [])
  const iceMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f4fbff', roughness: 0.12, transparent: true, opacity: 0.55, clearcoat: 1 }), [])
  const tex = useMemo(() => citrusTexture(), [])
  const wheelMats = useMemo(() => [new THREE.MeshStandardMaterial({ color: '#efcb2c', roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })], [tex])
  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4f9a3c', roughness: 0.55, side: THREE.DoubleSide }), [])
  const leafGeo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.bezierCurveTo(0.35, 0.2, 0.35, 0.75, 0, 1.0); s.bezierCurveTo(-0.35, 0.75, -0.35, 0.2, 0, 0)
    return new THREE.ShapeGeometry(s, 16)
  }, [])
  const bubbleMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.75, clearcoat: 1 }), [])
  const bubbles = useMemo(() => {
    const r = rand(23)
    return Array.from({ length: 260 }, () => ({ a: r() * Math.PI * 2, rr: Math.sqrt(r()) * GR * 0.85, ph: r() * 200, sp: 0.03 + r() * 0.04, s: 0.03 + r() * 0.06, w: r() * 6 }))
  }, [])
  const spray = useMemo(() => {
    const r = rand(29)
    return Array.from({ length: 40 }, () => ({ a: r() * Math.PI * 2, rr: r() * GR * 0.9, ph: r() * 30, s: 0.02 + r() * 0.03, v: 0.6 + r() * 0.8 }))
  }, [])
  const cam = useMemo(() => new THREE.PerspectiveCamera(30, width / height, 0.1, 100), [width, height])
  const orbit = -0.35 + frame * 0.006
  const dist = interpolate(frame, [0, 200], [10.6, 9.4], clamp)
  cam.position.set(Math.sin(orbit) * dist, 3.6, Math.cos(orbit) * dist)
  cam.lookAt(0, 2.0, 0)
  cam.updateMatrixWorld()
  const go = ramp(frame, at - 6, at + 18) // the carbonation builds up from `at`
  const t = frame
  return (
    <div style={{ position: 'absolute', left: 0, top, width, height }}>
      <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }} gl={{ antialias: true, alpha: true }}>
        <Rig cam={cam} />
        <Lights warm="#f6ffe8" />
        <ambientLight intensity={0.6} />
        <ShadowFloor y={0} opacity={0.16} />
        <mesh geometry={liqGeo} material={liqMat} position={[0, (fill - 0.2) / 2 + 0.12, 0]} />
        {[0, 1].map((k) => (
          <mesh key={'ice' + k} geometry={iceGeo} material={iceMat} castShadow
            position={[k ? 0.42 : -0.38, fill - 0.32 + Math.sin(t * 0.07 + k * 2) * 0.06, k ? -0.25 : 0.3]} rotation={[0.3 + k, 0.5 + t * 0.004 * (k ? -1 : 1), 0.2 * k]} />
        ))}
        {bubbles.map((b, k) => {
          const span = fill - 0.3
          const y = 0.2 + ((b.ph + t * b.sp * 3.2) % span)
          const x = Math.cos(b.a) * b.rr + Math.sin(t * 0.1 + b.w) * 0.04
          const z = Math.sin(b.a) * b.rr
          const s = b.s * go * (0.7 + 0.5 * (y / span))
          return s > 0.001 ? <mesh key={k} position={[x, y, z]} material={bubbleMat} scale={s}><sphereGeometry args={[1, 10, 10]} /></mesh> : null
        })}
        {spray.map((d, k) => {
          const life = ((t + d.ph) % 30) / 30
          const y = fill + 0.05 + life * d.v
          const s = d.s * go * (1 - life)
          return s > 0.001 ? <mesh key={'s' + k} position={[Math.cos(d.a) * d.rr, y, Math.sin(d.a) * d.rr]} material={bubbleMat} scale={s}><sphereGeometry args={[1, 8, 8]} /></mesh> : null
        })}
        <mesh geometry={glassGeo} material={glassMat} castShadow />
        {/* citrus wheel on the rim and a mint sprig */}
        <mesh position={[GR * 0.92, GH - 0.25, 0.2]} rotation={[0, 0.4, Math.PI / 2 - 0.12]} material={wheelMats}>
          <cylinderGeometry args={[0.85, 0.85, 0.14, 48]} />
        </mesh>
        {[0, 1, 2].map((k) => (
          <mesh key={'leaf' + k} geometry={leafGeo} material={leafMat} position={[-0.5 + k * 0.18, fill + 0.05, -0.4]} rotation={[-0.4 - k * 0.2, k * 1.4 + Math.sin(t * 0.05) * 0.05, (k - 1) * 0.6]} scale={0.8} />
        ))}
      </ThreeCanvas>
    </div>
  )
}
