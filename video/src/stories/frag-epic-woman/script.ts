// Fragrance Story (Amouage run, 2026-12-14): Amouage Epic Woman (2009). Research: epic-woman.json. Sources (never on
// screen):
// - 'Inspired by Puccini's Turandot' (Moodie Davitt, July 2009); Turandot is set in Peking and holds 'Nessun dorma'
//   (Wikipedia). Christopher Chong: 'I was training to be an opera singer' (Arab News).
// - v2 (owner, 2026-12-24: "this is technically the bottle and a video for Epic Woman, not Epic Man"): Epic came as a duo.
//   Moodie Davitt, 8 Jul 2009: "Inspired by Puccini's Turandot, Chong's Epic Woman represents a quest driven by ambition,
//   power and a guiding beacon, Epic Man, as the compass on a perilous journey along the Silk Road"; Chong: the duo evokes
//   traded commodities (gold, pearls, tea, silk, jade, spices, frankincense). So the Silk Road is the pair's theme (Epic
//   Man's journey), not Epic Woman's alone; Epic Woman keeps tea in its heart (Amouage notes). Its flacon is jade green.
//   Epic 56 Woman (2021, 56% oil, Amouage) is Epic Woman's extrait; Dua Mrs. Sultan's Elixir = Epic Woman, Mrs. Sultan's
//   Elixir 56 = Epic 56 Woman (theduabrand.com). No Epic Man video exists.
// - Epic 56: 56% perfume oil (amouage.com; Amouage's claim, said as 'pushed it to').
// - Notes: Amouage product page. Twins (maker): Dua Mrs. Sultan's Elixir; Dua Mrs. Sultan's Elixir 56 (the Epic 56 twin).
// - Photo credits (caption notes): Tang camel and rider (Art Institute of Chicago, public domain); Qing jadeite snuff
//   bottle (AIC, public domain); Puccini at the piano, c.1910 (Library of Congress).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Epic Woman, by Amouage. It started with an opera, and you've almost certainly heard it. Which one?",
  silk: '[curious, fast-paced] It came out as a pair with Epic Man, both about the treasures of the Silk Road: tea, silk, jade and spices. Epic Woman keeps Chinese tea at its heart.',
  jade: '[intrigued, fast-paced] Even the bottle joins in: its deep green is the green of jade, traded across Asia for centuries.',
  strength: '[intrigued, fast-paced] Then Amouage pushed it to fifty-six percent perfume oil, and called it Epic 56 Woman.',
  notes: '[warm, fast-paced] Cinnamon on top, rose and tea at the heart, and oud at the base.',
  twins: '[curious, fast-paced] Dua made its own version. Then a second one, for Epic 56 Woman.',
  payoff: '[intrigued, fast-paced] Turandot, by Puccini: set in old Beijing, and home of Nessun dorma. And the man behind Epic Woman once trained as an opera singer.',
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the song you'd turn into a perfume.",
}
