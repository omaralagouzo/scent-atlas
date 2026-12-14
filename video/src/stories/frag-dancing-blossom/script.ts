// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Dancing Blossom
// (2021, Les Extraits, Jacques Cavallier Belletrud). Research: dancing-blossom.json. Sources (never on screen):
// - The 2021 Les Extraits: five new extraits at once (Stellar Times, Cosmic Cloud, Dancing Blossom, Rhapsody, Symphony),
//   each concentrated at 30 percent (press, 2021).
// - LV key notes: May rose from Grasse, sambac jasmine (China), tuberose (India), osmanthus (China); LV: osmanthus
//   "complements the bouquet with its fruity apricot inflection" (LV CA/DE pages, snippets; NST), said as LV's words.
// - Cavallier Belletrud: "The rose is the most multi-faceted flower, it has a lemony freshness, tea notes, spices."
// - Rose de mai in Grasse is picked only in May, by hand, early in the morning.
// - Twin (maker page): Dua A Rose Dance (the only named spray-house twin).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Dancing Blossom. Four flowers. And one of them smells like a fruit. Which one?',
  five: '[curious, fast-paced] Louis Vuitton made five extraits at once, each one thirty percent perfume. This is the flower.',
  countries: '[warm, fast-paced] Four flowers, from three countries: rose from Grasse, jasmine from China, tuberose from India, and one more.',
  rose: '[intrigued, fast-paced] The rose is picked only in May, by hand, early in the morning. He calls it the most multi-faceted flower: lemon, tea, and spice.',
  notes: '[warm, fast-paced] Osmanthus on top, jasmine and tuberose at the heart, and May rose at the base.',
  twins: '[curious, fast-paced] Only one house has copied it: Dua.',
  payoff: '[intrigued, fast-paced] The fruit is the osmanthus: tiny golden flowers from China. Louis Vuitton says they give the bouquet a note of apricot.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite rose perfume.',
}
