// The most-copied series: Penhaligon's Halfeti (owner's request, 2026-12-14). Sources (never on screen):
// - Twins = research (halfeti.json; confirmed only): 8 twins, 8 houses, 4 countries (makers' "inspired by" pages for Dua,
//   Bujairami, CA Perfume, Chez Pierre, HK Perfumes; retailers and clone guides for Lattafa Mohra, Rayhaan Tiger, Emir Warm
//   Leather). UK impression / oil shops and the flankers' twins not counted.
// - Named after Halfeti, a Turkish town whose roses are so dark they look black (Daily Sabah / AFP 2022; botanists: very
//   dark red, so "look black").
// - Christian Provenzano, 2015; rose over oud (Penhaligon's: bergamot, rose, oud accord).
// - In 2000 a dam flooded part of old Halfeti; boats now pass the half-sunken town (Wikipedia; CNN). Told as history only.
// - Countdown ranks the twins people reach for most, by rating count in our catalogue: Mohra 826, Tiger 792, Warm Leather 32.
//   Mohra ~$20-40; Halfeti $290 / 100 ml (US).
export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Eight perfumes, all trying to smell like this one dark rose bottle.",
  reveal: "[intrigued, fast-paced] It's Halfeti, by Penhaligon's. Eight twins, from eight houses, in four countries.",
  rose: "[curious, fast-paced] It's named after a town in Turkey whose roses bloom so dark, they look black.",
  origin: "[warm, fast-paced] Christian Provenzano made it in twenty fifteen: a dark rose, over oud.",
  town: "[intrigued, fast-paced] And that town is half under water. A dam flooded part of old Halfeti, and today, boats glide past its houses.",
  favs: "[excited, fast-paced] So which twins do people reach for most? By ratings, number three: Paris Corner's Warm Leather. Number two: Rayhaan's Tiger. And number one, the most rated: Lattafa's Mohra, about thirty dollars, against nearly three hundred.",
  app: "[warm, fast-paced] Open it in Scent Atlas, and see what smells closest, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
