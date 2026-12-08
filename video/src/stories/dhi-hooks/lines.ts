// Dior Homme Intense: four trial-reel intros (owner 2026-12-08), on the shared formats of ../twins/hooks.tsx. Each replaces the
// episode's hook + reveal and hands over to its third beat unchanged. a and b reuse the Althaïr trial clips word for word
// (the same line on every episode, so the formats compare); c's super is the episode's own reveal clip.
// Facts: the episode's twins.json (12 twins, 11 houses, 3 countries), its two podium twins (#2, #3) on the table in a,
// the notes from its origin beat (script.ts sources); nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: '[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?',
    super: "[intrigued, fast-paced] It's this one. Dior Homme Intense. And those two? Just two of its twelve twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: '[intrigued, fast-paced] Dior Homme Intense has been copied twelve times, by eleven houses, in three countries.',
  },
  c: {
    hook: '[curious, fast-paced] Lavender, iris and pear. Twelve perfumes are chasing this one smell. Do you know it?',
    super: "[intrigued, fast-paced] It's Dior Homme Intense. Twelve twins, from eleven houses, in three countries.",
  },
  d: {
    hook: '[intrigued, fast-paced] Thirteen bottles. Twelve are twins. Only one is the original. Can you find it?',
    super: "[intrigued, fast-paced] It's this one. Dior Homme Intense. Every other bottle here is one of its twins, from eleven houses.",
  },
}
