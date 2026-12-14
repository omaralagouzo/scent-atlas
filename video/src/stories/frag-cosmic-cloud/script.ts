// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Cosmic Cloud
// (2021, Les Extraits, Jacques Cavallier Belletrud). Research: cosmic-cloud.json. Sources (never on screen):
// - LV key notes: musks, tonka bean from Venezuela; no sugar, candy or vanilla note listed. LV: the musks are sweetened by
//   "the chocolate-coated almond notes of tonka bean" (NST quoting LV US), said as LV's words.
// - LV: "A monochrome of musks radiate in interstellar space"; the musk of the five 2021 extraits (Numero, Vogue SG).
// - Ambrette, a plant musk: the press kit names ambrette absolute (A&E, Vogue Singapore).
// - The Les Extraits caps are by Frank Gehry; Numero: "between a crumpled flower and a cloud in the wind".
// - No named spray house sells a current twin (census 2026-12-14): one of the least-copied LV perfumes.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Cosmic Cloud. It smells sweet. But Louis Vuitton's notes list no sugar, and no vanilla. So where does the sweetness come from?",
  musk: "[curious, fast-paced] Of Louis Vuitton's five extraits, this is the musky one. They call it a monochrome of musks, radiating through space.",
  plant: '[intrigued, fast-paced] And part of that musk grows on a plant: ambrette, a seed that smells of musk.',
  cap: '[warm, fast-paced] Its cap was designed by the architect Frank Gehry. One magazine called it a cloud in the wind.',
  notes: '[warm, fast-paced] Bergamot and blackcurrant on top, musks at the heart, and tonka bean at the base.',
  copies: "[curious, fast-paced] And it's one of the least copied Louis Vuitton perfumes: no big twin house makes one.",
  payoff: '[intrigued, fast-paced] The sweetness is the tonka bean, from Venezuela. Louis Vuitton says it coats the musks in notes of chocolate and almond.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the softest musk perfume you own.',
}
