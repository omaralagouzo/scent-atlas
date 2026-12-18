// Voiceover for "Behind the Nose, Episode 8: Scents with Sean" (2026-12-18, owner's brief via another session: person
// first, the newer structure of Top Frag v3 / Jaysmellys v3; no view, follower or like counts; no ages; unconfirmed facts
// stay out). Built on the shared kit (../nose/kit.tsx). Research and every source: research/scentswithsean.md. All facts
// come from his own TikTok @scentswithsean (tiktok.com/@scentswithsean/video/<id>), his site and his YouTube bio:
// - Union carpenter: "I'm in construction. I am in fact a union carpenter. I swing a hammer for a living."
//   (7659212412473576734 @9.7-13.8); YouTube bio "BLUE COLLAR FRAGRANCE HEAD".
// - Construction Scents: "comparing fragrances and reviewing fragrances throughout my sweaty work day" (same video, @0-9);
//   Brompton Immortals on the job site: "This is simply perfection." (7673401598638329119 @81.9).
// - How he started: "I am a Reddit demon" (7624182435579694366 @6); "I'm a dupe demon at heart, real talk. Dupes got me
//   started with fragrance." (7696761704432045343 @6.6); "I got married in YSL Y … one of the first things I picked up"
//   (7628981449659567374 @0-9).
// - Taste: "I'm a freshy demon… I really like blue fragrances and freshies" (7624182435579694366 @157); "I love metallic
//   fragrances" (7698252508443036958 @146); new to ambers, "pushing me into … loving ambers" (7673401598638329119 @98);
//   cherry tobacco and spicy cinnamon he "usually" doesn't like (7666901572206595359 @28, @100).
// - Number one: Louis Vuitton Imagination, "THE GOAT", "my favorite fragrance DNA of all time… absolute perfection"
//   (7686996965023960350 @1.6-23; Top 15 post 7703222804899990815, "AS A COLLECTOR WITH OVER 320 FRAGS").
// - Close behind (his top 15): Brompton Immortals Extrait (#2), BTSO Black Crème (#3), Byredo Rose of No Man's Land
//   Absolu (#5): "The Byredo Bandit has spoken." (7686996965023960350 @29.8).
// - Running joke: Creed "does not perform" x3 (7647313796221930782 @21.9-26.2), yet Aventus is #7 of his top 15.
// - Journey: Scent Fest, San Francisco (7656500001060801823, Jun 2026); Dubai, Oct 2026: Reflection Elixir sprayed on the
//   Burj Khalifa deck (7694642664125271326); the decant site: "I'm trying to eventually do content creation full-time.
//   Selling decants is gonna help me get there." (7677038014702423327 @24.5, 23 Aug 2026); "These are the fragrances I
//   actually wear" (scentswithsean.net).
// Not said (unconfirmed): when he started, his first-ever bottle, where he lives, his surname, whether "Ex Nihilo
// ambassador" (his bio) is an official deal. Left out (other people / personal): his wife, daughter and brother, money
// totals, the Louis Vuitton kick-out story (a shirtless clip and store staff).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] That's Sean, from Scents with Sean: a union carpenter who tests his perfumes through a sweaty work day, on the job site.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode eight: Scents with Sean.',
  taste: '[playful, fast-paced] His taste? Freshies, blues and metallics, and lately, ambers. Cherry tobacco, or heavy cinnamon? Usually not for him.',
  goat: '[excited, fast-paced] And his number one, out of three hundred and twenty bottles? Louis Vuitton Imagination. In his words: absolute perfection.',
  top: "[warm, fast-paced] Close behind: Ex Nihilo's Brompton Immortals, Black Crème by B, T, S, O, and Byredo's Rose of No Man's Land.",
  creed: "[playful, fast-paced] His running joke? Creed.",
  aventus: '[amused, fast-paced] And yet? Aventus made his top fifteen.',
  jobsite: '[intrigued, fast-paced] So he started Construction Scents: a perfume, a hi-vis vest, and a full day of work.',
  journey: '[warm, fast-paced] From there: Scent Fest in San Francisco, then Dubai, spraying his perfume on top of the Burj Khalifa.',
  site: '[warm, fast-paced] Then he opened his own decant shop: only the fragrances he actually wears.',
  app: '[warm, fast-paced] His number one is in Scent Atlas. Open Imagination, and see what smells closest.',
  cta: "[friendly, fast-paced] So, what's your daily driver? Comment it.",
}
