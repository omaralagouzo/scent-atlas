// Full-page phone captures of perfume pages for a story's app beat (no account needed): the perfume page (its
// "Smells like" and twins blocks) and the Smells-like page. LOCAL server:
//   node video/scripts/capture_like.cjs <prefix> <perfume_id> [--base http://localhost:8765]
// -> public/screens/<prefix>-perfume.jpg, <prefix>-like.jpg (+ heading offsets printed, for PhoneMock stops)
const path = require('node:path')
const fs = require('node:fs')
const { chromium } = require('playwright')
const OUT = path.resolve(__dirname, '..', 'public', 'screens')
const [prefix, id] = process.argv.slice(2)
const BASE = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:8765'
fs.mkdirSync(OUT, { recursive: true })
;(async () => {
  const b = await chromium.launch()
  const p = await (await b.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2.5, colorScheme: 'light' })).newPage()
  const shoot = async (hash, name) => {
    await p.goto(BASE + '/#' + hash); await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(3000)
    const H = await p.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < H; y += 400) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(350) }
    await p.waitForLoadState('networkidle')
    // wait for every image (bottles load lazily)
    await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 30000 }).catch(() => {})
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(1500)
    await p.screenshot({ path: `${OUT}/${name}.jpg`, fullPage: true, type: 'jpeg', quality: 90 })
    const marks = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('h1,h2,h3')].map((e) => [e.textContent.trim().slice(0, 40), Math.round(e.getBoundingClientRect().top + scrollY)])))
    console.log(name, H, JSON.stringify(marks))
  }
  await shoot(`/perfume/${id}`, `${prefix}-perfume`)
  await shoot(`/like/${id}`, `${prefix}-like`)
  await b.close()
})()
