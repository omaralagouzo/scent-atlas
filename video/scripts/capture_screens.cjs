// Full-page phone captures of app pages for the Phone component (video #1's product montage), signed in as a
// local demo account whose collection fills the shelf. Run against a LOCAL server with a scratch users DB only.
//   node video/scripts/capture_screens.cjs [--base http://localhost:8765]
const path = require('node:path')
const fs = require('node:fs')
const { chromium } = require('playwright');
const OUT = path.resolve(__dirname, '..', 'public', 'screens');
const BASE = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:8765';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2.5, colorScheme: 'light' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/'); await p.waitForLoadState('networkidle');
  // a local demo account (scratch users DB) so the collection shelf has bottles on it
  const r = await p.evaluate(async () => {
    const h = { 'Content-Type': 'application/json', 'X-Requested-With': 'scent-atlas' };
    let s = await fetch('/api/auth/signup', { method: 'POST', headers: h, body: JSON.stringify({ username: 'atlasdemo', email: 'demo@example.com', password: 'Demo-account-2026!', first_name: 'Atlas', last_name: 'Demo' }) });
    if (s.status === 409) s = await fetch('/api/auth/login', { method: 'POST', headers: h, body: JSON.stringify({ identifier: 'atlasdemo', password: 'Demo-account-2026!' }) });
    const ids = [75805, 94713, 65414, 34696, 88175, 98689, 101124, 72821, 62615, 9828];
    let i = 1; for (const id of ids) await fetch('/api/me/collection', { method: 'POST', headers: h, body: JSON.stringify({ perfume_id: id, rank: i++ }) });
    return s.status;
  });
  console.log('auth', r);
  const shoot = async (hash, name) => {
    await p.goto(BASE + '/#' + hash); await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(2500);
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += 500) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(250); }
    await p.waitForLoadState('networkidle'); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(1200);
    await p.screenshot({ path: `${OUT}/${name}.jpg`, fullPage: true, type: 'jpeg', quality: 88 });
    const marks = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('h1,h2')].map(e => [e.textContent.trim().slice(0, 40), Math.round(e.getBoundingClientRect().top + scrollY)])));
    console.log(name, H, JSON.stringify(marks));
  };
  await shoot('/perfume/75805', 'app-khamrah');
  await shoot('/perfume/9828', 'app-aventus');
  await shoot('/like/75805', 'app-like');
  await shoot('/collection', 'app-collection');
  await b.close();
})();
