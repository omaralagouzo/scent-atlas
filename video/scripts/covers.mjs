// Render post covers (src/covers/index.ts) to out/covers/<id>.jpg (1080x1920, JPEG q92), bundling once for the batch.
//   node scripts/covers.mjs                 (every cover)
//   node scripts/covers.mjs flan topfrag    (some)
//   --sheet   also write out/covers/_sheet.jpg (all at grid size) and out/covers/_grid.jpg (the 3:4 crops)
// Faces first: python3 scripts/cover_faces.py. Uses the Playwright Chromium like render.mjs.
import { bundle } from '@remotion/bundler'
import { getCompositions, renderStill } from '@remotion/renderer'
import { execFileSync, execSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const ids = args.filter((a) => !a.startsWith('--'))
const local = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'
const browserExecutable = process.env.CHROME_PATH || (existsSync(local) ? local : null)
const outDir = path.join(root, 'out/covers')
mkdirSync(outDir, { recursive: true })

const failed = []
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public') })
// Each bundle copies public/ into /tmp (~1.8 GB by 2026-12-14); covers left theirs behind and filled the disk. Remove on exit.
process.on('exit', () => { try { rmSync(serveUrl, { recursive: true, force: true }) } catch {} })
try {
  const all = (await getCompositions(serveUrl, { browserExecutable })).filter((c) => c.id.startsWith('cover-'))
  const todo = ids.length ? all.filter((c) => ids.includes(c.id.slice(6))) : all
  if (ids.length && todo.length !== ids.length) console.warn('no cover for:', ids.filter((i) => !todo.some((c) => c.id === `cover-${i}`)).join(', '))
  for (const composition of todo) {
    const output = path.join(outDir, `${composition.id.slice(6)}.jpg`)
    try {
      await renderStill({ serveUrl, composition, output, browserExecutable, imageFormat: 'jpeg', jpegQuality: 92 })
      console.log('cover', output)
    } catch (e) {
      failed.push(composition.id)
      console.error('FAILED', composition.id, String(e?.message ?? e).split('\n')[0])
    }
  }
} finally {
  // the bundle is ~1 GB: remove it, unless a video render (which may share the cache) is running
  let busy = false
  try { busy = execSync("pgrep -f '[s]cripts/render.mjs' || true").toString().trim() !== '' } catch { /* no pgrep */ }
  if (!busy) rmSync(serveUrl.replace(/^file:\/\//, ''), { recursive: true, force: true })
}

if (failed.length) console.error('failed covers:', failed.join(', '))
if (args.includes('--sheet')) {
  // contact sheets: the whole 9:16 cover and the 3:4 centre crop the profile grid shows, both at thumbnail size
  execFileSync('python3', ['-c', `
import glob, sys
from PIL import Image
d = sys.argv[1]
fs = sorted(f for f in glob.glob(d + '/*.jpg') if '/_' not in f)
for name, box, size in (('_sheet', (0, 0, 1080, 1920), (180, 320)), ('_grid', (0, 240, 1080, 1680), (180, 240))):
    cols = 6; rows = (len(fs) + cols - 1) // cols
    sh = Image.new('RGB', (cols * (size[0] + 6), rows * (size[1] + 6)), 'white')
    for i, f in enumerate(fs):
        sh.paste(Image.open(f).crop(box).resize(size, Image.LANCZOS), ((i % cols) * (size[0] + 6), (i // cols) * (size[1] + 6)))
    sh.save(d + '/' + name + '.jpg', quality=90)
`, outDir], { stdio: 'inherit' })
  console.log('sheets', path.join(outDir, '_sheet.jpg'), path.join(outDir, '_grid.jpg'))
}
