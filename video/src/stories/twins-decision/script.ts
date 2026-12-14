// The most-copied series: Amouage Decision (the Amouage run, 2026-12-14). Sources (never on screen):
// - Twins = research (decision.json; confirmed only): 6 twins, 6 houses, 4 countries, within a year of launch (2025).
// - Renaud Salmon hiked Jebel Shams, Oman's highest mountain, and found junipers shaped like sculptures; lightning splits
//   them and many survive, which gave it its name (Tatler; Robb Report; Amouage film). Hike length disputed: not said.
// - Quentin Bisch: juniper berry and frankincense over cedar and vanilla (amouage.com).
// - Podium: #1 Rayhaan Vantage (~$41), #2 Maison Asrar Ameer (~$50), #3 The Dua Brand Final Verdict ($60 / 34 ml).
//   Decision: $395 / 100 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Six perfumes, all trying to smell like this one juniper bottle. And it only came out last year.",
  reveal: "[intrigued, fast-paced] It's Amouage's Decision. Six twins, from six houses, in four countries.",
  summit: "[curious, fast-paced] Amouage's creative director hiked up Jebel Shams, Oman's highest mountain, and found juniper trees twisted like sculptures.",
  origin: "[warm, fast-paced] Quentin Bisch turned them into juniper berry and frankincense, over cedar and vanilla.",
  lightning: "[intrigued, fast-paced] Up there, lightning splits the junipers open. Many survive and keep growing. So he named it Decision.",
  favs: "[excited, fast-paced] Number three: Dua's Final Verdict. Number two: Maison Asrar's Ameer, about fifty dollars. And number one: Rayhaan's Vantage, about forty dollars, against nearly four hundred.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
