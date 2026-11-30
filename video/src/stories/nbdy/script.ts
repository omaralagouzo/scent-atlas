// Voiceover for "NBDY: Nobody's nobody" (owner brief 2026-11-30: the come-up out of nowhere, the packaging, people
// opening it on TikTok, Beautyworld Dubai; the MODERN STORY ARC with a fragrance-first hook). Starts at 70/100: the
// unboxing is on screen from frame 0 and the line drops in mid-story; then stacked peaks (the cracked cap -> Kintsugi
// -> "Nobody" didn't exist in March -> six perfumes in June -> a Dubai master perfumer who was a touring guitarist ->
// 1,300 guests, blocks sold out -> Dubai) with short releases between; the payoff calls back their motto.
// Facts and sources (kept here, never on screen; brand figures said as claims):
// - Packaging (product pages + unboxing clips): a giant green NBDY bag, a black foam block X-taped with NBDY tape,
//   foam cubes holding each frosted bottle; the Block ships with a pair of suede gloves (nbdy.world/products/
//   nbdy-block-symphony-master-collection; nbdy-block-anthology-5-1-set). Both Block sets show SOLD OUT
//   (nbdy.world/collections/nbdy-block, checked 2026-11-30).
// - The cap's crack is deliberate: "Inspired by Kintsugi. Every NBDY design carries one deliberate asymmetry,
//   surrounded by precision." (nbdy.world/pages/newsroom; @nbdyworld video 7702406546306698517).
// - NBDY reads "Nobody"; motto "Nobody's Nobody" (nbdy.world). TikTok @nbdyworld created 2026-03-25 (profile data).
// - Volume I: 27 June 2026, Hextar Tower (Klang Valley); six Extraits; "formulated and tested in Malaysia" for heat and
//   humidity (brand claim) (nbdy.world/pages/newsroom; tipss.my/nbdy-debuts-in-malaysia-...).
// - Founder Shariffuddin Bujang (Pak Din) co-founded a brand sold in 80+ countries (nst.com.my 2021-07; vulcanpost.com).
// - Volume II, 26 Sep 2026: perfumer Christian Provenzano (CPL Aromas' first Master Perfumer, in perfumery since 1971,
//   Dubai-based; a guitarist in a band before perfumery -> "Symphony of Notes") (tipss.my/nbdy-unveils-nobody-vol-2-...;
//   cosmeticsbusiness.com; parfumplusmag.com/?p=4361). "More than 1,300 guests" (brand release via TIPSS).
// - Beautyworld Dubai, 6-8 Oct 2026, DWTC, 220+ fragrance exhibitors (dwtc.com; perfumerflavorist.com). NBDY's
//   presence: the owner's own knowledge + an exhibitor index; no press on results, so no performance figure is said.
// - Names not said or captioned: Atlas Dore, Bhava, Zarya (myth / deity associations).

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] This perfume comes in a block of foam, taped shut, inside a giant green bag... and you open it wearing gloves.',
  crack: '[curious] Dig down to the bottle, and the cap is cracked. Every single one. On purpose.',
  kintsugi: '[thoughtful] The idea comes from Kintsugi, the Japanese art of golden repair: one deliberate imperfection, surrounded by precision.',
  name: "[warm, storytelling] The brand is N, B, D, Y. Say it out loud: Nobody. In March, they didn't even have a TikTok account.",
  launch: '[intrigued] By June, six perfumes, made and tested in Malaysia for the heat. Their founder had already built a brand sold in eighty countries.',
  symphony: '[curious] Three months later, Volume Two, by a Dubai master perfumer with fifty years in the trade... who started out as a touring guitarist. So they called it Symphony of Notes.',
  crowd: '[measured] They say over thirteen hundred guests came to that launch. And the full-collection blocks? Sold out.',
  bridge: "[curious] But the unboxing didn't stay in Malaysia.",
  dubai: '[intrigued] By October, the brand called Nobody was at Beautyworld Dubai, among more than two hundred fragrance houses.',
  payoff: "[warm] Turns out, their motto was right all along. Nobody's nobody.",
  app: "[warm] Can't get one yet? Put its notes into the Scent Atlas pyramid builder, and see what smells closest.",
  cta: "[friendly] Comment the word Nobody, and we'll send you the link. And follow for the next one.",
}
