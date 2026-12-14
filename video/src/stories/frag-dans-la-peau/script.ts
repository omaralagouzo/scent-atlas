// Fragrance Story, episode 4 (the LV line, owner request 2026-12-14: three more to judge the format): Louis Vuitton
// Dans la Peau (2016). Research: dans-la-peau.json. Sources (never on screen):
// - Cavallier Belletrud, Buro 24/7 Malaysia (12 Jul 2017): "In France, when you're in love with somebody, we say, 'I have
//   you under my skin'"; "most leather in perfumery are made with synthetics"; he asked LV's leather artisans for their
//   leftover bits; had them sent to his brother (raw natural materials) "because I wanted to keep this project a
//   secret"; "We tried steam distillation and classic extraction but those didn't work - it was a disaster"; "we
//   soaked the leather in alcohol. This time, it worked."
// - LVMH press release (22 Aug 2016): "an exclusive infusion of natural cowhide leather from Louis Vuitton ateliers";
//   LV calls the technique a world premiere (A&E World, 2017; said as LV's claim).
// - Notes: LV text via Kafkaesque (almost-candied apricot, jasmine from Grasse, narcissus absolute, "a chorus of
//   musk"); Fragrantica pyramid.
// - Twins (maker pages "inspired by Dans La Peau"): Mod Fragrances Within, Yom & Layl Tenenbaum (sold out).
// - Stills: LV press (Beauty Gazette, Wallpaper*), the Les Parfums film thumbnail (cap macro), DisneyRollerGirl (raw
//   materials trunk, 2016), Olivier Pilcher / Assouline via Tatler Asia (LV leather workshop).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Dans la Peau. There is real Louis Vuitton leather inside this perfume. But you can't squeeze a bag into a bottle. So how did they do it?",
  skin: '[curious, fast-paced] The name means in the skin. In France, when you love someone, you say: I have you under my skin.',
  real: "[intrigued, fast-paced] Most leather notes are built from synthetics. Its perfumer wanted the real thing, so he asked Louis Vuitton's leather artisans for their leftover scraps.",
  secret: '[curious, fast-paced] He had the scraps sent to his brother, who works with raw materials, because he wanted to keep the project a secret.',
  disaster: '[intrigued, fast-paced] They tried steam distillation, then classic extraction. In his own words: it was a disaster.',
  notes: '[warm, fast-paced] Around the leather: almost candied apricot, jasmine from Grasse, then narcissus, and a chorus of musk.',
  twins: "[curious, fast-paced] Only two houses have copied it: Mod Fragrances' Within, and Yom and Layl's Tenenbaum.",
  payoff: '[intrigued, fast-paced] So what worked? After weeks of trials, they simply soaked the leather in alcohol. Louis Vuitton calls it a world first.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite leather perfume.',
}
