// The most-copied series: Louis Vuitton LV Lovers (the LV line, 2026-12-13). Sources (never on screen):
// - Twins = research (lv-lovers.json, deep pass 2026-12-13; twins.json via twins_curate.py): 7 confirmed (Montagne Parfums
//   LUVRS "inspired by Louis Vuitton Lovers" on the maker page; Dua Sunlight Lovers; Bujairami Very Demure "inspired by
//   Lovers"; Le Falconé Symphony Harmony; CA Perfume Polished Grove "our version of"; Alexandria Mi Amor; ALT. Haters) + 1
//   likely (Velixir, from its LV-inspired catalogue, same pyramid; Indonesia). 8 houses; USA 5, UAE 1, Australia 1,
//   Indonesia 1. Velixir's product name is a myth name (rule 2): shown as its bottle with the printed name blurred, never said.
// - Pharrell's first fragrance for Louis Vuitton (W Magazine); LVERS = LV + "lovers", a nod to "Virginia is for Lovers"
//   (10 Magazine, NST Perfume); on the bottle the LV monogram stands in for the first letters (product photo).
// - Jacques Cavallier Belletrud with his daughter Camille (Gear Patrol); 2024 (on sale 19 June 2024, $320 / 100 ml, Hypebeast).
//   Galbanum is the star, ginger "like a nice sun in the fragrance" (Cavallier, T3 / 10 Magazine).
// - The idea: the sunlight over Pharrell's first LV show on the Pont Neuf, Paris (June 2023); LV calls it "a spray of
//   sunlight distilled in a bottle" (Gear Patrol / Stylerave, brand claim).
// - Copper Edition (5 June 2025, the first anniversary): 30 bottles, EUR 5,000 each, solid copper lost-wax cast near
//   Florence (Artema Firenze), one mould per bottle, destroyed in the casting (The Glass Magazine, Esquire SG,
//   Industries Cosmétiques).
// - Podium (research top 3): #1 Montagne LUVRS, #2 Dua Sunlight Lovers, #3 Bujairami Very Demure.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Eight perfumes, all trying to smell like this one bottle of sunlight.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's LV Lovers. Eight twins, from eight houses, in four countries.",
  name: "[curious, fast-paced] Look at the name. It's Pharrell's first perfume for Louis Vuitton, and the L V logo stands in for the first letters of Lovers.",
  origin: '[curious, fast-paced] Jacques Cavallier made it in twenty twenty four, with his daughter Camille: green galbanum, and ginger, like a sun inside it.',
  sun: "[intrigued, fast-paced] The idea came from the sunlight over Pharrell's first show in Paris. Louis Vuitton calls it a spray of sunlight in a bottle.",
  copper: '[intrigued, fast-paced] A year later came a copper bottle. Only thirty were made, five thousand euros each, and every mould was destroyed.',
  favs: "[excited, fast-paced] So which twins get closest? Number three: Bujairami's Very Demure. Number two: Dua's Sunlight Lovers. And number one, with the name to match: Montagne's Lovers.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
