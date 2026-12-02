// The Atlas Hero's set: the hero at his desk, lit like the Amber look, in front of either a backdrop image (a generated
// plate of the empty room) or the procedural Atlas (a cylindrical room whose one circular shelf is packed with
// real-size bottles, an LED strip under every level).
import { useLayoutEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { AbsoluteFill, continueRender, delayRender, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { HeroRig, loadHero } from './rig'
import { DESK, poseAt, SEAT, type Performance } from './poses'

/** the hero's height in the video (metres); calibrated against the owner's reference with persona/hero/compare.py */
export const HERO_HEIGHT = 1.82

export interface Shot {
  pos: [number, number, number]
  look: [number, number, number]
  fov: number
}
export const SHOTS = {
  /**
   * Matched to the Amber backdrop plate (public/persona/backdrops/amber-desk.png, the owner's image): a level 24-degree
   * lens 2.6 m back puts the desk's back edge at 1268/1672 of the frame and the top of his head at 400/1672, as in the
   * owner's reference (video/persona/reference/hero-at-desk.png).
   */
  plate: { pos: [0, 1.023, 2.6], look: [0, 1.023, 0], fov: 23.6 } as Shot,
  /** the creator desk shot in the procedural room: centred, desk in the lower third, the wall rising behind */
  desk: { pos: [0, 1.2, 3.0], look: [0, 1.25, 0], fov: 38 } as Shot,
  /** closer, chest up */
  medium: { pos: [0, 1.22, 2.1], look: [0, 1.15, 0], fov: 34 } as Shot,
  /** the hands on the desk (for checking poses) */
  hands: { pos: [0, 1.15, 1.25], look: [0, 0.9, 0], fov: 36 } as Shot,
  /** wide: the room towering over him */
  wide: { pos: [0, 0.9, 6.2], look: [0, 2.4, -2], fov: 52 } as Shot,
}

function useHeroAsset() {
  const [handle] = useState(() => delayRender('hero glb'))
  const [asset, setAsset] = useState<Awaited<ReturnType<typeof loadHero>> | null>(null)
  useLayoutEffect(() => {
    loadHero().then((a) => {
      setAsset(a)
      continueRender(handle)
    })
  }, [handle])
  return asset
}

function Cam({ shot }: { shot: Shot }) {
  const { width, height } = useVideoConfig()
  const set = useThree((st) => st.set)
  const cam = useMemo(() => new THREE.PerspectiveCamera(shot.fov, width / height, 0.05, 200), [shot.fov, width, height])
  cam.position.set(...shot.pos)
  cam.lookAt(...shot.look)
  cam.updateMatrixWorld()
  useLayoutEffect(() => { set({ camera: cam }) }, [cam, set])
  return null
}

// ------------------------------------------------------------------------------------------------ hero + desk
function Hero({ rig, perf, bones }: { rig: HeroRig; perf: Performance; bones?: boolean }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  useLayoutEffect(() => {
    // put the hips on the seat; hips rest height comes from the skeleton
    const hips = rig.b('Hips')
    rig.reset()
    const hp = hips.getWorldPosition(new THREE.Vector3()).sub(rig.root.position)
    rig.root.position.set(-hp.x, SEAT.hipY - hp.y, SEAT.hipZ - hp.z)
    rig.root.updateMatrixWorld(true)
    rig.desk = { y: DESK.top, z0: DESK.z0 }
    const { pose, squint } = poseAt(perf, frame, fps)
    rig.apply(pose)
    rig.expr(squint, 0)
  }, [rig, perf, frame, fps])
  const helper = useMemo(() => {
    if (!bones) return null
    const h = new THREE.SkeletonHelper(rig.root)
    ;(h.material as THREE.LineBasicMaterial).depthTest = false
    ;(h.material as THREE.LineBasicMaterial).linewidth = 2
    return h
  }, [rig, bones])
  return (
    <>
      <primitive object={rig.root} />
      {helper && <primitive object={helper} />}
    </>
  )
}

const walnut = new THREE.MeshStandardMaterial({ color: '#3a2214', roughness: 0.38, metalness: 0 })
const walnutDark = new THREE.MeshStandardMaterial({ color: '#24150c', roughness: 0.5 })
function Desk() {
  const zc = (DESK.z0 + DESK.z1) / 2
  const depth = DESK.z1 - DESK.z0
  return (
    <group>
      <mesh position={[0, DESK.top - DESK.thick / 2, zc]} material={walnut} receiveShadow castShadow>
        <boxGeometry args={[DESK.w, DESK.thick, depth]} />
      </mesh>
      {/* front panel hides the legs */}
      <mesh position={[0, (DESK.top - DESK.thick) / 2, DESK.z1 - 0.06]} material={walnutDark} receiveShadow>
        <boxGeometry args={[DESK.w - 0.08, DESK.top - DESK.thick, 0.03]} />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (DESK.w / 2 - 0.03), (DESK.top - DESK.thick) / 2, zc]} material={walnutDark}>
          <boxGeometry args={[0.05, DESK.top - DESK.thick, depth - 0.02]} />
        </mesh>
      ))}
      {/* brass inlay along the front edge */}
      <mesh position={[0, DESK.top - DESK.thick / 2, DESK.z1 + 0.001]}>
        <boxGeometry args={[DESK.w, 0.006, 0.002]} />
        <meshStandardMaterial color="#c8a060" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

