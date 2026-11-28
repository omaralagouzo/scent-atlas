// Renders a story's voiceover with ElevenLabs: one MP3 per beat + a manifest of durations, so the composition
// can stretch each beat to fit its line (Root.tsx calculateMetadata).
//
//   ELEVENLABS_API_KEY=... npx tsx scripts/voiceover.mts <story> [--voice <voice_id>] [--model eleven_multilingual_v2] [--only hook,cta]
//
// Then render with the voice track:  node scripts/render.mjs <story> --vo
// The key can also be injected by a proxy (cloud sessions): any placeholder value works then.
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const story = args[0]
const opt = (f: string) => (args.includes(f) ? args[args.indexOf(f) + 1] : undefined)
if (!story) throw new Error('usage: npx tsx scripts/voiceover.mts <story> [--voice id] [--model id] [--only a,b]')

// One narrator for every video (channel identity); change per story with --voice (ElevenLabs voice id).
const voice = opt('--voice') ?? process.env.ELEVENLABS_VOICE_ID ?? 'nPczCjzI2devNBz1zQrb' // "Brian": the house narrator
const model = opt('--model') ?? 'eleven_multilingual_v2'
const only = opt('--only')?.split(',')
const key = process.env.ELEVENLABS_API_KEY ?? 'injected-by-proxy'

const { script } = (await import(path.join(root, 'src/stories', story, 'script.ts'))) as { script: Record<string, string> }
const ids = Object.keys(script)

// Guard: the voice misreads digit groups ("4,341"). Numbers >= 1000 must be written out (src/engine/spoken.ts);
// years (1900-2099) are fine.
for (const [id, line] of Object.entries(script)) {
  for (const m of line.matchAll(/\d[\d,.]*/g)) {
    const raw = m[0].replace(/[.,]$/, '')
    const n = Number(raw.replace(/,/g, ''))
    const year = /^(19|20)\d\d$/.test(raw)
    if (raw.includes(',') || (n >= 1000 && !year)) throw new Error(`${story}/${id}: write "${raw}" out in words (about()/words() in src/engine/spoken.ts): "${line}"`)
  }
}
const out = path.join(root, 'public/vo', story)
mkdirSync(out, { recursive: true })
const manifestPath = path.join(out, 'manifest.json')
const manifest: Record<string, number> = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}

for (const [i, id] of ids.entries()) {
  if (only && !only.includes(id)) continue
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({
      text: script[id],
      model_id: model,
      // neighbouring lines keep the intonation continuous across beats
      previous_text: i > 0 ? script[ids[i - 1]] : undefined,
      next_text: i < ids.length - 1 ? script[ids[i + 1]] : undefined,
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 1.05 },
    }),
  })
  if (!res.ok) throw new Error(`${id}: ElevenLabs ${res.status} ${await res.text()}`)
  const file = path.join(out, `${id}.mp3`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  const sec = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim())
  manifest[id] = Math.round(sec * 1000) / 1000
  console.log(`${id}: ${sec.toFixed(2)}s  "${script[id]}"`)
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1))
console.log('wrote', manifestPath)
