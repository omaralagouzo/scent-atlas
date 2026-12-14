// The most-copied series: Louis Vuitton Attrape-Rêves (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (attrape-reves.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 18 confirmed
//   twins from 18 houses; known countries USA 7, UAE 4, Australia 2, Spain 1, Indonesia 1 (Qawafi, HK Perfumes and Yom &
//   Layl: country not found, so "at least five countries"). Velixir's twin is said and shown as "Velixir's version" (its
//   product name is a deity's: playbook rule 2; the plaque is blurred). Not counted: 6 likely, numbered shops (Dupe Spot,
//   Palermo, Perfume Parlour, Oil Perfumery, MB Royal, Scentora, Eden, AW Scents). Rejected: Bharara Queen, Nuancielo Rêveur.
// - "Attrape-Rêves" = dream catcher; LV's ninth perfume, September 2018; Cavallier: "the euphoria one gets when gazing at a
//   burst of shooting stars" (LV / LVMH press).
// - The heart: an African cacao flower, "elegant peony mingling with raw cocoa powder", lychee (LV copy); Cavallier: "a
//   dialogue between precious ingredients that, in theory, have no reason to cohabit" (LV).
// - The campaign: LV's first-ever fragrance film, directed by Sam Mendes, with Emma Stone (LVMH; Marie Claire). No faces shown.
// - Podium (research top 3): #1 Rayhaan Divine (a 393K-view side-by-side, @perfumesiren), #2 Qawafi Voyage Nova (the 2026
//   TikTok Shop breakout, 273K views), #3 Dossier Woody Lychee ("Inspired by Louis Vuitton's Attrape-Rêves", Dossier).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Eighteen perfumes, all trying to smell like this one pink bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Attrape-Rêves. Eighteen twins, from eighteen houses, in at least five countries.",
  name: '[curious, fast-paced] The name is French for dream catcher. Its perfumer wanted the rush of watching shooting stars.',
  origin: '[curious, fast-paced] Jacques Cavallier made it in twenty eighteen: lychee and peony, over a surprise.',
  cocoa: "[intrigued, fast-paced] Raw cocoa. Chocolate, in a luxury floral. In his words, ingredients with no reason to live together.",
  film: "[curious, fast-paced] And its campaign was Louis Vuitton's first ever perfume film, directed by Sam Mendes, the man behind Skyfall.",
  favs: "[excited, fast-paced] So which twins get closest? Number three: Dossier's Woody Lychee. Number two: Qawafi's Voyage Nova, the TikTok Shop hit. And number one, with a side-by-side near four hundred thousand views: Rayhaan's Divine.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
