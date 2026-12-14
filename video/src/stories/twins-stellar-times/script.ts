// The most-copied series: Louis Vuitton Stellar Times (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (stellar-times.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 14
//   confirmed, 13 shown (Hamidi's Shams Edition Misk Fleur has no product photo anywhere we could reach); 13 houses; known
//   countries UAE 6, USA 4, Australia 1 (Al Majed Oud and Street Origins not settled), so "at least three countries".
//   Not counted: numbered impression shops and single-source twins.
// - Les Extraits, October 2021: the amber of the five (NST Perfume); three key notes, orange blossom, white amber and Peru
//   balsam, no pyramid (LV copy); $530 / 100 ml at launch (NST Perfume).
// - The name: Louis Vuitton's autumn 2020 high-jewellery collection "Stellar Times" by Francesca Amfitheatrof, about
//   90 pieces built around the universe (Katerina Perez); the perfume came a year later (the link is ours, not LV's).
// - Cavallier Belletrud on the accord: "With the ambergris that floats in the oceans, and classic amber that is very
//   vanilla and resinous" (Scento); FormesDeLuxe reports ambergris in the formula.
// - Ratings (our catalogue): Lattafa Musamam White Intense 2,544 vs Stellar Times 1,481.
// - Podium (research top 3): #1 Orientica Noble (TikTok: "the best dupe found so far"), #2 Lattafa Musamam White
//   Intense (PickMyClone #1, a 663.8K-view TikTok), #3 Al Majed Oud Prestige Ruby (4.65 on Fragrantica; Le Tresor sells
//   a twin of it).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirteen perfumes, all trying to smell like this one amber bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Stellar Times. Thirteen twins, from thirteen houses, in at least three countries.",
  jewels: '[curious, fast-paced] Its name was on jewels first: a Louis Vuitton high jewellery collection about the universe, one year earlier.',
  origin: '[intrigued, fast-paced] Then Jacques Cavallier gave it just three notes: orange blossom, white amber and Peru balsam.',
  ambers: '[curious, fast-paced] Two ambers in one, he says: the ambergris that floats in the oceans, and a classic amber, all vanilla and resin.',
  price: '[intrigued, fast-paced] At launch, one bottle cost five hundred and thirty dollars. So people went looking for twins.',
  favs: "[excited, fast-paced] Number three: Al Majed Oud's Prestige Ruby, so loved it got a twin of its own. Number two: Lattafa's Musamam White Intense, with more ratings than the original. And number one, the one TikTok calls the best dupe so far: Orientica's Noble.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
