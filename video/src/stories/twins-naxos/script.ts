// The most-copied series: Xerjoff Naxos (owner's request, 2026-12-14). Sources (never on screen):
// - Twins = research (naxos.json; confirmed only): 15 twins, 15 houses, 5 countries (makers: Dua "Xerjoff Naxos Dupe",
//   Alexandria "Inspired by XJ 1861 Naxos"; arabicparfums.com's "Inspirados en Xerjoff Naxos" aisle; clone-war videos).
//   Nuancielo Mead counted but not shown (no bottle photo).
// - The 1861 line marks the 150th anniversary of Italy's unification (xerjoff.com/collections/1861).
// - Xerjoff calls Naxos a tribute to Sicily; Naxos in Sicily was the island's oldest Greek colony, today Giardini-Naxos
//   (Wikipedia). We don't claim the name comes from it. Perfumer not disclosed: not named.
// - Honey over tobacco leaf, with lavender (xerjoff.com).
// - Countdown ranks the twins people reach for most, by rating count in our catalogue: Italia 1,229, Ateeq 809, Voux
//   Elegante 510. Italia ~$40; Naxos $221 / 100 ml (Xerjoff US).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Fifteen perfumes, all trying to smell like this one honey and tobacco bottle.",
  reveal: "[intrigued, fast-paced] It's Naxos, by Xerjoff. Fifteen twins, from fifteen houses, in five countries.",
  italy: "[curious, fast-paced] It's from Xerjoff's eighteen sixty one line, made for the hundred and fiftieth birthday of a united Italy.",
  origin: "[warm, fast-paced] It came out in twenty fifteen: golden honey over tobacco leaf, lifted by lavender.",
  sicily: "[intrigued, fast-paced] Xerjoff calls it a tribute to Sicily. And Sicily has its own Naxos: the island's oldest Greek town, today Giardini Naxos.",
  favs: "[excited, fast-paced] So which twins do people reach for most? By ratings, number three: Paris Corner's Voux Elegante. Number two: Nusuk's Ateeq. And number one, the most rated: Rayhaan's Italia, about forty dollars, against around two hundred and twenty.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
