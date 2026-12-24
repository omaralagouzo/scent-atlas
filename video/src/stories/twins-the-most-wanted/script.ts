// The most-copied series: Azzaro The Most Wanted (owner's batch, 2026-12-16: best-known dupes). Sources (never on screen):
// - Twins = research (the-most-wanted.json; confirmed + likely; EDP Intense, Parfum and EDT Intense twins together, each marked by version). Menworks Bourbon Vanilla counted, not shown.
// - Over 12,000 ratings: Azzaro's most-rated perfume, ahead of Chrome (1996) in our catalogue.
// - Azzaro's barrel-shaped Wanted bottle (Azzaro copy).
// - 2021, EDP Intense: cardamom, toffee, amberwood (Michel Girard, Nadège Le Garlantezec, Shyamala Maisondieu).
// - Countdown = the dupes people reach for most: Lattafa Asad Bourbon (6,463 ratings; some say it copies the Parfum, so it's 'the one most compared'), Rayhaan Wolf (~142K views on 5 clone videos), Lattafa Ansaam Silver (842). Original ~$77-120.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Fifteen perfumes, all trying to smell like this one cardamom and toffee bottle.",
  reveal: "[intrigued, fast-paced] It's The Most Wanted, by Azzaro. Fifteen twins, from twelve houses, in five countries.",
  rated: "[curious, fast-paced] Over twelve thousand ratings: it's Azzaro's most rated perfume, ahead of even its nineteen ninety six classic, Chrome.",
  origin: "[warm, fast-paced] It came out in twenty twenty one, with just three notes: hot cardamom, sticky toffee, and amberwood.",
  barrel: "[intrigued, fast-paced] Azzaro calls it the barrel bottle, the icon of the whole Wanted line.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Lattafa's Ansaam Silver. Number two: Rayhaan's Wolf. And number one: Lattafa's Asad Bourbon.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
