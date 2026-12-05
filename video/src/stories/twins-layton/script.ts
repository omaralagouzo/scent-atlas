// The most-copied series: Parfums de Marly Layton (Aventus format; owner pick 2026-12-05). Sources (never on screen):
// - Catalogue (story_twins): 18 twins from 16 houses in 3 countries, first 2019, 4 in 2022 and 4 in 2023; the best-known
//   twin Al Haramain Détour Noir (2021, 5,247 ratings); Layton 19,086 ratings = the 8th most-rated unisex perfume.
// - Launched 2016, perfumer Hamid Merati-Kashani (Parfumo; catalogue). Official notes: apple, bergamot, cardamom /
//   lavender, violet, geranium / patchouli, vanilla, guaiac wood, praline (us.parfums-de-marly.com/products/layton:
//   "the freshness of apple with calming lavender").
// - "Inspired by the spirit that would later define the French dandies, Layton embodies 18th-century gentlemen of taste"
//   (the brand's "Beyond Layton" film, product page). PDM founded 2009 by Julien Sprecher (CEO interview, Luxus Plus 2021).
// - The name's origin is not confirmed by the brand: not said.

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Eighteen perfumes... all trying to smell like this one bottle.',
  reveal: "[excited, fast-paced] It's Parfums de Marly Layton. Eighteen twins, from sixteen houses, in three countries.",
  origin: '[curious, fast-paced] It launched in twenty sixteen, by Hamid Merati-Kashani. Crisp apple, then lavender.',
  dandy: '[intrigued, fast-paced] The house says it was inspired by eighteenth-century gentlemen of taste, the spirit that later defined the French dandy.',
  rank: '[excited, fast-paced] Not bad for a house born in two thousand and nine. Today, Layton is the eighth most-rated unisex perfume in our catalogue.',
  yearly: "[intrigued, fast-paced] The best-known twin, Al Haramain's Détour Noir, came in twenty twenty-one. Then four more in twenty twenty-two, and four in twenty twenty-three.",
  app: '[warm, fast-paced] Open Layton in Scent Atlas, and see all eighteen, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
