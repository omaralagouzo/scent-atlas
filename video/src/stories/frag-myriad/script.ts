// Fragrance Story, episode 2 (the LV line, owner request 2026-12-14: three more to judge the format): Louis Vuitton
// Myriad (2023). Research: myriad.json. Sources (never on screen):
// - Cavallier Belletrud: "it took me three years to find the right essence" (Whitewall). LV press text (verbatim via
//   Fashion Press; Glass Magazine, AE World): Assam oud "selected in Bangladesh from a supplier that now is exclusive
//   to Louis Vuitton... Louis Vuitton has reserved the entirety of this essence" (said as LV's claim).
// - Oud is perfumery's "black gold" (LV headline "From black gold comes colour"); Cavallier: "the price of the oud is
//   the same price as gold" (Whitewall).
// - Frank Gehry's Les Extraits cap (shared by the collection): his first perfume bottle; he crumpled a sheet of
//   aluminium in his hands to find the flower shape (LV press text; Dezeen 2021).
// - The name: "Like a diamond that diffracts light in all the colours of the rainbow, oud unfurls a myriad olfactory
//   nuances"; "black comprised of a thousand colours" (LV press text).
// - Notes: Fragrantica (saffron / Bulgarian rose, Grasse rose / Assam oud, ambrette, cacao, white musk); "it's making
//   the oud more tactile" (Whitewall).
// - Twins (maker pages say "inspired by" / "dupe of"): Bujairami At Last, The Dua Brand Oud Kissed Roses, Yom & Layl
//   Bay-Had. Not counted: Zumar (an original people compare), impression/oil shops (The Sniff Test's list).
// - Clips: LV's three Myriad TikToks (Nov 2023, @louisvuitton); stills: LV PR visuals (Glass Magazine, Fashion Press).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Myriad. Its perfumer spent three years hunting for one ingredient. And when he found it, Louis Vuitton made sure nobody else could have it.',
  gold: '[curious, fast-paced] That ingredient is oud, perfumery\'s black gold. In his own words, it costs as much as gold.',
  cap: '[intrigued, fast-paced] On top sits a cap by Frank Gehry, the architect\'s first ever perfume bottle. He found its shape by crumpling a sheet of aluminium in his hands.',
  why: '[curious, fast-paced] Why Myriad? Louis Vuitton says oud splits like light through a diamond, into a myriad of shades: black, made of a thousand colours.',
  notes: '[warm, fast-paced] Inside: saffron, then Bulgarian rose and May rose from Grasse, over oud, cacao and musk. He says the rose makes the oud more tactile.',
  twins: "[curious, fast-paced] Only a few houses have copied it: Bujairami's At Last, Dua's Oud Kissed Roses, and Yom and Layl's version.",
  payoff: '[intrigued, fast-paced] So what did Louis Vuitton do? They say the oud comes from one supplier in Bangladesh, and they reserved all of it.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the most expensive perfume you own.',
}
