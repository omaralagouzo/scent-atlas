// Voice spells "Ultra Mahl": the IPA entry for "Male" (pronunciations.json) was read aloud as "slash" in this name.
// The most-copied series: Jean Paul Gaultier Ultra Male (Aventus format; owner notes 2026-12-03). Sources (never on screen):
// - Catalogue (story_twins): 25 twins from 18 houses in 4 countries; new ones every year 2017-2026; Afnan 9pm 18,363
//   ratings vs Ultra Male 17,594.
// - 2015 Eau de Toilette Intense flanker of Le Male, by Francis Kurkdjian (who made Le Male, 1995) (NST 2015-05-20;
//   Wikipedia "Le Male"); black lavender, pear, woody vanilla (jeanpaulgaultier.com); midnight-blue torso with a black
//   sailor shirt; sold in a tin can (JPG site; Glass Magazine 2014-04-09).
// - Puig: Le Male the No. 3 men's fragrance worldwide in 2024 (Cosmetics Business 2025-03-03; Glossy 2025-01-30).
// - Afnan 9pm, UAE, 2020; about AED 100 (uae.afnan.com) vs $125 (JPG US): about a quarter of the price.

export const voice = { model: 'eleven_v4', tempo: 1.25 } // content pace (playbook rule 15)

export const script: Record<string, string> = {
  hook: "[intrigued, fast-paced] Twenty-five perfumes... all trying to smell like this one bottle.",
  reveal: "[excited, fast-paced] It's Jean Paul Gaultier's Ultra Mahl. Twenty-five twins, from eighteen houses, in four countries.",
  origin: "[curious, fast-paced] Francis Kurkdjian made it in twenty fifteen. Pear on top, and black vanilla underneath.",
  sailor: "[excited, fast-paced] Same sailor torso as Le Male, now midnight blue. And like every Gaultier, it comes in a tin can.",
  puig: "[intrigued, fast-paced] Its maker says the Le Male family was the number three men's fragrance in the world in twenty twenty-four.",
  twist: "[curious, fast-paced] But here's the twist. Afnan's Nine P M, at about a quarter of the price, now has more ratings in our catalogue than Ultra Mahl itself.",
  yearly: "[intrigued, fast-paced] Since twenty seventeen, someone has made a new one every single year.",
  app: "[warm, fast-paced] Open Ultra Mahl in Scent Atlas, and see all twenty-five, ranked by how sure we are.",
  cta: "[friendly, fast-paced] Follow for the next one. And comment the twin you think smells closest.",
}
