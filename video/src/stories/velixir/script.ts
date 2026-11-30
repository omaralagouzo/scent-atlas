// Voiceover for "Velixir: is the hype real?" - written first; the video is built on this voice.
// Structure (owner test, 2026-11-30): hook (the feeling) -> super hook (earn the right to teach) -> open loop ->
// body 1 -> rehook -> body 2 -> rehook -> body 3 -> payoff / CTA (close the loop, better than promised).
// Tone: the curious storyteller (skill 2b). Never hyped.
// Facts (research 2026-11-30, see the posting notes):
// - Indonesian brand from Jakarta, launched around 2024-25; scents named after Greek gods; its own catalogue
//   (Feb 2026 PDF) prints "INSPIRED BY ..." for every scent, nine variants inspired by Louis Vuitton.
//   velixirparfums.com/pages/about-us · cdn.shopify.com/.../VELIXIR_CATALOG_X_FG.pdf
// - "over 210,000 bottles in 9 months": the brand's own claim (catalogue) -> said as "they say".
// - Jakarta launch at Beautyhaul, Grand Indonesia, 30 Apr 2026: queue before the mall opened, one bottle per person,
//   the bestseller nearly sold out in minutes (retailer's blog: beautyhaul.com/blog/bikin-heboh-jakarta-...).
// - Engine checks: src/data/velixir.json (fetch_assets.py --story velixir): Icarus -> Blue Talisman #1 of 140,297;
//   Adonis #5, Aphrodite #4, Asteria #3 for their originals; 4 of 15 outside the top 200. By listed notes + accords.
// - Longevity quotes: Fragrantica reviews of Uranus ("will easily last you the entire work day") and Asteria
//   ("only lasts 10 mins on me"), from search snippets: verify on the pages before posting.

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  // 1. hook: the feeling
  hook: '[curious] People queued outside a mall in Jakarta before it even opened... for a perfume named after a Greek god.',
  // 2. super hook: earn the right to teach
  superhook: '[measured] So we ran the whole brand through our engine. Is the hype real?',
  // 3. open loop
  loop: '[intrigued] Three things stood out. The last one, almost nobody talks about.',
  // 4. body 1: the story
  gods: '[storytelling] It\'s Velixir. Barely two years old, from Indonesia, and every scent is a god: Icarus, Adonis, Aphrodite.',
  catalog: "[intrigued] And their own catalogue prints exactly which perfume each god is inspired by. Most often? Louis Vuitton.",
  sold: '[measured] They say they sold over two hundred thousand bottles in nine months.',
  // 5. rehook
  rehook1: '[curious, light] Okay. But are they actually close?',
  // 6. body 2: the receipts
  icarus: '[intrigued] Their bestseller, Icarus. Out of a hundred and forty thousand perfumes, its closest match by notes is Blue Talisman. The exact perfume it copies.',
  top5: '[measured] Adonis, Aphrodite, Asteria: all in the top five for their originals.',
  // 7. rehook
  rehook2: '[curious, light] Okay, one more.',
  // 8. body 3: the part nobody talks about
  miss: "[thoughtful] Not every god lands. Four of the fifteen we checked don't even make our top two hundred.",
  last: '[thoughtful] And reviewers say some last the whole work day. Others, ten minutes.',
  // 9. payoff / CTA: close the loop, better than promised
  payoff: "[measured] So before you buy a god, check the god. Scent Atlas shows what every perfume really sits closest to.",
  close: '[curious] So is printing "inspired by" on every bottle honest? Or just very good marketing?',
}
