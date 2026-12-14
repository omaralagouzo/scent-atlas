// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Rhapsody
// (2021, Les Extraits, Jacques Cavallier Belletrud). Research: rhapsody.json. Sources (never on screen):
// - Cavallier Belletrud (A&E): "It's the heart of chypre, the first sophisticated olfactive form in modern perfumery";
//   the wood frames "have become carbon frames to give transparency to what was more massive"; yerba mate lends "that
//   fresh, transparent tonality".
// - LV key notes: jasmine from Grasse, patchouli, ylang ylang, mate.
// - Chypre = the French name of Cyprus; the family is named after François Coty's 1917 Chypre (bergamot, oakmoss,
//   labdanum). No mythology is mentioned (playbook rule 2).
// - Photo: Wikimedia Commons, "Sea caves Cape Greco 1.jpg", CC BY-SA 4.0 (credit in the caption notes).
// - Twin (maker page): Dua Serenade (the only named spray-house twin).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Rhapsody. It belongs to a perfume family named after an island. Which island? And why?',
  chypre: '[curious, fast-paced] Louis Vuitton calls it a chypre. Its perfumer says that is the first sophisticated form in modern perfume.',
  carbon: '[intrigued, fast-paced] He rebuilt it for today: the old wooden frame became carbon, to make it transparent.',
  mate: '[warm, fast-paced] At its heart, jasmine from Grasse, and yerba mate, a tea leaf from South America, for a fresh, green light.',
  notes: '[warm, fast-paced] Rose and ylang ylang on top, jasmine and mate at the heart, and patchouli and oakmoss at the base.',
  twins: '[curious, fast-paced] Only one house has copied it: Dua.',
  payoff: '[intrigued, fast-paced] The island is Cyprus: chypre is its French name. In nineteen seventeen, François Coty named a perfume of bergamot and oakmoss after it. And a whole family was born.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite chypre perfume.',
}
