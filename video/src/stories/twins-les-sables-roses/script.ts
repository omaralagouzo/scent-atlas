// The most-copied series: Louis Vuitton Les Sables Roses (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (les-sables-roses.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 35
//   found, 30 shown from 29 houses (no photo: Esenzzia, La Señora Borde; unusable photo: OPUX, divain, Similar Parfum).
//   Known countries: Spain, Australia, Germany, UK, USA, UAE, France = 7.
// - "Les Sables Roses" = the pink sands (LV copy via ScentAdvice). Launched first in the Middle East, 18 April 2019, at
//   Louis Vuitton in The Dubai Mall (Mojeh).
// - Jacques Cavallier Belletrud: Grasse May rose and Bulgarian rose over oud, saffron, ambergris; "my mother would apply
//   rose water on my face when I was a child every morning" (Mojeh).
// - Louis Vuitton says it is the world's leading buyer of oud for perfumery (brand claim; Cavallier in WWD, 2026).
// - Podium (research top 3): #1 Bujairami Breathless (maker: "Inspired by Les Sables Roses"; A$60 ~ $40 vs ~$395),
//   #2 Emir Lueur d'Espoir Arena (two YouTube dupe reviews; ~$26), #3 Zara N°04 Fashionably London (a 152.7K-view
//   TikTok "Discovered a Zara dupe of Les Sables Roses"). LV's official campaign still (bottle on a dune).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirty perfumes, all trying to smell like this one rose and oud bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Les Sables Roses. Thirty twins, from twenty nine houses, in seven countries.",
  dubai: '[curious, fast-paced] The name means the pink sands. And it launched in Dubai first, at The Dubai Mall, in April twenty nineteen.',
  origin: '[warm, fast-paced] Jacques Cavallier set rose over oud. And the rose is a memory: his mother put rose water on his face every morning.',
  oud: "[intrigued, fast-paced] The oud? Louis Vuitton says it's the world's biggest buyer of oud for perfume.",
  favs: "[excited, fast-paced] Number three: Zara's Fashionably London, from a TikTok with a hundred and fifty thousand views. Number two: Emir's Arena, about twenty six dollars. And number one: Bujairami's Breathless, about forty dollars, against nearly four hundred.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
