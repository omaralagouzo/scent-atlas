// The most-copied series: Parfums de Marly Layton (v2, owner's top 3, 2026-12-16). Sources (never on screen):
// - v2 (2026-12-16, owner): twins = research layton-v2.json, confirmed + likely, Layton (2016) only (Layton Exclusif twins not counted): 37 twins from 34 houses in 10 known countries; 13 with no photo counted, not shown. v1 said 18 catalogue twins from 16 houses.
// - Launched 2016, perfumer Hamid Merati-Kashani (Parfumo; catalogue); apple, then lavender (us.parfums-de-marly.com/products/layton).
// - 'Inspired by the spirit that would later define the French dandies, Layton embodies 18th-century gentlemen of taste' (the brand's 'Beyond Layton' film, product page). PDM founded 2009 by Julien Sprecher.
// - 19,086 ratings: the 8th most-rated unisex perfume in our catalogue (story_twins, 2026-12-05).
// - Countdown = the owner's top 3, closest to the original: Assaf King Enable (catalogue 'King | Assaf'), Orientica Royal Bleu, Khadlaj Azure Velvet.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Thirty seven perfumes, all trying to smell like this one apple and lavender bottle.",
  reveal: "[intrigued, fast-paced] It's Layton, by Parfums de Marly. Thirty seven twins, from thirty four houses.",
  dandy: "[curious, fast-paced] The house says it was inspired by eighteenth-century gentlemen of taste, the spirit that later defined the French dandy.",
  origin: "[warm, fast-paced] It launched in twenty sixteen, by Hamid Merati-Kashani: crisp apple, then lavender.",
  rank: "[intrigued, fast-paced] Not bad for a house born in two thousand and nine: Layton is now the eighth most rated unisex perfume in our catalogue.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: Khadlaj's Azure Velvet. Number two: Orientica's Royal Blue. And number one: Assaf's King Enable.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
