// The most-copied series: Emporio Armani Stronger With You Intensely (owner pick 2026-12-08: men 20-30, on top now; the
// owner doubted Khamrah Qahwa is a twin, research agreed). The episode shape: the original's story, then the twins people
// reach for most on a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table (owner: a twin is what the community calls one): 13 confirmed or
//   likely twins (src/stories/twins-swy-intensely/twins.json, built by scripts/twins_curate.py from the research file
//   swyi.json): Maison Alhambra Your Touch Intense, Fragrance World Proud of You Intense, Xeena Hypnotic Amber,
//   Bujairami The Rock Intensely, Gulf Orchid Al Fares, Camara Contra For You, Zara Elegant Opulence, In The Box The Real
//   Commander, Riiffs Wonder of You, Rue Broca Hooked Intensely, La Rive Heroic Man, Lattafa Asad Bourbon, CR7 Game On.
//   13 houses, 4 countries (catalogue country of each house; Riiffs / Rue Broca UAE).
// - Khamrah Qahwa is not one: TikTok reviewers compare it with Kilian Angels' Share ("OG Khamrah plus coffee"); when it
//   sits next to SWYI it is as a layering partner or a "vs" video; Parfumo's similar list for it does not include SWYI.
//   Lattafa's SWYI clone in reviews is Asad Bourbon (research swyi.json, evidence URLs there).
// - Stronger With You (2017) is the Emporio Armani men's line launched as the partner of the women's Because It's You
//   (thefamemag.com; armani.com "together they are one"); its signature is "the iconic Stronger With You chestnut accord"
//   (armani.com product page).
// - Chestnut: 92 of 21,091 men's perfumes in our catalogue list it (0.44%, "fewer than one in two hundred").
// - Intensely: 2019, by Cecile Matton (Mane) (Parfumo, verified); pink pepper on top, toffee, cinnamon, vanilla and amber
//   (Fragrantica notes; Armani: "ambery woody fougere", vanilla).
// - 26,525 ratings = the 8th most-rated men's perfume in the catalogue (gender_rank 8).
// - Podium (research top 3): #1 Your Touch Intense ("virtually 1:1 opening", about $15-30, Parfumo / vivir.com /
//   scentclones.com); #2 Proud of You Intense (sold as "Inspired by SWYI", GBP 15-25); #3 Riiffs Wonder of You (the
//   most-viewed clone TikTok, 569K views, about $25-35). All under $40.
// - Clips: @armanibeauty TikTok (hero shot 7369217769780284705, product 7431883779075083553, Chase Stokes 7430855292545502496).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirteen perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Armani's Stronger With You Intensely. Thirteen twins, from thirteen houses, in four countries.",
  love: "[curious, fast-paced] And it started as a love story. In twenty seventeen, Armani launched Stronger With You, as the partner to a women's perfume.",
  chestnut: '[intrigued, fast-paced] They built the whole line on a note that fewer than one in two hundred men\'s perfumes use. Chestnut.',
  origin: '[curious, fast-paced] Two years later, Cecile Matton made it intense. Pink pepper on top, toffee and vanilla underneath.',
  face: "[intrigued, fast-paced] Today, it's the eighth most-rated men's perfume in our whole catalogue.",
  qahwa: "[curious, fast-paced] And no, Khamrah Qahwa isn't one of the twins. Reviewers put it next to Angels' Share. Lattafa's twin is Asad Bourbon.",
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Riiffs Wonder of You. Number two: Fragrance World's Proud of You Intense. And number one: Maison Alhambra's Your Touch Intense. All three under forty dollars.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
