// The most-copied series: Dior Sauvage (on the Aventus format; owner notes 2026-12-03: real distinct twins, short,
// content pace, the video ends on the comment ask). Facts and sources (kept here, never on screen):
// - Catalogue (scripts/fetch_assets.py story_twins): 37 twins (perfume_dupes, any confidence) from 26 houses in 8
//   countries; 4th most-copied (3 perfumes have more); new twins every year 2016-2025; the most-rated men's perfume
//   in the catalogue (34,238 ratings); Sauvage Elixir has 24 twins of its own.
// - 2015, François Demachy (Dior in-house perfumer since 2006); Calabrian bergamot and Sichuan pepper over Ambroxan
//   (Dior product page; NST 2015-08-09).
// - LVMH results release 2022-01-27: "In 2021, Sauvage became the highest selling fragrance in the world (women's
//   and men's lines included) which is a worldwide first for a male fragrance"; again "the world's leading perfume"
//   (2023-01-26) and "the world's best-selling fragrance in 2023" (2024-01-25).
// - Francis Kurkdjian (Dior perfume creation director): "When you are No. 1, everyone chases you." (Air Mail,
//   2024-09-06).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirty-seven perfumes... all trying to smell like this one bottle.',
  reveal: "[excited, fast-paced] It's Dior Sauvage. Thirty-seven twins, from twenty-six houses, in eight countries.",
  origin: '[curious, fast-paced] Dior made it in twenty fifteen, with François Demachy. Fresh bergamot on top, and Ambroxan underneath.',
  number1: "[excited, fast-paced] In twenty twenty-one, it became the best-selling perfume in the world. Men's and women's. A first for a men's scent.",
  chase: "[intrigued, fast-paced] Dior's own perfumer put it best: when you're number one, everyone chases you. Even Sauvage Elixir already has twenty-four twins.",
  yearly: '[curious, fast-paced] Since twenty sixteen, someone has made a new one every single year.',
  app: '[warm, fast-paced] Open Sauvage in Scent Atlas, and see all thirty-seven, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
