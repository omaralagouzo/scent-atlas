// Fragrance Story (Amouage run, 2026-12-14): Amouage Sunshine Woman (2014). Research: sunshine-woman.json. Sources
// (never on screen):
// - First perfume of Amouage's Midnight Flower Collection, which until then held only home fragrance (NST, 2 Oct 2014;
//   CaFleurebon 2014).
// - Midnight Flower was the pedigree name of Christopher Chong's Cavalier King Charles spaniel, Georgie; 'she was part of
//   my smelling process' (CaFleurebon 2014; Perfume Posse 2013). (Both say the dog had died: kept out, rule 1.)
// - Chong: 'Life is too short. I don't want to be all moody, dark and scary.' (CaFleurebon, Nov 2014)
// - Davana: South Indian herb, harvested by hand and dried; the oil smells syrupy, fruity (CaFleurebon; Givaudan sheet).
// - Box: sky blue with a small golden sun (CaFleurebon; Amouage packshot).
// - Notes: Amouage product page. Perfumer credits conflict (Lancesseur vs Benat): not named.
// - Twins (maker pages): Dua Mrs. Sunshine, HK Perfumes Joyful, Fragrenza Brandy Star Woman.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Sunshine, by Amouage. It was the first perfume in a collection called Midnight Flower. And that name belonged to someone. Who?',
  light: "[curious, fast-paced] Its creative director, Christopher Chong, wanted light. In his words: life is too short, I don't want to be all moody, dark and scary.",
  davana: '[intrigued, fast-paced] It opens on davana, a herb from southern India, cut by hand and dried. Its oil smells syrupy and fruity.',
  box: '[warm, fast-paced] Even the box joins in: sky blue, with a little golden sun on the front.',
  notes: '[warm, fast-paced] Sweet almond on top, osmanthus and jasmine at the heart, and blond tobacco at the base.',
  twins: '[curious, fast-paced] Three houses made their own version: Dua, HK Perfumes, and Fragrenza.',
  payoff: '[warm, fast-paced] Midnight Flower was the pedigree name of his little spaniel, Georgie. He says she was part of his smelling process. Sunshine is her collection.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment your pet's name: would it make a good perfume name?",
}
