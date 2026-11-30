// App captures for the Velixir video: a demo account whose collection is every Velixir (so My Collection opens on
// the Display wall), and a friend who owns a few, for the Friends page ("What your circle loves").
// LOCAL server with a scratch users DB only (DATABASE_URL=sqlite:////tmp/...):
//   node video/scripts/capture_velixir.cjs [--base http://localhost:8765]
const path = require('node:path')
const fs = require('node:fs')
const { chromium } = require('playwright')
const OUT = path.resolve(__dirname, '..', 'public', 'screens')
const BASE = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:8765'
fs.mkdirSync(OUT, { recursive: true })

const VELIXIR = [127589, 127600, 127592, 127606, 127608, 127604, 127601, 127598, 127596, 127593, 127605, 127609, 127599, 127607, 127603, 127595, 127597, 127590, 127591, 127594, 127602, 139663, 139664, 139665]
const FRIEND = [127606, 127589, 127598, 127600, 127592, 127604, 127601, 127607]

async function account(ctx, user, first, last, owned) {
  const p = await ctx.newPage()
  await p.goto(BASE + '/'); await p.waitForLoadState('networkidle')
  await p.evaluate(async ({ user, first, last, owned }) => {
    const h = { 'Content-Type': 'application/json', 'X-Requested-With': 'scent-atlas' }
    let s = await fetch('/api/auth/signup', { method: 'POST', headers: h, body: JSON.stringify({ username: user, email: `${user}@example.com`, password: 'Demo-account-2026!', first_name: first, last_name: last }) })
    if (s.status === 409) await fetch('/api/auth/login', { method: 'POST', headers: h, body: JSON.stringify({ identifier: user, password: 'Demo-account-2026!' }) })
    let i = 1
    for (const id of owned) await fetch('/api/me/collection', { method: 'POST', headers: h, body: JSON.stringify({ perfume_id: id, rank: i++ }) })
  }, { user, first, last, owned })
  return p
}

;(async () => {
  const b = await chromium.launch()
  const opts = { viewport: { width: 430, height: 932 }, deviceScaleFactor: 2.5, colorScheme: 'light' }
  const friendCtx = await b.newContext(opts)
  const fp = await account(friendCtx, 'maya', 'Maya', 'Putri', FRIEND)
  const ctx = await b.newContext(opts)
  const p = await account(ctx, 'atlasdemo', 'Adam', 'Rahman', VELIXIR)
  // become friends: request from me, accept from Maya
  await p.evaluate(() => fetch('/api/friends/maya', { method: 'POST', headers: { 'X-Requested-With': 'scent-atlas', 'Content-Type': 'application/json' }, body: '{}' }))
  await fp.evaluate(() => fetch('/api/friends/atlasdemo', { method: 'POST', headers: { 'X-Requested-With': 'scent-atlas', 'Content-Type': 'application/json' }, body: '{}' }))
  const shoot = async (hash, name, click) => {
    await p.goto(BASE + '/#' + hash); await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(3000)
    if (click) { await p.getByText(click, { exact: true }).first().click(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(6000) }
    const H = await p.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < H; y += 500) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(300) }
    await p.waitForLoadState('networkidle'); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(1500)
    await p.screenshot({ path: `${OUT}/${name}.jpg`, fullPage: true, type: 'jpeg', quality: 90 })
    const marks = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('h1,h2,h3')].map((e) => [e.textContent.trim().slice(0, 40), Math.round(e.getBoundingClientRect().top + scrollY)])))
    console.log(name, H, JSON.stringify(marks))
  }
  await shoot('/collection', 'vx-wall')
  await shoot('/friends', 'vx-friends')
  await shoot('/u/maya', 'vx-maya', 'Display wall')
  await b.close()
})()