/**
 * For plates: the plate already has the desk, so the 3D desk is invisible. It only writes depth, hiding him below the
 * desk's back edge, and catches the shadows of his hands and arms on the desktop.
 */
function DeskOccluder() {
  const occ = useMemo(() => new THREE.MeshBasicMaterial({ colorWrite: false }), [])
  const zc = (DESK.z0 + 2.4) / 2
  return (
    <group>
      <mesh position={[0, DESK.top / 2, zc]} material={occ} renderOrder={-1}>
        <boxGeometry args={[6, DESK.top, 2.4 - DESK.z0]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, DESK.top + 0.001, zc]} receiveShadow>
        <planeGeometry args={[6, 2.4 - DESK.z0]} />
        <shadowMaterial opacity={0.38} color="#1a0c04" />
      </mesh>
    </group>
  )
}

function Lights({ look }: { look: 'amber' | 'lab' }) {
  const amber = look === 'amber'
  const key = useMemo(() => {
    const l = new THREE.DirectionalLight('#ffffff', amber ? 2.6 : 2.4)
    l.position.set(-3.6, 2.6, 1.7)
    l.castShadow = true
    l.shadow.mapSize.set(2048, 2048)
    const c = l.shadow.camera as THREE.OrthographicCamera
    c.left = -1.2; c.right = 1.2; c.top = 1.6; c.bottom = -0.6; c.near = 0.5; c.far = 10
    l.shadow.bias = -0.0004
    l.shadow.normalBias = 0.02
    l.target.position.set(0, 0.9, 0)
    return l
  }, [amber])
  return (
    <>
      <hemisphereLight args={[amber ? '#fff6ee' : '#f4f6ff', amber ? '#5a3a22' : '#cfcfd4', amber ? 1.5 : 1.6]} />
      <primitive object={key} />
      <primitive object={key.target} />
      {/* rim from the glowing shelves behind */}
      <directionalLight position={[2.4, 2.6, -3.5]} intensity={amber ? 0.6 : 0.45} color={amber ? '#ffb35c' : '#e8f0ff'} />
      <directionalLight position={[-2.6, 2.0, -3.2]} intensity={amber ? 0.45 : 0.35} color={amber ? '#ffa04a' : '#e8f0ff'} />
      <directionalLight position={[3, 1.4, 2.5]} intensity={amber ? 0.7 : 0.8} color={amber ? '#ffe9d4' : '#ffffff'} />
    </>
  )
}

