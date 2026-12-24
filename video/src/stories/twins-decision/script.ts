// v4 (owner, 2026-12-15): the four likely twins in, each confirmed by its maker or seller: French Avenue's (real name has
//   a religious word: said and shown as 'Smoke', label masked; retailer 'Inspired by Amouage Decision'), Yom & Layl
//   Verdict (maker: 'Amouage's Decision Perfume Dupe'), Banadir 62 (maker: 'Inspired Decision'), ORCK Edict (maker copy
//   'Every decision…', Decision's notes). 11 twins, 11 houses.
// v3 (owner, 2026-12-15): Iven Peace added (retailers sell it as a Decision alternative: essenzap.ae, sniffz-eg.com;
//   same note list); 7 twins, 7 houses (Iven's country unverified, so countries aren't said). The countdown is the owner's
//   ranking of closeness to the original: 1 Rayhaan Vantage, 2 Maison Asrar Ameer, 3 Iven Peace.
// The most-copied series: Amouage Decision (the Amouage run, 2026-12-14). Sources (never on screen):
// - Twins = research (decision.json; confirmed only): 6 twins, 6 houses, 4 countries, within a year of launch (2025).
// - Renaud Salmon hiked Jebel Shams, Oman's highest mountain, and found junipers shaped like sculptures; lightning splits
//   them and many survive, which gave it its name (Tatler; Robb Report; Amouage film). Hike length disputed: not said.
// - Quentin Bisch: juniper berry and frankincense over cedar and vanilla (amouage.com).
// - Podium: #1 Rayhaan Vantage (~$41), #2 Maison Asrar Ameer (~$50), #3 The Dua Brand Final Verdict ($60 / 34 ml).
//   Decision: $395 / 100 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Eleven perfumes, all trying to smell like this one juniper bottle. And it only came out last year.",
  reveal: "[intrigued, fast-paced] It's Amouage's Decision. Eleven twins, from eleven houses.",
  summit: "[curious, fast-paced] Amouage's creative director hiked up Jebel Shams, Oman's highest mountain, and found juniper trees twisted like sculptures.",
  origin: "[warm, fast-paced] Quentin Bisch turned them into juniper berry and frankincense, over cedar and vanilla.",
  lightning: "[intrigued, fast-paced] Up there, lightning splits the junipers open. Many survive and keep growing. So he named it Decision.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: Iven's Peace. Number two: Maison Asrar's Ameer. And number one: Rayhaan's Vantage.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
