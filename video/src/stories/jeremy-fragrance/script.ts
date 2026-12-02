// Voiceover for "Behind the Nose, Episode 1: Jeremy Fragrance" (NOSE-01, the first creator episode), v4 after the
// owner's notes (2026-12-02): open on HIM (his own techno-dance clip, his name in the first line), not on Office for
// Men; a visual aid on every beat (the single cover and a band clip, the Abercrombie store, his earliest review, the
// award night); a "power, power, power" montage; his TikTok profile with the counts; his taste (favourites, clones,
// his rule); his own perfume as a late peak, ending on "go check what it smells like". Positive and factual,
// fragrance only; no politics, health or religion. The only comment ask is at the very end (rule 13).
// Facts and sources (kept here, never on screen; his claims said as his):
// - Name: born Daniel Sredzinski (later Schütz), Oldenburg, 1989 (OMR 2021-01-15; Euronews 2022). Not said.
// - Boy band Part Six (EMI Germany), member 2008-2010 as "Jeremy Williams" (de.wikipedia Part Six; t-online
//   2023-05-12); solo single "All of Me" (2011) as Jeremy Williams.
// - Abercrombie & Fitch store in Hawaii, sprayed with Fierce: "Durch Abercrombie & Fitch auf Hawaii habe ich die
//   Liebe zu Parfüms entdeckt" (OMR 2021-01-15; VICE 2024-08-01).
// - YouTube channel joined 29 May 2014; first video Le Male vs 1 Million (euronews.com 2022-10-26).
// - 12 June 2018 Fragrance Foundation Awards, Consumer Choice - Influencer/Vlog, for "5 Reasons to Wear Fragrances";
//   ten one-handed push-ups on stage (fragrance.org awards archive + event recap).
// - "POWER!" meme (knowyourmeme.com). TikTok @jeremyfragrance 9,891,221 followers, 221,501,015 likes (profile
//   statsV2, read 2026-12-02).
// - Taste: "All Time Top 50 Best Fragrances" (YouTube, 2021-01-01): #1 Dolce & Gabbana The One EDP, "the best
//   fragrance besides my brand"; #3 Creed Aventus, "cool 100 years ago and ... cool in 100 years".
//   Clones: "Best Creed Aventus Clone" (2020-09-20) "I don't encourage you to buy clones"; "Cheap Fragrances That
//   Smell Luxury" (2021-11-15) "you should credit the original". Rule: "A fragrance can never be too strong"
//   ("Top 10 Fragrances I HATE", 2019-07-22).
// - Kickstarter, OFFICE for Men (21 Dec 2018 - 20 Jan 2019): EUR 780,149 vs EUR 25,000 goal, 5,955 backers
//   (kickstarter.com stats.json; backerkit.com). "Created by Alberto Morillas" (fragrance.one); Morillas made Acqua
//   di Gio (1996) (catalogue perfumers field).

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[excited, fast-paced] This is Jeremy Fragrance. Millions of people let this man decide what they smell like.',
  series: '[warm, fast-paced] This is Behind the Nose: the people who made fragrance a conversation. Episode one: Jeremy Fragrance.',
  boyband: '[warm, fast-paced] Before fragrance, he was Jeremy Williams, a singer in a German boy band called Part Six.',
  spark: '[intrigued, fast-paced] Then, on a trip to Hawaii, he walked into an Abercrombie and Fitch store, sprayed with its perfume, Fierce. That, he says, is where he fell in love with fragrance.',
  first: '[curious, fast-paced] So in twenty fourteen, he filmed his first review: Le Male, against One Million.',
  award: '[intrigued, fast-paced] Four years later, at Lincoln Center, he won a Fragrance Foundation award, and dropped for ten one-handed push-ups on stage.',
  power1: '[warm, fast-paced] Then TikTok found him. And one word...',
  power2: '[intrigued, fast-paced] Became a meme. Today: almost ten million followers, and over two hundred million likes.',
  taste1: '[curious, fast-paced] So what does he actually wear? His all-time number one, besides his own brand, is Dolce and Gabbana, The One. And Creed Aventus? Cool a hundred years ago, and cool in a hundred years.',
  taste2: '[thoughtful, fast-paced] Clones? He reviews them, but he says the original deserves the credit. And his one rule: a fragrance can never be too strong.',
  office: '[intrigued, fast-paced] Then he made his own: Office for Men, by Alberto Morillas, the perfumer behind Acqua di Giò.',
  raised: '[curious, fast-paced] Almost six thousand people bought it blind. The goal was twenty-five thousand euros. It raised seven hundred and eighty thousand.',
  app: '[warm, fast-paced] Curious what it smells like? Open Office for Men in Scent Atlas, and see what smells closest.',
  cta: '[friendly, fast-paced] Which fragrance creator should be episode two? Comment their name. And follow for the next episode.',
}
