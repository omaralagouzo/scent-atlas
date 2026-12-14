// The most-copied series: Louis Vuitton Moon Tale (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (moon-tale.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 14
//   confirmed twins from 14 houses in 6 countries (USA 8, Australia 2, Indonesia, UAE, UK, Canada). Velixir's twin
//   carries a myth name: "Velixir's version", its plaque blurred (playbook rule 2). Not counted: Orientica Lunar
//   Radiance (likely).
// - China only from October 2025, the "Journey to China" trio, launched at Louis Vuitton Maison Chengdu ("Chengdu
//   Chill"); worldwide in August 2026 (LV / press). Made by Jacques Cavallier Belletrud with his daughter Camille.
// - The bottle: LV's Marc Newson flask crossed with a Chinese snuff bottle; the campaign still stands the trio among
//   antique snuff bottles. Raspberry over a peony accord, magnolia, jasmine sambac, geranium, powdery musks.
// - The copies went global first: Alexandria's Lunar Tale on sale 11 Dec 2025, Dua's Chronicles of the Moon
//   30 Dec 2025, about eight months before LV's worldwide release.
// - Podium (research top 3): #1 Velixir's version (a 385K-view "Moon Tale vs" TikTok), #2 ALT. Fragrances Lunar Story
//   ("the limited edition Moon Tale dupe", $49), #3 Bujairami Moon Splash (an 86K-view TikTok, "first dupe").
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Fourteen perfumes, all trying to smell like this one turquoise bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Moon Tale. Fourteen twins, from fourteen houses, in six countries.",
  china: '[curious, fast-paced] And at first, you could only buy it in China. It launched in Chengdu, in October twenty twenty five.',
  bottle: '[curious, fast-paced] Its bottle is half Louis Vuitton flask, half Chinese snuff bottle.',
  origin: '[intrigued, fast-paced] Jacques Cavallier made it with his daughter, Camille: raspberry, over peony and jasmine.',
  first: '[intrigued, fast-paced] And the twins went global first. Some were on sale eight months before Louis Vuitton took it worldwide.',
  favs: "[excited, fast-paced] Number three: Bujairami's Moon Splash. Number two: Lunar Story, by ALT. Fragrances. And number one, with a side by side near four hundred thousand views: Velixir's own version.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
