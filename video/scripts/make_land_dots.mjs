// Precomputes the dotted globe: evenly spread points on a sphere (Fibonacci lattice) kept where there is land
// (Natural Earth 1:110m via world-atlas). Writes src/data/land-dots.json as [lat, lon] pairs.
//   node scripts/make_land_dots.mjs [count=16000]
import { readFileSync, writeFileSync } from 'node:fs'
import { geoContains } from 'd3-geo'
import { feature } from 'topojson-client'

const n = Number(process.argv[2] ?? 16000)
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)))
const land = feature(topo, topo.objects.land)
const golden = Math.PI * (3 - Math.sqrt(5))
const out = []
for (let i = 0; i < n; i++) {
  const y = 1 - (i / (n - 1)) * 2
  const lat = (Math.asin(y) * 180) / Math.PI
  const lon = ((((i * golden * 180) / Math.PI) % 360) + 540) % 360 - 180
  if (lat < -60) continue // skip Antarctica's mass
  if (geoContains(land, [lon, lat])) out.push([Math.round(lat * 100) / 100, Math.round(lon * 100) / 100])
}
writeFileSync(new URL('../src/data/land-dots.json', import.meta.url), JSON.stringify(out))
console.log(`${out.length} land dots of ${n}`)
