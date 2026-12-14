// The most-copied series: Louis Vuitton Spell On You (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (spell-on-you.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 11
//   confirmed, 10 shown (Generic Perfumes' A+ oil has no photo); 10 houses; known countries USA 4, UK 2, Australia 2
//   (AZ Perfumes and Oil Perfumery not settled). No big Gulf clone house has a declared twin (searches across Lattafa,
//   Armaf, Afnan, Rasasi, Zimaya, French Avenue...; only Maison Alhambra Coeur Blossom is tagged by one UK retailer).
// - Named for the song: the campaign is scored to Nina Simone's "I Put a Spell on You" (Buzzwebzine, The Impression;
//   LV's story page frames the perfume as its namesake). The face is Lea Seydoux, Madeleine Swann in Spectre and
//   No Time to Die, LV's muse since 2016 (Luxus+, Buzzwebzine). Her film is not shown.
// - Jacques Cavallier Belletrud; its heart is iris pallida from Florence; he calls iris "the ingredient of seduction
//   par excellence" (Luxus+, translated). Rose from Grasse, sambac jasmine (LV key notes).
// - Podium (research top 3): #1 ALT. Fragrances Spell Breaker (a TikTok comparison, "$49 vs $360"; 104 store reviews),
//   #2 Dua Spellbind (the only YouTube head-to-head, "Spell On You or Dua Spellbind"), #3 Yom & Layl Tilsm (the pick
//   of a UK press dupe roundup, Living360, Mar 2026).
// - Clips: @louisvuitton TikToks 7277914998599322913 (vinyl, Sep 2023) and 7278315278285409568 (glass dome), no people.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Ten perfumes, all trying to smell like this one pink bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Spell On You. Ten twins, from ten houses, in at least three countries.",
  song: "[curious, fast-paced] It's named after a song: Nina Simone's I Put a Spell on You. And its face is Léa Seydoux, Bond's leading lady.",
  origin: '[intrigued, fast-paced] Jacques Cavallier built it on iris from Florence. He calls iris the ingredient of seduction.',
  west: '[intrigued, fast-paced] And for once, the big Gulf clone houses sat this one out. Its twins come from America, Britain and Australia.',
  favs: "[excited, fast-paced] Number three: Tilsm, by Yom and Layl. Number two: Dua's Spellbind, the one YouTube put head to head. And number one: Spell Breaker, by ALT. Fragrances. Forty-nine dollars, against three hundred and sixty.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
