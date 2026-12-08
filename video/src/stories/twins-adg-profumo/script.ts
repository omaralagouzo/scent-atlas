// The most-copied series: Giorgio Armani Acqua di Giò Profumo (owner pick 2026-12-08: "make sure these are actual twins
// rather than just ones that have similar notes"). The episode shape: the original's story (a darker Acqua di Giò, then
// discontinued), then the twins that keep it alive on a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 9 confirmed twins that reviewers, retailers or the maker call
//   Profumo twins (twins.json, built by scripts/twins_curate.py from adgp.json). Left out: note-only matches nobody calls
//   a twin (New Brand GT For Men, Thera Malta), the standard Raees (a Profondo twin; the Luxury Edition is Profumo's),
//   and three weak "likely"s (Aurora Iconic Inverse, In The Box Deep Dark Water, ALT. Acqua di ALT., which is pitched at
//   the 1996 original). 9 houses; UAE 7, USA 2.
// - Profumo: presented 20 Feb 2015; brief = sea waves crashing into black rocks, a "volcanic" Acqua di Giò; the bottle is
//   black glass meant to look like dark volcanic rock (luxuo.com, osmoz.com). Perfumer Alberto Morillas, who made the 1996
//   original (Wikipedia; catalogue). Notes: sea notes (Cascalone), bergamot, elemi, ginger; geranium, rosemary, sage;
//   incense, patchouli (Osmoz / Parfumo).
// - Discontinued: Armani's US site files it under /discontinued/ (giorgioarmanibeauty-usa.com, snippet). Acqua di Giò
//   Parfum (2023), also by Morillas (catalogue perfumer), took its place, with nearly the same notes (bergamot, aquatic,
//   geranium, clary sage, rosemary, frankincense, patchouli).
// - Podium (research top 3): #1 Maison Alhambra Jorge di Profumo (#1 on dupe lists, ~$19-25); #2 Lattafa Suqraat (~$25,
//   YouTube "best affordable ADG clone"); #3 Ahmed Al Maghribi Aqua Oud (Reddit's performance pick; sold as "inspired by
//   Acqua di Gio Profumo").
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Nine perfumes, all trying to bring back this one bottle.',
  reveal: "[intrigued, fast-paced] It's Armani's Acqua di Gio Profumo. Nine twins, from nine houses, in two countries.",
  rock: '[curious, fast-paced] In twenty fifteen, Armani wanted a darker Acqua di Gio. Sea waves, crashing into black volcanic rock. Even the bottle looks like the rock.',
  origin: '[curious, fast-paced] Alberto Morillas, who made the original, made this one too. Sea notes and bergamot on top, incense and patchouli underneath.',
  gone: '[intrigued, fast-paced] Then Armani discontinued it. In twenty twenty-three, Acqua di Gio Parfum took its place, by the same perfumer.',
  favs: "[excited, fast-paced] So which twins keep it alive? Number three: Ahmed Al Maghribi's Aqua Oud. Number two: Lattafa's Suqraat. And number one: Maison Alhambra's Jorge di Profumo. About twenty dollars.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
