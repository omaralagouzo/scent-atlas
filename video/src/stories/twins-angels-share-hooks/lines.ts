// Angels' Share: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Kilian's Angels' Share. And those two? Just two of its thirty six twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Kilian's Angels' Share has been copied thirty six times, by twenty seven houses, in five countries.",
  },
  c: {
    hook: "[curious, fast-paced] Cognac and cinnamon. Thirty six perfumes are chasing this one smell. Do you know it?",
    super: "[excited, fast-paced] It's Kilian's Angels' Share. Thirty-six twins, from twenty-seven houses, in five countries.",
  },
  d: {
    hook: "[intrigued, fast-paced] Thirty seven bottles. Thirty six are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Kilian's Angels' Share. Every other bottle here is one of its twins, from twenty seven houses.",
  },
}
