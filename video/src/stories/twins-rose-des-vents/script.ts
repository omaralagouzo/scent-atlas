// The most-copied series: Louis Vuitton Rose des Vents (the LV line, 2026-12-14). Sources (never on screen):
// - Twins = research (rose-des-vents.json, deep pass 2026-12-14; twins.json via twins_curate.py, confirmed only): 10
//   confirmed, 9 shown (Master Cologne's has no photo); 9 houses; known countries UAE 2, USA 2, Australia 2, UK 1
//   (Maison des Parfums and Drip Scents not settled, so "at least four"). Maison des Parfums' twin has a myth word in
//   its name: shown as "Maison des Parfums' version", label blurred, off the podium (playbook rule 2).
// - September 2016: one of seven women's perfumes, Louis Vuitton's first perfumes in about 70 years (press at launch;
//   the official seven-bottle lineup via nss magazine).
// - May rose from Grasse, extracted with cold CO2; Cavallier: heating the petals is like "putting Petrus in a
//   microwave" (launch interviews).
// - The name means compass rose (LV: the navigator's tool); Dua named its twin "Compass Rose", a literal translation.
// - Podium (research top 3): #1 Zimaya Rose of Dreams (the most-shared twin on TikTok, about $28 vs $350), #2 Dua
//   Compass Rose (maker: "inspired by Rose des Vents"), #3 Fragrance World Champ De Rose (two YouTube dupe-vs-original
//   comparisons). Lea Seydoux's campaign photos are not shown (modesty).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Nine perfumes, all trying to smell like this one pale pink bottle.',
  reveal: "[intrigued, fast-paced] It's Louis Vuitton's Rose des Vents. Nine twins, from nine houses, in at least four countries.",
  first: '[curious, fast-paced] It was one of seven perfumes Louis Vuitton launched in twenty sixteen: its first in about seventy years.',
  origin: "[intrigued, fast-paced] Jacques Cavallier caught Grasse's May rose with cold CO2. Heating the petals, he said, would be like putting Petrus in a microwave.",
  compass: '[curious, fast-paced] Its name means compass rose. And one twin took that literally: Dua called theirs Compass Rose.',
  favs: "[excited, fast-paced] Number three: Fragrance World's Champ de Rose. Number two: Dua's Compass Rose. And number one, the twin TikTok shares most: Zimaya's Rose of Dreams. Twenty eight dollars, against three hundred and fifty.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
