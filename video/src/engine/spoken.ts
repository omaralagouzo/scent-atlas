// Numbers for the narrator. Text-to-speech misreads digit groups ("4,341" comes out wrong), so voiceover lines
// never contain raw numbers of 1,000 or more: write them with these helpers. scripts/voiceover.mts enforces it.

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

function under1000(n: number): string {
  const h = Math.floor(n / 100)
  const r = n % 100
  const rest = r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '')
  if (!h) return rest
  return `${ONES[h]} hundred${r ? ' and ' + rest : ''}`
}

/** 4341 -> "four thousand, three hundred and forty-one" (integers below one billion). */
export function words(n: number): string {
  n = Math.round(n)
  if (n < 1000) return under1000(n)
  const parts: string[] = []
  const m = Math.floor(n / 1e6)
  const k = Math.floor((n % 1e6) / 1000)
  const r = n % 1000
  if (m) parts.push(`${under1000(m)} million`)
  if (k) parts.push(`${under1000(k)} thousand`)
  if (r) parts.push(r < 100 && parts.length ? `and ${under1000(r)}` : under1000(r))
  return parts.join(', ')
}

/** A rounded, natural phrase for big counts: 4341 -> "over four thousand", 30398 -> "over thirty thousand". */
export function about(n: number): string {
  if (n < 1000) return words(n)
  const mag = n >= 1e6 ? 1e6 : n >= 1e5 ? 1e5 : n >= 1e4 ? 1e4 : 1000
  const floor = Math.floor(n / mag) * mag
  return `${n === floor ? '' : 'over '}${words(floor)}`
}

/** Capitalise the first letter (for a phrase that starts a sentence). */
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
