// The most-copied series: Louis Vuitton L'Immensité (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (limmensite.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 15 confirmed,
//   14 shown (Fake Fragrances At The End has no photo) from 13 houses (Bujairami twice); USA 6, UAE 5, Australia 2 (Parfums
//   Vintage: country not verified, so "at least three countries"). Not counted: CA Perfume L'Immerse (numbered copy), 3
//   likely; rejected: Velixir (nobody ties it to L'Immensité), Jean Lowe Fraiche, Lattafa Ta'weel, Wadi Al Khaleej Khumar.
// - One of the five scents of Louis Vuitton's first men's collection, on sale 31 May 2018; the name = the vastness, from
//   "a limitless horizon that stretches to the sky"; "a crackling whisper of ginger brightened by the bitterness of
//   grapefruit and softened by an addictive and sensual amber note" (LV).
// - "An overdose of the synthetic molecule Ambroxan", the line's Sauvage-like sport scent (Wallpaper).
// - 2023: one of three LV perfumes (with Spell On You and Attrape-Rêves) dressed by Yayoi Kusama (Hypebeast; The Dieline;
//   Trend Hunter: its own black, white and grey dots; a pumpkin version followed in March).
// - Podium (research top 3): #1 Maison Alhambra Jean Lowe Immortal (~860K views across 7 TikToks, the biggest 478K;
//   3,438 ratings), #2 Bujairami Next Level ("Inspired by LV L'Immensite"; 81.7K and 33.3K TikToks), #3 ALT. Immense.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Fourteen perfumes, all trying to smell like this one bottle of ginger.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's L'Immensité. Fourteen twins, from thirteen houses, in at least three countries.",
  vast: "[curious, fast-paced] It came out in Louis Vuitton's first ever men's collection, in twenty eighteen. The name means the vastness: a horizon that never ends.",
  origin: '[curious, fast-paced] Jacques Cavallier built it on three notes: ginger, grapefruit and amber.',
  ambroxan: '[intrigued, fast-paced] And under them, an overdose of one molecule: Ambroxan. The same one behind Sauvage.',
  kusama: "[curious, fast-paced] In twenty twenty three, it was one of just three Louis Vuitton perfumes covered in Yayoi Kusama's dots.",
  // v5 (owner, 2026-12-24): closest to the original, in the owner's order (1 Next Level, 2 Jean Lowe Immortal, 3 Immense).
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: ALT's Immense. Number two: Maison Alhambra's Jean Lowe Immortal. And number one: Bujairami's Next Level.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
