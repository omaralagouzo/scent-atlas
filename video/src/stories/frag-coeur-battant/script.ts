// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Cœur Battant
// (2019, Jacques Cavallier Belletrud). Research: coeur-battant.json. Sources (never on screen):
// - 'Beating heart'; on sale 5 September 2019, LV's tenth women's perfume (press).
// - Drawn from the wild flower fields around his Grasse workshop; Egyptian jasmine opened by a crisp pear, narcissus,
//   mossy patchouli; cascalone, a marine molecule, next to the pear (press, Olfastory).
// - The Romain Gavras film ends in the Louvre's Cour Carrée 'turned into a flower field' (Olfastory; set designer's
//   portfolio); white jasmine per Buzzwebzine. Only crops without a person are shown (owner: no campaign star images).
// - Twins: Bujairami Heart Beat (maker), Riiffs Celesto Intense, Nü Scent Nabd, and Velixir's version (deity name: said
//   as "Velixir's version", never shown; playbook rule 2).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Cœur Battant. To film it, Louis Vuitton took over the courtyard of the Louvre, and turned it into something nobody expected. Into what?',
  tenth: "[curious, fast-paced] Its name means beating heart. In twenty nineteen, it became Louis Vuitton's tenth perfume for women: the one that completed the row.",
  pear: '[warm, fast-paced] He drew it from the wild flower fields around his workshop in Grasse. Its soul is Egyptian jasmine, opened by a crisp pear.',
  sea: "[intrigued, fast-paced] And there's a sea note hidden next to the pear: a modern molecule that smells of water.",
  notes: '[warm, fast-paced] Pear on top, jasmine and narcissus at the heart, and moss and patchouli at the base.',
  twins: "[curious, fast-paced] Four houses have copied it: Bujairami, Riffs, Nu Scent, and Velixir's version. Bujairami even called theirs Heart Beat.",
  payoff: "[intrigued, fast-paced] Into a field of flowers. For one film, the Louvre's oldest courtyard became a meadow of white blossoms, like the jasmine at the heart of the perfume.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the perfume that makes your heart beat faster.',
}
