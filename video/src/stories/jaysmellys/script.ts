// Voiceover for "Behind the Nose, Episode 6: Jaysmellys" (owner's pick, 2026-12-06). Built on the Flan episode's layout
// (shared kit in ../nose/kit.tsx): his own clips in a safe-zone card, emphasis-only captions, content pace, the comment
// ask last. Positive, fragrance and career only. Facts and sources (never on screen); notes in the research file of
// 2026-12-06. TikTok @jaysmellys (tiktok.com/@jaysmellys/video/<id>):
// - Biggest video: Armani Stronger With You (#ad), 9.7M views, 7 May 2025, opens "This is literally rizz in a bottle"
//   (7501641733722082582).
// - Account created 6 Sep 2023; early posts: SWY Intensely (13 Sep), blind buy of Azzaro Wanted By Night (15 Sep,
//   7279004413379775776). UK-based (London footage).
// - The turn: "Womens Perfumes That Men Love - From Cheap To Expensive", 21 Jul 2024, 5.6M views (7394016073135246625).
// - July 2024: "I'll probably got like 35, 40 bottles... You don't need that many in your collection" (7389667945707883808);
//   Apr 2026: "out of my 550 bottle collection, this is actually my number one" (7634600273951984918).
// - "___ in a bottle": date night (js-date-night), holiday (js-holiday), rizz.
// - Counts read 2026-12-06: TikTok 334.2K followers, 14.4M likes; YouTube 20.1K.
// - Taste: "It's clean, fresh, and versatile. That's what I love in a fragrance"; "I'm all about my vanillas, gourmands";
//   not his thing: mango, syrupy-sweet scents.
// - Day-to-day signature: Kilian Apple Brandy on the Rocks, "my day to day signature. One of my favourite fragrances of
//   all time" (7469869218637417761).
// - Clive Christian emailed to send him Blonde Amber, his favourite: "never in a million years did I think Clive
//   Christian would send me this" (7521805726591765782).
// - Number one of 550: Roja Lost in Paris; traded a full bottle of Mind Games The Forward for a 10 ml travel size
//   (7634600273951984918). Roja: GBP 995 / 100 ml (rojalondon.com).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[excited, fast-paced] That's Jay, better known as Jaysmellys. And that line opens his biggest video ever: nine point seven million views.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode six: Jaysmellys.',
  start: '[curious, fast-paced] He films in London, and one of his very first videos, in September twenty twenty-three, was a blind buy: Azzaro Wanted By Night.',
  turn: "[intrigued, fast-paced] Then, in July twenty twenty-four: women's perfumes that men love, from cheap to expensive. Five point six million views.",
  collection: "[excited, fast-paced] That same month, he had about forty bottles, and said you don't need that many. Today? Five hundred and fifty.",
  inbottle: '[playful, fast-paced] Date night, holiday, rizz: with Jay, everything comes in a bottle.',
  today: '[curious, fast-paced] Today: three hundred and thirty-four thousand followers on TikTok, and fourteen million likes.',
  taste: '[playful, fast-paced] His taste? Clean, fresh and versatile, plus his vanillas and gourmands. Mango, or syrupy sweet? Not for him.',
  clive: '[excited, fast-paced] Then Clive Christian emailed him, to send him his favourite: Blonde Amber. In his words: never in a million years.',
  paris: '[intrigued, fast-paced] And his number one, out of all five hundred and fifty? Roja Lost in Paris. He traded a whole bottle, for just ten millilitres of it.',
  app: '[warm, fast-paced] A full bottle is about a thousand pounds. Open it in Scent Atlas, and see what smells closest.',
  cta: "[friendly, fast-paced] So, what's your signature, in a bottle? Comment it.",
}
