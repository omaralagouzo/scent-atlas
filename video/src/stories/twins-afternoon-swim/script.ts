// The most-copied series: Louis Vuitton Afternoon Swim (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (afternoon-swim.json, deep pass 2026-12-13; twins.json via twins_curate.py, confirmed only): 21 confirmed
//   twins, 20 houses (Bujairami twice), UAE 11, USA 6, Australia 2, Indonesia 1, Saudi Arabia 1. Velixir's twin is said and
//   shown as "Velixir's version" (its product name is a deity's: playbook rule 2; the plaque on the bottle is blurred). Not
//   counted: Lorinna's numbered name-copy, numbered impression shops, Nuancielo "Mare di Luci" (no trace).
// - April 2019, with Sun Song and Cactus Garden: "Les Colognes", LV's first unisex collection (PAPER; The Zoe Report).
// - The notes: a rare Sicilian orange "lush with juice, like an explosion of vitamins", mandarin, bergamot, ginger, ambergris
//   (LV copy via Highsnobiety). Jacques Cavallier Belletrud coined "Cologne Perfumes": "a cologne collection with endless
//   freshness and persistence" (Wallpaper).
// - The box: Alex Israel's painting "New Waves" (Wallpaper). July 2026: a miniature Woody Wagon with six colognes, 219 parts,
//   66 made (for Route 66), $11,700 (LV / press).
// - Podium (research top 3): #1 Maison Alhambra Jean Lowe Azure (thenoelthomas, 1.1M views), #2 Velixir's version
//   (DecodedScents #1, 88%; 80K-view Indonesian side-by-side), #3 Rayhaan Adonis Icarus (two TikToks, ~183K views).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty one perfumes, all trying to smell like this one pool-blue bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Afternoon Swim. Twenty one twins, from twenty houses, in five countries.",
  orange: '[curious, fast-paced] It starts with a rare Sicilian orange. Louis Vuitton calls it an explosion of vitamins.',
  origin: '[curious, fast-paced] Jacques Cavallier made it in twenty nineteen: orange, mandarin and bergamot, over ginger and ambergris.',
  colognes: "[intrigued, fast-paced] And he gave it a new name: a Cologne Perfume. Fresh like a cologne, but made to last.",
  wave: "[curious, fast-paced] Its box is a painting of waves by Alex Israel. And this year, it rode in a tiny surf wagon: only sixty six made, at eleven thousand seven hundred dollars.",
  favs: "[excited, fast-paced] So which twins get closest? Number three: Rayhaan's Adonis Icarus. Number two: Velixir's own version. And number one, with a video past a million views: Maison Alhambra's Jean Lowe Azure.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
