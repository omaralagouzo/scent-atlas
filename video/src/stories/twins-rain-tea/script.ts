// The most-copied series: Louis Vuitton Rain Tea (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (rain-tea.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 16
//   confirmed twins from 16 houses; known countries USA 7, Australia 2, Indonesia, UAE, Spain, UK, Israel (Banadir and
//   FragBar not settled, so "at least seven"). Velixir's twin carries a myth name: "Velixir's version", its plaque
//   blurred (playbook rule 2). Not counted: Scentual Obsessions Rain Infusion, Orientica Monsoon Petal (likely); Dossier
//   Woody Tea (rejected).
// - China only from October 2025, the "Journey to China" trio at LV Maison Chengdu; Chinese name 茶瀑, "tea waterfall";
//   a tribute to the Chinese tea ceremony (LV / press). Jacques Cavallier Belletrud with his daughter Camille.
// - Lemongrass, magnolia and a CO2-extracted Grasse rose, drying into a tea accord with hay and honey (LV copy).
// - August 2026, worldwide as TEA STORM: same formula, same bottle, new label (LV / Scent Nick; Fragrantica has two
//   pages).
// - Podium (research top 3): #1 Velixir's version ("made me richer… by saving me a trip to China", 67.8K views; a 1.2M
//   brand clip), #2 Volare Rain Treasure (~$33, copies the pale green bottle and pink cap), #3 Bujairami Tea Splash.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Sixteen perfumes, all trying to smell like this one jade green bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Rain Tea. Sixteen twins, from sixteen houses, in at least seven countries.",
  name: "[curious, fast-paced] In Chinese, its name means tea waterfall. It's Louis Vuitton's tribute to the tea ceremony.",
  origin: '[intrigued, fast-paced] Jacques Cavallier and his daughter built it on lemongrass, magnolia and rose, drying down to tea and honey.',
  storm: '[intrigued, fast-paced] Then it went worldwide, under a new name: Tea Storm. Same juice, same bottle, new label.',
  favs: "[excited, fast-paced] Number three: Bujairami's Tea Splash. Number two: Volare's Rain Treasure, which even copies the pink cap. And number one, the one a reviewer said saved him a trip to China: Velixir's own version.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
