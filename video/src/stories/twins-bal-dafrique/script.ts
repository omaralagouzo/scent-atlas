// v2 (owner, 2026-12-15): every twin found is in: EDP confirmed + likely and the Absolu's twins (30 from 26 houses, 7
//   countries); the countdown ranks the Absolu twins by catalogue ratings: Karus Gold 278, Belgravia 231, Too Damn Good 170.
//   Aromara Mirage, Cocomora Nº 104 and Eclat 965 VIP are counted but not shown (no photo of their own bottle).
// The most-copied series: Byredo Bal d'Afrique (the Amouage + Byredo run, 2026-12-14). Sources (never on screen):
// - Twins = research (bal-dafrique.json; confirmed only, with a usable photo): 16 shown (17 confirmed; Aromara's photo is
//   the Absolu), 16 houses, 6 countries. The Absolu's twins are not counted.
// - Byredo's founder built it from his father's diaries: fifteen years in Africa, crossing the continent by freight ship
//   (Byredo; AnOther).
// - Jerome Epinette, 2009; African marigold and vetiver, with bergamot (Byredo).
// - Podium: #1 Paris Corner Emir Vibrant Vetiver Delight (~GBP 25; 280.3K-view TikTok), #2 Dossier Ambery Vetiver ($49 /
//   50 ml; maker names it), #3 Massimo Dutti White Tulip & Barley (~EUR 30-40). Bal d'Afrique: $235 / 50 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Thirty perfumes, all trying to smell like this one marigold and vetiver bottle.",
  reveal: "[intrigued, fast-paced] It's Bal d'Afrique, by Byredo. With its Absolu, thirty twins, from twenty six houses, in seven countries.",
  diaries: "[curious, fast-paced] Byredo's founder built it from his father's diaries: fifteen years in Africa, crossing the continent by freight ship.",
  origin: "[warm, fast-paced] Jérôme Epinette made it in two thousand nine: bergamot and African marigold, over smooth vetiver.",
  marigold: "[intrigued, fast-paced] That marigold is its sunny signature. Byredo calls it a bloom of warmth and joy.",
  favs: "[excited, fast-paced] And its stronger version, the Absolu, has twins of its own. So which of those do people reach for most? By ratings, number three: Bujairami's Too Damn Good. Number two: Maison Asrar's Belgravia. And number one, the most rated: Khadlaj's Karus Gold.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
