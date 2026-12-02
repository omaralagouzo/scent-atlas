// Voiceover for "What musk really is" (owner brief 2026-12-02: modelled on a reference video's idea and hook, "Most
// people have no idea what musk is" + "no, not this Musk" over a photo of Elon Musk; a lot more visual: full-screen
// internet photos, the Scent Atlas logo in the corner). Modern arc, stacked peaks, no mid-video comment prompt
// (rule 13), the comment ask only at the end.
// Facts and sources (kept here, never on screen; anecdotes said as such):
// - Musk deer: Himalaya / East Asian mountains, no antlers, males with sabre-like tusks; only adult males have the musk
//   pod (en.wikipedia.org/wiki/Musk_deer; wcs.org "a fanged deer at risk"; animaldiversity.org Moschus moschiferus).
// - Pod ~23-25 g (TRAFFIC, No Licence to Kill, 2004; chm.bris.ac.uk/motm/muscone) -> ~43 males per kilo.
// - Nepal, 1972: an ounce of musk was worth more than an ounce of gold (animaldiversity.org).
// - Sogdian merchant letter, c. 313 CE, Dunhuang: "32 (vesicles of) musk" (Sims-Williams,
//   depts.washington.edu/silkroad/texts/sogdlet.html) -> "seventeen centuries ago".
// - Josephine: Piesse, The Art of Perfumery (1862): her dressing room "filled with" musk "in spite of Napoleon's
//   frequent remonstrances"; forty years after her death the smell remained (anecdote, attributed: "a perfumer wrote").
// - CITES: all musk deer species listed since 1979 (Oryx 2022).
// - Albert Baur, 1888: searching for new explosives (TNT chemistry), found the first synthetic musk (Gautschi et al.,
//   Chimia 55, 2001; US patent 481,685).
// - Ruzicka: muscone and civetone are giant 15- and 17-carbon rings (1926); Nobel Prize in Chemistry 1939
//   (polymethylenes = large rings) (Chimia 2001; uzh.ch).
// - Laundry: "laundry care had already become the prime area of application for musk odorants"; Galaxolide (1965) up to
//   40% of the fragrance in fabric softeners (Chimia 2001).
// - Catalogue (scripts/fetch_assets.py story_musk): Musk is the most-used note, 52,432 of 140,297 perfumes (vanilla
//   39,190, rose 29,399).

// v3 (owner, 2026-12-02): "way too slow… content, not storytelling". eleven_v4 ignores the speed setting, so the
// pace comes from the delivery direction ("fast-paced" on every line, no "storytelling", no "..." pauses), a slightly
// tighter text, then tempo 1.25; scenes are fitted to their line (no padding past the voice).
export const voice = { model: 'eleven_v4', tempo: 1.25 }

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Most people have no idea what musk actually is.',
  elon: '[playful, fast-paced] And no, not this Musk.',
  clean: '[intrigued, fast-paced] You think it smells like clean laundry. It started as the exact opposite.',
  deer: '[excited, fast-paced] Real musk came from a small deer, high in the mountains of Asia. A deer with fangs.',
  pod: '[intrigued, fast-paced] Only the males carry it, in a pod of about twenty-five grams. One kilo took more than forty of them.',
  gold: '[excited, fast-paced] And for centuries, it was worth more than its weight in gold.',
  silk: '[curious, fast-paced] Seventeen centuries ago, a merchant on the Silk Road wrote home about thirty-two pods of musk.',
  josephine: '[excited, fast-paced] Empress Joséphine filled her rooms with it. Napoleon complained. Forty years after she died, her dressing room still smelled of musk.',
  protected: '[serious, fast-paced] But it cost so many deer that, by nineteen seventy-nine, every musk deer species was protected.',
  tnt: '[intrigued, fast-paced] The rescue came from the strangest place. In eighteen eighty-eight, a chemist chasing a stronger explosive made the first synthetic musk instead.',
  nobel: '[curious, fast-paced] Then another chemist cracked the real molecule: a giant ring of carbon. He later won a Nobel Prize.',
  laundry: "[excited, fast-paced] Today, synthetic musk is in perfume, shampoo, and your fabric softener. That clean laundry smell? That's musk.",
  data: "[intrigued, fast-paced] It's now the most-used note in our catalogue: in fifty-two thousand perfumes. More than vanilla. More than rose.",
  app: '[warm, fast-paced] Open musk in the Scent Atlas notes library, and see every perfume built around it.',
  cta: '[friendly, fast-paced] Comment your favourite musk perfume. And follow for the next one.',
}
