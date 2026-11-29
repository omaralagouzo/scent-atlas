// Voiceover for "The sugar era" (perfume turned into dessert) - written first; the video is built on this voice.
// Tone (owner, 2026-11-29): a curious storyteller with something to reveal. Never hyped: calm, measured, slows down on
// the fact, throws the questions away lightly. Pacing rules: docs in the skill (section 2b, from the competitor study).
// Facts: src/data/sugar-era.json (Scent Atlas catalog: launches with 100+ ratings, strongest accord).
//   2015: 11.4% sweet-led (about 1 in 9)  ->  2025: 24.9% (1 in 4); 2023: 15.3% (most of the rise in 2024-25)
//   lead accord #1: woody (2015) -> sweet (2025), woody now 4th behind vanilla
//   men's launches: 3.8% -> 12.0% sweet-led (x3.2)
//   Invictus (citrus, marine) -> Invictus Elixir 2026 (vanilla); 1 Million Elixir, Le Male Elixir: vanilla-led

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[curious] Invictus used to smell like the sea. [quietly] Its newest Elixir? Vanilla.',
  others: "[measured] And it's not just Invictus. The One Million Elixir: vanilla. The Le Male Elixir: vanilla too.",
  stat: '[intrigued] In twenty fifteen, about one popular perfume in nine smelled sweet first. In twenty twenty-five? One in FOUR.',
  jump: '[curious] And most of that jump happened in just the last two years.',
  pivot: '[curious, light] So who changed? The perfumes, or us?',
  lead: "[thoughtful] Ten years ago, the most common lead accord was woody. Now it's sweet, and woody has fallen behind vanilla.",
  men: "[intrigued] And men's perfume moved the most. Men's launches that lead with sweet or vanilla more than tripled.",
  why: '[thoughtful] It makes sense. A perfume gets bought in the first ten seconds, on a paper strip. And sweet is the easiest thing to love in ten seconds.',
  proof: '[measured] On Scent Atlas, every perfume lists its accords, strongest first. So you can see the sugar before you ever smell it.',
  close: '[curious] So is perfume getting better? Or just easier to like?',
}