// ------------------------------------------------------------------------------------------------ the procedural Atlas
const rand = (seed: number) => {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

/** bottle silhouettes as lathe profiles (radius, height), height 1; caps are separate */
const PROFILES: { pts: [number, number][]; seg: number; cap: [number, number] }[] = [
  { pts: [[0, 0], [0.32, 0], [0.34, 0.05], [0.34, 0.7], [0.28, 0.8], [0.1, 0.84], [0.1, 0.88], [0, 0.88]], seg: 10, cap: [0.13, 0.22] }, // classic
  { pts: [[0, 0], [0.25, 0], [0.42, 0.2], [0.46, 0.42], [0.4, 0.64], [0.18, 0.78], [0.1, 0.8], [0, 0.8]], seg: 12, cap: [0.12, 0.2] }, // round flacon
  { pts: [[0, 0], [0.45, 0], [0.45, 0.72], [0.12, 0.74], [0, 0.74]], seg: 4, cap: [0.2, 0.26] }, // square block
  { pts: [[0, 0], [0.5, 0], [0.55, 0.3], [0.5, 0.55], [0.14, 0.62], [0, 0.62]], seg: 8, cap: [0.16, 0.38] }, // squat
  { pts: [[0, 0], [0.16, 0], [0.17, 0.82], [0.07, 0.86], [0, 0.86]], seg: 8, cap: [0.08, 0.14] }, // slim vial
  { pts: [[0, 0], [0.36, 0], [0.4, 0.4], [0.3, 0.7], [0.1, 0.76], [0, 0.76]], seg: 6, cap: [0.14, 0.24] }, // faceted
]
const AMBER_GLASS = ['#d9822b', '#e8a33c', '#f2c25a', '#b8541d', '#8c2f1c', '#c43d2e', '#2f7a5a', '#5b5f66', '#6a3f8c', '#2b4f8c', '#f3e3c0', '#e9b48a', '#a0662d', '#d8c27a']
const LAB_GLASS = ['#f4f1ea', '#e7eef2', '#f2d9df', '#d9ece8', '#efe3c9', '#e3dcef', '#dfeadb', '#f6e7d7', '#e0e7f5', '#ffffff']
const CAPS = ['#d4af37', '#c0c0c0', '#1a1a1a', '#7a5230', '#e8e8e8', '#b08d57']

function useAtlasGeometry(look: 'amber' | 'lab', R: number, levels: number, spacing: number, arc: number) {
  return useMemo(() => {
    const rnd = rand(7)
    const bodies = PROFILES.map(() => [] as THREE.Matrix4[])
    const bodyCols = PROFILES.map(() => [] as THREE.Color[])
    const caps = PROFILES.map(() => [] as THREE.Matrix4[])
    const capCols = PROFILES.map(() => [] as THREE.Color[])
    const glass = look === 'amber' ? AMBER_GLASS : LAB_GLASS
    // amber: everything seen through warm light; a few bottles catch the LED and glow
    const tint = new THREE.Color(look === 'amber' ? '#ffcf9a' : '#ffffff')
    const dim = look === 'amber' ? 0.8 : 1
    const back = -Math.PI / 2 // the wall behind the hero is at -Z: angle -90deg in the XZ circle
    const rShelf = R - 0.17
    const tmp = new THREE.Object3D()
    for (let lv = 0; lv < levels; lv++) {
      const y = 0.32 + lv * spacing
      let a = back - arc / 2
      while (a < back + arc / 2) {
        const pi = Math.floor(rnd() * PROFILES.length)
        const h = 0.07 + rnd() * rnd() * 0.17 // mostly 7-15 cm, a few up to 24
        const wScale = h * (0.5 + rnd() * 0.5)
        const width = PROFILES[pi].pts.reduce((m, p) => Math.max(m, p[0]), 0) * 2 * wScale
        a += (width / 2 + 0.012) / rShelf
        const x = Math.cos(a) * (rShelf - rnd() * 0.08), z = Math.sin(a) * (rShelf - rnd() * 0.08)
        tmp.position.set(x, y + 0.025, z)
        tmp.rotation.set(0, rnd() * Math.PI, 0)
        tmp.scale.set(wScale, h, wScale)
        tmp.updateMatrix()
        bodies[pi].push(tmp.matrix.clone())
        bodyCols[pi].push(new THREE.Color(glass[Math.floor(rnd() * glass.length)]).multiply(tint).multiplyScalar(dim * (0.6 + rnd() * 0.6)))
        const prof = PROFILES[pi]
        const top = prof.pts[prof.pts.length - 1][1]
        tmp.position.set(x, y + 0.025 + top * h, z)
        tmp.scale.set(prof.cap[0] * h * 2, prof.cap[1] * h, prof.cap[0] * h * 2)
        tmp.updateMatrix()
        caps[pi].push(tmp.matrix.clone())
        capCols[pi].push(new THREE.Color(CAPS[Math.floor(rnd() * CAPS.length)]))
        a += (width / 2 + 0.012) / rShelf
      }
    }
    const geos = PROFILES.map((p) => {
      const g = new THREE.LatheGeometry(p.pts.map(([r, h]) => new THREE.Vector2(r, h)), p.seg)
      // brighter at the top: the LED strip above lights the shoulder of each bottle
      const pos = g.getAttribute('position')
      const col = new Float32Array(pos.count * 3)
      for (let i = 0; i < pos.count; i++) {
        const k = 0.55 + 0.6 * Math.pow(pos.getY(i), 1.5)
        col.set([k, k, k], i * 3)
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3))
      return g
    })
    return { bodies, bodyCols, caps, capCols, geos }
  }, [look, R, levels, spacing, arc])
}

