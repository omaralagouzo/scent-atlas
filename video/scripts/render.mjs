// Render a story to MP4 (H.264, 1080x1920, 30 fps) with optional still previews.
//   node scripts/render.mjs <composition-id> [--vo | --vo-tag <name>] [--bed] [--stills 0,90,300] [--out out/<id>.mp4]
// Uses CHROME_PATH (or the Playwright Chromium in /opt/pw-browsers when present) instead of downloading one.
import { bundle } from '@remotion/bundler'
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer'
import { execFileSync, spawnSync } from 'node:child_process'
import { pace } from './pace.mjs'
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const id = args[0]
if (!id) throw new Error('usage: node scripts/render.mjs <composition-id> [--vo] [--no-bed] [--stills a,b,c] [--out file]')
const flag = (f) => args.includes(f)
const opt = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : undefined)

const local = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'
const browserExecutable = process.env.CHROME_PATH || (existsSync(local) ? local : null)
// --vo-tag <name>: use the voice take in public/vo/<id>@<name>/ (scripts/voiceover.mts --tag)
const inputProps = { vo: flag('--vo') || !!opt('--vo-tag'), bed: flag('--bed'), voTag: opt('--vo-tag') }
const frameRange = opt('--frames') ? opt('--frames').split('-').map(Number) : undefined
// One frame at a time. Parallel tabs let Chrome screenshot half-painted frames (whole elements blink for a frame),
// and on this machine one tab is also faster (no contention). Raise only for a draft, and run QA after.
const concurrency = Number(opt('--concurrency') ?? 1)
const gl = opt('--gl') // e.g. swangle | angle | swiftshader | egl

const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public') })
// Every bundle is a ~1 GB copy of public/ in /tmp; 45 left-over bundles filled the disk (2026-12-08). Remove it on exit.
process.on('exit', () => { try { rmSync(serveUrl, { recursive: true, force: true }) } catch {} })
const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable })
mkdirSync(path.join(root, 'out'), { recursive: true })

const stills = opt('--stills')
if (stills) {
  for (const f of stills.split(',').map(Number)) {
    const output = path.join(root, 'out', `${id}-${f}.jpg`)
    await renderStill({ serveUrl, composition, frame: f, output, inputProps, browserExecutable, imageFormat: 'jpeg', jpegQuality: 85 })
    console.log('still', output)
  }
  process.exit(0)
}

const outputLocation = opt('--out') ?? path.join(root, 'out', `${id}.mp4`)
let last = -1
await renderMedia({
  serveUrl, composition, codec: 'h264', outputLocation, inputProps, browserExecutable,
  crf: 18, pixelFormat: 'yuv420p', audioCodec: 'aac', audioBitrate: '192k', concurrency, frameRange,
  chromiumOptions: gl ? { gl } : {},
  onProgress: ({ progress }) => {
    const p = Math.floor(progress * 10)
    if (p !== last) { last = p; console.log(`render ${p * 10}%`) }
  },
})
// Optional speed-up of the whole finished video (off by default). The owner rejected it for the house pace: the
// time-stretch coloured the voice. Pace comes from the voice instead (scripts/retempo.py / voice.tempo in script.ts).
const speed = Number(opt('--speed') ?? 1)
if (speed !== 1) {
  const sped = outputLocation.replace(/\.mp4$/, '.paced.mp4')
  pace(outputLocation, sped, speed)
  renameSync(sped, outputLocation)
}
// Master the audio for social: -14 LUFS integrated, -1 dBTP (Reels / TikTok / Shorts normalise around there).
// Video is copied, not re-encoded.
const tmp = outputLocation.replace(/\.mp4$/, '.master.mp4')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', outputLocation, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1:LRA=11',
  '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp])
renameSync(tmp, outputLocation)
console.log('wrote', outputLocation, '(audio mastered to -14 LUFS)')
const qa = spawnSync('python3', [path.join(root, 'scripts/qa.py'), outputLocation], { stdio: 'inherit' })
if (qa.status !== 0) { console.error('QA found problems: look at the frames above before publishing'); process.exitCode = 1 }
