// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Étoile Filante
// (2021, Jacques Cavallier Belletrud). Research: etoile-filante.json. Sources (never on screen):
// - Cavallier (LV press via Dossier, Wallpaper, Wonderland): 'Osmanthus absolute was my first revelation among raw
//   materials when, at 11, I discovered it in my father's laboratory in Grasse.' 'At nightfall, all around the stalls in
//   the flower market, this original, suave scent of osmanthus and magnolia would waft through the air… pairing those
//   two elements from nature seemed to me self-evident.' (China; the city is not stated.)
// - Osmanthus harvest: branches beaten with long sticks so the flowers drop onto sheets; ~3,000 kg of flowers for ~1 kg
//   of absolute (industry sources in research).
// - LV: osmanthus's 'fruity nuances of apricot and cassis… as delicate as peach skin'; a sun-ripened strawberry on top.
// - Twins (maker pages), all named after a star: Dua Wish on a Star, Alexandria Shooting Star, Bujairami Falling Star.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Étoile Filante. Its perfumer first smelled its heart at eleven, in his father's lab. Years later, he found it again, far from home. Where?",
  beaten: "[intrigued, fast-paced] That heart is osmanthus, and it isn't picked: workers hit the branches with long sticks, and the tiny flowers rain down. About three thousand kilos make one kilo of absolute.",
  fruit: '[warm, fast-paced] Louis Vuitton says it smells of apricot and cassis, soft as peach skin. With a sun-ripened strawberry on top.',
  notes: '[warm, fast-paced] Strawberry on top, osmanthus and magnolia at the heart, and white musk at the base.',
  twins: '[curious, fast-paced] Three houses have copied it, and all named theirs after a star: Dua, Alexandria, and Bujairami.',
  payoff: '[intrigued, fast-paced] At a flower market in China, at nightfall: osmanthus and magnolia, drifting between the stalls. He said pairing them felt self-evident.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment a smell that takes you straight back to childhood.',
}
