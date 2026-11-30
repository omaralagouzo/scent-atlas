// Voiceover for "Bujairami" - written first; the video is built on top of this voice (see the skill, section 0).
// eleven_v3: [tags] direct the delivery, CAPS stress a word, "..." is a beat, "??" lifts the question.
// Facts: research report 2026-11-29 (company register, brand site, TikTok stats, founder interview with
// Colognes & Kicks, Jul 2025) + Scent Atlas catalog (launches by year, Hectic's ratings).

export const voice = { model: 'eleven_v4' }

export const script: Record<string, string> = {
  // years in words, and a full stop (not "...") after the first: "2020..." made v4 clip the year short
  hook: '[excited] Bujairami put out only FOUR fragrances in twenty twenty. In twenty twenty-five?? SEVENTY-SIX!',
  origin: "[warm, storytelling] Founder Adam Bujairami was working with refugees when COVID hit, so he went back to his family's roots: his grandfather made perfume. [proud] In 2020, he opened one small box store in Sydney's west.",
  formula: "[playful] The formula? A hundred mils for about fifty Aussie dollars, and every name tells you EXACTLY what it's inspired by. [impressed] Over nine hundred of them, they say.",
  top3: "[enthusiastic] Our top three? Hectic, Louis Vuitton's Imagination. Too Damn Good, Byredo's Bal d'Afrique. And Boss Life, Amouage's Outlands.",
  melbourne: '[amazed] Then TikTok took off. Nearly FIVE million likes. At their Melbourne opening, over a thousand people lined up, [laughs] and Jeremy Fragrance showed up too.',
  now: '[confident] Today? Eight stores across four states, a factory in Dubai, and worldwide shipping from their UAE store.',
  originals: "[warm] People everywhere love them, [intrigued] and now they're writing originals too. G'Day. Gold Coast Shiraz. Midnight in Melbourne.",
  payoff: '[building] From one box store... to the world. [excited] Bujairami, baby!',
  cta: '[friendly] Which Bujairami should we smell next? Comment it.',
}
