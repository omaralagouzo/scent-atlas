// "Which Aromatix should you get?" The whole Aromatix x French Avenue line (owner brief 2026-12-05). Modern arc with
// fragrance-specific rehooks (not generic): the blurred lineup -> "you might think we mean Neeb" -> it's his own line ->
// which one? the last one will surprise you -> ten bottles, notes and where each shines, rehooks between groups
// ("too sweet? the next three smell like summer", "the three he'd wear every day") -> the surprise: Platine Blanc is
// credited to Neeb himself as perfumer, and it's the highest-rated of the ten in our catalogue -> app -> the ask (end).
// Facts and sources (never on screen; his words said as his):
// - Muneeb Alwazeer, TikTok/Instagram @aromatix.neeb. Line revealed Beauty World Dubai Oct 2024; Carnal Desire and
//   Royal Taboo launched 24 Dec 2024 at $59.99; the line sits around $55-60 (shoparomatix.com).
// - Neeb: the juice is "100% me", French Avenue is "the chef's kiss". He rejects clones ("I'll never make another
//   clone", Nov 2024); comparisons only where he says them (Royal Taboo: "gets pretty close to Creed Centaurus").
// - Occasions, his words (his TikToks, transcribed): Carnal Desire special occasions, "doesn't really do the best for the
//   gym"; Royal Taboo fall/winter dates and dinners, "compliment magnet"; X Xandal fall/winter nights out, "four sprays
//   more than enough"; Sun Kissed "every time I've gone on vacation, this is the fragrance I take with me"; Forbidden
//   Fruit "fruit bubblegum", "luxury yacht vibes"; Teas Me "rich man vibes written all over it"; Naughty Dates from a date
//   pudding in Dubai; Magnetiq "my perfect everyday... the gym... the office... dates"; Frostbite "like a fresh haircut...
//   going to school, going to the gym, going to the office", one of his "top five of all time" (collection 5,500+);
//   Platine Blanc "every vacation you've ever dreamt of", a virgin mojito, beach and gym.
// - Notes: shoparomatix.com official pyramids. Platine Blanc perfumer credit: Muneeb Alwazeer (Fragrantica; our catalogue).
//   Ratings (catalogue): Platine Blanc 4.36 (1,293), the highest of the ten.

// Voice spellings: "Ex Xandal" (the X was swallowed), "Autumn" ("Fall" was heard as "Full").
export const voice = { model: 'eleven_v4', tempo: 1.3 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Have you heard the name Aromatix before?',
  neeb: '[playful, fast-paced] You might think we mean Neeb, the creator who goes by Aromatix Neeb.',
  line: '[excited, fast-paced] But Aromatix is also his own fragrance line, with French Avenue. His notes, his taste, these bottles, about sixty dollars each.',
  which: '[curious, fast-paced] So which one should you get? Here is where each one shines. The last one will surprise you.',
  carnal: "[excited, fast-paced] Carnal Desire: raspberry, cotton candy and oud. Built for special nights in cold weather. Just never at the gym.",
  taboo: '[intrigued, fast-paced] Royal Taboo is his compliment magnet: cardamom, tobacco and vanilla. He compares it to Creed Centaurus. Autumn date nights.',
  xandal: '[warm, fast-paced] Ex Xandal: vanilla, rum and chocolate truffle, for winter nights out. Too sweet? The next three smell like summer.',
  sunkissed: '[excited, fast-paced] Sun Kissed: pomelo, bitter orange and a spritz accord. He takes it on every vacation.',
  forbidden: '[playful, fast-paced] Forbidden Fruit: red apple, peach and amber vanilla. In his words: fruit bubblegum, and luxury yacht vibes.',
  teasme: '[curious, fast-paced] Teas Me. Yes, like tea. Black tea, ginger and lime. Rich man vibes, written all over it.',
  naughty: "[warm, fast-paced] Naughty Dates is a dessert: dates, caramel and coffee, from a date pudding he loved in Dubai. Now, the three he'd wear every day.",
  magnetiq: '[intrigued, fast-paced] Magnetiq: fresh laundry, lavender and iris. His perfect everyday: the gym, the office, a date.',
  frostbite: '[excited, fast-paced] Frostbite: mango, blueberry and lavender. Like a fresh haircut, for school or the office. Out of fifty-five hundred bottles, it is in his top five of all time.',
  platine: '[intrigued, fast-paced] And the last one? Platine Blanc. A virgin mojito: mint, lime and tonic, for the beach and the gym. Its credited perfumer? Neeb himself. And it is the highest-rated Aromatix in our catalogue.',
  app: '[warm, fast-paced] All ten are in Scent Atlas, with their notes, and what smells closest.',
  cta: '[friendly, fast-paced] So, which Aromatix would you buy blind? Comment it.',
}
