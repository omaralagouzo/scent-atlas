// Voiceover lines, one per beat (pure data: scripts/voiceover.ts imports this to render the audio).
import data from '../../data/dupe-myth.json'

const pct = (v: number) => Math.round(v * 100)
const H = data.high
const kh = data.khamrah_vs_angels

export const script: Record<string, string> = {
  hook: 'Myth: a dupe smells exactly like the original. We measured every dupe in our atlas.',
  demo: `Let's test the most-duped perfume on earth. Creed Aventus. ${data.aventus_alternatives} known alternatives.`,
  compare: `Its closest dupe, Club de Nuit Intense. ${pct(data.cdnim_vs_aventus.score)} percent match. Not a hundred.`,
  'truth-notes': `Truth: even the best dupes share less than half their notes. The median is ${pct(H.note_median)} percent.`,
  'truth-accords': `What they copy is the shape. The accords match ${pct(H.accord_median)} percent.`,
  proof: `Khamrah and Angels' Share have just ${kh.shared.length} notes in common, and still smell like twins.`,
  payoff: "So don't compare ingredient lists. Compare accords. Search your bottle, open dupes, tap compare.",
  cta: "Comment a fragrance, and we'll find its closest twin.",
}
