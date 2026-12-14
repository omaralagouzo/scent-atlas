// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Sur la Route
// (2018, Jacques Cavallier Belletrud), one of LV's first five men's perfumes. Research: sur-la-route.json. Sources
// (never on screen):
// - Livres Hebdo / library records: Kerouac's On the Road is "Sur la route" in France (Gallimard, 1960). LV never says it
//   named the scent after it, so we say "the same title".
// - LV's own text (Scent Advice): "inspired by the wind rushing against the skin at full speed", "as fresh as a splash of
//   water on the cheeks"; "a dash of cédrat".
// - Elle Belgium (2018 press kit): he ordered "a very particular quality of cédrat" (Calabrian citrus); press kit via Ape
//   to Gentleman / Tatler: "a few blades of freshly cut grass".
// - Elle Belgium: Peru balsam is grown in El Salvador but transits through the port of Lima, hence its name; a 19th-century
//   materia medica (San Salvador to Callao, the port of Lima) agrees.
// - Twins (maker pages): Bujairami Boundless, Dua A Citrus Route, HK Perfumes Open Space.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Sur la Route. Its warmest ingredient is Peru balsam. Except it doesn't come from Peru. So why the name?",
  road: "[curious, fast-paced] Sur la Route means On the Road. It's the same title Jack Kerouac's novel carries in France.",
  wind: "[intrigued, fast-paced] Louis Vuitton says it's inspired by the wind rushing against your skin, at full speed. As fresh as a splash of water on the cheeks.",
  citron: '[warm, fast-paced] It opens on Calabrian citron, a very particular quality he ordered, with a few blades of freshly cut grass.',
  notes: '[warm, fast-paced] Citron and bergamot on top, cut grass at the heart, and Peru balsam underneath.',
  twins: '[curious, fast-paced] Three houses have copied it: Bujairami, Dua, and HK Perfumes.',
  payoff: '[intrigued, fast-paced] So why Peru? The balsam grows in El Salvador. It took the name because it shipped through the port of Lima. Even the ingredient got its name on the road.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the one perfume you'd take on a road trip.",
}
