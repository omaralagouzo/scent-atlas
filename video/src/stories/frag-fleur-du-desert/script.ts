// Fragrance Story (the LV line, 2026-12-14): Louis Vuitton Fleur du Désert (2022, Jacques Cavallier Belletrud).
// Research: fleur-du-desert.json. Sources (never on screen):
// - Luxferity / Gulf News / V Magazine (Cavallier Belletrud): an oasis full of flowers found on a morning walk in the
//   Saudi desert near Jeddah; jasmine, orange blossom and rose "were brought to Europe by caravan from different
//   regions"; "My idea was simply to stage these natural wonders in their original setting" (said as his words).
// - V Magazine: the dark bottle glows deep pink in the light. Luxferity: Grasse jasmine and centifolia rose as
//   supercritical CO2 extracts; honey and cinnamon.
// - Notes: LV key notes (jasmine from Grasse, orange blossom, oud wood); tiers per Fragrantica 73006.
// - Twins (6 confirmed): Dua Desert Flower, Bujairami Dancing Oud, Alexandria Desert Haze, CA Perfume Petal Tapestry,
//   Nü Scent Jasmine Sahrā (maker pages); Yom & Layl Soif d'Amour (maker page, snippet).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  name: "[intrigued, fast-paced] Fleur du Désert. Jasmine, orange blossom and rose are the famous flowers of Grasse, in France. So why did Louis Vuitton's perfumer take them into the desert?",
  oasis: '[curious, fast-paced] It started on a morning walk in the desert near Jeddah, when he stumbled on an oasis full of flowers.',
  glass: '[intrigued, fast-paced] The bottle looks black. But hold it to the light, and it glows deep pink, like the sand.',
  co2: '[curious, fast-paced] The jasmine and the rose come from Grasse, captured with supercritical carbon dioxide.',
  notes: '[warm, fast-paced] Honey and cinnamon on top, jasmine and orange blossom at the heart, and oud underneath.',
  twins: '[curious, fast-paced] Six houses have copied it, among them Dua, Bujairami, Alexandria, and Yom and Layl.',
  payoff: "[intrigued, fast-paced] So why the desert? Because that's where these flowers came from. They were brought to Europe by caravan, he says. So he put them back in an oasis.",
  app: '[warm, fast-paced] Open it in Scent Atlas, and see its notes, and what smells closest.',
  cta: "[friendly, fast-paced] Follow for the next one. And comment the flower you'd put in a desert perfume.",
}
