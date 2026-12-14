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
// - Podium (research top 3): #1 Bujairami Houdini (a 162.6K-view review, "the only clone"), #2 Velixir's version (the
//   2026 TikTok Shop pick), #3 Volare Golden Hour (Lattafa's sister brand; a 102.9K-view TikTok).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twelve perfumes, all trying to smell like this one sunset bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's City of Stars. Twelve twins, from eleven houses, in at least five countries.",
  night: '[curious, fast-paced] It started with one night out in Los Angeles. Its perfumer wanted a cologne with the sensuality of the night.',
  origin: '[curious, fast-paced] Jacques Cavallier packed in five citruses from three countries, led by blood orange.',
  stars: '[intrigued, fast-paced] Then Alex Israel painted its box. In his words: a city made of stars, and its people are stars.',
  launch: "[curious, fast-paced] And it was unveiled on the roof of Hollywood's own movie museum.",
  favs: "[excited, fast-paced] So which twins get closest? Number three: Volare's Golden Hour. Number two: Velixir's own version. And number one, with a review past a hundred and sixty thousand views: Bujairami's Houdini.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
