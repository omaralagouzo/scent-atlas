// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Santal (2024, Jacques Cavallier Belletrud). Research:
// pur-santal.json. Sources (never on screen):
// - Daman (2 Jul 2024), Cavallier Belletrud verbatim: "I use natural sandalwood oil from Sri Lanka… that's exactly the
//   sandalwood that I use for Louis Vuitton perfumes" (his claim; which perfumes is not said); his favourite way to
//   wear it: Pur Ambre first, then a few sprays of Pur Santal.
// - LV copy: its creamy, velvety scent "can evoke that of the skin itself"; two airy, musky floral notes with
//   "exceptional diffusion", at "maximum concentration". Luxuri: "sustainable crops in Sri Lanka".
// - Twin (maker page): Dua Pure Santal.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Pur Santal. One wood, almost alone. And its perfumer says it's the same sandalwood he hides in Louis Vuitton's other perfumes. So where does it grow?",
  skin: '[curious, fast-paced] Louis Vuitton says its creamy, velvety sandalwood can smell like skin itself.',
  trick: '[warm, fast-paced] And his favourite way to wear it: Pur Ambre first. Then a few sprays of Pur Santal on top.',
  notes: '[warm, fast-paced] Around the wood, just two airy, musky florals, at maximum concentration.',
  twins: '[curious, fast-paced] So far, only one house has copied it: Dua.',
  payoff: '[intrigued, fast-paced] So where does it grow? Sri Lanka. Natural Sri Lankan sandalwood oil, the very one, he says, he uses across Louis Vuitton.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite sandalwood perfume.',
}
