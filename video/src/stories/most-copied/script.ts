// Voiceover for "The most-copied perfume on earth" (NUMBERS-07; answers the Baccarat Rouge 540 video's cliffhanger).
// Modern story arc (playbook rules 11-12): the bottle and the number 82 from frame 0, then stacked peaks: the answer
// (Aventus) -> 43 houses -> a 250th anniversary, pineapple and smoke -> batch hunting -> a third of Creed's sales, a
// reported EUR 3.5bn -> the twin with more ratings than the original -> MID-VIDEO comment prompt (original or twin?)
// with an instant rehook -> a new twin every year since 2013 -> payoff -> the app's twins list -> topic CTA (owner,
// 2026-12-01: comment prompts fit the concept; not always "comment X for the link").
// Facts and sources (kept here, never on screen; brand / reported figures said as such):
// - Catalogue (scripts/fetch_assets.py story_most_copied, 140,297 perfumes): Aventus has 82 known twins (perfume_dupes)
//   from 43 houses in 11 countries, the most of any perfume (BR540 54). Twins every year 2013-2026. Ratings: Club de Nuit
//   Intense Man 29,183 vs Aventus 28,444.
// - 2010, Creed's 250th anniversary; notes incl. pineapple, blackcurrant, birch (creedfragrance.com aventus-collection;
//   nstperfume.com/2010/07/14/creed-aventus-new-fragrance/); "smoky notes" (perfumer J.-C. Herault, everfumed.com).
// - Batches: fans track batch codes and smell differences; well-regarded batches "can soar in value" (Business of
//   Fashion 2019 "Meet the Supreme of the Fragrance World"; Glossy 2025; Wikipedia: smokier vs fruitier, fans' claim).
// - "Aventus accounted for 38 percent of the brand's sales in the last fiscal year" (WWD, Oct 2020, via Yahoo).
// - Kering Beaute bought Creed (completed 17 Oct 2023) for a reported EUR 3.5bn (FT via FashionUnited / RTE); L'Oreal
//   now owns Creed (Kering Beaute, 31 Mar 2026) - not said.

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] Eighty-two perfumes... all trying to smell like this one bottle.',
  answer: "[curious] Last time, we asked which perfume has more twins than Baccarat Rouge. Here's the answer: Creed Aventus.",
  count: '[measured] Nothing in our catalogue of a hundred and forty thousand perfumes has more twins. Eighty-two of them, from forty-three houses.',
  origin: "[warm, storytelling] It launched in twenty ten, for Creed's two hundred and fiftieth anniversary. Pineapple on top... and smoke underneath.",
  batches: '[intrigued] Fans say every batch smells a little different, smokier or fruitier. They hunt the codes, and the best early bottles resell for far more than new ones.',
  money: "[measured] In twenty twenty, Aventus alone was over a third of Creed's sales. Then Creed sold, for a reported three and a half billion euros.",
  twist: "[curious] But here's the twist. Its most famous twin, Club de Nuit Intense Man, now has more ratings in our catalogue than Aventus itself.",
  poll: '[friendly] So be honest: original, or twin? Comment which one is on your shelf.',
  yearly: '[thoughtful] Because the copying never stopped. Since twenty thirteen, someone has made a new one every single year.',
  payoff: "[warm] Eighty-two twins later... they're all still chasing the same bottle.",
  app: '[warm] Open Aventus in Scent Atlas, and see all eighty-two, ranked by how sure we are.',
  cta: '[friendly] Then comment the twin you think smells closest. And follow for the next one.',
}
