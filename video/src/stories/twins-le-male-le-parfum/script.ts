// The most-copied series: Jean Paul Gaultier Le Male Le Parfum (owner's batch, 2026-12-16: best-known dupes). Sources (never on screen):
// - Twins = research (le-male-le-parfum.json; confirmed + likely; owner: every big dupe house in). OK Perfumes LMP counted, not shown.
// - Nearly 29,000 ratings: the most-rated perfume launched in 2020 in our catalogue.
// - The torso bottle and tin can go back to the first Le Male, 1995 (Wikipedia); Le Parfum dressed it in black.
// - Quentin Bisch and Nathalie Gracia-Cetto, 2020; cardamom over iris (JPG).
// - Countdown = the dupes people reach for most (YouTube clone-video views + catalogue ratings): Maison Alhambra Glacier Le Noir (600 ratings, ~53K views), Fragrance World John Gustav Homme Le Parfum (52.9K-view review), Fragrance World Essencia La Homme Le Parfum (57.1K-view review). Original ~$130.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Fourteen perfumes, all trying to smell like this one cardamom and iris bottle.",
  reveal: "[intrigued, fast-paced] It's Le Male Le Parfum, by Jean Paul Gaultier. Fourteen twins, from twelve houses, in five countries.",
  rated: "[curious, fast-paced] Nearly twenty nine thousand ratings: no perfume launched in twenty twenty has more, in our catalogue.",
  origin: "[warm, fast-paced] Quentin Bisch and Nathalie Gracia-Cetto made it in twenty twenty: hot cardamom, over powdery iris.",
  torso: "[intrigued, fast-paced] That torso and its tin can go back to the very first Le Male, in nineteen ninety five. Le Parfum dressed it in black.",
  // v3 (owner, 2026-12-20): ranked by YouTube clone comparison reviews (The Nice Smelling Gentleman's four-clone battle,
  // Perfume Passion's clone war, Extra Gents Scents), as the owner set it; Essencia comes off the podium.
  favs: "[excited, fast-paced] So which twins win the YouTube comparison reviews? Number three: Ajmal's Vibe. Number two: Maison Alhambra's Glacier Le Noir. And number one: Fragrance World's John Gustav.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
