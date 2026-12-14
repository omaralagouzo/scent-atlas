// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Mille Feux
// (2016, Jacques Cavallier Belletrud). Research: mille-feux.json. Sources (never on screen):
// - Buro 24/7 Malaysia (2017, Cavallier): "On a visit to the Louis Vuitton leather ateliers, I watched a craftsman make a
//   Capucines bag in a beautiful red colour… I wasn't sure about red flowers, so I thought of using fruit instead, like
//   raspberry." Also: "a different conception of leather, using the same leather infusion as in Dans La Peau".
// - LV: "An incandescent fusion of raspberry and leather creates an ode to light… A golden ray, a starlit sky… Fireworks";
//   Mille Feux = "a thousand lights" (Cavallier's own translation).
// - LV: osmanthus from China, extracted right after picking; "a white flower with an animal and apricot scent".
// - Twins (maker pages): Bujairami Fashionista, HK Perfumes Phenomenal.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Mille Feux. A Louis Vuitton leather perfume, with a raspberry on top. So why is there fruit in a leather perfume?',
  lights: '[curious, fast-paced] Mille Feux means a thousand lights. Louis Vuitton calls it an ode to light: a golden ray, a starlit sky, fireworks.',
  leather: "[intrigued, fast-paced] And the leather is real: the same leather infusion as Dans la Peau, made from the house's own leather.",
  osmanthus: '[warm, fast-paced] The flower is osmanthus from China, extracted right after picking. Louis Vuitton says it smells of apricot.',
  notes: '[warm, fast-paced] Raspberry on top, osmanthus, iris and saffron at the heart, and leather at the base.',
  twins: '[curious, fast-paced] Two houses have copied it: Bujairami, and HK Perfumes.',
  payoff: '[intrigued, fast-paced] The answer is a handbag. He watched a craftsman make a red Capucines bag. Not sure about red flowers, he reached for a red fruit: raspberry.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the colour you'd turn into a perfume.",
}
