// The most-copied series: Amouage Guidance (the Amouage run, 2026-12-14). Sources (never on screen):
// - Twins = research (guidance.json; twins.json via twins_curate.py, confirmed only): 13 twins, 12 houses, 5 countries.
// - Best Niche Perfume by an Established Independent House, The Fragrance Foundation France awards 2024, judged blind (The
//   National 2024; Perfume Stars).
// - Quentin Bisch: pear and hazelnut over Amouage's rose, frankincense and ambergris (amouage.com; DOTW interview).
// - Amouage says Guidance and Guidance 46 make up a quarter of all bottles it sells (Glossy 2025; brand claim).
// - Podium: #1 Paris Corner Bayn Al Asrar (~$30-35; 140K-view dupe review), #2 Maison Alhambra Decadent Dream (~$25-35),
//   #3 Zara Stellar Amber (~EUR 20-30). Guidance: $395 / 100 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Thirteen perfumes, all trying to smell like this one pear and hazelnut bottle.",
  reveal: "[intrigued, fast-paced] It's Amouage's Guidance. Thirteen twins, from twelve houses, in five countries.",
  blind: "[curious, fast-paced] In Paris, judges smelled it blind, and in twenty twenty four named it the best niche perfume from an independent house.",
  origin: "[warm, fast-paced] Quentin Bisch set pear and hazelnut over Amouage's rose, frankincense and ambergris.",
  quarter: "[intrigued, fast-paced] And Amouage says Guidance and its stronger version now make up a quarter of every bottle the house sells.",
  favs: "[excited, fast-paced] Number three: Zara's Stellar Amber, about twenty five euros. Number two: Maison Alhambra's Decadent Dream, about thirty dollars. And number one: Paris Corner's Bayn Al Asrar, about thirty dollars, against nearly four hundred.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
