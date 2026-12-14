// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Le Jour se
// Lève (2018, Jacques Cavallier Belletrud). Research: le-jour-se-leve.json. Sources (never on screen):
// - Tatler (16 Mar 2018): "Short of capturing the sun's glistening rays in a bottle of perfume… takes the next best
//   ingredient": mandarin, Jasmine Sambac, a blackcurrant accord and gentle musks.
// - Cavallier (A&E / Tatler, Jan 2018): "Mandarin is a marvellous citrus fruit because it's possible to diffuse from it
//   simultaneously the optimism of its flesh, the freshness of the zest and the floral aspect of the tree."
// - The name = 'the day rises'; daybreak "right before a departure"; the eighth women's scent, two years on (press, 2018).
// - Jasmine Sambac from China, "the same variety used for green teas in Asia" (press, 2018).
// - Twins (maker pages): Bujairami The Day Rises, CA Perfume Le Jour S'Eveille.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Le Jour se Lève. Louis Vuitton wanted to bottle a sunrise. But you can't put sunlight in a bottle. So what did he use instead?",
  rises: '[curious, fast-paced] Le Jour se Lève means the day rises. He wanted the first light of morning, right before a departure.',
  eighth: '[intrigued, fast-paced] Louis Vuitton launched seven perfumes at once. Two years later, this was number eight.',
  tea: '[warm, fast-paced] Its jasmine is sambac, from China: the same jasmine that scents green tea across Asia.',
  notes: '[warm, fast-paced] Mandarin and blackcurrant on top, sambac jasmine at the heart, and soft musks at the base.',
  twins: '[curious, fast-paced] Two houses have copied it: Bujairami, and CA Perfume.',
  payoff: '[intrigued, fast-paced] His sunlight is a mandarin. In his words: the optimism of its flesh, the freshness of its zest, and the flower of the tree, all in one fruit.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite perfume for the morning.',
}
