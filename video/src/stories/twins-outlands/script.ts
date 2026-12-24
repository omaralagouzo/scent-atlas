// The most-copied series: Amouage Outlands (the Amouage run, 2026-12-14). Sources (never on screen):
// - Twins = research (outlands.json; confirmed only): 11 twins, 10 houses, 3 known countries (Faan's not found).
// - Double infusion: the oil rests six months with Australian sandalwood chips; the alcohol ages in custom French oak
//   barrels (Amouage films and copy).
// - Cécile Zarokian, October 2024; patchouli and amber (amouage.com). She says it sold out online within 48 hours of launch
//   (her account: 'its perfumer says').
// - Podium: #1 Rayhaan Terra (~$41; 116K-view video, 1,876 Fragrantica ratings), #2 Arabiyat Prestige Ramad Oriental
//   (EUR 44.99), #3 Bujairami Boss Life (A$60 ~ $40). Outlands: $475 / 100 ml.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Eleven perfumes, all trying to smell like this one patchouli and amber bottle.",
  reveal: "[intrigued, fast-paced] It's Amouage's Outlands. Eleven twins, from ten houses, and it only came out in twenty twenty four.",
  barrels: "[curious, fast-paced] For six months, its oil rests with Australian sandalwood chips, while the alcohol ages in French oak barrels.",
  origin: "[warm, fast-paced] Cécile Zarokian built it on patchouli and amber, with a bright, spicy opening.",
  soldout: "[intrigued, fast-paced] And its perfumer says that when it launched, it sold out online in forty eight hours.",
  // trials (owner, 2026-12-24): the countdown says once what it ranks, then the places; no stats, prices or asides.
  favs: "[excited, fast-paced] So which twins do people reach for most? Number three: Bujairami's Boss Life. Number two: Arabiyat Prestige's Ramad Oriental. And number one: Rayhaan's Terra.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