function Instanced({ geo, mats, cols, material }: { geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[]; material: THREE.Material }) {
  const mesh = useMemo(() => {
    const im = new THREE.InstancedMesh(geo, material, mats.length)
    mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]) })
    im.instanceMatrix.needsUpdate = true
    if (im.instanceColor) im.instanceColor.needsUpdate = true
    im.frustumCulled = false
    return im
  }, [geo, mats, cols, material])
  return <primitive object={mesh} />
}

export function AtlasRoom({ look = 'amber', R = 11, levels = 64, spacing = 0.3, arc = 2.0 }: { look?: 'amber' | 'lab'; R?: number; levels?: number; spacing?: number; arc?: number }) {
  const amber = look === 'amber'
  const g = useAtlasGeometry(look, R, levels, spacing, arc)
  const bottleMat = useMemo(() => new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }), [])
  const capMat = useMemo(() => new THREE.MeshBasicMaterial({ fog: true }), [])
  const capGeo = useMemo(() => new THREE.CylinderGeometry(0.5, 0.5, 1, 8).translate(0, 0.5, 0), [])
  const H = 0.32 + levels * spacing + 2
  const shelfGeo = useMemo(() => new THREE.CylinderGeometry(R - 0.02, R - 0.02, 0.028, 512, 1, true), [R])
  const ledGeo = useMemo(() => new THREE.CylinderGeometry(R - 0.03, R - 0.03, 0.009, 512, 1, true), [R])
  const shelfMats = useMemo(() => Array.from({ length: levels }, (_, i) => new THREE.Matrix4().makeTranslation(0, 0.32 + i * spacing, 0)), [levels, spacing])
  const ledMats = useMemo(() => Array.from({ length: levels }, (_, i) => new THREE.Matrix4().makeTranslation(0, 0.32 + (i + 1) * spacing - 0.03, 0)), [levels, spacing])
  const shelfCols = useMemo(() => shelfMats.map(() => new THREE.Color(amber ? '#5a3720' : '#f3f1ee')), [shelfMats, amber])
  const ledCols = useMemo(() => ledMats.map(() => new THREE.Color(amber ? '#ffc36e' : '#f4f8ff').multiplyScalar(amber ? 3.2 : 1.6)), [ledMats, amber])
  const haloGeo = useMemo(() => new THREE.CylinderGeometry(R - 0.035, R - 0.035, 0.07, 512, 1, true), [R])
  const haloMat = useMemo(() => new THREE.MeshBasicMaterial({ side: THREE.BackSide, transparent: true, opacity: amber ? 0.34 : 0.12, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }), [amber])
  const shelfMat = useMemo(() => new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: true }), [])
  const ledMat = useMemo(() => new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: true, toneMapped: false }), [])
  const floorTex = useMemo(() => compassTexture(amber), [amber])
  return (
    <group position={[0, 0, SEAT.hipZ]}>
      {/* the wall behind the shelves */}
      <mesh position={[0, H / 2, 0]}>
        <cylinderGeometry args={[R, R, H, 512, 1, true]} />
        <meshBasicMaterial color={amber ? '#140b06' : '#e9e7e3'} side={THREE.BackSide} />
      </mesh>
      <Instanced geo={shelfGeo} mats={shelfMats} cols={shelfCols} material={shelfMat} />
      <Instanced geo={ledGeo} mats={ledMats} cols={ledCols} material={ledMat} />
      <Instanced geo={haloGeo} mats={ledMats} cols={ledCols} material={haloMat} />
      {g.geos.map((geo, i) => (
        <group key={i}>
          <Instanced geo={geo} mats={g.bodies[i]} cols={g.bodyCols[i]} material={bottleMat} />
          <Instanced geo={capGeo} mats={g.caps[i]} cols={g.capCols[i]} material={capMat} />
        </group>
      ))}
      {/* the floor with the compass rose; the hero's desk sits on its centre */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[R, 128]} />
        <meshStandardMaterial map={floorTex} roughness={amber ? 0.32 : 0.25} metalness={0.05} />
      </mesh>
    </group>
  )
}

