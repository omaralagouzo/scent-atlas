// The most-copied series: Louis Vuitton California Dream (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (california-dream.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 34
//   found, 28 shown from 28 houses (no photo: La Señora Borde, Similar Parfum, Esenzzia; no bottle photo: Arum Noir,
//   Varnevoo; Dua's second twin has a myth word in its name and is left out). Known countries: Spain, USA, Australia,
//   UAE, UK, Mexico, Indonesia, Germany = 8.
// - 2020, the fourth LV Cologne Perfume, Jacques Cavallier Belletrud (NST Perfume, Parfumo).
// - LV's 2026 Alex Israel road-trip film: the bottle on a car hood, LA skyline then the sunset road (@louisvuitton).
// - Cavallier: "California and Los Angeles are my second home. I love the sunset in Malibu" (Men's Folio). Notes:
//   mandarin, pear, ambrette, benzoin, musk (Parfumo).
// - Alex Israel designed the packaging (his "Sky Backdrops" sunset gradient): "for the first time, that collaborative
//   spirit has been extended into the realm of fragrance" (W Magazine, 2020).
// - Podium (research top 3): #1 Velixir's twin (its name is a myth name, so "Velixir's version"; a 246K-view
//   head-to-head TikTok), #2 Volare Moroccan Dream (~$45 vs $265-$295 for LV), #3 Bujairami Ocean Eyes (a staple of
//   TikTok "dupe wars"; maker: "Inspired by California Dream").
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twenty eight perfumes, all trying to smell like this one pink bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's California Dream. Twenty eight twins, from twenty eight houses, in eight countries.",
  drive: "[curious, fast-paced] In Louis Vuitton's own film, it rides the hood of a car through Los Angeles, at sunset.",
  origin: '[intrigued, fast-paced] Jacques Cavallier calls LA his second home. So he bottled a Malibu sunset: mandarin, pear and ambrette.',
  box: '[curious, fast-paced] And the box? A sunset by Los Angeles artist Alex Israel: the first time Louis Vuitton brought its artists into perfume.',
  favs: "[excited, fast-paced] Number three: Bujairami's Ocean Eyes, a regular in TikTok's dupe wars. Number two: Volare's Moroccan Dream, about forty five dollars, against nearly three hundred. And number one: Velixir's version, from a side-by-side with a quarter of a million views.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
