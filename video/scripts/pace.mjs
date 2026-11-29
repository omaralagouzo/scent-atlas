// Speeds a finished video up (or down) without changing the voice's pitch: picture via timestamps (30 fps kept),
// sound via rubberband (time-stretch with pitch and formants preserved - speech stays natural).
//   node scripts/pace.mjs <in.mp4> <out.mp4> [speed=1.2]
// Not the house pace (the owner heard the stretch on the voice): only for one-offs via render.mjs --speed.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export function pace(input, output, speed = 1.2) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', input,
    '-filter_complex', `[0:v]setpts=PTS/${speed},fps=30[v];[0:a]rubberband=tempo=${speed}:pitch=1:formant=preserved:pitchq=quality[a]`,
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', output])
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [input, output, speed] = process.argv.slice(2)
  if (!input || !output) throw new Error('usage: node scripts/pace.mjs <in.mp4> <out.mp4> [speed=1.2]')
  pace(input, output, Number(speed ?? 1.2))
  console.log('wrote', output)
}
