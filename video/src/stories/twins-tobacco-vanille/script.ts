// The most-copied series: Tom Ford Tobacco Vanille (owner pick 2026-12-08). The episode shape: the original's story (an
// old-world men's club, "pipe tobacco", the formula, the price then and now, a new sibling), then the twins people reach
// for most on a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 21 confirmed or likely twins (twins.json, built by
//   scripts/twins_curate.py from tv.json: dupe guides (Dupe.com, Fragplace, Scento, Osmoz), clone spreadsheets, retailer
//   and maker "inspired by" listings). Left out: note-only matches nobody calls a twin (Flavia Vanilla & Tobacco,
//   Nuancielo Efrate), a Tonka Cola twin (Fragrance World Tabac N' Coke), and three twins with no usable photo (Divain-196,
//   Oil Perfumery's oil, Reminiscence Tonka). 18 houses; USA 6, UAE 5, Spain 2, UK 2, Germany 2, Italy, Sweden,
//   Netherlands, Egypt 1 each (catalogue).
// - March 2007, one of the 12 original Private Blend fragrances; launch copy: "a modern take on an old world men's club";
//   Tom Ford: "Tobacco Vanille smells like pipe tobacco" (nstperfume.com 2007). Perfumer Olivier Gillotin.
// - Notes: tobacco leaf, spices, ginger; tonka, tobacco blossom, vanilla, cacao; dried fruits, woods (tomfordbeauty.com).
// - Price: $165 for 50 ml in 2007 (nstperfume); $300 for 50 ml today (tomfordbeauty.com, Sephora US).
// - 2026 sibling: Tobacco Chocolat (Tom Ford Beauty, Aug 2026 launch).
// - Podium (research top 3): #1 Maison Alhambra Tobacco Touch (Dupe.com's top pick, #1 on Fragplace, Scento's best budget;
//   about $20-30); #2 Pendora Scents Charuto Tobacco Vanille ("most faithful" affordable one, Scento / Dupe.com; carries
//   the name); #3 Al Haramain Amber Oud Tobacco Edition (94% on the Dupeluxe clone sheet).
// - Clip: @tomfordbeauty TikTok (Tobacco Chocolat launch 7673150095092665613).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty-one perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Tom Ford's Tobacco Vanille. Twenty-one twins, from eighteen houses, in nine countries.",
  club: "[curious, fast-paced] Tom Ford pitched it as an old-world men's club. His own description? It smells like PIPE tobacco.",
  origin: '[curious, fast-paced] Olivier Gillotin built it in twenty oh-seven: tobacco leaf and spice, over vanilla and cacao.',
  price: "[intrigued, fast-paced] At launch, fifty millilitres cost a hundred and sixty-five dollars. Today, it's three hundred.",
  sibling: '[intrigued, fast-paced] And this year, it finally got a sibling: Tobacco Chocolat.',
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Al Haramain's Amber Oud Tobacco Edition. Number two: Pendora's Charuto. It even carries the name. And number one: Maison Alhambra's Tobacco Touch.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
