// The most-copied series: Louis Vuitton City of Stars (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (city-of-stars.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 12
//   confirmed twins from 11 houses (Bujairami twice); known countries USA 4, UAE 3, Australia 2, Indonesia 1, UK 1 (MAD
//   Parfumeur: not found, so "at least five countries"). Velixir's twin carries a myth name: "Velixir's version", its
//   plaque blurred (playbook rule 2). Not counted: 13 likely (numbered impression shops, single-source twins); rejected:
//   Hawas Sapphire, Island Dreams (a Symphony twin), Chez Pierre "Stars".
// - April 2022, the fourth chapter of LV's Cologne Perfumes (NST Perfume); unveiled on the roof of the Academy Museum of
//   Motion Pictures, Los Angeles (Whitewall).
// - The idea came from a night out in LA with Alex Israel; Cavallier: "I want to create an eau de cologne with the
//   sensuality of the night." Five citruses from three countries, blood orange leading (Harper's Bazaar Arabia).
// - Alex Israel: "It's a city made of stars. Its people are stars." His painting is on the box, case and trunk (Harper's
//   Bazaar Arabia; Whitewall).
// - v2 (2026-12-16, owner): twins = research city-of-stars-v2.json, confirmed + likely: 29 twins from 27 houses in 7
//   known countries (Bujairami and Khadlaj twice each); 4 with no photo are counted but kept off the walls (Arabiva Stellar
//   Reverie, Ether Perfumes Stars City, Milestone Shining City, Perfume Parlour Twilight Town). Velixir's twin is said by
//   its product name, Asteria (owner, 2026-12-16; no mention of any god).
// - Podium = the owner's top 3, closest to the original: #1 Velixir Asteria, #2 Khadlaj Onyx Galaxy, #3 Bujairami Houdini.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty nine perfumes, all trying to smell like this one sunset bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's City of Stars. Twenty nine twins, from twenty seven houses, in seven countries.",
  night: '[curious, fast-paced] It started with one night out in Los Angeles. Its perfumer wanted a cologne with the sensuality of the night.',
  origin: '[curious, fast-paced] Jacques Cavallier packed in five citruses from three countries, led by blood orange.',
  stars: '[intrigued, fast-paced] Then Alex Israel painted its box. In his words: a city made of stars, and its people are stars.',
  launch: "[curious, fast-paced] And it was unveiled on the roof of Hollywood's own movie museum.",
  // v5 (owner, 2026-12-24): no ranking. The top fragrances inspired by City of Stars, in no particular order, five of them
  // (known, rated and called close: Asteria, Houdini, Golden Hour, Starlit City, City of Angels); Asteria by name only.
  favs: "[excited, fast-paced] So here are the top fragrances inspired by City of Stars, in no particular order: Velixir's Asteria, Bujairami's Houdini, Volaré's Golden Hour, ALT's Starlit City, and Alexandria's City of Angels.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
