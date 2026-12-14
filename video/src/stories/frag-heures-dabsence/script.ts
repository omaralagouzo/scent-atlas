// The fragrance-focused format, episode 1 (the LV line, 2026-12-13): Louis Vuitton Heures d'Absence. The prototype for the
// owner's approval: the first words name the fragrance, an open loop (the 1927 bottle, frosted in a corner badge until the
// payoff), its history, its notes, the few houses that copied it. Research: heures-dabsence.json. Sources (never on screen):
// - "LV's first perfume", 1927 (LV press text via Crash; LV.cn). A 2012 blog names an earlier one (Sur la Route, 1925), so
//   it's said as Louis Vuitton's own claim ("they call it").
// - The 1927 bottle engraved with an airplane, its case shaped like a French roadside kilometre marker, a nod to the new age of
//   cars and planes (LV press via Crash; the Thérèse Bonney photo, Smithsonian; LV's archive photo via RBC Style).
// - The formula is lost: "no one knows what the original perfume smelled like" (LV press); "nulle trace de la formule dans les
//   archives" (Auparfum). LV's next perfumes: 2016 (Wallpaper), about 70 years after its last (1946).
// - 2020 (27 Feb): Jacques Cavallier Belletrud kept the name and wrote a new perfume "from a blank page" (Viedeluxe, Auparfum);
//   it took three years; he had his wife and daughter wear it to see if strangers would comment, and they did (Harper's
//   Bazaar). "Everything is done in service of the flowers" (Harper's Bazaar; "Tout est au service des fleurs", Viedeluxe).
// - Notes: Grasse jasmine and May rose (CO2 extracts), jasmine sambac, Tanneron mimosa, raspberry, Peru balsam, Sri Lankan
//   sandalwood, musks (LV press via Viedeluxe); Fragrantica: jasmine sambac, May rose / mimosa, pittosporum, raspberry / musk,
//   vanilla, sandalwood.
// - Twins (named spray houses whose maker page says "inspired by"): Bujairami Dreamy Escape, The Dua Brand Absent In Bloom,
//   Scent Room's Heures d'Absence extrait. Not counted: Equival'Anse (notes drift), numbered impression shops (Palermo W814,
//   Perfume Parlour 0010), divain.831 (page gone).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Heures d'Absence. Louis Vuitton calls it their first perfume, from nineteen twenty seven. And nobody alive knows what it smelled like.",
  design: '[curious, fast-paced] It came in a bottle engraved with a little airplane, in a case shaped like a French roadside marker, for the new age of cars and planes.',
  lost: "[intrigued, fast-paced] Then the formula vanished. There's no trace of it in their archives, and Louis Vuitton didn't make perfume again for about seventy years.",
  rebuild: '[curious, fast-paced] In twenty twenty, Jacques Cavallier kept only the name, and wrote a new one from a blank page. It took him three years.',
  test: '[warm, fast-paced] He tested it on his wife and daughter, to see if strangers would stop them in the street. They did.',
  notes: '[warm, fast-paced] Inside: jasmine and May rose from Grasse, then mimosa and raspberry, over sandalwood and musk. In his words, everything is in service of the flowers.',
  twins: "[curious, fast-paced] Only a few houses have copied it: Bujairami's Dreamy Escape, Dua's Absent in Bloom, and Scent Room's version.",
  payoff: '[intrigued, fast-paced] So what did the very first one smell like? Nobody knows. Only its bottle, and its name, survived.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the oldest perfume on your shelf.',
}
