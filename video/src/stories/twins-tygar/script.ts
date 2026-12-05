// The most-copied series: Bvlgari Tygar (Aventus format; owner pick 2026-12-05). Sources (never on screen):
// - Catalogue (story_twins): 28 twins from 23 houses, first 2020, 11 in 2023 alone; Afnan Turathi Blue (2021) 8,305
//   ratings vs Tygar 4,599 (the twist).
// - Launched 2016 in Bvlgari's men's Le Gemme collection, each scent named after a gem, its stone set in the cap; Tygar =
//   tiger's eye; perfumer Jacques Cavallier (NST 2016-09-30; The Peak Singapore; The Telegraph). "Fresh bursting
//   grapefruit, and deep sophisticated ambergris" (bulgari.com copy).
// - Prices: Tygar 125 ml AED 1,793 (Bloomingdale's UAE); Turathi Blue 90 ml AED 65 (afnan.com).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty-eight perfumes... all trying to smell like this one bottle.',
  reveal: "[excited, fast-paced] It's Bvlgari Tygar. Twenty-eight twins, from twenty-three houses, all since twenty twenty.",
  origin: '[curious, fast-paced] It launched in twenty sixteen, by Jacques Cavallier. Bursting grapefruit, over ambergris.',
  gem: "[intrigued, fast-paced] Bvlgari is a jeweller, so the cap is set with a real stone: tiger's eye. That's the name. In Dubai, a bottle is about eighteen hundred dirhams.",
  twist: "[curious, fast-paced] But here's the twist. Afnan's Turathi Blue, about sixty-five dirhams, now has nearly twice as many ratings in our catalogue as Tygar itself.",
  yearly: '[intrigued, fast-paced] And in twenty twenty-three alone, eleven new ones came out.',
  app: '[warm, fast-paced] Open Tygar in Scent Atlas, and see all twenty-eight, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
