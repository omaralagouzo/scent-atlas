// The most-copied series: Louis Vuitton Météore (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (meteore.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 13 confirmed
//   twins from 12 houses (Bujairami twice); known countries USA 5, UAE 2, Australia 2, Indonesia 1 (Maison des Parfums,
//   Môd and Jo Milano: not settled, so "at least four countries"). Velixir's twin is Uranus (Velixir's own site; fragrancehub: similar to Météore), named by product name only since 2026-12-24 (owner's Velixir rule; no god mentioned); before that "Velixir's version",
//   its plaque blurred (playbook rule 2). Not counted: 8 likely (numbered impression shops, a hybrid, Azzaro Chrome);
//   rejected: Jean Lowe Vibe (a Pacific Chill twin), Turathi Blue.
// - 28 August 2020, the sixth Louis Vuitton men's perfume after the five of 2018 (LV / press). The name is French for
//   meteor; LV: "a magnetic name that evokes power and light" (snippet).
// - Mandarin with three peppers, black, pink (Réunion) and Sichuan (LV copy); ingredients from Italy, Tunisia, Guatemala
//   and Indonesia; the Java vetiver is specially distilled to remove its smokiest notes (house claim).
// - The twin wave came in 2025-26: Noel Thomas's "basically LV Météore for $45" (Khadlaj Shiyaaka Snow), 1.9M views.
// - Podium (research top 3): #1 Khadlaj Shiyaaka Snow (~4M views across TikToks), #2 Maison des Parfums Mirabilia (513K and
//   404K-view "best Météore dupe" TikToks), #3 Velixir's version (~380K views on reviews).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirteen perfumes, all trying to smell like this one ice blue bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Météore. Thirteen twins, from twelve houses, in at least four countries.",
  name: '[curious, fast-paced] The name is French for meteor. Louis Vuitton calls it a name of power and light.',
  sixth: "[curious, fast-paced] It came out in twenty twenty, as bottle number six of Louis Vuitton's men's line.",
  origin: '[intrigued, fast-paced] Jacques Cavallier built it on mandarin, set against three peppers: black, pink and Sichuan.',
  world: '[curious, fast-paced] Its ingredients come from four continents. And they say even its vetiver is distilled to take the smoke out.',
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] Five years later, TikTok found its twins. So which do people reach for most? Number three: Velixir's Uranus. Number two: Mirabilia, by Maison des Parfums. And number one: Khadlaj's Shiyaaka Snow.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
