// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Au Hasard
// (2018, Jacques Cavallier Belletrud), one of LV's first five men's perfumes. Research: au-hasard.json. Sources (never on
// screen):
// - LV's key notes (sandalwood, cardamom, ambrette, mandarin, petitgrain) list no pear. LV's text: ambrette "at first
//   evokes pear liqueur and then cottony musk" (also Tatler, Buro, Robb Report SG).
// - L'Officiel USA 2018 (Cavallier Belletrud): seventy men's perfumes were planned, cut to five.
// - LV product-page wording (snippets) and Icon 2018: "an olfactory UFO based on sandalwood" that "ventures toward the
//   unknown". 'Au hasard' = by chance.
// - Ape to Gentleman (press kit): sandalwood cultivated in Sri Lanka "in keeping with sustainable development", with "all
//   the qualities of the now-unattainable Indian sandalwood".
// - Twin: Bujairami Fate (the only spray-house twin found; Dua, Alexandria, CA, HK, Oakcha, Yom & Layl, Mod, ALT, Velixir
//   scanned with none).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Au Hasard. It smells of pear liqueur. But Louis Vuitton's list of notes has no pear in it. So where does the pear come from?",
  five: '[curious, fast-paced] Seventy men\'s perfumes were planned. Only five made it. And this one is literally called by chance.',
  ufo: '[intrigued, fast-paced] Louis Vuitton calls it an olfactory UFO: a sandalwood, heading into the unknown.',
  sandal: "[warm, fast-paced] That sandalwood is grown sustainably in Sri Lanka. Launch press says it has all the qualities of Indian sandalwood, now out of reach.",
  notes: '[warm, fast-paced] Cardamom and mandarin on top, ambrette at the heart, and sandalwood underneath.',
  twins: '[curious, fast-paced] Almost nobody has copied it. One house has: Bujairami. And they named theirs Fate.',
  payoff: '[intrigued, fast-paced] So, the pear? It\'s a seed: ambrette. Louis Vuitton says it smells of pear liqueur first, then soft, cottony musk.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment a perfume you found completely by chance.',
}
