// Voiceover for "Behind the Nose, Episode 6: Jaysmellys", v3 (2026-12-13, owner's notes: the series is about the person,
// not his numbers; reworked the way Top Frag went to v2). Who he is first, then his taste, signature, favourite and
// number one; how he rose comes late and short; no view, like or follower counts. Built on the Flan layout (shared kit in
// ../nose/kit.tsx). Positive, fragrance and career only. Facts and sources (never on screen), TikTok @jaysmellys
// (tiktok.com/@jaysmellys/video/<id>):
// - Who he is, in his own words: Instagram bio "Life & Fragrance · London" (seen on screen in his Q&A,
//   7475806958348406038); YouTube about: "Lifestyle, Fragrance, Food. Pretty Much Everything."
// - Q&A, 26 Feb 2025 (7475806958348406038): "What made you start TikTok?" "Just needed purpose, man. I was just bored in
//   life, just going through the motions, doing my normal nine to five. Just wanted to do something a bit different."
//   (54.8-60.7 s, played in his own voice). "What was your first fragrance?" "I can't remember my first exact one, but I
//   know I had Davidoff Cool Water, but my first proper one that I literally wore all the time was Versace Eros."
//   Favourite three houses: "Roja, Goldfield & Banks and Initio" ("I'm never gonna buy nothing from Roja, cause it's too
//   much" in Feb 2025; by Apr 2026 Lost in Paris is his number one, below).
// - Age: "your boy is actually an uncle now, 31 years old" on his birthday, 10 Apr 2025 (7491747472738422038), so 32
//   since April 2026.
// - Not used (unconfirmed or off-limits): his job today (he only says he was doing
//   "my normal nine to five" when he started; not said whether he still does); the first-job answers in the Q&A with
//   TJTalksScents (7478405104115158294: two voices, the speaker of each answer is unclear); TJ is his cousin (same Q&A,
//   about TJ more than him); his university regret (negative, personal); his 2025 personal-story and 2026 health videos.
// - Account created 6 Sep 2023; early posts: blind buy of Azzaro Wanted By Night (15 Sep, 7279004413379775776).
// - The turn: "Womens Perfumes That Men Love - From Cheap To Expensive", 21 Jul 2024 (7394016073135246625).
// - July 2024: "I'll probably got like 35, 40 bottles... You don't need that many in your collection" (7389667945707883808);
//   Apr 2026: "out of my 550 bottle collection, this is actually my number one" (7634600273951984918).
// - "___ in a bottle": date night (js-date-night), holiday (js-holiday), "This is literally rizz in a bottle" (Armani
//   Stronger With You, 7501641733722082582, the cold open).
// - Taste: "It's clean, fresh, and versatile. That's what I love in a fragrance"; "I'm all about my vanillas, gourmands";
//   not his thing: mango, syrupy-sweet scents.
// - Day-to-day signature: Kilian Apple Brandy on the Rocks, "my day to day signature. One of my favourite fragrances of
//   all time" (7469869218637417761).
// - Clive Christian emailed to send him Blonde Amber, his favourite: "never in a million years did I think Clive
//   Christian would send me this" (7521805726591765782).
// - Number one of 550: Roja Lost in Paris; traded a full bottle of Mind Games The Forward for a 10 ml travel size
//   (7634600273951984918). Roja: GBP 995 / 100 ml (rojalondon.com).
// v3 voice: series, taste, signature (recorded for v2, unused), clive, collection, inbottle, paris, app, cta are the v2
// takes; hook, first and turn are new (no counts).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] That's Jay, better known as Jaysmellys: thirty-two, based in London, and bored of his nine to five, so he started filming his perfumes.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode six: Jaysmellys.',
  first: '[warm, fast-paced] His first was Cool Water. The one he wore all the time? Versace Eros. And his favourite houses: Roja, Goldfield and Banks, and Initio.',
  taste: '[playful, fast-paced] His taste? Clean, fresh and versatile, plus his vanillas and gourmands. Mango, or syrupy sweet? Not for him.',
  signature: "[warm, fast-paced] His day-to-day signature? Kilian's Apple Brandy on the Rocks.",
  clive: '[excited, fast-paced] Then Clive Christian emailed him, to send him his favourite: Blonde Amber. In his words: never in a million years.',
  turn: "[curious, fast-paced] And the video that changed everything? July twenty twenty-four: women's perfumes that men love, from cheap to expensive.",
  collection: "[excited, fast-paced] That same month, he had about forty bottles, and said you don't need that many. Today? Five hundred and fifty.",
  inbottle: '[playful, fast-paced] Date night, holiday, rizz: with Jay, everything comes in a bottle.',
  paris: '[intrigued, fast-paced] And his number one, out of all five hundred and fifty? Roja Lost in Paris. He traded a whole bottle, for just ten millilitres of it.',
  app: '[warm, fast-paced] A full bottle is about a thousand pounds. Open it in Scent Atlas, and see what smells closest.',
  cta: "[friendly, fast-paced] So, what's your signature, in a bottle? Comment it.",
}
