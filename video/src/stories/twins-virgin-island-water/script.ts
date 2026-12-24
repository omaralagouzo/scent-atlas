// The most-copied series: Creed Virgin Island Water (owner's top-3 batch, 2026-12-16). Sources (never on screen):
// - Twins = research (virgin-island-water.json; confirmed + likely, owner: every big dupe house in); Mykonos Empire counted once as Imperium (the same scent renamed); Eternal Escape, Montagne Buko, Shobi counted, not shown (no usable photo)
// - A sailing trip in the Virgin Islands (Gentleman's Journal; John Lewis). The 2006 / Ginger Island detail is retailer copy: not said.
// - Bottle shaped like a gentleman's hip flask, blue for the Caribbean sea (creedfragrances.com).
// - Olivier Creed and his son Erwin, 2007; lime and coconut (Creed).
// - Countdown = the owner's top 3, closest to the original: Mykonos Imperium (~$60), Rayhaan Aquatica, Bujairami Ibiza. Virgin Island Water $490 / 100 ml (US).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Twenty one perfumes, all trying to smell like this one lime and coconut bottle.",
  reveal: "[intrigued, fast-paced] It's Virgin Island Water, by Creed. Twenty one twins, from nineteen houses.",
  sail: "[curious, fast-paced] It began on a boat: a sailing trip through the Virgin Islands, with the sea air full of lime and coconut.",
  origin: "[warm, fast-paced] Olivier Creed and his son Erwin made it in two thousand seven: zesty lime, over creamy coconut.",
  flask: "[intrigued, fast-paced] And the bottle? Creed shaped it like a classic hip flask, and made it blue, for the Caribbean sea.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: Bujairami's Ibiza. Number two: Rayhaan's Aquatica. And number one: Mykonos' Imperium.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
