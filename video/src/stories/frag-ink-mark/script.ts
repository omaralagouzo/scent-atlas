// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Ink Mark
// (2025, Journey to China, Jacques and Camille Cavallier Belletrud). Research: ink-mark.json. Sources (never on screen):
// - LV: Chinese ink, 'born of a wood slowly reduced to soot', inspired this woody fragrance; in Shanghai he was struck by
//   'ephemeral calligraphy, a pavement art comprised of poems traced out in water' (LV page; NST).
// - Water calligraphy (dishu): poems written on park paving with a brush and plain water; they fade as it dries (NZ
//   China Society; Vermeeren). Photos: NZ China Society (credit in the caption notes).
// - Ink sticks: soot and animal glue; makers added musk and herb extracts to the stick (museum/ink histories).
// - Composed with his daughter, perfumer Camille Cavallier Belletrud (LV, Journey to China trio).
// - Launched in China, October 2025; Alexandria Inkredible (11 Dec 2025) and Dua Marked by Ink (30 Dec 2025) say
//   'inspired by Ink Mark' before it sold outside China. Twins: Dua, Alexandria, Mod INKognito, Volare Manifest Ink,
//   and Velixir's version (its name is a deity name: said as "Velixir's version", never shown; playbook rule 2).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Ink Mark. Louis Vuitton made a perfume out of writing that disappears. So what kind of writing vanishes on its own?',
  soot: '[curious, fast-paced] Real Chinese ink is solid: wood burned to soot, mixed with glue, and pressed into sticks. Louis Vuitton says that soot inspired this woody perfume.',
  scented: '[intrigued, fast-paced] And ink already had a perfume: old ink makers mixed musk and herbs into their sticks.',
  daughter: '[warm, fast-paced] He made it with his daughter, the perfumer Camille Cavallier Belletrud.',
  notes: '[warm, fast-paced] Incense on top, sandalwood at the heart, and amber at the base.',
  twins: "[curious, fast-paced] Five houses copied it before it even left China: Dua, Alexandria, Mod, Volare, and Velixir's version.",
  payoff: '[intrigued, fast-paced] Water. In Shanghai, people write poems on the pavement with a brush dipped in plain water, and they vanish as it dries. He made the ink mark that stays.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the strangest thing you'd want a perfume to smell like.",
}
