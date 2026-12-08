// The most-copied series: Dior Homme Intense (owner pick 2026-12-08). The episode shape: the original's story (iris, a
// note long linked to women's perfume, at the heart of a men's scent; the 2011 version by the perfumer who later made
// Sauvage; Robert Pattinson), then the twins people reach for most on a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 12 confirmed or likely twins (twins.json, built by
//   scripts/twins_curate.py from dhi.json: dupe guides (Scento), clone sites, maker "inspired by" listings, Fragrantica
//   votes). Left out: other perfumes' clones (Maison Alhambra Exquisite Privé ~ Gentleman Réserve Privée, Maison Asrar Wood
//   Intense ~ Dior Homme Parfum, Zara Imperial Purple), unsourced links, and two twins with no usable photo (Armaf Futura
//   La Homme, a box shot; Câline Divine Hero). 11 houses; UAE 9, USA 2, Spain 1.
// - Dior Homme (2005) put iris, a material long linked to women's perfume, at the centre of a men's scent (research
//   dhi.json, verified). Reviewers describe the iris as powder and lipstick (verified).
// - Dior Homme Intense 2011 by François Demachy, Dior's perfumer from 2006, who created Sauvage in 2015 (catalogue
//   perfumers; research). Notes: lavender; iris, ambrette, pear; Virginia cedar, vetiver (Fragrantica / Dior).
// - Robert Pattinson has been the face of Dior Homme since June 2013 (Dior; press); still filming for it in 2026
//   (@diorbeauty TikTok).
// - Podium (research top 3, #3 swapped for the all-photo alternative): #1 Al Wataniah Kayaan Classic ("undisputed king
//   of the DHI DNA", about $25); #2 Maison Alhambra Dark Door Intense (sold as "inspired by Dior Homme Intense"); #3 Pendora
//   Scents Camaro Homme Intense (confirmed twin, about EUR 16-25).
// - Clip: @diorbeauty TikTok (Pattinson's New York film 7598877390525205782).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twelve perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Dior Homme Intense. Twelve twins, from eleven houses, in three countries.",
  iris: "[curious, fast-paced] Its secret is iris, a note long kept for women's perfume. Dior put it at the heart of a men's scent. People say it smells like lipstick.",
  origin: '[curious, fast-paced] This version came in twenty eleven: lavender and iris, over cedar and vetiver.',
  sauvage: '[intrigued, fast-paced] Its perfumer, François Demachy, went on to make Sauvage four years later.',
  face: '[intrigued, fast-paced] And since twenty thirteen, its face has been Robert Pattinson.',
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Pendora's Camaro Homme Intense. Number two: Maison Alhambra's Dark Door Intense. And number one: Al Wataniah's Kayaan Classic.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
