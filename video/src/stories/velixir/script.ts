// Voiceover for "Velixir: the scent route, reversed" (v2, owner brief 2026-11-30): positive brand story, real
// bridges between sections, no deity / myth names, nothing about reviews; ends on the app + a comment CTA.
// Tone: the curious storyteller. Facts and sources (kept here, never on screen):
// - 1667 Treaty of Breda: the Dutch kept Run (Banda Islands, Indonesia), the English kept New Amsterdam (Manhattan).
//   atlasobscura.com/articles/island-traded-for-manhattan · nbcnews.com/news/world/why-banda-islands-were-once-more-valuable-manhattan-n787006
// - Banda: for centuries the world's main source of nutmeg (en.wikipedia.org/wiki/Banda_Islands).
// - Indonesia supplies around 90% of the world's patchouli oil (dsm-firmenich patchouli page; FAO/AGRIS record).
// - Velixir: Jakarta, Indonesia; founded by two brothers to bring Indonesian perfumery to the world stage (brand's
//   catalogue, Feb 2026); "over 210,000 bottles in 9 months" (brand's claim, said as "they say"); 172 retail stores in
//   Indonesia, more than 10 countries (velixirparfums.com/pages/about-us).
// - Jakarta launch at Beautyhaul, Grand Indonesia, 30 Apr 2026: queue before the mall opened, one bottle per person,
//   the bestseller nearly sold out within minutes (beautyhaul.com blog).

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[curious] In sixteen sixty-seven, the Dutch gave up Manhattan... to keep one tiny island in Indonesia.',
  nutmeg: '[intrigued] Because of what grew there. Nutmeg. For centuries, the world sailed to Indonesia for its scents.',
  patchouli: "[measured] It still does. Around ninety percent of the world's patchouli oil comes from Indonesia.",
  signed: '[thoughtful] But the bottles were always signed somewhere else. Until two brothers in Jakarta started Velixir.',
  mission: '[warm, storytelling] Their mission: bring Indonesian perfume to the world stage, in one faceted bottle, and a whole spectrum of colours.',
  launch: '[curious] Then came launch day.',
  queue: '[intrigued] People queued before the mall even opened. One bottle each. Their bestseller nearly sold out in minutes.',
  sold: '[measured] They say over two hundred thousand bottles sold in nine months, through a hundred and seventy-two stores across Indonesia.',
  bridge: "[curious] But the queue didn't stay in Jakarta.",
  world: '[warm] Creators around the world started unboxing them. Today, the brand reaches more than ten countries.',
  reversed: "[thoughtful] Three and a half centuries after the world sailed in for nutmeg, Indonesia's scent is sailing back out.",
  app: '[warm] Own a Velixir? Put it on your display wall in Scent Atlas, add your friends, and compare shelves.',
  cta: "[friendly] Comment the word Velixir, and we'll send you the link. And follow for the next one.",
}
