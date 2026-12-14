// The most-copied series: Amouage Reflection Man (the Amouage run, 2026-12-14). Sources (never on screen):
// - Twins = research (reflection-man.json; confirmed only): 9 twins, 9 houses, 4 countries.
// - The cap is shaped like the hilt of the khanjar, Oman's traditional dagger and national symbol (research; museum photo
//   Wikimedia Commons CC BY-SA 4.0, credit in the caption notes).
// - Lucas Sieuzac, 2007 (Amouage, Parfumo; the catalogue says 2006); neroli and orris.
// - Parfumo ranks it the #6 men's perfume on the site, from nearly 7,000 ratings (Parfumo, Dec 2026).
// - Podium: #1 Khadlaj Shiyaaka Silver (GBP 14.99 / 100 ml; 8+ clone reviews), #2 Paris Corner Killer Oud Revolution
//   (~$32; 66K-view clone video), #3 The Dua Brand Desert Reflection ($43; maker names it). Reflection Man: $395.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Nine perfumes, all trying to smell like this one neroli and iris bottle.",
  reveal: "[intrigued, fast-paced] It's Amouage's Reflection Man. Nine twins, from nine houses, in four countries.",
  cap: "[curious, fast-paced] Look at the cap: it's shaped like the hilt of the khanjar, Oman's traditional dagger, and its national symbol.",
  origin: "[warm, fast-paced] Lucas Sieuzac made it in two thousand seven: neroli and iris, clean and bright.",
  rank: "[intrigued, fast-paced] Today, Parfumo's community ranks it the number six men's perfume on the whole site, from nearly seven thousand ratings.",
  favs: "[excited, fast-paced] Number three: Dua's Desert Reflection, about forty dollars. Number two: Paris Corner's Killer Oud Revolution, about thirty dollars. And number one: Khadlaj's Shiyaaka Silver, about fifteen pounds, against nearly four hundred dollars.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
