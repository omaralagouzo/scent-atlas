// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Nouveau Monde
// (2018, Jacques Cavallier Belletrud), one of LV's first five men's perfumes. Research: nouveau-monde.json. Sources
// (never on screen):
// - LV's own text (quoted in full by Scent Advice): "the astonishing and unexpected encounter of oud and cocoa"; a tribute
//   to explorer Pierre Savorgnan de Brazza, "one of Louis Vuitton's first clients, who travelled throughout Africa with his
//   custom-made Brazza trunk-bed". No year said (sources conflict).
// - Elle Belgium (June 2018): inspired by a Mayan chocolate he tasted one evening in Guatemala, cocoa, spices, water and
//   honey, no milk (also Robb Report SG, Tatler).
// - Ape to Gentleman, Wallpaper*, i-D: natural cocoa from Ivory Coast, transformed in Grasse. Elle Belgium: oud from a
//   small family distillery in Bangladesh, with saffron.
// - Twins (maker / retailer pages): Dua The New World, Bujairami World Power, CA Perfume Monde Nouveau, Maison Alhambra
//   Jean Lowe Fraiche (ex-Nouveau).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Nouveau Monde. One of Louis Vuitton's first perfumes for men. And it started with a single cup of chocolate. So where did he drink it?",
  trunk: '[curious, fast-paced] The name means New World. It honours one of Louis Vuitton\'s first clients: an explorer who crossed Africa with a trunk that unfolds into a bed.',
  cocoa: '[intrigued, fast-paced] And the chocolate is real. Natural cocoa from Ivory Coast, turned into a perfume material in Grasse.',
  oud: '[warm, fast-paced] Against it, a rare oud from a small family distillery in Bangladesh. Louis Vuitton calls it an unexpected encounter.',
  notes: '[warm, fast-paced] Saffron on top, cocoa at the heart, and oud and leather deep down.',
  twins: '[curious, fast-paced] Four houses have copied it: Dua, Bujairami, CA Perfume, and Maison Alhambra.',
  payoff: '[intrigued, fast-paced] So, that cup of chocolate? One evening in Guatemala, he tasted a Mayan chocolate: cocoa, spices, water and honey, no milk. And he bottled it, with oud.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite chocolate perfume.',
}
