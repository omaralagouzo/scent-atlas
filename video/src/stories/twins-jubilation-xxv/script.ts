// The most-copied series: Amouage Jubilation XXV Man (the Amouage run, 2026-12-14; 6 confirmed twins moved it from the
// Fragrance Story list to Most Copied, the owner's 5+ rule). Sources (never on screen):
// - Twins = research (jubilation-xxv.json; confirmed only): 6 twins, 6 houses, 2 countries. CA Perfume's is named after a
//   church word: shown with that word masked on its label, never said (rule 2).
// - Silver frankincense, once the most prized resin of Oman's Dhofar, with ambergris and myrrh (CaFleurebon; Aramco World).
// - Bertrand Duchaufour, Nov 2007, for Amouage's 25th anniversary; blackberry and honey (NST 2007; icon.ink).
// - 2023, the 40th anniversary: the same perfumer remade it at 40% oil, Jubilation 40 (GTR 2023; NST; amouage.com).
// - Podium by catalogue ratings: #1 Alexandria Golden Rush (78), #2 Milestone Mouj Jubilee XXVI (~EUR 26), #3 The Dua
//   Brand Ecstasy ($55 / 34 ml). Jubilation XXV: $395.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Six perfumes, all trying to smell like this one gold bottle.",
  reveal: "[intrigued, fast-paced] It's Amouage's Jubilation twenty five. Six twins, from six houses.",
  incense: "[curious, fast-paced] Its heart is silver frankincense, once the most prized resin of southern Oman, with ambergris and myrrh.",
  origin: "[warm, fast-paced] Bertrand Duchaufour made it for Amouage's twenty fifth birthday, in two thousand seven: blackberry and honey over the resin.",
  forty: "[intrigued, fast-paced] Then, for the fortieth birthday, the same perfumer remade it at forty percent oil: Jubilation forty.",
  favs: "[excited, fast-paced] So which twins do people reach for most, by ratings? Number three: Dua's Ecstasy. Number two: Milestone's Mouj Jubilee. And number one: Alexandria's Golden Rush.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
