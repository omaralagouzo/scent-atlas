// Voiceover for "Behind the Nose, Episode 10: Neeb, from Aromatix" (2026-12-18, owner's brief via another session: person
// first, the newer structure of Top Frag v3 / Jaysmellys v3; no view, follower or like counts; no ages; unconfirmed facts
// stay out; heritage only in his own words). Built on the shared kit (../nose/kit.tsx). His line has its own video
// (../aromatix); this one is about him. Research and every source: research/aromatix-neeb.md. All facts come from his own
// TikTok @aromatix.neeb (tiktok.com/@aromatix.neeb/video/<id>):
// - "My name is Neeb. Welcome back to Aromatix." (7566744198288805175 @22); "Always Neeb aka Aromatix" (7436051816753777951).
// - "Born and raised in Washington, D.C." (7566744198288805175 @76.9); "Yemen, which I'm actually from, proudly"
//   (7483274664488340779 @44); "I grew up with perfume and oils" (same @137.5); "I've been doing bakhoor since I was a
//   child" (7566744198288805175 @1410).
// - Before fragrance: "I finally finished my respiratory program… For the first time in my life, I was finishing
//   something"; "constantly shift lead"; "I was known as a cologne guy"; "Versace Dylan Blue was one that I used to wear a
//   lot" (7566744198288805175 @499-526, @667, @697).
// - How it started: a tripod at TJ Maxx after watching someone talk about oud: "Like, that's my life." (@739-750); first
//   review: Stronger With You, "on the floor" (@754-761); Armani's SWY Parfum launch, Jun 2025: "a full circle moment… my
//   very first review included Stronger With You" (7511850984327400750).
// - Taste: "Oud, cardamom, caramel, sweet, ambery and woody? Yeah, that's my vibe." (7436565669597990175 @18.6); for life
//   (Mar 2025): Dior Homme Parfum ("I'm super addicted"), Dylan Blue ("every season, every occasion"), 7481283431964429611.
// - When one isn't for him: "Check this one out. Or don't. It's really up to you." (7436565669597990175 @131.8).
// - Middle Eastern perfumery "when it wasn't cool… I didn't [stop] because that's what I loved" (7566744198288805175 @766);
//   Aromatix x French Avenue (Fragrance World), Carnal Desire and Royal Taboo, 24 Dec 2024: "They are me!"
//   (7458431189729201454 @95).
// - Moved to Dubai, Oct 2025: "I moved here solely for Aromatix" (7670817013450673421 @192-209); IFF and Grasse, Jun 2026
//   (7646882204768914701); a Heritage line with IFF: Yemeni bakhoor and qishr (coffee husk) brought to the perfumer, Dec
//   2026 (7715671002771983646).
// - Platine Blanc, his own: "one of the best tropical vacation fragrances" (7556971362087226637).
// Not said (unconfirmed): his full name (third-party only; on screen he is "Neeb"), the job title "respiratory therapist"
// (he says "respiratory program" and "shift lead"), the IFF perfumer's surname. Left out (his long story video): health,
// family, relationships, money, disputes, faith.

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] That's Neeb, from Aromatix. Before perfume, he ran hospital shifts, and everyone knew him as the cologne guy.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode ten: Neeb, from Aromatix.',
  roots: '[warm, fast-paced] Born and raised in Washington, D C, with roots in Yemen, he grew up with perfume oils, and bakhoor.',
  start: '[curious, fast-paced] One day, at T J Maxx, he bought a tripod. His first review? Stronger With You, filmed on the floor.',
  taste: '[playful, fast-paced] His vibe? Oud, cardamom, caramel, ambery and woody. For life? Dior Homme Parfum, and Dylan Blue.',
  hate: "[playful, fast-paced] And when one just isn't for him?",
  brand: '[excited, fast-paced] He reviewed Middle Eastern perfumes before it was cool. Then came his own: Aromatix, with French Avenue. Carnal Desire, and Royal Taboo.',
  dubai: '[warm, fast-paced] Next, he moved to Dubai, just for Aromatix. Then Grasse, with I, F, F.',
  heritage: '[intrigued, fast-paced] And now? A heritage line: Yemeni bakhoor, and kishr coffee, turned into perfume.',
  app: '[warm, fast-paced] His own Platine Blanc is in Scent Atlas. Open it, and see what smells closest.',
  cta: '[friendly, fast-paced] So, which perfume made you the cologne guy at work? Comment it.',
}
