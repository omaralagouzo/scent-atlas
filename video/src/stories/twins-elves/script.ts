// The most-copied series: Louis Vuitton eLVes (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (elves.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 13 confirmed,
//   12 shown (Generic Perfumes' A+ oil has no photo); 12 houses; known countries USA 6, Australia 1, UK 1 (AZ Perfumes,
//   Parfumour, Goldstar and Oil Perfumery not settled, so "at least three"). Oakcha's twin carries a myth word in its
//   name: shown as "Oakcha's version", its label blurred, never on the podium (playbook rule 2).
// - April 2025, Les Parfums Louis Vuitton, Jacques Cavallier Belletrud (NST 1 Apr 2025; Elle Singapore 18 Apr 2025).
// - The name: said "elles", French for "they" (women); the capital L and V are Louis Vuitton's initials (Elle SG, NST;
//   retailer snippets). Even LV staff disagree on how to say it (retailer snippet), kept light.
// - Five years and over 100 takes; his wife is his final tester (Grazia USA, spring 2025: brand story, "he says").
// - Two roses (Bulgarian rose absolute, a CO2 Centifolia rose from Grasse) and lily of the valley, a "silent" flower
//   captured by a new extraction process developed in Grasse (Grazia, Elle SG, Beautyscene).
// - The copies came within about 18 months (maker pages, twins list).
// - Podium (research top 3, #3 swapped for the myth name): #1 ALT. Fragrances Spirits (the UK press pick: Living360,
//   Mar 2026, £38 vs £260), #2 Bujairami Velvet Vice (a purple-gradient bottle), #3 Yom & Layl Lucy (maker "LV's
//   Elves dupe", a blog's budget pick).
// - Stills: LV's campaign visual (via Grazia USA); lily of the valley (Fragrantica / Fotolia).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Twelve perfumes, all trying to smell like this one purple bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Elves. Twelve twins, from twelve houses, in at least three countries.",
  name: "[curious, fast-paced] Except, you don't say elves. You say it like the French elles: they, for women. And the L and V in the middle? Louis Vuitton's initials.",
  origin: '[intrigued, fast-paced] Jacques Cavallier says it took him five years, and over a hundred tries. His final judge? His wife.',
  roses: '[intrigued, fast-paced] Inside: two roses, and lily of the valley, a flower that gives no oil, captured with a new process from Grasse.',
  fast: '[intrigued, fast-paced] Five years to make it. The twins took months.',
  favs: "[excited, fast-paced] Number three: Lucy, by Yom and Layl. Number two: Bujairami's Velvet Vice, with a purple bottle of its own. And number one, the UK press pick: Spirits, by ALT. Fragrances.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
