// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Orage (2018,
// Jacques Cavallier Belletrud), one of LV's first five men's perfumes. Research: orage.json. Sources (never on screen):
// - Tatler: Orage, "the storm fragrance". LV's own text (Scent Advice, LV page snippets): "the paradox of mankind's
//   fragility and the raw force of the elements"; the patchouli is "as luminous as lightning".
// - No rain, water or ozonic note in LV's notes or Fragrantica's pyramid.
// - Elle Belgium (2018): only about ten raw materials ("une dizaine de matières premières d'un luxe fou"); a fractionated
//   patchouli heart keeping only the taste of the leaves.
// - Flaunt (launch notes): patchouli 20% (said as "the launch notes list it at twenty percent").
// - Twins: Fragrance World Jacques Yves Tempête, Dua The Taste of Orange, Alexandria Into The Woods (two shown).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Orage. In French, it means storm. But there's no rain note in it. No water at all. So where's the storm hiding?",
  short: '[curious, fast-paced] It\'s a short formula. Launch press says only about ten raw materials, all of them luxurious.',
  leaf: '[intrigued, fast-paced] One of them is patchouli, but only part of it. The perfumer kept just the fresh taste of the leaves.',
  iris: '[warm, fast-paced] Then he set it against a fragile, elegant iris. Louis Vuitton calls it human fragility, against the raw force of nature.',
  notes: '[warm, fast-paced] Bergamot on top, iris at the heart, and patchouli and vetiver underneath.',
  twins: '[curious, fast-paced] Three houses have copied it, among them Dua and Alexandria.',
  payoff: "[intrigued, fast-paced] So where's the storm? It's the patchouli. The launch notes list it at twenty percent, and Louis Vuitton calls it as luminous as lightning.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the perfume that smells like a storm to you.',
}