function compassTexture(amber: boolean) {
  const S = 2048
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  g.fillStyle = amber ? '#2b180d' : '#efedea'
  g.fillRect(0, 0, S, S)
  // floorboards
  const rnd = rand(3)
  for (let y = 0; y < S; y += 26) {
    g.fillStyle = amber ? `rgba(${70 + rnd() * 30},${40 + rnd() * 18},${22 + rnd() * 10},0.35)` : `rgba(0,0,0,${0.015 + rnd() * 0.02})`
    g.fillRect(0, y, S, 24)
  }
  g.translate(S / 2, S / 2)
  const line = amber ? '#c9a063' : '#b9b6b1'
  g.strokeStyle = line
  g.fillStyle = line
  for (const [r, w] of [[S * 0.2, 6], [S * 0.215, 2], [S * 0.12, 3], [S * 0.46, 4]] as const) {
    g.lineWidth = w
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke()
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    const long = i % 4 === 0 ? S * 0.3 : i % 2 === 0 ? S * 0.22 : S * 0.16
    g.save(); g.rotate(a)
    g.beginPath(); g.moveTo(0, -long); g.lineTo(S * 0.018, 0); g.lineTo(0, S * 0.02); g.lineTo(-S * 0.018, 0); g.closePath()
    g.globalAlpha = i % 4 === 0 ? 0.9 : 0.55
    g.fill(); g.restore()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

// ------------------------------------------------------------------------------------------------ the whole set
export function HeroStage({ perf, shot, look = 'amber', backdrop, matte, bones }: {
  perf: Performance
  shot?: Shot
  look?: 'amber' | 'lab'
  /** a plate of the empty room (public/ path), e.g. 'persona/backdrops/amber-desk.png'. Without one (and without
   * `matte`), the procedural Atlas is drawn. */
  backdrop?: string
  /** solid magenta behind him (for measuring his silhouette against the reference) */
  matte?: boolean
  /** draw the skeleton over him (debugging poses) */
  bones?: boolean
}) {
  const plated = !!backdrop || !!matte
  shot = shot ?? (plated ? SHOTS.plate : SHOTS.desk)
  const asset = useHeroAsset()
  const rig = useMemo(() => (asset ? new HeroRig(asset.scene, asset.meta, HERO_HEIGHT) : null), [asset])
  const { width, height } = useVideoConfig()
  const amber = look === 'amber'
  return (
    <AbsoluteFill style={{ background: amber ? '#120a05' : '#ecebe8' }}>
      {matte ? (
        <AbsoluteFill style={{ background: '#ff00ff' }} />
      ) : backdrop ? (
        <Img src={staticFile(backdrop)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        // the room in its own canvas, softened a touch: depth of field for free, and no shimmer from tiny bottles
        <AbsoluteFill style={{ filter: 'blur(1.6px)' }}>
          <ThreeCanvas width={width} height={height} gl={{ antialias: true }}>
            <Cam shot={shot} />
            <fogExp2 attach="fog" args={[amber ? '#2a160a' : '#f2f1ee', 0.035]} />
            <AtlasRoom look={look} />
            <hemisphereLight args={['#ffe0bd', '#1a0e06', 0.6]} />
          </ThreeCanvas>
          {/* haze: the shelves dissolve into warm air towards the top, darker at the foot of the wall */}
          <AbsoluteFill style={{ background: amber
            ? 'linear-gradient(180deg, rgba(60,32,14,0.75) 0%, rgba(60,32,14,0.25) 30%, rgba(0,0,0,0) 55%, rgba(10,5,2,0.55) 100%)'
            : 'linear-gradient(180deg, rgba(250,250,248,0.7) 0%, rgba(250,250,248,0.2) 30%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.08) 100%)' }} />
        </AbsoluteFill>
      )}
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows flat gl={{ antialias: true, alpha: true }}>
          <Cam shot={shot} />
          <Lights look={look} />
          {plated ? <DeskOccluder /> : <Desk />}
          {rig && <Hero rig={rig} perf={perf} bones={bones} />}
          {!plated && (
            // a shadow catcher on the floor under the desk
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0.2]} receiveShadow>
              <planeGeometry args={[4, 4]} />
              <shadowMaterial opacity={0.35} />
            </mesh>
          )}
        </ThreeCanvas>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
