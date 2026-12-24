// Le Male Elixir: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of
// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook
// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.
export const HOOKS: Record<string, { hook: string; super: string }> = {
  a: {
    hook: "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?",
    super: "[intrigued, fast-paced] It's this one: Jean Paul Gaultier Le Male Elixir. And those two? Just two of its fifteen twins.",
  },
  b: {
    hook: "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version.",
    super: "[intrigued, fast-paced] Jean Paul Gaultier Le Male Elixir has been copied fifteen times, by thirteen houses, in two countries.",
  },
  c: {
    hook: "[curious, fast-paced] Lavender and honey. Fifteen perfumes are chasing this one smell. Do you know it?",
    super: "[intrigued, fast-paced] It's Jean Paul Gaultier Le Male Elixir. Fifteen twins, from thirteen houses, in just two years.",
  },
  d: {
    hook: "[intrigued, fast-paced] Sixteen bottles. Fifteen are twins. Only one is the original. Can you find it?",
    super: "[intrigued, fast-paced] It's this one: Jean Paul Gaultier Le Male Elixir. Every other bottle here is one of its twins, from thirteen houses.",
  },
}
