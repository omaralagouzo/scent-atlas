// The most-copied series: Kilian Paris Angels' Share (Aventus format; owner notes 2026-12-03). Sources (never on screen):
// - Catalogue (story_twins): 36 twins from 27 houses in 5 countries; 14 new in 2023 alone; Lattafa Khamrah 30,398
//   ratings vs Angels' Share 23,723.
// - Launched 1 Oct 2020 ("The Liquors"), perfumer Benoist Lapouza (The Zoe Report 2020-11-18; John Lewis/Luckyscent copy);
//   top note cognac, heart cinnamon and tonka (brand copy). "Angels' share": the cognac that evaporates from oak barrels
//   as it ages; Kilian Hennessy, grandson of Kilian Hennessy (1907-2010) of the Hennessy cognac house (Wikipedia; The Nod
//   Mag 2025-04-24). "My absolute top seller" (Kilian, The Nod Mag 2025). About $285 / 50 ml (Luckyscent).
// - Khamrah: Lattafa, 2022, $44.99 / 100 ml (lattafa-usa.com).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Thirty-six perfumes... all trying to smell like this one bottle.",
  reveal: "[excited, fast-paced] It's Kilian's Angels' Share. Thirty-six twins, from twenty-seven houses, in five countries.",
  origin: "[curious, fast-paced] It launched in twenty twenty. Cognac on top, and cinnamon underneath.",
  cellar: "[intrigued, fast-paced] The name is the cognac that evaporates from oak barrels. And its founder is a Hennessy, from the cognac family.",
  seller: "[excited, fast-paced] Kilian calls it his absolute top seller. Fifty millilitres cost about two hundred and eighty-five dollars.",
  twist: "[curious, fast-paced] But here's the twist. Lattafa's Khamrah, about forty-five dollars, now has more ratings in our catalogue than Angels' Share itself.",
  yearly: "[intrigued, fast-paced] And in twenty twenty-three alone, fourteen new ones came out.",
  app: "[warm, fast-paced] Open Angels' Share in Scent Atlas, and see all thirty-six, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
