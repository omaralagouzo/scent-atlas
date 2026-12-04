// Voiceover for "Behind the Nose, Episode 2: Fragrance Flan" (NOSE-02). Owner brief 2026-12-04: the signature table
// slide, his Rasasi release, the fragrance that made him / he made popular, likes and dislikes, history, his day job.
// Layout rules from the same brief: visuals in a safe-zone card (FramedReel), captions only emphasise. Content pace.
// Positive, fragrance and career only. Facts and sources (never on screen):
// - Ciaran Flanagan, "🇺🇸 based 🇬🇧 born" (his bio; Instagram display name; NPR). TikTok @fragranceflan created ~22 Mar
//   2025 (account id; earliest video 29 Mar 2025) -> "spring 2025". NPR/NHPR 7 May 2025 quoted him on perfume dupes.
// - Signature: the next bottle slides across the table into his hands (his videos 2025-2026).
// - Formats: "Yes or No", "Best and worst fragrance from...", "If you want to smell like..."; top TikToks 1.7M views.
// - Today (read 2026-12-04): TikTok 435.3K followers, 14.9M likes; YouTube 147K subscribers.
// - Taste, his words: "Obviously I'm a big amber fan" (gourmands, vanilla); "I just don't like the lemony fragrances...
//   I am not a fan of lavender". Favourite of all time: Amouage Outlands ("favorite fragrance of all time", 19 Oct 2026;
//   "a 9.9 repeating"). NOT said: that he made Outlands popular, or anything about his dispute with Amouage.
// - Dupes: prefers "twists" to one-to-one copies; "you should smell fantastic and you should feel fantastic".
// - Rasasi Hawas For Him - Boa (Limited Edition), autumn 2026: his creative direction, perfumer Théo Belmas, 150,000
//   bottles; "there is no Fragrance Flan written anywhere, because this was not about me. This was about community."
//   Rasasi's UAE store lists it sold out (read 2026-12-04).
// - Outlands: $475 / 100 ml (amouage.com). In the catalogue (97924); Hawas Boa is not yet.
// - Day job: not confirmed anywhere (NPR: he "spends a lot of his paycheck on fragrances"); not said.

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[excited, fast-paced] If a bottle just slid across the table... you are watching Fragrance Flan.',
  series: '[warm, fast-paced] This is Behind the Nose. Episode two: Fragrance Flan.',
  who: "[curious, fast-paced] He's Ciaran Flanagan: British-born, based in the US. And he only started posting in spring twenty twenty-five.",
  npr: '[intrigued, fast-paced] Six weeks in, NPR was already quoting him, in a story about dupes.',
  formats: '[excited, fast-paced] His formats did the work. Yes or no. Best and worst. If you want to smell like. His biggest videos passed one point seven million views.',
  today: '[curious, fast-paced] Today: four hundred and thirty-five thousand followers on TikTok, almost fifteen million likes, and a hundred and forty-seven thousand on YouTube.',
  taste: '[playful, fast-paced] His taste? Amber and gourmands, yes. Lemony citrus and lavender? Not for him.',
  outlands: '[intrigued, fast-paced] His favourite fragrance of all time? Amouage Outlands. He rated it nine point nine, repeating.',
  dupes: "[warm, fast-paced] On dupes, he'd take a twist over a carbon copy. Because you should smell fantastic, whatever the price.",
  boa: '[excited, fast-paced] Then, this autumn, Rasasi gave him the creative direction of a Hawas: Hawas Boa. Only a hundred and fifty thousand bottles.',
  community: "[warm, fast-paced] And his name isn't on the bottle. In his words: this was not about me, this was about community. Rasasi's own store already shows it sold out.",
  app: '[warm, fast-paced] His favourite, Outlands, costs four hundred and seventy-five dollars. Open it in Scent Atlas, and see what smells closest.',
  cta: '[friendly, fast-paced] Which fragrance creator should be episode three? Comment their name.',
}
