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
  hook: "[intrigued, fast-paced] Sixteen perfumes, all trying to smell like this one marigold and vetiver bottle.",
  reveal: "[intrigued, fast-paced] It's Byredo's Bal d'Afrique. Sixteen twins, from sixteen houses, in six countries.",
  diaries: "[curious, fast-paced] Byredo's founder built it from his father's diaries: fifteen years in Africa, crossing the continent by freight ship.",
  origin: "[warm, fast-paced] Jérôme Epinette made it in two thousand nine: bergamot and African marigold, over smooth vetiver.",
  marigold: "[intrigued, fast-paced] That marigold is its sunny signature. Byredo calls it a bloom of warmth and joy.",
  favs: "[excited, fast-paced] Number three: Massimo Dutti's White Tulip and Barley, about thirty five euros. Number two: Dossier's Ambery Vetiver, forty nine dollars. And number one: Paris Corner's Emir Vetiver Delight, about twenty five pounds, against two hundred and thirty five dollars.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
