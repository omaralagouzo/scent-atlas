// The most-copied series: Yves Saint Laurent MYSLF Eau de Parfum (owner pick 2026-12-08: "research the many twins
// because some twins don't have similar notes but they are actually twins"). The episode shape: the original's story
// (the name, the study, the formula, the face), then the twins people reach for most on a podium. Sources (never on screen):
// - Twins = research, not the catalogue's dupe table: 13 confirmed or likely EDP twins (twins.json, built by
//   scripts/twins_curate.py from myslf.json). Left out: twins of the flankers (Dumont Nitro Elixir ~ L'Absolu, Afnan
//   Lynked Freedom ~ Le Parfum) and note-only matches nobody calls a twin (Zodiac Capricorn, Frankel Storm, Thera Gigio).
//   12 houses; UAE 10, USA 2 (Dua, ALT.), UK 1 (The Essence Vault).
// - The name: it started as "Myself"; the team felt that was "a bit too self-centered", someone suggested dropping the E;
//   YSL Beauty international GM Stephan Bezy called it a eureka moment (Moodie Davitt Report interview).
// - YSL Beauty researched more than 6,000 young men in the Middle East, China, the US and France before making it
//   (Moodie Davitt / WWD).
// - 2023; perfumers Daniela Andrier, Christophe Raynaud, Antoine Maisondieu (three); YSL's first woody floral for men; heart
//   of Tunisian orange blossom over bergamot, patchouli and Ambrofix (YSL US product page).
// - Austin Butler named global ambassador on 8 Aug 2023, after his Oscar-nominated Elvis (YSL / press).
// - Podium (research top 3): #1 Armaf Dubai Nights Midnight (TikTok's favourite, 229k / 113k-view videos; about $40-60);
//   #2 Zimaya Itqan Noir (86% similarity, about $25); #3 Maison Alhambra Mindset (Scento's nearest EDP match, about $25).
// - Clips: @yslbeauty TikTok (bottles 7528053199719157014; Austin Butler 7541446184846544150).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: '[intrigued, fast-paced] Thirteen perfumes, all trying to smell like this one bottle.',
  reveal: "[intrigued, fast-paced] It's Yves Saint Laurent's Myself. Thirteen twins, from twelve houses, in three countries.",
  name: '[curious, fast-paced] It was almost called Myself, with an E. The team thought that sounded a bit too self-centred. So they dropped the E.',
  study: '[intrigued, fast-paced] Before making it, they studied more than six thousand young men, from China to France.',
  origin: "[curious, fast-paced] Three perfumers built it around a flower, orange blossom, over bergamot and patchouli. Yves Saint Laurent's first woody floral for men.",
  face: '[intrigued, fast-paced] Then, fresh from playing Elvis, Austin Butler became its face.',
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Maison Alhambra's Mindset. Number two: Zimaya's Itqan Noir. And number one: Armaf's Dubai Nights Midnight.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.',
}
