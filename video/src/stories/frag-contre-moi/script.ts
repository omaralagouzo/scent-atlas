// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Contre Moi
// (2016, Jacques Cavallier Belletrud). Research: contre-moi.json. Sources (never on screen):
// - LV text (via Kafkaesque): "an unexpected vanilla in a fusional embrace"; "evokes the fusion of two travelers";
//   Madagascar and Tahitensis vanilla; orange flower, rose and magnolia; "a subtle touch of bitter cocoa reaffirms the
//   perfume's rebellious temperament". LV's detailed list: vanilla infusion, vanilla essence, Tahitensis vanilla.
// - Buro 24/7 (2017): a natural vanilla extract obtained by CO2 extraction; "I wanted it to be light… There's a softness."
// - French 'contre' = against, and also in physical contact with (Wiktionary). LV never states the naming reason; the
//   payoff is our reading of LV's own "embrace" wording, said as such.
// - Twins (maker pages): Bujairami Adversary, Dua Against The Light, Yom & Layl Ma Joie.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: '[intrigued, fast-paced] Contre Moi. In French, it means against me. So why would Louis Vuitton give its softest vanilla a name like that?',
  two: '[curious, fast-paced] It uses two vanillas, from two different plants: Madagascar, and Tahitian. And Louis Vuitton lists vanilla in three different forms.',
  cold: '[intrigued, fast-paced] One vanilla was extracted cold, with carbon dioxide. He says he wanted it light, and soft.',
  cocoa: '[warm, fast-paced] Around it, orange blossom, rose and magnolia. And a pinch of bitter cocoa, which Louis Vuitton calls its rebellious side.',
  notes: '[warm, fast-paced] Lemon and bergamot on top, orange blossom and magnolia at the heart, and vanilla and cocoa at the base.',
  twins: '[curious, fast-paced] Three houses have copied it: Bujairami, Dua, and Yom and Layl.',
  payoff: "[intrigued, fast-paced] So why against me? Not as in a fight. In French, it's also how you hold someone close. Louis Vuitton calls it a fusional embrace: two travellers, pressed together.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment your favourite vanilla perfume.',
}
