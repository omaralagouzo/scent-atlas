// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Matière Noire
// (2016, Jacques Cavallier Belletrud). Research: matiere-noire.json. Sources (never on screen):
// - ICON International issue 5 (Marne Schwartz interview): "I always use code names in my creations. So, the code name for
//   Matière Noire was Back to Black."; "I'm working on the black side of life" (the mystery of the universe). No claim
//   about the song.
// - NASA Space Place: most of the universe's matter is dark matter, and we don't know what it is.
// - LV text (via Kafkaesque) and LVMH release: Laos agarwood; the white flowers "cut the darkness like a comet".
//   Buro 24/7: "to make them distinguished, you need light", jasmine, cassis and white narcissus.
// - Twins: 6 confirmed (Maison Alhambra Jean Lowe Matière, French Avenue Essence de Noir, Bujairami Airy Oud, CA Perfume
//   Grown Rose, Khadlaj Karus Amber Gold, HK Perfumes); four shown. HK's product name is never said or shown.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Matière Noire. Inside Louis Vuitton's lab, this perfume had a secret code name, before it got this one. So what was it?",
  dark: '[curious, fast-paced] Matière Noire means dark matter: the invisible part of the universe that nobody can explain. He called it the black side of life.',
  laos: "[intrigued, fast-paced] And the darkness is real wood: agarwood from Laos, one of perfumery's most precious materials.",
  light: '[warm, fast-paced] But darkness needs light, he says. So he cut it with white narcissus and jasmine. Louis Vuitton says they cut the dark like a comet.',
  notes: '[warm, fast-paced] Blackcurrant on top, narcissus and jasmine at the heart, and agarwood and patchouli at the base.',
  twins: '[curious, fast-paced] Six houses have copied it, among them Maison Alhambra, Bujairami, CA Perfume, and Khadlaj.',
  payoff: '[intrigued, fast-paced] So, that secret code name? Back to Black. In his words: I always use code names in my creations.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the darkest perfume you own.',
}
