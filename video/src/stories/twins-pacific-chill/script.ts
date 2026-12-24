// The most-copied series: Louis Vuitton Pacific Chill (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (pacific-chill.json, deep pass 2026-12-13; twins.json via twins_curate.py, confirmed only): 22 confirmed
//   twins, 21 houses (Bujairami twice), UAE 14, USA 5, Australia 2, UK 1. New in the deep pass: Azzurra Emerald Wade
//   (noseyourscent's side-by-side: "the most accurate Pacific Chill clone"). Not counted: 21 "likely"s, Lorinna's numbered
//   "Pacific Chill 131" (a name-copy). Velixir has no Pacific Chill twin.
// - Born from a juice: Jacques Cavallier Belletrud and the artist Alex Israel at breakfast at the Beverly Hills Hotel, a detox
//   juice he then drank for days and decided to make into a "detox Cologne" (Cultured; LA Magazine); "the fragrance equivalent
//   of an Erewhon smoothie" (his words, W Magazine / NST).
// - 2023 (17 May, $300 / 100 ml); notes: citron, orange, mint, blackcurrant, coriander / apricot, basil, carrot seeds, May rose /
//   dates, fig, ambrette (Fragrantica; LV press). The carrot is a carrot-seed essence developed in Grasse (LV).
// - The blue-to-green bottle and box: Alex Israel's painting of the view from Paseo Miramar, his favourite hike: "the green of
//   the hillsides and the blue of the sea and sky" (LV / press).
// - Podium (research top 3): #1 Maison Alhambra Jean Lowe Vibe (a 1.3M-view TikTok, #1 on Parfumo's smells-similar list),
//   #2 Afnan Rare Reef (the most-rated twin), #3 Rayhaan Pacific Aura.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty two perfumes, all trying to smell like this one blue-green bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Pacific Chill. Twenty two twins, from twenty one houses, in four countries.",
  juice: "[curious, fast-paced] It was born at breakfast. Its perfumer tasted a detox juice at the Beverly Hills Hotel, drank it for days, and decided to bottle it.",
  origin: '[curious, fast-paced] Jacques Cavallier made it in twenty twenty three: blackcurrant, mint and orange, over carrot seed and basil.',
  smoothie: "[intrigued, fast-paced] His own words? The fragrance equivalent of an Erewhon smoothie.",
  painting: "[curious, fast-paced] And that blue-to-green glass? It comes from Alex Israel's painting of his favourite hike, where the green hills meet the sea.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: Rayhaan's Pacific Aura. Number two: Afnan's Rare Reef. And number one: Maison Alhambra's Jean Lowe Vibe.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
