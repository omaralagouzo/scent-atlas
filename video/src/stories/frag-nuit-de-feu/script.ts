// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Nuit de Feu (2020, Jacques Cavallier Belletrud). Research:
// nuit-de-feu.json. Sources (never on screen):
// - LV press text via Fashion Headline (32886) and Tag Walk: leather infusion from leather gathered at LV's Asnières
//   workshop; white incense from Somaliland, black incense extracted by fumigation, a woody resin incense; Assam oud.
//   Asnières since 1859 (LV heritage page, snippet).
// - Moodie Davitt: a gender-neutral fragrance inspired by the Middle East, launched there first (May 2020).
// - LV product copy (snippets): a desert that looks frozen under a star-filled sky, travellers warmed by a crackling
//   campfire whose smoke rises: the incense. Gulf News: "scorching days and freezing nights". The perfumer's
//   "sacred" incense quotes are left out (rule 2).
// - Twins (6 confirmed): Dua Darkside of Leather, Alexandria Night of Fire, HK Perfumes Rose Wood, Nü Scent Jamar
//   (maker pages); French Avenue The Fire, Emir Lueur d'Espoir Noche (2+ retailers). Shown: French Avenue, Dua,
//   Alexandria, HK.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Nuit de Feu. A Louis Vuitton perfume about the desert. But its name means night of fire. So why fire?',
  leather: "[curious, fast-paced] First, it holds real leather, gathered at Louis Vuitton's own workshop, open since eighteen fifty-nine.",
  incense: '[intrigued, fast-paced] Then, three incenses: white incense from Somaliland, black incense extracted with smoke, and a woody resin.',
  first: '[curious, fast-paced] It was made for the Middle East, and launched there first, months before the rest of the world.',
  notes: '[warm, fast-paced] White incense on top, real leather at the heart, and Assam oud at the base.',
  twins: '[curious, fast-paced] Six houses have copied it, among them French Avenue, Dua, Alexandria, and HK.',
  payoff: '[intrigued, fast-paced] So why fire? Because desert nights freeze. Louis Vuitton pictures travellers around a crackling fire under the stars. And its smoke is the incense in this bottle.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the perfume that smells like a campfire to you.',
}
