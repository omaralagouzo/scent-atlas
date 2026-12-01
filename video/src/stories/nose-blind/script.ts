// Voiceover for "Nose-blind" (SCIENCE-02, why you stop smelling your own perfume). Owner brief 2026-12-01: a slightly
// diabolical hook judging one exact fragrance choice (Sauvage as a signature) - playful about the HABIT, never about
// the perfume - on the modern story arc (rules 11-12), with a MID-VIDEO comment prompt (how many sprays?) and an
// instant rehook, and a topic-fit end prompt (your signature scent) instead of "comment X for the link".
// Facts and sources (kept here, never on screen):
// - Adaptation: often more than half within the first 2 min (Steinmetz, Pryor & Stone 1970, Perception & Psychophysics
//   8:327); a pleasant fragrance fell to "minimal" within ~120 s (Fallon, Giesbrecht & Stancak 2018,
//   pmc.ncbi.nlm.nih.gov/articles/PMC6061002). Ratings fall more than the receptor signal: much of it is the brain
//   (Hummel 1996 via PMC6061002; Sinding et al. 2017 Sci Rep, PMC5264389 "a filter... reduced responsiveness to
//   continuous stimulation"). Others aren't adapted: Dr. Tran Locke, Baylor (Yahoo Life, 3 Dec 2024).
// - Sauvage: the most-rated men's perfume in our catalogue (34,238 ratings; scripts/fetch_assets.py story_nose_blind);
//   LVMH: "Sauvage remained the world's best-selling men's fragrance" (FY2025 release, 27 Jan 2026).
// - Coffee beans no better than lemon or plain air (Grosofsky, Haupert & Versteeg 2011, Perceptual and Motor Skills
//   112(2):536, doi.org/10.2466/24.PMS.112.2.536-538).
// - Woody / musky base materials (Iso E Super, galaxolide, sandalwood odorants) habituated most of 32 odorants
//   (Sinding et al. 2017).
// - Ambroxan: a gene (OR7A17) whose common non-working version makes (-)-Ambroxide smell less pleasant (Takase et al.,
//   Communications Biology 2025, PMC12102163). Dior names ambroxan in Sauvage (dior.com Y0685240).
// - Two weeks of a constant home scent reduced sensitivity to it, still evident up to two weeks later (Dalton &
//   Wysocki 1996, Perception & Psychophysics, doi.org/10.3758/BF03213109).

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] If your signature scent is Sauvage... everyone in the room knows. Except you.',
  fade: "[curious] About two minutes after you spray, your brain files it as background. So you spray again. And again.",
  famous: "[intrigued] And Sauvage gets sprayed a lot. It's the most-rated men's perfume in our catalogue, and LVMH says it's the world's best-selling men's fragrance.",
  poll: '[friendly] So be honest: how many sprays? Comment the number.',
  beans: "[curious] Because those coffee beans at the perfume counter? In the one study that tested them, they did no better than plain air.",
  base: '[intrigued] It gets worse. The woody, musky molecules in modern perfume bases are among the ones your brain tunes out the most.',
  genes: "[thoughtful] And the molecule at the base of Sauvage? It's called Ambroxan. Scientists found a gene that changes how good it smells to you.",
  weeks: '[measured] Wear the same scent every day, and it fades even more. In one study, two weeks with one scent dulled people to it... for up to two more weeks.',
  payoff: "[warm] So Sauvage didn't fade on you. Your nose just stopped telling you. Everyone else? Still getting every spray.",
  app: '[warm] Give your nose something new. Scent Atlas shows what smells like Sauvage, and what layers well with it.',
  cta: '[friendly] Now comment your signature scent. And follow for the next one.',
}
