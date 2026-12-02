// Voiceover for "Behind the Nose, Episode 1: Jeremy Fragrance" (NOSE-01, the first creator episode). Positive and
// factual, fragrance career only (2014-2023); no politics, health or religion (his bio line is not used).
// Modern arc (rules 11-12): his own bottle and the blind-buy number from frame 0 -> EUR 25k goal vs EUR 780k -> the
// series line over SeriesCard (Episode 1) -> boy band -> the Abercrombie moment -> first review 2014 -> FiFi Award +
// push-ups -> TikTok and "Power" -> the twist (Alberto Morillas made his bottle) -> payoff -> app -> the only comment
// ask, at the very end (rule 13: no mid-video prompts).
// Facts and sources (kept here, never on screen; brand / his claims said as such):
// - Kickstarter, OFFICE for Men (21 Dec 2018 - 20 Jan 2019): EUR 780,149 raised vs EUR 25,000 goal, 5,955 backers
//   (backerkit.com/projects/jeremyfragrance/fragrance-one-office-for-men; OMR 2021 ~6,000 orders, ~EUR 780k).
// - Boy band Part Six (2008), solo as "Jeremy Williams" (t-online 2023; omr.com/de/daily/jeremy-fragrance-omr-podcast).
// - An Abercrombie & Fitch store on a US trip: "you don't know how you should smell" (OMR 2021).
// - YouTube channel joined 29 May 2014 (youtube.com/@JeremyFragrance/about); first video Le Male vs 1 Million
//   (euronews.com 2022-10-26).
// - 12 June 2018: Fragrance Foundation FiFi Award, Consumer Choice Vlog, Lincoln Center; ten one-handed push-ups on
//   stage (fragrance.org/event/the-2018-fragrance-foundation-awards/; perfumerflavorist.com).
// - "POWER!" meme (knowyourmeme.com/memes/people/jeremy-fragrance); TikTok 9,891,428 followers and YouTube 494M views
//   (profile pages, 2026-12-02).
// - Fragrance One: "Crafted by Alberto Morillas" (fragrance.one); Morillas made CK One (1994) and Acqua di Gio (1996)
//   (catalogue perfumers field).

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] Six thousand strangers paid for this perfume... before a single one of them had smelled it.',
  raised: '[curious] The goal was twenty-five thousand euros. It raised seven hundred and eighty thousand.',
  series: '[warm] This is Behind the Nose: the people who made fragrance a conversation. Episode one: Jeremy Fragrance.',
  boyband: '[warm, storytelling] Before fragrance, he was Jeremy Williams, a singer in a German boy band called Part Six.',
  spark: '[intrigued] Then, in an Abercrombie store in America, one thought stopped him. He had no idea what he was supposed to smell like.',
  first: '[curious] So in twenty fourteen, he filmed his first review: Le Male, against One Million.',
  award: '[intrigued] Four years later, at Lincoln Center, he won a Fragrance Foundation award... and dropped for ten one-handed push-ups on stage.',
  power: '[warm] Then TikTok found him. One word, Power, became a meme. Today, almost ten million followers, and nearly half a billion views on YouTube.',
  morillas: "[intrigued] And the perfume those strangers paid for? It was made by Alberto Morillas, the perfumer behind CK One and Acqua di Giò.",
  payoff: '[warm] From a boy band... to a bottle six thousand people bought blind.',
  app: '[warm] Curious what it smells like? Open Office for Men in Scent Atlas, and see what smells closest.',
  cta: '[friendly] Which fragrance creator should be episode two? Comment their name. And follow for the next episode.',
}
