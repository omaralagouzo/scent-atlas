// "Behind the Nose, Episode 7: Andrés Croxatto (@andresperfumeman)" (owner's pick, 2026-12-06). Research: scratchpad
// nose/andresperfumeman.md. Sources (all read 2026-12-06):
// - TikTok @andresperfumeman: 2,531,153 followers, 21.8M likes, 60 videos; 59 of the 60 have passed 1M views (the
//   listing read with yt-dlp, TikTok's rounded counts).
// - YouTube @AndresPerfumeMan: 2.57M subscribers, 383.4M views, joined 9 Apr 2018; country Spain.
// - Born in Chile, moved to Spain in 2001, lives in Sevilla (corrected by Andrés himself, Instagram DM to the owner,
//   2026-12-09: "the city I live, which is Sevilla, not Valencia"; v1 said Valencia); first videos in 2018 showed only his hands (T13 /
//   Ex-Ante, 12 Jul 2025; his first upload, Prada L'Homme, 10 Apr 2018, hand-only thumbnail).
// - Catchphrase "una cosa espectacular" (Vozpópuli, 16 Mar 2025, fans joke about his "pectacular"); clips ap-espectacular-*.
// - Formats: live first impressions; "Me compro todos los perfumes de X y elijo los mejores" (Zara, Avon, Axe).
// - "Entre todos los 800 perfumes que tengo" (Nov 2023).
// - Acqua di Giò: "la botella que más veces me he comprado en mi vida" (2022).
// - Andrés Croxatto Man (2021) with perfumer Chris Maurice, from Jan 2020; part of the formula made in his own studio
//   (croxatto.com). Launch figures are the brand's own: 1,000 sold in 18 minutes (said as his count).
// - Croxatto Oud: "la botella que diseñé yo mismo"; the 750 units of batch 1 "se vendieron en pocas horas".
// Avoided: the "don't buy" videos, the AliExpress video, religion and family, "attract women" framing, income estimates.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[excited, fast-paced] That word? Espectacular. And if a perfume earns it, you're watching Andrés Croxatto. Sixty videos on TikTok, and fifty-nine of them passed a million views.",
  series: '[warm, fast-paced] This is Behind the Nose. Episode seven: Andrés Croxatto.',
  start: '[curious, fast-paced] Born in Chile, he lives in Sevilla, Spain. And in twenty eighteen, his first videos showed only his hands.',
  bits: "[playful, fast-paced] His thing: first impressions, live. Or he buys a brand's entire line, all of Zara, all of Axe, and picks the best.",
  collection: '[intrigued, fast-paced] By twenty twenty-three, he counted eight hundred perfumes. And his heart? Acqua di Giò: the bottle he has bought more times than any other.',
  today: '[curious, fast-paced] Today: two and a half million subscribers on YouTube, and two and a half million followers on TikTok.',
  own: '[intrigued, fast-paced] Then he made his own. Croxatto Man, with perfumer Chris Maurice, part of it mixed in his own studio. By his count, a thousand sold in eighteen minutes.',
  oud: '[excited, fast-paced] Then Croxatto Oud, in a bottle he designed himself: seven hundred and fifty, gone in hours.',
  app: '[warm, fast-paced] Croxatto Man is in Scent Atlas: open it, and see what smells closest.',
  cta: '[friendly, fast-paced] So, which perfume would you call espectacular? Comment it.',
}
