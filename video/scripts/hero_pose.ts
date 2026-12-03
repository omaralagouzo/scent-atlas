// Solve the Atlas Hero's pose for every frame of a performance, outside the browser, and write each bone's world
// matrix (and its rest-pose matrix) to JSON for the Blender renderer (persona/sculpt/render_hero.py).
//   npx tsx scripts/hero_pose.ts <performance> <out.json> [--frames a-b] [--fps 30] [--dur 300]
// The world is the engine's: metres, Y up, the hero faces +Z, placed at the desk exactly as HeroStage places him.
import fs from 'node:fs'
import path from 'node:path'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { HeroRig, type HeroMeta } from '../src/engine/hero/rig'
import { DESK, HERO_HEIGHT, poseAt, SEAT } from '../src/engine/hero/poses'
import { PERFORMANCES } from '../src/stories/hero-test/perf'

const root = path.resolve(__dirname, '..')
const [name, out] = process.argv.slice(2)
const opt = (f: string) => (process.argv.includes(f) ? process.argv[process.argv.indexOf(f) + 1] : undefined)
const perf = PERFORMANCES[name]
if (!perf || !out) throw new Error(`usage: hero_pose.ts <${Object.keys(PERFORMANCES).join('|')}> <out.json> [--frames a-b]`)
const fps = Number(opt('--fps') ?? 30)
const [f0, f1] = (opt('--frames') ?? `0-${Number(opt('--dur') ?? 300) - 1}`).split('-').map(Number)

async function main() {
  const buf = fs.readFileSync(path.join(root, 'public/persona/hero.glb'))
  const meta = JSON.parse(fs.readFileSync(path.join(root, 'public/persona/hero.json'), 'utf8')) as HeroMeta
  const gltf = await new Promise<{ scene: THREE.Group }>((res, rej) =>
    new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', res as never, rej))

  const rig = new HeroRig(gltf.scene, meta, HERO_HEIGHT, 'none')
  // place him exactly as HeroStage's <Hero> does
  rig.reset()
  const hp = rig.b('Hips').getWorldPosition(new THREE.Vector3()).sub(rig.root.position)
  rig.root.position.set(-hp.x, SEAT.hipY - hp.y, SEAT.hipZ - hp.z)
  rig.root.updateMatrixWorld(true)
  rig.desk = { y: DESK.top, z0: DESK.z0 }

  const bones = Object.entries(rig.bones).map(([n, b]) => ({ n, b }))
  const snap = () => Object.fromEntries(bones.map(({ n, b }) => [n, b.matrixWorld.toArray().map((x) => +x.toFixed(6))]))
  rig.reset()
  rig.root.updateMatrixWorld(true)
  const rest = snap()
  const frames: { frame: number; squint: number; bones: ReturnType<typeof snap> }[] = []
  for (let f = f0; f <= f1; f++) {
    const { pose, squint } = poseAt(perf, f, fps)
    rig.apply(pose)
    rig.root.updateMatrixWorld(true)
    frames.push({ frame: f, squint: +squint.toFixed(3), bones: snap() })
  }
  // the model's own placement (root position x scale), so Blender can put the imported glTF in the same world
  const model = rig.root.children[0]
  const placement = new THREE.Matrix4().compose(rig.root.position, new THREE.Quaternion(), model.scale.clone()).toArray()
  fs.writeFileSync(out, JSON.stringify({ performance: name, fps, placement, desk: DESK, rest, frames }))
  console.log('wrote', out, 'frames', frames.length, 'bones', bones.length)
}
main()
