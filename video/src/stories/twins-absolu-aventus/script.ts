// The most-copied series: Creed Absolu Aventus (viewer request, 2026-12-12). Sources (never on screen):
// - Twins = research (twins.json via scripts/twins_curate.py from absolu-aventus.json): 12 confirmed twins named for ABSOLU
//   Aventus (not the 2010 Aventus) by reviewers, retailers or the maker; 9 houses; UAE 10, Spain 1, UK 1. Left out: 9 weak
//   "likely"s, 6 catalogue twins nobody ties to Absolu (Theoreme Matrix, Nardo Oud, Real King Absolu, Supremo Absolu, Royal
//   Noir Absolu, Bossman), and DUA's Absolu twin, whose name is a myth name (playbook rule 2).
// - The original = Absolu Aventus 2023 (catalogue 84112, 3,353 ratings), the cult one most 2024 clones copy; the 2025 permanent
//   version is 106624 (1,892 ratings).
// - Limited: launched 1 Nov 2023 as a time- and quantity-limited edition "expected to sell out by the holidays"; Creed CMO Giles
//   Gordon: "Aventus cut different" (WWD / Creed press). Back in 2024 as a limited "Triple Aged Batch" (snippet); permanent in
//   2025 for Aventus's 15th anniversary, matte-black bottle, 50 / 100 ml (creedfragrances.com).
// - Notes: Calabrian bergamot, grapefruit, ginger; pineapple accord, cardamom, cinnamon; labdanum, Haitian vetiver (Creed).
// - Podium (research top 3): #1 Afnan Supremacy Collector's Edition (~10,100 ratings, TikToks 429k / 500k), #2 Armaf Club de Nuit
//   Precieux 1 (Scento's #1, blind tests), #3 Maison Asrar Vanguard (the 2025 favourite).
// - Twist: Supremacy Collector's Edition has 10,137 ratings in our catalogue vs 3,353 for Absolu Aventus 2023; ~EUR 35 (~$40).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twelve perfumes, all trying to smell like this one black bottle.',
  reveal: "[intrigued, fast-paced] It's Creed's Absolu Aventus. Twelve twins, from nine houses, in three countries.",
  limited: '[curious, fast-paced] In twenty twenty-three, Creed made it as a limited edition, expected to sell out by the holidays. Aventus, cut different.',
  origin: '[curious, fast-paced] It keeps the pineapple and bergamot of Aventus, then adds cardamom and cinnamon, over earthy vetiver.',
  back: '[intrigued, fast-paced] But it came back. And in twenty twenty-five, it became permanent, in a matte black bottle.',
  favs: "[excited, fast-paced] So which twins do people reach for? Number three: Maison Asrar's Vanguard. Number two: Armaf's Club de Nuit Precieux One. And number one: Afnan's Supremacy Collector's Edition.",
  twist: "[curious, fast-paced] But here's the twist. Afnan's Supremacy, about forty dollars, now has more ratings in our catalogue than Absolu Aventus itself.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
