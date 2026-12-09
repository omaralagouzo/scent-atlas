// "Behind the Nose, Episode 4: Top Frag" (owner's pick, 2026-12-06). Research: scratchpad nose/topfrag.md.
// Sources (all read 2026-12-06):
// - @topfrag.official TikTok profile: 111,557 followers, 3,970,075 likes, 432 videos; account created 20 Aug 2025.
// - First TikToks 17 Oct 2025 (Frag Wars, blindfolded: 7562226476360240402). First Frag Off 18 Oct 2025
//   (7562596314865863954): 98.6K views vs 3.6K-10K for every other video that week.
// - Most-viewed TikToks: Frag Off 1.8M (15 Mar 2026, 7617419132140588305), 1.7M (21 Feb 2026); 9 of their top 10 are
//   Frag Offs (TikTok listing via yt-dlp). Series titles: Frag Wars, Locked In, Layer Up (their own shouted openers).
// - Rayhaan Frag Off (15 Oct 2026, 7696919160613244166): "If I win you buy 50 pieces and give them to your followers";
//   final score 5-4. Giveaway video (31 Oct 2026, 7702744102030380294) thanks "Khaled, the owner of Rayhaan, for losing
//   the Frag Off", "We just hit 100,000 followers".
// - Top 10 of all time (1 Dec 2026, 7714275379866832148): #1s LV Imagination and Byredo Animalique ("the best scent
//   I've ever tried"); LV California Dream on the lists.
// - Favourite inspired scent: Velixir's California Dream inspiration (16 Aug 2026, 7674541605579279637, "number one
//   dupe of all time at the moment"). Its name is a myth name: never said or captioned (playbook rule 2).
// v2 (owner, 2026-12-09: "the part talking about their favourite scents [is] very late, and we don't mention their names
// … talk more about the guys themselves and less about the views"; mention Secretions Magnifique and the Red Door joke):
// - Names: Q&A (24 Jul 2026, 7659320459812556048, 20.8 s): "My name is Saoud, his name's Imad"; their own on-screen captions
//   spell them "Saood" (in the cap) and "Emaad", as does the card "Inspired of." made for "Top Frag, Saood and Emaad"
//   (Khadlaj launch video, 1 Nov 2026, 7703158793332428052, ~70 s). We use their own spelling.
// - Q&A: "interested in fragrance since like high school"; collection: "We try to get good deals. We keep the ones we
//   like. We sell the ones we don't like." First sniff again: Saood "Babycat … still my top three to this day"; Emaad
//   "Dior Sauvage, because that really started off for me". One fragrance for life: both say Imagination. Emaad's #1 of
//   all time: Byredo Animalique (Top 10, 7714275379866832148).
// - Secretions Magnifiques (Etat Libre d'Orange): "absolutely disgusting" (Top or Drop, 7655270787057716497, 22-28 s);
//   Q&A question "Would you purchase 100ml secretion magnifique?" from the fan "on YouTube every single day" (62-75 s).
// - Red Door (Elizabeth Arden): Q&A opens on "Why do you hate red door" ("We're not starting with this question");
//   "day 2 of asking for the red door review" -> "You're only on day two. I want to see day 1000." (115-122 s). Sketch
//   with @fragrancekyle (7674931168508349717): he threatens to give away "their biggest gatekept secret, Red Door"; they
//   call him: "do not open that fragrance no matter what".
// - v1's stats (follower counts, monthly views) are cut; the Frag Off and Rayhaan peaks stay.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[excited, fast-paced] Two guys, two blotters, one sniff: first to name the perfume wins. That's Top Frag.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode four: Saood and Emaad.',
  who: '[curious, fast-paced] Into fragrance since high school, they built their shelf on deals: keep what they love, sell the rest.',
  first: '[warm, fast-paced] Sauvage started it all for Emaad. Saood fell for Babycat, and it is still in his top three.',
  life: '[playful, fast-paced] One fragrance for life? Both say Louis Vuitton Imagination. But Emaad\'s number one of all time is Byredo Animalique.',
  hate: "[amused, fast-paced] The one they can't stand? Secretions Magnifique. So one fan asks them, every single day, if they'd buy a hundred mils of it.",
  reddoor: "[playful, fast-paced] And then there's Red Door. Fans keep asking why they hate it, and beg for a review. Their answer: I want to see day one thousand.",
  leak: '[intrigued, fast-paced] One creator even threatened to leak it as their best-kept secret. They called him: do not open that bottle.',
  turn: '[curious, fast-paced] But one game made them: Frag Off. Nine of their ten biggest videos are Frag Offs.',
  rayhaan: '[intrigued, fast-paced] They even beat the owner of Rayhaan at naming his own perfumes, five to four: fifty bottles for their followers.',
  app: '[warm, fast-paced] Imagination is in Scent Atlas: open it, and see what smells closest.',
  cta: '[friendly, fast-paced] So, which perfume could you name in one sniff? Comment it.',
}
