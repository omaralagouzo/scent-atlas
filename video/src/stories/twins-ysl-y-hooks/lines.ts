// Y Eau de Parfum: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Yves Saint Laurent's Why. And those two? Just two of its fourteen twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Yves Saint Laurent's Why has been copied fourteen times, by eleven houses, in four countries.",
  },
  c: {
    hook: "[curious, fast-paced] Apple and ginger. Fourteen perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Yves Saint Laurent's Why. The Eau de Parfum. Fourteen twins, from eleven houses, in four countries.",
  },
  d: {
    hook: "[intrigued, fast-paced] Fifteen bottles. Fourteen are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Yves Saint Laurent's Why. Every other bottle here is one of its twins, from eleven houses.",
  },
}
