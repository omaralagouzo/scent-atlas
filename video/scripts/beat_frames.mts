// Where each beat of a voiced story starts on the master timeline (the same maths as Root.tsx: every beat fitted to its
// line + the next beat's transition), and the frames to shoot for a stills pass.
//   npx tsx scripts/beat_frames.mts <story> [0.35,0.75]      -> a table + a comma list for render.mjs --stills
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const [story, fr = '0.75'] = process.argv.slice(2)
const root = path.resolve(import.meta.dirname, '..')
// a trial-reel variant (<p>-hook-<k>) has no index.tsx of its own: its beats are <p>-hooks' hookVariants[k]
const variant = story.match(/^(.+)-hook-([a-z])$/)
const own = path.join(root, 'src/stories', story, 'index.tsx')
const beats = variant && !fs.existsSync(own)
  ? (await import(pathToFileURL(path.join(root, 'src/stories', `${variant[1]}-hooks`, 'index.tsx')).href)).hookVariants[variant[2]]
  : (await import(pathToFileURL(own).href)).beats
const man = JSON.parse(fs.readFileSync(path.join(root, 'public/vo', story, 'manifest.json'), 'utf8'))
const tDur = (b: any) => (b.enter === 'cut' ? 0 : b.enterDur ?? (b.enter === 'dust' ? 26 : b.enter === 'blur' ? 14 : 12))
const sec = (e: any) => (typeof e === 'number' ? e : e?.sec)
const fit = beats.map((b: any, i: number) => {
  const d = sec(man[b.id])
  return d ? { ...b, dur: Math.max(b.dur, Math.ceil(d * 30) + 12 + (beats[i + 1] ? tDur(beats[i + 1]) : 0)) } : b
})
let t = 0
const shots: number[] = []
fit.forEach((b: any, i: number) => {
  if (i > 0) t -= tDur(b)
  console.log(`${b.id.padEnd(14)} start ${String(t).padStart(5)}  dur ${String(b.dur).padStart(4)}`)
  for (const f of fr.split(',').map(Number)) shots.push(t + Math.round(b.dur * f))
  t += b.dur
})
console.log(`total ${t} frames (${(t / 30).toFixed(1)} s)`)
console.log(shots.join(','))
