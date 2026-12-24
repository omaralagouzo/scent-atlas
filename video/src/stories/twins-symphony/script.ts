// The most-copied series: Louis Vuitton Symphony (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (symphony.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 16 confirmed
//   twins from 15 houses (Bujairami twice); known countries USA 7, UAE 3, Indonesia 2, Australia 2, UK 1 (Lunar & Co.: not
//   found, so "at least five countries"). Velixir's twin carries a deity's name: "Velixir's version", its plaque blurred
//   (playbook rule 2).
// - One of the five original Les Extraits (announced 5 July 2021, in stores 7 October 2021), 30% concentration (Yahoo /
//   WWD). The bottle is Frank Gehry's first-ever perfume bottle, designed at 92; the cap is a single sheet of aluminium
//   sculpted into a flower (Dezeen). Gehry: "When you look at it, you say 'Oh!' Then when you smell it, you say 'Ah!'"
//   (Wallpaper).
// - Cavallier Belletrud threw out the top-heart-base pyramid for the collection; Symphony lists three key notes: grapefruit
//   accord, ginger, bergamot (Yahoo / LV).
// - November 2022, Murano Art Edition: the flower hand-blown in Murano glass by Simone Cenedese, EUR 5,000 / 100 ml, 50
//   pieces (Tagwalk; some outlets say 40).
// - Podium (research top 3): #1 Khadlaj Island Dreams (~2M views over three TikToks, the biggest 1.1M), #2 Mykonos
//   Reflection (Indonesia; a 690.7K-view "Best LV Symphony inspired by"), #3 Bujairami Psycho ("Inspired By Symphony").
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Seventeen perfumes, all trying to smell like this one bottle with a metal flower on top.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Symphony. Seventeen twins, from fifteen houses, in at least five countries.",
  cap: '[curious, fast-paced] That flower is one sheet of aluminium, sculpted by Frank Gehry. His first ever perfume bottle, at ninety two.',
  oh: "[intrigued, fast-paced] His brief: when you look at it, you say, Oh! And when you smell it, you say, Ah!",
  origin: '[curious, fast-paced] Jacques Cavallier threw out the usual pyramid, and kept three notes: grapefruit, ginger and bergamot.',
  murano: '[intrigued, fast-paced] Then in twenty twenty two, the flower came in hand blown Murano glass. Fifty bottles, five thousand euros each.',
  // v4 (owner, 2026-12-24): closest to the original, in the owner's order (#1 Reflection Elixir, #2 Psycho; #3 Melody, The
  // Dua Brand's own "inspired by Symphony", two clone guides at about 89-93% similar); Island Dreams stays among the twins.
  // Reflection Elixir (Mykonos, extrait; shop notes grapefruit, bergamot, ginger, rhubarb leaves, peach, ylang-ylang,
  // magnolia, ambroxan, musk, chypre accord) added: 17 twins.
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: The Dua Brand's Melody. Number two: Bujairami's Psycho. And number one: Mykonos' Reflection Elixir.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
