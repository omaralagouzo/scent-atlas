// The most-copied series: Xerjoff Erba Pura (owner pick 2026-12-08). The episode shape: the original's story (born under a
// sister brand, the house's name, the formula, the price), then the twins people reach for most on a podium.
// Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 33 confirmed or likely twins (twins.json, built by
//   scripts/twins_curate.py from erba.json: community "reminds me of" votes, dupe guides, retailer "inspired by" listings,
//   maker-declared dupes). Left out: loose alternatives and hybrids (Dua Nectar of Bois Oudh, Swiss Arabian Shaghaf Oud
//   Ahmar, Lattafa Eternal Oud), the #1 twin's own flanker, Jo Milano Game of Spades King (a Bharara King twin), contested
//   votes (Amber Oud Private Edition), a body spray (Volare Esta Puro), and 17 weak catalogue links with no dupe source.
//   31 houses; UAE 21, USA 3, Spain 2, Brazil 2, Saudi Arabia 1, Poland 1.
// - Born in 2013 under Sospiro, the sister brand Xerjoff's founder Sergio Momo set up (~2010-11), with Melodia, Andante,
//   Adagio; "sospiro" is Italian for "sigh" (nstperfume.com 2013; catalogue: Sospiro Erba Pura, 2013). Re-released under the
//   Xerjoff name in 2019 (catalogue: Xerjoff Erba Pura, 2019).
// - The name Xerjoff: from "Joff", a nickname from Momo's grandmother; English colleagues turned it into "Sir Joff"
//   (research erba.json, verified). Xerjoff is from Turin.
// - Perfumers Christian Carbonnel and Laura Santander; Sicilian orange and lemon, Calabrian bergamot, a Mediterranean fruit
//   basket, white musk, Madagascar vanilla, amber (Xerjoff product page; Fragrantica).
// - Price: $290 for 100 ml in the US (Luckyscent); EUR 245 on Xerjoff's own site.
// - Podium (research top 3): #1 Al Haramain Amber Oud Gold Edition (1,297 Fragrantica "reminds me of Erba Pura" votes,
//   nearly double any other twin; about $45-60); #2 Lattafa Ana Abiyedh (713 votes, about $20-25); #3 Maison Alhambra Philos
//   Pura ("Pura" in its name and a velvet bottle "almost identical" to Erba Pura's; about $16-30).
// - Clips: @xerjoffofficial TikTok (the turquoise V bottle on velvet 7434924902219582752; Sergio Momo 7467548538528926998).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirty-three perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Xerjoff's Erba Pura. Thirty-three twins, from thirty-one houses, in six countries.",
  sigh: "[curious, fast-paced] It was born in twenty thirteen, under a sister brand called Sospiro. That's Italian for sigh. Six years later, Xerjoff put it under its own name.",
  joff: "[intrigued, fast-paced] And the name Xerjoff? The founder's grandmother called him Joff. His English colleagues made it Sir Joff.",
  origin: '[curious, fast-paced] Inside: a basket of fruit and Sicilian citrus, over white musk and vanilla.',
  price: '[intrigued, fast-paced] In the US, a hundred millilitres is about two hundred and ninety dollars.',
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Maison Alhambra's Philos Pura. It even copies the bottle. Number two: Lattafa's Ana Abiyedh. And number one: Al Haramain's Amber Oud Gold Edition.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
