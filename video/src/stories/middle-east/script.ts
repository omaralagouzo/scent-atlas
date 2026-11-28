// Voiceover lines, one per beat (pure data: scripts/voiceover.ts imports this to render the audio).
import data from '../../data/middle-east.json'

const fmt = (n: number) => n.toLocaleString('en-US')
const y2019 = data.by_year.find((y) => y.year === 2019)!
const y2025 = data.by_year.find((y) => y.year === 2025)!
const growth = y2025.me_releases / y2019.me_releases

export const script: Record<string, string> = {
  hook: "The most-rated perfume launched this decade isn't from Paris.",
  reveal: `It's Khamrah, by Lattafa, from the UAE. ${fmt(data.khamrah.votes ?? 0)} ratings.`,
  trend: `And it's not a fluke. In 2019, Middle Eastern houses got ${y2019.vote_share} percent of ratings on new launches. In 2025, almost ${Math.round(y2025.vote_share)}.`,
  volume: `They're launching ${growth.toFixed(1)} times more fragrances, too.`,
  twins: `Their secret weapon? Twins. Creed Aventus alone has ${data.aventus_me_dupes_total}.`,
  twist: "Plot twist: even Khamrah is a twin. Of By Kilian's Angels' Share. Number four on the same list.",
  playbook: 'The playbook: take the notes the world already loves, vanilla, amber, warm spice. Turn them up, and price them for everyone.',
  showcase: 'We mapped all of it. Every fragrance, what smells like it, what layers with it, every known dupe, and a shelf for the ones you own.',
  cta: 'Scent Atlas. Find the twin of the bottle you love. Link in bio.',
}
