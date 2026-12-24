// Bois Impérial: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Bois Impérial, by Essential Parfums. And those two? Just two of its eight twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Bois Impérial, by Essential Parfums, has been copied eight times, by eight houses, in five countries.",
  },
  c: {
    hook: "[curious, fast-paced] Thai basil and akigalawood. Eight perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Bois Impérial, by Essential Parfums. Eight twins, from eight houses, in five countries.",
  },
  d: {
    hook: "[intrigued, fast-paced] Nine bottles. Eight are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Bois Impérial, by Essential Parfums. Every other bottle here is one of its twins, from eight houses.",
  },
}
