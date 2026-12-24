// Babycat: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Babycat, by Yves Saint Laurent. And those two? Just two of its nineteen twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Babycat, by Yves Saint Laurent, has been copied nineteen times, by sixteen houses, in five countries.",
  },
  c: {
    hook: "[curious, fast-paced] Vanilla and leather. Nineteen perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Babycat, by Yves Saint Laurent. Nineteen twins, from sixteen houses.",
  },
  d: {
    hook: "[intrigued, fast-paced] Seventeen bottles. Sixteen are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Babycat, by Yves Saint Laurent. Every other bottle here is one of its twins, from sixteen houses.",
  },
}
