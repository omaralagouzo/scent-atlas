// The most-copied series: Rabanne 1 Million (owner pick 2026-12-08). The episode shape: the original's story (a real gold
// ingot, the formula, the last perfume its founder worked on, still huge on TikTok), then the twins people reach for most on
// a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 33 confirmed or likely twins (twins.json, built by
//   scripts/twins_curate.py from onemillion.json: Fragrantica "reminds me of" votes, dupe guides, retailer and maker
//   "inspired by" listings). Left out: Zara Black (few votes, no source calls it a twin), duplicate Zara Uomo listings, and
//   three twins with no usable photo (CA Perfume Millionaire, Chez Pierre Million Dreams, Yodeyma Power).
//   27 houses; UAE 9, USA 6, Spain 4, UK 4, France 3, Poland 3, Germany 2, India 1, Brazil 1.
// - Launched July 2008 by Paco Rabanne with Puig (Moodie Davitt). Three Givaudan perfumers: Christophe Raynaud, Olivier
//   Pescheux, Michel Girard (Osmoz). Notes: grapefruit, blood mandarin, peppermint; cinnamon, rose; blond leather, amber,
//   white wood, patchouli (Osmoz / Fragrantica).
// - The bottle is a gold ingot designed by sculptor Noé Duchaufour-Lawrance (Moodie Davitt); like real bullion it is
//   stamped at the bottom with a reference and its volume (Numéro).
// - The last scent Paco Rabanne personally took part in developing (research onemillion.json, verified). On 28 June 2023 the
//   house dropped "Paco" and became Rabanne (press).
// - Rabanne's own 6-second 1 Million TikTok: about 11.1 million views (@rabanne, video 7489491745357499670).
// - Podium (research top 3): #1 Cuba Paris Cuba Royal (536 Fragrantica "reminds me of 1 Million" votes, the most of any
//   twin; about $10-16); #2 Armaf Club de Nuit Man (296 votes); #3 Dossier Woody Green Apple (officially "inspired by",
//   $29; Osmoz: "the true 1 million dupe").
// - Clips: @rabanne TikTok (the bottle in a gold vault 7489116099305409814; the 11.1M-view notes clip 7489491745357499670).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirty-three perfumes, all trying to smell like this one gold bar.',
  reveal: "[intrigued, fast-paced] It's Rabanne's One Million. Thirty-three twins, from twenty-seven houses, in nine countries.",
  ingot: "[curious, fast-paced] The bottle really is an ingot. A sculptor designed it, and like real bullion, it's stamped underneath.",
  origin: '[curious, fast-paced] Three perfumers built it in twenty oh-eight: grapefruit and cinnamon, over leather and amber.',
  last: '[intrigued, fast-paced] It was the last perfume Paco Rabanne himself helped create. In twenty twenty-three, the house even dropped Paco from its name.',
  views: "[intrigued, fast-paced] And it's still huge. One six-second clip of it has eleven million views on TikTok.",
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Dossier's Woody Green Apple. Number two: Armaf's Club de Nuit Man. And number one: Cuba Royal. About ten dollars.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
