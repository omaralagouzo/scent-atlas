// Measures the caption glyphs (Lines' big words: Geist 800, caps, -0.05em tracking, tabular figures) in Chromium and
// writes their advance widths per 1px of font size -> src/data/caps-widths.json. `Lines` uses the table to shrink any
// big phrase that would not fit the caption width (owner, 2026-12-01: text must never run off screen).
//   node scripts/measure_caps.cjs
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')
const chars = [...new Set(("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,;:!?'’‘\"“”…-–—()[]/&%€$£°+#·×÷=@*_ÉÈÊÀÁÂÄÇÑÖÜÓÍÚØÅ").split(''))]
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage()
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Geist:wght@800&display=block" rel="stylesheet"></head><body></body></html>`)
  await p.evaluate(() => document.fonts.load('800 100px Geist'))
  await p.waitForTimeout(1500)
  const out = await p.evaluate((chars) => {
    const S = 1000
    const style = `position:absolute;white-space:pre;font-family:Geist;font-weight:800;font-size:${S}px;letter-spacing:-0.05em;text-transform:uppercase;font-variant-numeric:tabular-nums`
    const w = {}
    for (const c of chars) {
      const el = document.createElement('span'); el.setAttribute('style', style); el.textContent = c + c + c + c + c
      document.body.appendChild(el); w[c] = el.getBoundingClientRect().width / 5 / S; el.remove()
    }
    // sanity: a real phrase measured whole vs the sum of its glyphs (kerning)
    const t = 'MOST-RATED MEN’S PERFUME'
    const el = document.createElement('span'); el.setAttribute('style', style); el.textContent = t; document.body.appendChild(el)
    const whole = el.getBoundingClientRect().width / S
    const sum = [...t].reduce((a, c) => a + (w[c] ?? 0.6), 0)
    return { widths: w, check: { text: t, whole, sum }, loaded: document.fonts.check('800 100px Geist') }
  }, chars)
  if (!out.loaded) throw new Error('Geist did not load')
  fs.writeFileSync(path.resolve(__dirname, '..', 'src/data/caps-widths.json'), JSON.stringify(out.widths, null, 0) + '\n')
  console.log('glyphs', Object.keys(out.widths).length, 'check', JSON.stringify(out.check))
  await b.close()
})()
