// The most-copied series: Essential Parfums Bois Impérial (owner's request, 2026-12-14: Assaf Attacks must be among the
// twins). Sources (never on screen):
// - Twins = research (bois-imperial.json; confirmed only): 8 twins, 8 houses, 5 countries. Assaf Attacks: retailers name it
//   a Bois Impérial dupe (arabicparfums.com, scentverse.in), same note list, dupe guides (scentnarrative.com), clone
//   reviews; Assaf itself never says "inspired by". Not said: that Quentin Bisch made Attacks (unsourced).
// - Every Essential Parfums bottle prints its perfumer's name (Tatler; Esquire); the founder says Bois Impérial is half
//   their sales (Paris Match, "50 % de nos ventes": a brand claim, said as "the founder says").
// - Quentin Bisch, 2020: Thai basil over Akigalawood (essentialparfums.com; Bisch quote).
// - Akigalawood: Givaudan makes it from patchouli oil by-products with enzymes (Glossy; Givaudan perfumer interview).
// - Countdown ranks the twins people reach for most, by rating count in our catalogue: Attacks 272, Hersh Lahab 270,
//   Bois Blanc 110. Attacks ~$70-85; Bois Impérial EUR 94 / $130 per 100 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Eight perfumes, all trying to smell like this one basil and wood bottle.",
  reveal: "[intrigued, fast-paced] It's Bois Impérial, by Essential Parfums. Eight twins, from eight houses, in five countries.",
  label: "[curious, fast-paced] Look at the label: every bottle they make prints its perfumer's name. And the founder says this one is half their sales.",
  origin: "[warm, fast-paced] Quentin Bisch made it in twenty twenty: crushed Thai basil, over Akigalawood, a peppery patchouli wood.",
  wood: "[intrigued, fast-paced] And that wood grows on no tree. Givaudan makes Akigalawood from leftover patchouli oil, using enzymes.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins do people reach for most, by ratings? Number three: Arabiyat Prestige's Bois Blanc. Number two: Alezz Ood's Hersh Lahab. And number one: Assaf's Attacks.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
