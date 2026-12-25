// The most-copied series: Clive Christian Blonde Amber (owner's request, 2026-12-14). Sources (never on screen):
// - Twins = research (blonde-amber.json; confirmed only): 9 twins, 9 houses (makers: Dua, Athena, Montagne, Alexandria
//   name it; retailers for French Avenue, Lattafa, Maison Asrar, Bujairami; clone videos for Khadlaj). Countries not said
//   (Athena's is uncertain).
// - The crown on every bottle: the house says Queen Victoria granted it, 1872 (brand heritage page: a brand claim).
// - Vincent Ricord (Fragrantica / our catalogue credit), 2022; blonde tobacco and tonka (brand page).
// - 219 ingredients, 25% perfume oil (the house says; product page).
// - Countdown ranks the twins people reach for most, by rating count in our catalogue: Amber Empire 1,456, Art of
//   Arabia III 801, Faris Al Arab 324. Amber Empire ~$40 / 100 ml; Blonde Amber $610 / 50 ml (brand US site).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Nine perfumes, all trying to smell like this one tobacco and amber bottle.",
  reveal: "[intrigued, fast-paced] It's Blonde Amber, by Clive Christian. Nine twins, from nine houses.",
  crown: "[curious, fast-paced] Look at the cap: every Clive Christian bottle wears a crown. The house says Queen Victoria granted it, in eighteen seventy two.",
  origin: "[warm, fast-paced] Vincent Ricord made it in twenty twenty two: smoky blonde tobacco, melting into sweet tonka.",
  recipe: "[intrigued, fast-paced] And they say it packs two hundred and nineteen ingredients, at twenty five percent perfume oil.",
  // v4 (owner, 2026-12-25): no ranking. Four that get very close to the original, in no particular order, each with an
  // approximate price on screen (US shop listings for 100 ml, 2026-12-25: French Avenue Amber Empire $34-45, Maison Asrar
  // Faris Al Arab $44.99 Jomashop, Khadlaj Onyx Gold $41.95 FragranceX, Bujairami Mafia Boss extrait $41.99 PerfumeBox).
  favs: "[excited, fast-paced] So which twins get closest to the original? Here are four, in no particular order: French Avenue's Amber Empire, Maison Asrar's Faris Al Arab, Khadlaj's Onyx Gold, and Bujairami's Mafia Boss.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
