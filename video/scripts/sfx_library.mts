// The sound-effects library: every effect we generate with ElevenLabs is saved once in public/sfx-library/
// (committed) and described in library.json, so it is reused by every video and never generated twice.
//
//   npx tsx scripts/sfx_library.mts list                       show what is in the library
//   npx tsx scripts/sfx_library.mts add <id> "<prompt>" [--seconds 1.5] [--influence 0.5] [--tags a,b]
//   npx tsx scripts/sfx_library.mts ensure                     generate any entry in WANTED that is missing
//
// `add` refuses an id that already exists, and warns when a very similar prompt is already in the library.
// In a video:  <Sfx at={12} src="whoosh-air" />  (library id) - see src/engine/story.tsx.
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dir = path.join(root, 'public/sfx-library')
const libPath = path.join(dir, 'library.json')

export interface SfxEntry { id: string; file: string; prompt: string; seconds: number | null; influence: number; tags: string[]; source: 'elevenlabs'; created: string }

// The house kit. `ensure` generates whichever of these is not in the library yet.
const WANTED: Omit<SfxEntry, 'file' | 'source' | 'created'>[] = [
  { id: 'impact-deep', prompt: 'Deep cinematic sub boom impact, clean, short tail, no music', seconds: 1.5, influence: 0.6, tags: ['hook', 'reveal'] },
  { id: 'whoosh-air', prompt: 'Fast airy whoosh swish transition, smooth, modern, no impact', seconds: 0.8, influence: 0.6, tags: ['transition'] },
  { id: 'counter-run', prompt: 'Rapid digital counter ticking up then stopping, soft clicks, slot machine numbers settling', seconds: 1.5, influence: 0.6, tags: ['counter'] },
  { id: 'glass-set-down', prompt: 'Heavy glass perfume bottle placed down on a marble surface, single elegant clink', seconds: 1.0, influence: 0.7, tags: ['bottle', 'pop'] },
  { id: 'perfume-spray', prompt: 'Perfume atomizer spray, two quick pumps of fine mist, close up, clean', seconds: 1.2, influence: 0.7, tags: ['brand', 'cta'] },
  { id: 'riser-soft', prompt: 'Short soft tension riser swelling up, airy, ends cleanly, no drums', seconds: 1.6, influence: 0.6, tags: ['build'] },
  { id: 'sparkle-chime', prompt: 'Delicate magical sparkle chime, light glass bells shimmer, short', seconds: 1.5, influence: 0.6, tags: ['logo', 'reward'] },
  { id: 'stamp-thud', prompt: 'Rubber stamp slammed onto paper, punchy thud, verdict stamp', seconds: 0.7, influence: 0.7, tags: ['verdict'] },
  { id: 'card-swipe', prompt: 'Quick paper card slide swipe across a table, short', seconds: 0.6, influence: 0.6, tags: ['transition', 'ui'] },
]

function load(): SfxEntry[] {
  return existsSync(libPath) ? JSON.parse(readFileSync(libPath, 'utf8')) : []
}
function save(lib: SfxEntry[]) {
  mkdirSync(dir, { recursive: true })
  writeFileSync(libPath, JSON.stringify(lib.sort((a, b) => a.id.localeCompare(b.id)), null, 1) + '\n')
}
/** Peak level in dBFS (ffmpeg volumedetect). */
function peakDb(file: string) {
  // volumedetect reports on stderr
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'volumedetect', '-f', 'null', '-']).stderr.toString()
  const m = /max_volume: (-?[\d.]+) dB/.exec(log)
  return m ? Number(m[1]) : 0
}
/** Every sound peaks at -1 dBFS, so `volume` in <Sfx> means the same thing for all of them. */
function normalize(file: string, peak = peakDb(file)) {
  const gain = -1 - peak
  if (Math.abs(gain) < 0.5) return
  const tmp = file.replace(/\.mp3$/, '.tmp.mp3')
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-af', `volume=${gain.toFixed(2)}dB`, '-b:a', '128k', tmp])
  renameSync(tmp, file)
}

const words = (s: string) => new Set(s.toLowerCase().match(/[a-z]+/g) ?? [])
function similar(a: string, b: string) {
  const A = words(a), B = words(b)
  const inter = [...A].filter((w) => B.has(w)).length
  return inter / Math.max(1, Math.min(A.size, B.size))
}

async function generate(e: Omit<SfxEntry, 'file' | 'source' | 'created'>, lib: SfxEntry[]) {
  if (lib.some((x) => x.id === e.id)) throw new Error(`"${e.id}" is already in the library - reuse it`)
  const close = lib.find((x) => similar(x.prompt, e.prompt) >= 0.75)
  if (close && !process.argv.includes('--force')) throw new Error(`"${close.id}" already sounds like this ("${close.prompt}"); reuse it or pass --force`)
  const key = process.env.ELEVENLABS_API_KEY
  if (!key) throw new Error('set ELEVENLABS_API_KEY')
  const res = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text: e.prompt, duration_seconds: e.seconds ?? undefined, prompt_influence: e.influence }),
  })
  if (!res.ok) throw new Error(`${e.id}: ElevenLabs ${res.status} ${await res.text()}`)
  mkdirSync(dir, { recursive: true })
  const file = `${e.id}.mp3`
  const out = path.join(dir, file)
  writeFileSync(out, Buffer.from(await res.arrayBuffer()))
  const peak = peakDb(out)
  if (peak < -40) { unlinkSync(out); throw new Error(`${e.id}: came back near-silent (peak ${peak} dB); try a more concrete prompt`) }
  normalize(out, peak)
  const entry: SfxEntry = { ...e, file, source: 'elevenlabs', created: new Date().toISOString().slice(0, 10) }
  lib.push(entry)
  save(lib) // after every sound, so a failure later never loses (and re-buys) one already made
  console.log(`+ ${e.id}  "${e.prompt}"`)
}

const [cmd, ...rest] = process.argv.slice(2)
const lib = load()
if (cmd === 'list' || !cmd) {
  for (const e of lib) console.log(`${e.id.padEnd(18)} ${String(e.seconds ?? 'auto').padEnd(5)} [${e.tags.join(', ')}]  ${e.prompt}`)
  console.log(`${lib.length} sounds`)
} else if (cmd === 'normalize') {
  for (const e of lib) normalize(path.join(dir, e.file))
  console.log('normalized', lib.length, 'sounds to -1 dBFS peak')
} else if (cmd === 'ensure') {
  for (const w of WANTED) if (!lib.some((x) => x.id === w.id)) await generate(w, lib)
  console.log('library complete:', lib.length, 'sounds')
} else if (cmd === 'add') {
  const [id, prompt] = rest
  const opt = (f: string) => (rest.includes(f) ? rest[rest.indexOf(f) + 1] : undefined)
  if (!id || !prompt) throw new Error('usage: add <id> "<prompt>" [--seconds n] [--influence 0..1] [--tags a,b]')
  await generate({ id, prompt, seconds: opt('--seconds') ? Number(opt('--seconds')) : null, influence: Number(opt('--influence') ?? 0.6), tags: (opt('--tags') ?? '').split(',').filter(Boolean) }, lib)
} else throw new Error(`unknown command ${cmd}`)
