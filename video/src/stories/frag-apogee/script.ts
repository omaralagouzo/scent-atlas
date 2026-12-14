// Fragrance Story (the LV line, owner request 2026-12-14: the other 24, each under ~55 s): Louis Vuitton Apogée
// (2016, Jacques Cavallier Belletrud). Research: apogee.json. Sources (never on screen):
// - Buro 24/7 Malaysia (2017, Cavallier): "a tribute to Asia, more specifically, Japan"; "the art of Ikebana… where the
//   flowers are all in the right place"; "I used lily-of-the-valley, Grasse jasmine, and May rose"; "The smokey guaiac
//   wood is there to push the floral scents."
// - LV key notes: Lily-of-the-valley accord, Jasmine from Grasse, Magnolia from China, Gaiac wood, Sandalwood essence;
//   LV copy: the lily of the valley "ascends to blissful heights". Apogee = the highest point (Merriam-Webster).
// - Lily of the valley is a 'mute' flower: no essential oil or absolute (Quintessence; FragDNA: "must be reconstructed").
// - "une rose qui aurait rencontré le jasmin" (Cavallier at LV's 2016 preview, respirervoirtoucher), said as his words.
// - Twins (maker pages): Bujairami Pinnacle, CA Perfume Muguet Silk.
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Apogée. Its star is lily of the valley. But that flower gives perfumers no oil at all. So what's actually inside?",
  peak: '[curious, fast-paced] Apogée is French for the highest point. And Louis Vuitton says its flower ascends to blissful heights.',
  ikebana: '[warm, fast-paced] He made it as a tribute to Japan: an ikebana in a bottle, where every flower is in the right place.',
  grasse: '[intrigued, fast-paced] Around it, real jasmine and May rose from Grasse, and magnolia from China. And smoky guaiac wood, there to push the flowers up.',
  notes: '[warm, fast-paced] Lily of the valley, jasmine and magnolia at the heart, and guaiac wood and sandalwood at the base.',
  twins: '[curious, fast-paced] Two houses have copied it: Bujairami, and CA Perfume.',
  payoff: "[intrigued, fast-paced] So what's inside? Not one drop of lily of the valley. He rebuilt the flower, around real jasmine and rose. In his words: a rose that met jasmine.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the flower you'd want bottled next.",
}
