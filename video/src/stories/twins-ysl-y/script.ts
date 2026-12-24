// The most-copied series: Yves Saint Laurent Y Eau de Parfum (owner pick 2026-12-08; new episode shape: the original's
// story, then the twins people love most, no ratings twist). Sources (never on screen):
// - Catalogue (story_twins): 14 twins from 11 houses in 4 countries; Y EDP 28,789 ratings = the 5th most-rated men's
//   perfume in the catalogue (gender_rank 5). Most-rated twins: Lattafa Fakhar Black 8,202, Armaf Odyssey Mega (catalogue
//   "Odyssey Mega Man") 2,112, Maison Alhambra Yeah! 1,009.
// - Y (1964) was Yves Saint Laurent's first fragrance: Musée Yves Saint Laurent Paris, museeyslparis.com/en/biography/premier-parfum-y
// - 2017 men's Y shares the name of the first fragrance; campaign line "Y is Yves. Y is the question. Y is you."
//   (nstperfume.com 2017-08-11); the bottle, by Suzanne Dalton: glass "sliced through with a metal Y" (Moodie Davitt 2017-09-29).
// - Y EDP: September 2018, by Dominique Ropion (theperfumegirl.com; lookfantastic brand copy); bergamot, ginger, apple
//   on top, amberwood, tonka, cedar underneath; inspired by the YSL white T-shirt and black jacket (The Perfume Girl;
//   Cosmetics Business 2017-08-15 for the Y line).
// - Lenny Kravitz the face of Y since 9 Sep 2020 (Cosmetics Business).
// - Twin prices: Yeah! $20 (decantified.com), Odyssey Mega £28 (tjhughes.co.uk), Fakhar Black $25-40 (vivir.com);
//   retailers call them alternatives / "inspired by" Y EDP (vivir, emiratesoud.co.uk, decantified, scento).
// The voice reads the letter Y as "Why" ("Y Eau de Parfum" was heard as "I ou de parfum"); captions say Y.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Fourteen perfumes, all trying to smell like this one blue bottle.',
  reveal: "[intrigued, fast-paced] It's Yves Saint Laurent's Why. The Eau de Parfum. Fourteen twins, from eleven houses, in four countries.",
  first: "[curious, fast-paced] But the name is older than you think. Y was Yves Saint Laurent's very first perfume, in nineteen sixty-four.",
  letter: '[intrigued, fast-paced] In twenty seventeen, they brought the letter back, for men. Y is Yves. Y is the question. Y is you.',
  origin: '[curious, fast-paced] A year later, Dominique Ropion made it deeper. Apple and ginger on top, warm amberwood underneath.',
  face: '[intrigued, fast-paced] With Lenny Kravitz as its face, it became the fifth most-rated men\'s perfume in our whole catalogue.',
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Maison Alhambra's Yeah! Number two: Armaf Odyssey Mega. And number one: Lattafa Fakhar Black.",
  app: '[warm, fast-paced] Open Y in Scent Atlas, and see all fourteen, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
