// The most-copied series: Parfums de Marly Althaïr (Aventus format; owner notes 2026-12-03). Sources (never on screen):
// - Catalogue (story_twins): 27 twins from 24 houses in 4 countries, all since 2023; 14 new in 2025 alone; French Avenue
//   Liquid Brun 14,529 ratings vs Althaïr 11,692.
// - Launched Sept 2023 (NST 2023-08-29; Beauty Packaging 2023-09-28); Bourbon vanilla and praline (us.parfums-de-marly.com).
// - The horses and "1743" on the bottle: tribute to the Marly horses commissioned by Louis XV from Guillaume Coustou (PDM
//   La Maison; the Louvre dates the commission 1739, so only "the 1743 on the bottle" is said).
// - Fragrantica Readers' Choice: best men's fragrance 2023 (Fragrantica awards page). Up to $400 / 125 ml (PDM US).
// - Liquid Brun: French Avenue (Fragrance World, UAE), 2024, AED 125 / 100 ml (frenchavenue.com), about $35.

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Twenty-seven perfumes... all trying to smell like this one bottle.",
  reveal: "[excited, fast-paced] It's Parfums de Marly Althaïr. Twenty-seven twins, from twenty-four houses, in under three years.",
  origin: "[curious, fast-paced] It launched in twenty twenty-three. Bourbon vanilla, over praline.",
  horses: "[intrigued, fast-paced] Those horses, and the seventeen forty-three on the bottle? A tribute to the Marly horses, carved for King Louis the Fifteenth.",
  award: "[excited, fast-paced] Fragrantica readers voted it the best men's fragrance of twenty twenty-three. Price: up to four hundred dollars.",
  twist: "[curious, fast-paced] But here's the twist. French Avenue's Liquid Brun, about thirty-five dollars, now has more ratings in our catalogue than Althaïr itself.",
  yearly: "[intrigued, fast-paced] And in twenty twenty-five alone, fourteen new ones came out.",
  app: "[warm, fast-paced] Open Althaïr in Scent Atlas, and see all twenty-seven, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
