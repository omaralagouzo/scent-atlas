// The most-copied series: Parfums de Marly Sedley (viewer request, 2026-12-12). Sources (never on screen):
// - Twins = research (twins.json via scripts/twins_curate.py from sedley.json): 9 confirmed twins (Lattafa Maahir Legacy, Armaf
//   Valer, Fragrance World Posh Sirius, Dua Leedys, Fragrance World's own "Sedley", Mijou Scent 8, Bujairami Ignite, Fragrenza
//   Sedrano, Lunar & Co. Sedlair); 8 houses; countries known for 7 (UAE 5, USA 1, Germany 1), so "at least three". Left out:
//   Rasasi Kun Mukhtalifan and Blue for Men ("likely" only; Blue for Men is older than Sedley).
// - v3 twins (research session, 2026-12-24; claims from shops, the houses or reviewers): 24 confirmed from 22 houses. Added
//   Alexandria Blue Stallion, Bujairami Loco, La Ree Meadow Creek, Barrett Stallion, Yom & Layl Sahil, Maison Appalachia
//   Mendota, hkPerfumes Mojito, Monac Attar Sidley, MAKNZ Sedly, The Dupe Spot #384, Lucianno Dominion Titan, Brian Peterson
//   CXLVI, Velore Tormenta, Al Maham Leedy's, Scentedelic Enlightened Mist. Countries known: UAE, USA, Germany, Australia,
//   Brazil ("at least five"). Counted, not shown: five without a clean bottle photo (Meadow Creek, Sidley, Sedly, CXLVI,
//   Tormenta) and Scentedelic (a Buddha figure on its label: rule 2). Left out: HSA's Sedley oil (a bulk oil, not a
//   perfume) and Khadlaj Onyx Silver (a Castley twin).
// - Launch: June 2019, Nordstrom exclusive; concept "Hot and cold. Two points of attraction in a transparent bottle": citrus
//   lightness against the strength of mint (nstperfume.com, parfums-de-marly.com). Two Firmenich perfumers (Olivier Cresp,
//   Hamid Merati-Kashani). Notes now: bergamot, spearmint, orange; geranium, lavandin, pine; sandalwood, Ambrox, white musk.
// - "Sprite / 7-Up in a bottle": the top Parfumo review title; clone reviewers judge copies on "the fizzy sprite feel" (Parfumo,
//   YouTube).
// - Podium (research top 3): #1 Lattafa Maahir Legacy (~$30, the default Sedley clone, 4,245 catalogue ratings), #2 Armaf Valer
//   (2025, "the best PDM Sedley dupe on the market"), #3 Fragrance World Posh Sirius (2025, ~$30). Sedley: $285 / 75 ml (US site).
// Notes (Parfums de Marly's own page): top bergamot, spearmint, orange; heart geranium, lavandin, pine; base sandalwood,
// ambrox, white musks.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty-four perfumes, all trying to smell like this one blue bottle.',
  reveal: "[intrigued, fast-paced] It's Parfums de Marly's Sedley. Twenty-four twins, from twenty-two houses, in at least five countries.",
  hotcold: '[curious, fast-paced] In twenty nineteen, Parfums de Marly wanted hot and cold, in one see-through bottle. Warm citrus against cool spearmint.',
  origin: '[curious, fast-paced] Two perfumers built it: bergamot and spearmint on top, geranium and lavandin at the heart, and sandalwood and ambrox at the base.',
  sprite: '[intrigued, fast-paced] Fans gave it a nickname: Sprite in a bottle. So every twin gets judged on one thing: does it get the fizz?',
  // v3 (owner, 2026-12-24): closest to the original, the owner's order: 1 Armaf Valer, 2 Bujairami Loco ("the bujairami"; Ignite
  // is the other Bujairami Sedley twin, swap in index.tsx B2), 3 Fragrance World's own "Sedley".
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: the Fragrance World twin called Sedley. Number two: Bujairami's Loco. And number one: Armaf's Valer.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
