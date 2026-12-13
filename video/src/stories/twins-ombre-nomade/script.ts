// The most-copied series: Louis Vuitton Ombre Nomade (viewer request, 2026-12-12). Sources (never on screen):
// - v2 (2026-12-13, owner): + French Avenue Les Extraits Absolus Shadow (2026; Fragrantica 147041, its photo there is this
//   bottle; retailers list raspberry, saffron / rose, oud / geranium, amber woods and "inspired by Ombre Nomade", e.g.
//   arabicparfums.com/en/products/les-extraits-absolus-shadow-french-avenue). Not FA Paris The Shadow (115059, 2024);
//   both lines are French Avenue, so 8 twins from 7 houses. Owner's podium: the new Shadow closest, then Jean Lowe Noir
//   and Al Qiam Gold (order between those two kept from the research). A podium of closeness, not of ratings.
// - Twins = research (ombre-nomade.json; twins.json mapped to catalogue ids by hand): 7 confirmed twins (Maison Alhambra Jean Lowe
//   Noir, formerly Jean Lowe Ombre, counted once; Lattafa Al Qiam Gold; FA Paris The Shadow; Zimaya Night Shadow; Alt. Nomadic
//   Shadow; Dua Leather for the Ages; Oakcha Dune Dance); 7 houses; UAE 4, USA 3. Our catalogue lists none (no dupe links), so
//   every twin is from research. Left out: 7 "likely"s (one weak source each), Al Haramain Oudh 36 Nuit (older than Ombre Nomade).
// - Louis Vuitton's first oud, 2018, by Jacques Cavallier Belletrud; months hunting for the oud, found on a family-run oud
//   plantation in Bangladesh, sourced exclusively for LV (LV / press). Notes: raspberry, saffron; oud, rose, geranium, incense;
//   benzoin, birch, amberwood. "It crosses five showers, I can tell you" (Cavallier, interview).
// - Podium (research top 3): #1 Maison Alhambra Jean Lowe Noir (~$35, TikToks to 370K, 698 catalogue ratings), #2 Lattafa Al Qiam
//   Gold (~$35, "best overall"), #3 FA Paris The Shadow (creators call it closer). Ombre Nomade: $455 / 100 ml (LV US).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Eight perfumes, all trying to smell like this one dark bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Ombre Nomade. Eight twins, from seven houses, in two countries.",
  oud: "[curious, fast-paced] It was Louis Vuitton's first oud. The team spent months hunting for it, and found it on a family-run plantation in Bangladesh.",
  origin: '[curious, fast-paced] Jacques Cavallier made it in twenty eighteen: raspberry and saffron, over oud, rose and incense.',
  showers: '[intrigued, fast-paced] And his own boast about how long it lasts? It crosses five showers, I can tell you.',
  favs: "[excited, fast-paced] So which twins get closest? Number three: Lattafa's Al Qiam Gold. Number two: Maison Alhambra's Jean Lowe Noir. And number one, brand new this year: French Avenue's Shadow.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
