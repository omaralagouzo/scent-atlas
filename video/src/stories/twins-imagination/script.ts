// The most-copied series: Louis Vuitton Imagination (owner pick 2026-12-08: "deeper research on all the possible dupes,
// not just the ones in our catalog"). The episode shape: the original's story, then the twins people reach for most on
// a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table (owner: a twin is what the community calls one): 22 confirmed or
//   likely twins (twins.json, built by scripts/twins_curate.py from the research file imagination.json; left out: Scentedelic
//   (no bottle photo), OLFx (only self-promoted), MPF Artistry (2020, a year before the original), Caline Pure Vision
//   Homme (in our catalogue's table, called a twin nowhere)). 18 houses; UAE 13, USA 5, Spain 2 (Zara), Australia 1
//   (Bujairami, Sydney: our Bujairami episode) = four continents (Jo Milano Paris's country unverified, either way still
//   four continents).
// - Jacques Cavallier Belletrud: born in Grasse (1962), family of perfumers, worked in Grasse perfume factories from age 10
//   (en.wikipedia.org/wiki/Jacques_Cavallier); LV hired him from Firmenich in 2012 to build its perfume line from zero,
//   first LV fragrances 2016 (fr.wikipedia.org/wiki/Jacques_Cavallier).
// - Imagination: 2021, citron / bergamot / orange, neroli, ginger, cinnamon, black tea, ambroxan, guaiac, olibanum (LV
//   product pages via snippets; montagneparfums.com notes list; Fragrantica).
// - Price: $360 for 100 ml at LV US (OLFx citing LV US, Oct 2026); sold only by LV.
// - First twin the same year: Dua Fragrances #Imagine, 2021 (catalogue year). Zara Sunrise On The Red Sand Dunes (2023),
//   GBP 29.99.
// - Podium (research top 3): #1 Arabiyat Prestige Marwa (noseyourscent 2025 test "most accurate", 234K views; Scento and
//   ScentClones #1; ~$45 on screen, $40-46 at retailers); #2 Jo Milano Game of Spades Full House (won noseyourscent's
//   8-clone test, 709K views; PickMyClone 81%; $65-80); #3 Al Haramain Amber Oud Aqua Dubai (runner-up in that test; the
//   most-voted twin on Fragrantica, 3,737 votes; ~$40-45). $45 / $360 = one eighth.
// - Clips: @noseyourscent TikTok (LV store 7593890157862980877; clone test 7516661891104623903).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty-two perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Imagination. Twenty-two twins, from eighteen houses, on four continents.",
  grasse: '[curious, fast-paced] Its perfumer, Jacques Cavallier, grew up in Grasse, the perfume capital of the world, and was working in its perfume factories at ten.',
  origin: '[curious, fast-paced] Louis Vuitton hired him to build its perfumes from zero. In twenty twenty-one, he made this one. Citrus and black tea, over ambroxan.',
  price: '[intrigued, fast-paced] In the US, a hundred millilitres is three hundred and sixty dollars, and only Louis Vuitton sells it.',
  first: '[curious, fast-paced] No wonder the twins came fast. The first one landed the same year. Even Zara made one.',
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Al Haramain's Amber Oud Aqua Dubai. Number two: Jo Milano's Game of Spades Full House. And number one: Arabiyat Prestige's Marwa. About forty-five dollars. An eighth of the price.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
