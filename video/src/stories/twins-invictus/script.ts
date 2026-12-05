// The most-copied series: Rabanne Invictus (Aventus format; owner pick 2026-12-05). Sources (never on screen):
// - Catalogue (story_twins): 37 twins from 21 houses in 9 countries; 12 from Spain, 11 of them Zara; a twin most years
//   since 2014; Rasasi Hawas for Him 11,389 ratings vs Invictus 15,589.
// - Launched 2013 (Moodie Davitt; NST 2013-06-14), perfumers Véronique Nyberg with Anne Flipo, Olivier Polge, Dominique
//   Ropion. Rabanne: "grapefruit, a marine accord, and a woody base of ambergris and guaiac wood" (rabanne.com UK).
// - Trophy bottle by Cédric Ragot; 2014 French FiFi Awards: best fragrance, best bottle, best ad campaign in one night
//   (TRBusiness).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirty-seven perfumes... all trying to smell like this one bottle.',
  reveal: "[excited, fast-paced] It's Rabanne Invictus. Thirty-seven twins, from twenty-one houses, in nine countries.",
  origin: '[curious, fast-paced] It launched in twenty thirteen. Grapefruit and sea air, over guaiac wood.',
  trophy: '[intrigued, fast-paced] The bottle is a trophy. And in twenty fourteen, it won best bottle, best fragrance and best ad, all on the same night.',
  zara: '[excited, fast-paced] Now the part nobody expects: eleven of the thirty-seven twins come from one high street brand. Zara.',
  hawas: "[curious, fast-paced] And the most famous one, Rasasi's Hawas, already has over eleven thousand ratings in our catalogue.",
  yearly: '[intrigued, fast-paced] Since twenty fourteen, a new one has come out almost every single year.',
  app: '[warm, fast-paced] Open Invictus in Scent Atlas, and see all thirty-seven, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
