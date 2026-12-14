// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Turbulences
// (2016, Jacques Cavallier Belletrud). Research: turbulences.json. Sources (never on screen):
// - W Magazine (Jane Larkworthy, 18 Aug 2016): "My father and I were walking through our garden at midnight in August when
//   the smell of jasmine met the smell of tuberose, and we just stopped… My father, also a perfumer, turned to me and said,
//   'I'm still impressed by that smell.'" Buro 24/7 (2017) tells the same story.
// - Buro 24/7: "In my garden, I have 2,000 plants of jasmine flowers and 1,000 plants of tuberose"; Grasse's sea breeze in
//   the morning and mountain breeze in the evening make its roses and jasmines smell unique.
// - LV text (via Kafkaesque): tuberose, "the most narcotic of flowers"; "inspired by a feeling akin to love at first sight";
//   "a light touch of leather".
// - Twins (maker pages): Dua Chaotic Tuberose, Bujairami Vortex.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Turbulences. Louis Vuitton's perfumer made it to bottle one single moment from his life. So which moment?",
  garden: '[curious, fast-paced] His own garden in Grasse holds two thousand jasmine plants and a thousand tuberoses: the two flowers in this bottle.',
  breeze: "[intrigued, fast-paced] He says the secret of Grasse is the air: sea breeze in the morning, mountain breeze at night.",
  love: '[warm, fast-paced] Louis Vuitton calls tuberose the most narcotic of flowers, and says this one was inspired by love at first sight.',
  notes: '[warm, fast-paced] Jasmine on top, tuberose and rose at the heart, and a light touch of leather at the base.',
  twins: '[curious, fast-paced] Only two houses have copied it: Dua, and Bujairami.',
  payoff: "[intrigued, fast-paced] So, the moment? Midnight, in August. He and his father, also a perfumer, were walking in that garden when jasmine met tuberose, and they both just stopped. His father said: I'm still impressed by that smell.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: '[friendly, fast-paced] Follow for the next one. And comment a smell that stops you in your tracks.',
}
