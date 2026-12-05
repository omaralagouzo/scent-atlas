// Five trial-reel intros for the Althaïr twins video (owner brief 2026-12-05: the video did extremely well; new visual
// hooks + super hooks for non-followers, the rest of the video unchanged). Each variant replaces the original `hook` +
// `reveal` and hands over to the original `origin` line ("It launched in twenty twenty-three..."), so every super hook
// ends on the name.
// Facts (catalogue, scripts/fetch_assets.py story_twins + the queries in the header of index.tsx; never on screen):
// - 27 twins, 24 houses, under three years (twins-althair.json). Twins named: French Avenue Liquid Brun, Lattafa Art Of
//   Nature II / Classic Stone, Afnan Historic Sahara.
// - Twins within an original's first three catalogue years (its year .. year + 2): Althaïr 23, the most of any perfume in
//   the catalogue (next: Kayali Yum Boujee Marshmallow 18, Sauvage Elixir 17); Sauvage (2015) 7; Baccarat Rouge 540 2.
// - Most-copied perfumes released since 2021: Althaïr 27, Sauvage Elixir 24, Kayali Yum Boujee Marshmallow 21, Creed
//   Absolu Aventus 19.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  // A: shell game, "which one is the original?"
  a: {
    hook: '[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?',
    super: "[excited, fast-paced] It's this one. Parfums de Marly Althaïr. And those two? Just two of its twenty-seven twins.",
  },
  // B: the industry line, "you know you've made it when everyone copies you"
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: '[excited, fast-paced] Parfums de Marly Althaïr has been copied twenty-seven times, by twenty-four houses, in under three years.',
  },
  // C: the race, twins in the first three years
  c: {
    hook: '[intrigued, fast-paced] In their first three years, Sauvage got seven twins. Baccarat Rouge got two.',
    super: '[excited, fast-paced] Parfums de Marly Althaïr got twenty-three. The fastest-copied perfume in our catalogue.',
  },
  // D: the viewer's own shelf
  d: {
    hook: '[curious, fast-paced] Got a vanilla from French Avenue, Lattafa or Afnan? It might be a twin of this bottle.',
    super: '[excited, fast-paced] Parfums de Marly Althaïr. Twenty-seven twins, from twenty-four houses, in under three years.',
  },
  // E: the mystery ranking, most-copied since 2021
  e: {
    hook: "[curious, fast-paced] What's the most-copied perfume released since twenty twenty-one? Not Sauvage Elixir. Not Kayali.",
    super: "[excited, fast-paced] It's Parfums de Marly Althaïr. Twenty-seven twins, in under three years.",
  },
}
