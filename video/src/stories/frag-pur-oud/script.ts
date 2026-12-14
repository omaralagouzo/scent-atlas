// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Pur Oud (2021, Jacques Cavallier Belletrud). Research:
// pur-oud.json. Sources (never on screen):
// - Wallpaper* (2021): "Three ingredients, that's all"; almost entirely natural oud essence with a touch of two musks;
//   oud at 10% of the formula, a dose LV calls "immoderate"; 2,000 bottles at EUR 1,200 at launch (on sale again now,
//   so said as "at launch"); "I wanted to offer enthusiasts the chance to smell true oud… letting it express itself on
//   its own."
// - WWD (20 Nov 2026): LV is "the world's leading buyer of oud for perfumery" (his claim, said as "he says"). The same
//   Bangladesh oud as Myriad is likely but not stated, so the supplier story stays with Myriad.
// - Twins (maker pages): Dua Pure Oudh, Alexandria Oud Purity, Aromara Pure Agar, hkPERFUMES Life.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Pur Oud. Most perfumes have dozens of ingredients. This Louis Vuitton has just three. So what are they, and why so few?',
  dose: '[curious, fast-paced] Oud makes up ten percent of the formula. A dose Louis Vuitton itself calls immoderate.',
  launch: '[intrigued, fast-paced] At launch, there were only two thousand bottles, at twelve hundred euros each.',
  buyer: "[curious, fast-paced] It started a whole collection. And its perfumer says Louis Vuitton is now the world's biggest buyer of oud for perfume.",
  notes: "[warm, fast-paced] Ingredient one is the one you'd guess. It's pure oud.",
  twins: '[curious, fast-paced] Four houses have copied it: Dua, Alexandria, Aromara, and HK.',
  payoff: '[intrigued, fast-paced] And the other two? Just two soft musks. Why so few? He wanted people to smell true oud, and let it speak on its own.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the first oud perfume you ever tried.',
}
