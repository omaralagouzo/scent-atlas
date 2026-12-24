// California Dream: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Louis Vuitton's California Dream. And those two? Just two of its twenty eight twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Louis Vuitton's California Dream has been copied twenty eight times, by twenty eight houses, in eight countries.",
  },
  c: {
    hook: "[curious, fast-paced] Mandarin and pear. Twenty eight perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Louis Vuitton's California Dream. Twenty eight twins, from twenty eight houses, in eight countries.",
  },
  d: {
    hook: "[intrigued, fast-paced] Twenty nine bottles. Twenty eight are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Louis Vuitton's California Dream. Every other bottle here is one of its twins, from twenty eight houses.",
  },
}
