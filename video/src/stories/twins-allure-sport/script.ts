// The most-copied series: Chanel Allure Homme Sport (viewer request, 2026-12-12). Sources (never on screen):
// - Twins = research (twins.json via scripts/twins_curate.py from allure-sport.json): 9 confirmed twins (Maison Alhambra Alpine
//   Homme Sport, Missoni Wave, Lattafa Confidential Platinum, Ard Al Zaafaran Al Dirgham, La Rive Absolute Sport, Alexandria
//   Medalist, Verset Homme Sport, CA Perfume Aloura Homme Sport, Fragrenza Uomo Sportivo); 9 houses; UAE 3, USA 2, Italy 2,
//   Poland 1, UK 1. Left out: Milton-Lloyd Colour Me Silver Sport (its only photo is the plain, non-Sport bottle), 4 "likely"s,
//   8 catalogue twins no source calls twins.
// - 2004, Jacques Polge (Chanel's perfumer 1978-2015). Bottle inspired by Chanel's J12 watch: opaque metallic-grey glass, a black
//   rubber stopper, "sport" in red (Chanel / Fragrantica). Notes: orange, blood mandarin, sea notes, aldehydes; pepper, neroli,
//   cedar; vetiver, white musk, tonka, amber, vanilla, elemi.
// - Superleggera (2024): limited edition by Olivier Polge, Jacques's son and successor as Chanel's perfumer; back Feb 2026.
// - Podium (research top 3): #1 Maison Alhambra Alpine Homme Sport (~$20, the most-named clone, 918 catalogue ratings; the name
//   plays on the original), #2 Missoni Wave ("an almost exact copy"), #3 Lattafa Confidential Platinum (Parfumo's top match).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Nine perfumes, all trying to smell like this one silver bottle.',
  reveal: "[intrigued, fast-paced] It's Chanel's Allure Homme Sport. Nine twins, from nine houses, in five countries.",
  watch: '[curious, fast-paced] In two thousand and four, Chanel shaped its bottle like their J twelve watch. Metal grey, a black rubber cap, and sport in red.',
  origin: '[curious, fast-paced] Jacques Polge made it: orange, blood mandarin and sea notes, over a creamy base of musk and tonka.',
  son: "[intrigued, fast-paced] Twenty years later, his son Olivier, now Chanel's perfumer, made it lighter: Superleggera.",
  favs: "[excited, fast-paced] So which twins do people reach for? Number three: Lattafa's Confidential Platinum. Number two: Missoni's Wave. And number one: Maison Alhambra's Alpine Homme Sport. Even the name sounds the same. About twenty dollars.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
