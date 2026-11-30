// Voiceover for "Baccarat Rouge 540: 250 bottles" (owner brief 2026-11-30: the MODERN STORY ARC, a fragrance-first
// hook). The story starts at 70/100: the bottle is on screen from frame 0 and the first line drops in mid-story; then
// small peaks stacked one after another (EUR 3,000 crystal -> 540 is a temperature -> "can you make more?" -> sold out
// in under a month -> TikTok -> 54 twins, only one has more -> back into crystal at $28,000), each followed by a short
// release, to the app + comment CTA. Tone: the curious storyteller. Facts and sources (kept here, never on screen):
// - 2013: Baccarat (founded 1764) asked Kurkdjian for a perfume for its 250th anniversary; autumn 2014: 250 crystal
//   bottles at EUR 3,000 each (nstperfume.com/2014/10/03/baccarat-rouge-540-new-fragrance/ · wallpaper.com
//   baccarat-rouge-540-francis-kurkdjian · en.wikipedia.org/wiki/Baccarat_Rouge_540).
// - 540 = 540 degrees C: crystal with 24-carat gold heated to fusion turns Baccarat's golden red (harpersbazaararabia.com
//   history-of-the-hero-maison-francis-kurkdjian-baccarat-rouge-540 · wmagazine.com · openers.jp).
// - Kelly St. John, then VP of beauty at Neiman Marcus, got a bottle as a gift and asked for more; Kurkdjian licensed
//   it into his own square MFK bottle (Wikipedia; dazeddigital.com/beauty/article/70709; wmagazine.com).
// - The first batch was meant to last six months and sold out in under a month (Wallpaper; Harper's Bazaar Arabia).
// - 2021: TikTok's way to "smell rich" (dazeddigital.com/beauty/article/64507); 2023: most-viewed fragrance on TikTok,
//   588.5 million views in 12 months (ThreadSpy ranking via Beauty Packaging 2023-11-30) -> "by one count, nearly six
//   hundred million".
// - Catalogue (scripts/fetch_assets.py story_baccarat_rouge, 140,297 perfumes): 54 known twins of the EDP from 38
//   houses (perfume_dupes); only Creed Aventus has more (82).
// - 2025 Edition Millesime: 54 bottles a year at $28,000 in red crystal (cosmeticsbusiness.com, 2025-09-11).
// - LVMH (not Estee Lauder) took a majority stake in MFK in 2017; "smells like money" has no source: not used.

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] One of the most copied perfumes on earth... was only meant to exist in two hundred and fifty bottles.',
  crystal: "[curious] Crystal ones. Made for Baccarat's two hundred and fiftieth birthday. Three thousand euros each.",
  degrees: "[intrigued] And that number isn't a code. It's a temperature. At five hundred and forty degrees, gold turns crystal red.",
  gift: '[warm, storytelling] Then one bottle went, as a gift, to the head of beauty at Neiman Marcus. Her question: can you make more?',
  square: '[measured] So the perfumer, Francis Kurkdjian, poured it into his own square bottle. The first batch was meant to last six months. It sold out in under a month.',
  tiktok: '[curious] Then TikTok found it.',
  rich: '[intrigued] It became the way to smell rich. By one count, nearly six hundred million views in a single year.',
  twins: '[thoughtful] And everyone wanted their own. Out of a hundred and forty thousand perfumes in our catalogue, it has fifty-four known twins. Only one perfume has more.',
  circle: '[warm] And the original? Ten years later, it went back into crystal. Fifty-four bottles a year... at twenty-eight thousand dollars each.',
  app: '[warm] Curious which twin smells closest? Open it in Scent Atlas, and see what smells like it, ranked.',
  cta: "[friendly] Comment the word Rouge, and we'll send you the link. And follow for the next one.",
}
