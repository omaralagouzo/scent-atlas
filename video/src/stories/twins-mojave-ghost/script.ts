// The most-copied series: Byredo Mojave Ghost (the Amouage + Byredo run, 2026-12-14). Sources (never on screen):
// - Twins = research (mojave-ghost.json; confirmed only, with a usable photo): 15 shown (16 confirmed; Fresh Scentlab has no
//   photo), 15 houses, 5 countries. The Absolu's twins are not counted.
// - Named after the ghost flower (Mohavea confertiflora), pale see-through petals; no nectar, bee-like markings lure bees
//   (iNaturalist, CalPhotos; photos CC, credit in the caption notes).
// - Jerome Epinette, 2014; sapodilla (Jamaican nesberry), violet, sandalwood (Byredo).
// - Podium: #1 Oakcha Desert Glass ($45; maker names it), #2 Zara Wednesday - I'm Most Grateful (~$29.90; 32.8K-view TikTok),
//   #3 Sand + Fog Violet Sandalwood ($15-26; maker names it). Mojave Ghost: $235 / 50 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Fifteen perfumes, all trying to smell like this one violet and sandalwood bottle.",
  reveal: "[intrigued, fast-paced] It's Byredo's Mojave Ghost. Fifteen twins, from fifteen houses, in five countries.",
  flower: "[curious, fast-paced] It's named after the ghost flower, a Mojave desert bloom with pale, almost see-through petals.",
  origin: "[warm, fast-paced] Jérôme Epinette made it in twenty fourteen: sapodilla fruit and violet, over soft sandalwood.",
  bees: "[intrigued, fast-paced] And the flower makes no nectar. Instead, markings that look like a bee lure real bees inside.",
  favs: "[excited, fast-paced] Number three: Sand and Fog's Violet Sandalwood, about twenty dollars. Number two: Zara's Wednesday, about thirty dollars. And number one: Oakcha's Desert Glass, about forty five dollars, against two hundred and thirty five.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
