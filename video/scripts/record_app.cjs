// Records a scripted "screen recording" of the real app as a crisp frame sequence (one screenshot per video frame),
// plus a manifest with every tap (frame, x, y) so the video can draw touch indicators on top.
//
//   node video/scripts/record_app.cjs <flow> [--base http://localhost:8765]
//
// Writes video/public/rec/<flow>/NNNN.jpg + manifest.json. Phone viewport 430x764 css px at 2.5x = 1075x1910,
// i.e. a 9:16 frame. Flows are listed in FLOWS below; add a new one for each video that needs a recording.
const { createRequire } = require('node:module')
const fs = require('node:fs')
const path = require('node:path')

let chromium
try { chromium = require('playwright').chromium } catch { chromium = createRequire('/usr/lib/node_modules/')('playwright').chromium }

const ROOT = path.resolve(__dirname, '..')
const W = 430
const H = 764
const SCALE = 2.5

const FLOWS = {
  // search Aventus -> its dupes -> compare the top dupe's notes
  'dupe-check': [
    { goto: '/' }, { hold: 18 },
    { tap: 'button[aria-label^="Search"]' }, { hold: 6 },
    { type: 'aventus' }, { hold: 24 },
    { tapText: 'Aventus', near: 'Creed' }, { hold: 24 },
    { scrollToText: 'Dupes & originals', offset: 90, frames: 50 }, { hold: 20 },
    { tapRole: ['button', 'Compare notes'] }, { hold: 8 },
    { scrollBy: 400, frames: 26 }, { hold: 75 },
  ],
  // the three-notes experiment: compose a pyramid (filter: 1,000+ ratings) and scroll to the closest matches
  'pyramid-aventus': [
    { goto: '/pyramid?votes_min=1000' }, { hold: 12 },
    { tapPlaceholder: 'Add top note…' }, { type: 'black curr' }, { hold: 8 }, { key: 'Enter' }, { hold: 6 },
    { tapPlaceholder: 'Add heart note…' }, { type: 'pineapple' }, { hold: 8 }, { key: 'Enter' }, { hold: 6 },
    { tapPlaceholder: 'Add base note…' }, { type: 'birch' }, { hold: 8 }, { key: 'Enter' }, { hold: 16 },
    { scrollToText: 'Closest matches', offset: 70, frames: 40 }, { hold: 70 },
  ],
  'pyramid-br540': [
    { goto: '/pyramid?votes_min=1000' }, { hold: 12 },
    { tapPlaceholder: 'Add top note…' }, { type: 'saffron' }, { hold: 8 }, { key: 'Enter' }, { hold: 6 },
    { tapPlaceholder: 'Add top note…' }, { type: 'jasmine' }, { hold: 8 }, { key: 'Enter' }, { hold: 6 },
    { tapPlaceholder: 'Add heart note…' }, { type: 'amberwood' }, { hold: 8 }, { key: 'Enter' }, { hold: 16 },
    { scrollToText: 'Closest matches', offset: 70, frames: 40 }, { hold: 70 },
  ],
  // Khamrah -> what it was inspired by -> compare
  'khamrah-check': [
    { goto: '/perfume/75805' }, { hold: 12 },
    { scrollToText: 'Dupes & originals', offset: 90, frames: 50 }, { hold: 16 },
    { tapRole: ['button', 'Compare notes'] }, { hold: 8 },
    { scrollBy: 400, frames: 26 }, { hold: 60 },
  ],
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

async function main() {
  const flow = process.argv[2]
  const base = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:8765'
  if (!FLOWS[flow]) throw new Error(`unknown flow; one of: ${Object.keys(FLOWS).join(', ')}`)
  const out = path.join(ROOT, 'public', 'rec', flow)
  fs.rmSync(out, { recursive: true, force: true })
  fs.mkdirSync(out, { recursive: true })

  const browser = await chromium.launch()
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE, colorScheme: 'light', hasTouch: true, isMobile: true })
  const page = await ctx.newPage()
  let n = 0
  const taps = []
  const marks = [] // { kind: 'scroll', start, end } in recording frames: played back at real speed, never time-stretched
  const shot = async (k = 1) => {
    const buf = await page.screenshot({ type: 'jpeg', quality: 82 })
    for (let i = 0; i < k; i++) fs.writeFileSync(path.join(out, String(++n).padStart(4, '0') + '.jpg'), buf)
  }
  const settle = async () => { await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(400) }
  const tapAt = async (loc) => {
    await loc.scrollIntoViewIfNeeded()
    const b = await loc.boundingBox()
    const x = b.x + b.width / 2
    const y = b.y + b.height / 2
    taps.push({ frame: n + 1, x: x / W, y: y / H })
    await shot(4) // finger down
    await loc.click()
    await settle()
    await shot(2)
  }
  const smoothScroll = async (to, frames) => {
    const from = await page.evaluate(() => window.scrollY)
    marks.push({ kind: 'scroll', start: n + 1, end: n + frames })
    for (let i = 1; i <= frames; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), from + (to - from) * ease(i / frames))
      await page.waitForTimeout(30)
      await shot()
    }
  }

  for (const s of FLOWS[flow]) {
    if (s.goto) { await page.goto(base + '/#' + s.goto); await settle(); await page.waitForTimeout(800); await shot() }
    else if (s.hold) { await page.waitForTimeout(60); await shot(s.hold) }
    else if (s.tap) await tapAt(page.locator(s.tap).first())
    else if (s.tapPlaceholder) await tapAt(page.getByPlaceholder(s.tapPlaceholder).first())
    else if (s.key) { await page.keyboard.press(s.key); await settle(); await shot(2) }
    else if (s.tapRole) await tapAt(page.getByRole(s.tapRole[0], { name: s.tapRole[1] }).first())
    else if (s.tapText) {
      const opts = page.getByRole('option').filter({ hasText: s.tapText }).filter({ hasText: s.near })
      const loc = (await opts.count()) ? opts.first() : page.getByText(s.tapText, { exact: true }).first()
      await tapAt(loc)
    } else if (s.type) {
      for (const ch of s.type) { await page.keyboard.type(ch); await page.waitForTimeout(90); await shot(3) }
      await settle()
    } else if (s.scrollToText) {
      const y = await page.getByText(s.scrollToText, { exact: true }).first().evaluate((e) => e.getBoundingClientRect().top + window.scrollY)
      // let lazy images below load first, then come back and do the visible scroll
      await smoothScroll(y - s.offset, s.frames)
      await settle()
      await shot(2)
    } else if (s.scrollBy) {
      const y = await page.evaluate(() => window.scrollY)
      await smoothScroll(y + s.scrollBy, s.frames)
    }
  }
  const manifest = JSON.stringify({ flow, frames: n, width: W * SCALE, height: H * SCALE, taps, marks }, null, 1)
  fs.writeFileSync(path.join(out, 'manifest.json'), manifest)
  // the composition imports the manifest at build time (the frames themselves stay out of git)
  fs.mkdirSync(path.join(ROOT, 'src', 'data', 'rec'), { recursive: true })
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'rec', `${flow}.json`), manifest)
  console.log(`${flow}: ${n} frames, ${taps.length} taps -> ${out}`)
  await browser.close()
}

main().catch((e) => { console.error(e); process.exit(1) })
