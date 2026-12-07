// The most-copied series: Jean Paul Gaultier Le Male Elixir (Aventus format; owner pick 2026-12-05). Sources (never on screen):
// - Catalogue (story_twins): 15 twins from 13 houses (UAE 10), 8 in 2024 and 6 in 2025; Le Male Elixir Absolu 7 twins of
//   its own; 26,052 ratings = the most-rated perfume released since 2023 in the catalogue (9th most-rated men's overall).
// - Launched 2023 (NST 2023-03-29; Wikipedia Le Male flanker table). Perfumer Quentin Bisch (catalogue; retailer credits).
// - Notes: mint, lavender / benzoin, tonka, tobacco, honey (jeanpaulgaultier.com Le Male Elixir Parfum, "woody aromatic
//   amber"); the line is lavender on top, honey underneath.
// - Le Male 1995 by Francis Kurkdjian: the torso bottle in a sailor shirt, the tin can (Wikipedia Le Male); Elixir's
//   bottle is the torso in gold with an amber striped top, its can gold-striped (JPG US; lifereport.net 2023-09-11).
// - Puig FY2023: Le Male Elixir among "the successful launches"; Gaultier the fastest-growing brand (Moodie Davitt 2024-03-07).

// pron: false = no house IPA (the French /mal/ made the name slow and accented); the owner wants plain English
// (2026-12-07): "Jean Paul Gaultier Le Male Elixir", Elixir in English, no accent, no gaps between the words.
export const voice = { model: 'eleven_v4', tempo: 1.25, pron: false as const } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Fifteen perfumes... all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Jean Paul Gaultier Le Male Elixir. Fifteen twins, from thirteen houses, in just two years.",
  origin: '[curious, fast-paced] It launched in twenty twenty-three, by Quentin Bisch. Lavender on top, and honey underneath.',
  can: "[intrigued, fast-paced] The sailor torso, and the tin can? They go back to nineteen ninety-five, to Francis Kurkdjian's first Le Male. Elixir turned them gold.",
  rank: '[excited, fast-paced] In under three years, it became the most-rated perfume released since twenty twenty-three, in our whole catalogue.',
  yearly: '[intrigued, fast-paced] Eight twins in twenty twenty-four. Six more in twenty twenty-five. Even the Absolu already has seven of its own.',
  app: '[warm, fast-paced] Open Le Male Elixir in Scent Atlas, and see all fifteen, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
