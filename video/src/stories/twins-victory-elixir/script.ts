// The most-copied series: Rabanne Invictus Victory Elixir (viewer request, 2026-12-12; its own episode, not twins-invictus).
// Sources (never on screen):
// - Twins = research (twins.json via scripts/twins_curate.py from victory-elixir.json): 8 confirmed twins named for Victory
//   Elixir (Armaf Tag Him Uomo Rosso, The Pride of Armaf Admiral, Fragrance World Just Azraq and Invicto Victorious Elixir, Zimaya
//   Al Embratur Elixir, Ard Al Zaafaran Al Batal, Khadlaj Epoque Artistique, MPF Wicked Elixir); 6 houses, all UAE. Left out:
//   Maison Alhambra Summit Elixir (a confirmed twin, but every photo has the box or fruit in front of the bottle), 2 "likely"s,
//   twins of other Invictus (Victory 2021, Invictus Elixir 2026), 4 catalogue twins no source ties to Victory Elixir.
// - 2023, the third step: Invictus (2013), Invictus Victory (2021), Victory Elixir (2023). "Invictus" is Latin for unconquered;
//   the trophy bottle in a black-to-deep-blue gradient with a golden V for victory (Rabanne). Three perfumers: Anne Flipo,
//   Domitille Michalon-Bertier, Nicolas Beaulieu. Notes: lavandin (Provence), cardamom, black pepper; incense, Indonesian
//   patchouli; vanilla bean, tonka. Reviewers keep describing "vanilla coconut" and "pineapple" though neither is listed
//   (Fragrantica / Reddit snippets).
// - Podium (research top 3): #1 Armaf Tag Him Uomo Rosso (198K-view "best dupe" TikTok; $23.93), #2 The Pride of Armaf Admiral
//   (137K), #3 Fragrance World Just Azraq ("Inspired by Invictus Victory Elixir", from GBP 4.99).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Eight perfumes, all trying to smell like this one trophy.',
  reveal: "[intrigued, fast-paced] It's Rabanne's Invictus Victory Elixir. Eight twins, from six houses, all in one country.",
  trophy: '[curious, fast-paced] Invictus means unconquered. So this one is a trophy: black fading into deep blue, with a golden V for victory.',
  origin: '[curious, fast-paced] Three perfumers built it in twenty twenty-three: lavender from Provence and cardamom, over incense, patchouli and vanilla.',
  coconut: '[intrigued, fast-paced] And yet people keep smelling coconut and pineapple in it. Neither one is in the notes.',
  favs: "[excited, fast-paced] So which twins do people reach for? Number three: Fragrance World's Just Azraq. Number two: Armaf's The Pride, Admiral. And number one: Armaf's Tag Him, Uomo Rosso. About twenty-five dollars.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
