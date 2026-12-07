// Renders a story's voiceover with ElevenLabs: one MP3 per beat + a manifest of durations and word timings. The
// voice comes first: beats take their length from their line, and animations cue on its words (useCue).
//
//   ELEVENLABS_API_KEY=... npx tsx scripts/voiceover.mts <story> [--voice <voice_id>] [--model eleven_multilingual_v2] [--only hook,cta]
//
// Then render with the voice track:  node scripts/render.mjs <story> --vo
// The key can also be injected by a proxy (cloud sessions): any placeholder value works then.
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, existsSync, readFileSync, renameSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const story = args[0]
const opt = (f: string) => (args.includes(f) ? args[args.indexOf(f) + 1] : undefined)
if (!story) throw new Error('usage: npx tsx scripts/voiceover.mts <story> [--voice id] [--model id] [--only a,b]  |  --say "text" [--out f.mp3]')

// One narrator for every video (channel identity); change per story with --voice (ElevenLabs voice id).
const voice = opt('--voice') ?? process.env.ELEVENLABS_VOICE_ID ?? 'UaYTS0wayjmO9KD1LR4R' // "Asher": the house narrator (owner, 2026-11-29)
const model = opt('--model') ?? 'eleven_v4'
const only = opt('--only')?.split(',')
const key = process.env.ELEVENLABS_API_KEY ?? 'injected-by-proxy'

// House pronunciations (pronunciations.json): respell names for the voice, then map the timings back to the real
// words so useCue('Bujairami') still finds them.
type Pron = string | { say?: string; ipa?: string }
const pronRaw: Record<string, Pron> = JSON.parse(readFileSync(path.join(root, 'pronunciations.json'), 'utf8')).words ?? {}
// eleven_v4 reads IPA between slashes: use it when the entry has one; other models get the respelling
let useIpa = false
const sayOf = (p: Pron) => (typeof p === 'string' ? p : (useIpa && p.ipa) || p.say || '')
// a story can opt out of house entries (voice.pron: false, or a list of words to skip) to keep a name in plain English
let skipPron: (w: string) => boolean = () => false
const pronFor = () => Object.fromEntries(Object.entries(pronRaw).filter(([w]) => !skipPron(w)).map(([w, p]) => [w, sayOf(p)]).filter(([, v]) => v))
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
function forVoice(line: string) {
  let out = line
  for (const [word, say] of Object.entries(pronFor())) out = out.replace(new RegExp(`\\b${esc(word)}\\b`, 'gi'), say)
  return out
}
const norm = (x: string) => x.toLowerCase().replace(/'s$/, '').replace(/[.,!?;:…]+$/, '')
const back = () => new Map(Object.entries(pronRaw).flatMap(([w, p]) => [typeof p === 'string' ? p : p.say, typeof p === 'string' ? '' : p.ipa].filter(Boolean).map((v) => [norm(v as string), w] as [string, string])))
function realWord(spoken: string) {
  const w = back().get(norm(spoken))
  if (!w) return spoken
  const tail = spoken.match(/('s)?[.,!?;:…]*$/)?.[0] ?? ''
  return w + tail
}

// --say "text" [--out file.mp3]: a one-off sample (to audition a pronunciation), not part of a story
if (args.includes('--say')) {
  const text = forVoice(opt('--say')!)
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: model, voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 1.05 } }),
  })
  if (!res.ok) throw new Error(`ElevenLabs ${res.status} ${await res.text()}`)
  const file = opt('--out') ?? path.join(root, 'out', 'say.mp3')
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  console.log('wrote', file, `("${text}")`)
  process.exit(0)
}

const mod = (await import(path.join(root, 'src/stories', story, 'script.ts'))) as { script: Record<string, string>; voice?: { model?: string; voiceId?: string; tempo?: number; pron?: false | string[] } }
const pronOpt = mod.voice?.pron
if (pronOpt === false) skipPron = () => true
else if (Array.isArray(pronOpt)) skipPron = (w) => pronOpt.some((x) => x.toLowerCase() === w.toLowerCase())
// tempo > 1 speeds the delivery up after generation (pitch kept, timings scaled): v3 ignores most speed settings
const tempo = mod.voice?.tempo ?? 1
const script = mod.script
// a story can pick its voice model (e.g. eleven_v3 for directed delivery: [tags], CAPS, "...")
const storyModel = opt('--model') ?? mod.voice?.model ?? model
const storyVoice = opt('--voice') ?? mod.voice?.voiceId ?? voice
const v3 = storyModel.startsWith('eleven_v3') || storyModel.startsWith('eleven_v4') // directed-delivery models
useIpa = storyModel.startsWith('eleven_v4')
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
// --tag <name>: render an alternative take into public/vo/<story>@<name>/ (e.g. one per candidate voice)
const tag = opt('--tag')
const out = path.join(root, 'public/vo', tag ? `${story}@${tag}` : story)
mkdirSync(out, { recursive: true })
const manifestPath = path.join(out, 'manifest.json')
type Word = { w: string; start: number; end: number }
type Entry = number | { sec: number; words: Word[] } // old manifests hold just the length
const manifest: Record<string, Entry> = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}

/** Character timings -> word timings (seconds). */
function toWords(a: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] }): Word[] {
  const out: Word[] = []
  let cur: Word | null = null
  a.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) { if (cur) out.push(cur); cur = null; return }
    if (!cur) cur = { w: '', start: a.character_start_times_seconds[i], end: a.character_end_times_seconds[i] }
    cur.w += ch
    cur.end = a.character_end_times_seconds[i]
  })
  if (cur) out.push(cur)
  return out
}

for (const [i, id] of ids.entries()) {
  if (only && !only.includes(id)) continue
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${storyVoice}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify(v3 ? {
      // v3 takes its direction from the text itself; stability 0.5 = "natural"
      text: forVoice(script[id]), model_id: storyModel, voice_settings: { stability: 0.5 },
    } : {
      text: forVoice(script[id]),
      model_id: storyModel,
      // neighbouring lines keep the intonation continuous across beats
      previous_text: i > 0 ? forVoice(script[ids[i - 1]]) : undefined,
      next_text: i < ids.length - 1 ? forVoice(script[ids[i + 1]]) : undefined,
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 1.05 },
    }),
  })
  if (!res.ok) throw new Error(`${id}: ElevenLabs ${res.status} ${await res.text()}`)
  const file = path.join(out, `${id}.mp3`)
  const body = (await res.json()) as { audio_base64: string; alignment: Parameters<typeof toWords>[0] }
  writeFileSync(file, Buffer.from(body.audio_base64, 'base64'))
  if (tempo !== 1) {
    const tmp = file.replace(/\.mp3$/, '.tmp.mp3')
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-filter:a', `atempo=${tempo}`, '-b:a', '128k', tmp])
    renameSync(tmp, file)
    for (const k of ['character_start_times_seconds', 'character_end_times_seconds'] as const) body.alignment[k] = body.alignment[k].map((t) => t / tempo)
  }
  const sec = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim())
  // word timings let the video land animations on the words (useCue in src/engine/story.tsx)
  manifest[id] = { sec: Math.round(sec * 1000) / 1000, words: toWords(body.alignment).map((w) => ({ ...w, w: realWord(w.w) })) }
  console.log(`${id}: ${sec.toFixed(2)}s  "${script[id]}"`)
}
for (const k of Object.keys(manifest)) if (!(k in script)) delete manifest[k]
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1))
console.log('wrote', manifestPath)
