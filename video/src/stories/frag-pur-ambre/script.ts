// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Ambre (2024, Jacques Cavallier Belletrud). Research:
// pur-ambre.json. Sources (never on screen):
// - Daman (2 Jul 2024), Cavallier Belletrud verbatim: "Pur Ambre is the ambergris note that I use for all Louis Vuitton
//   fragrances. It's a combination of two materials: ambroxan and the natural ambergris. The latter is a material we
//   collected on the beaches in New Caledonia, India and Scotland." (said as "he says")
// - LV story page (snippet): ambergris, "the stone of the ocean", "washes ashore after a long ocean voyage".
// - Twins (maker pages): Dua Pure Amber, hkPERFUMES Amber Wood +.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Pur Ambre. Louis Vuitton made it with real ambergris. But you can't grow ambergris. It has to be found. So where do they find it?",
  house: '[curious, fast-paced] Its perfumer says this is the ambergris note he uses in all Louis Vuitton perfumes. Here, bottled on its own.',
  ocean: '[intrigued, fast-paced] Louis Vuitton calls ambergris the stone of the ocean. It washes ashore after a long voyage at sea.',
  notes: '[warm, fast-paced] The formula is just two materials: real ambergris, infused. And Ambroxan, its modern echo.',
  twins: '[curious, fast-paced] Only two houses have copied it: Dua, and HK.',
  payoff: '[intrigued, fast-paced] So where do they find it? On beaches. He says they collect it on the shores of New Caledonia, India, and Scotland.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment what you'd layer under it.",
}
