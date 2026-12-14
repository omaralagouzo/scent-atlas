// The most-copied series: Louis Vuitton On The Beach (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (on-the-beach.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 9
//   twins from 9 houses; known countries USA 3, Australia 2, UAE 1, UK 1 (ASTEN and Gold Star not settled, so "at least
//   four").
// - April 2021, the fifth of LV's California Cologne Perfumes, unisex, Jacques Cavallier Belletrud (LV, Fragrantica).
// - LV's 2024 animation: a hand grabs the setting sun, which becomes the bottle (@louisvuitton TikTok, 205.8K views).
// - Yuzu from Japan (a special distillation), neroli from Tunisia, rosemary, thyme: a sunny day on the sand (LV copy,
//   press snippets).
// - The sunset gradient is by Los Angeles artist Alex Israel, from his Flats paintings (Whitewall, verified).
// - Podium (research top 3): #1 Volare Santorini Beaches (a 1.5M-view TikTok on one brand cloning seven LV scents),
//   #2 Dua #BeachVibes (out 1 July 2021, three months after the original), #3 ASTEN By The Seashore (its line is
//   called Luxe Vision: "LV"). Eiza Gonzalez's campaign is not shown (body paint).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Nine perfumes, all trying to smell like this one sunset bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's On The Beach. Nine twins, from nine houses, in at least four countries.",
  sun: "[curious, fast-paced] In Louis Vuitton's own film, a hand grabs the setting sun, and it turns into this bottle.",
  origin: '[intrigued, fast-paced] Jacques Cavallier built it on yuzu from Japan, with neroli, rosemary and thyme: a sunny day on the sand.',
  sunset: '[curious, fast-paced] And that sunset on the glass? It was painted by Los Angeles artist Alex Israel.',
  favs: "[excited, fast-paced] Number three: ASTEN's By The Seashore, from a line called Luxe Vision. Yes: L, V. Number two: Dua's Beach Vibes, out just three months after the original. And number one: Volare's Santorini Beaches, from a TikTok with one and a half million views.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
