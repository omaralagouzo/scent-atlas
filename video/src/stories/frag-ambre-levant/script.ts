// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Ambre Levant
// (2026, Jacques Cavallier Belletrud). Research: ambre-levant.json. Sources (never on screen):
// - Harper's Bazaar Arabia: "It began with light… that precise moment when the sun descends and everything becomes
//   amber"; "It took me three years to find the right quality ambergris."
// - Grazia US / The Zoe Report / Salon Privé: amber was one of the first notes he discovered as a child in his father's
//   laboratory; the black glass is tinted amber and glows like golden hour in sunlight.
// - LV product/story pages (snippets): the amber blooms from labdanum, white incense and a "contemporary ambergris"
//   (not said to be from whales). Etymology: ambre gris = grey amber (Wikipedia, dictionary.com).
// - Notes: LV (mandarin, cinnamon, white pepper; saffron, cardamom; amber, oud), tiers per Fragrantica 122775.
// - Twins (maker pages, copied within months): Bujairami Ya Habibi, Dua Golden Hour Amber, ALT. Amber Hour,
//   Yom & Layl Ambre Spark.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Ambre Levant. Louis Vuitton's newest amber. But perfume amber isn't the yellow stone you're picturing. So what is it made of?",
  light: '[curious, fast-paced] It began with light, its perfumer says: the moment the sun goes down, and everything turns amber.',
  father: "[warm, fast-paced] As a boy, amber was one of the first notes he ever smelled, in his father's perfume lab.",
  glass: '[intrigued, fast-paced] Even the bottle joins in. The black glass is tinted amber, so in sunlight, it glows like golden hour.',
  notes: '[warm, fast-paced] Mandarin up top, then cinnamon and saffron, and deep down, amber and oud.',
  twins: '[curious, fast-paced] It only launched this year, and four houses copied it within months: Bujairami, Dua, ALT, and Yom and Layl.',
  payoff: '[intrigued, fast-paced] So, the amber? There are two, and neither is the stone. Labdanum, a sticky resin from the rockrose. And ambergris, which he says took three years to get right.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite golden hour perfume.',
}
