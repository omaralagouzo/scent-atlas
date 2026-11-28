// Voiceover lines, one per beat (pure data: scripts/voiceover.mts imports this to render the audio).
// Spelled for the voice: "five-forty" (not "five hundred forty").
import data from '../../data/three-notes.json'

const [r1, r2] = data.rounds
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']

export const script: Record<string, string> = {
  hook: `Can three notes find a perfume? We typed them into the ${data.totals.known.toLocaleString('en-US')} best-known perfumes in our atlas.`,
  round1: 'Round one. Black currant on top, pineapple in the heart, birch in the base.',
  result1: `Number one: ${r1.top[0].brand} ${r1.top[0].name}. First try. And its twin, ${r1.top[2].name}, is number three.`,
  round2: "Round two. Baccarat Rouge five-forty's signature notes: saffron, jasmine, amberwood.",
  result2: `But number one isn't Baccarat Rouge. It's its twin, ${r2.top[0].name}. The copy beat the original.`,
  payoff: `Why? The twin keeps ${words[r2.top[0].notes.length]} of the original's ${words[r2.target.notes.length]} notes. A shorter list makes a sharper match.`,
  cta: "Comment three notes, and we'll find your perfume.",
}
