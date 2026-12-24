// MYSLF L'Absolu: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Myself L'Absolu, by Yves Saint Laurent. And those two? Just two of its fourteen twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Myself L'Absolu, by Yves Saint Laurent, has been copied fourteen times, by fourteen houses, in six countries.",
  },
  c: {
    hook: "[curious, fast-paced] Ginger and orange blossom. Fourteen perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Myself L'Absolu, by Yves Saint Laurent. Fourteen twins, from fourteen houses.",
  },
  d: {
    hook: "[intrigued, fast-paced] Fifteen bottles. Fourteen are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Myself L'Absolu, by Yves Saint Laurent. Every other bottle here is one of its twins, from fourteen houses.",
  },
}
