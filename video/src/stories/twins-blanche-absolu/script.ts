// The most-copied series: Byredo Blanche Absolu (owner's top-3 batch (Byredo's Absolu line), 2026-12-16). Sources (never on screen):
// - Twins = research (blanche-absolu.json; confirmed): 5 twins, 5 houses. Velixir Ether said by its product name (owner).
// - Ben Gorham built Blanche around the colour white, a scent made with one person in mind (Now Smell This 2009). Who that was is not said.
// - Blanche Absolu, 2025: aldehydes and musk, black pepper; no perfumer credited, so none is named. Its cap is inspired by yakisugi, charred Japanese wood (Tatler; Lampoon).
// - Countdown = the owner's top 3, closest to the original: Velixir Ether, Bujairami Too Damn Clean, Maison Alhambra Afterglow Snowlight. Blanche Absolu $290 / 50 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Five perfumes, all trying to smell like this one clean white musk bottle.",
  reveal: "[intrigued, fast-paced] It's Blanche Absolu, by Byredo. Five twins, from five houses, in five countries.",
  white: "[curious, fast-paced] Byredo's founder built Blanche around the colour white, and made it with one person in mind.",
  origin: "[warm, fast-paced] In twenty twenty five, Byredo turned Blanche up: sparkling aldehydes, over warm musk.",
  cap: "[intrigued, fast-paced] And for the Absolu, the glossy black cap became one inspired by charred Japanese wood.",
  favs: "[excited, fast-paced] So which twins get closest to the original? Number three: Maison Alhambra's Afterglow Snowlight. Number two: Bujairami's Too Damn Clean. And number one, the closest: Velixir's Ether.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
