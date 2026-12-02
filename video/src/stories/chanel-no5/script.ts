// Voiceover for "Chanel No 5: sample number five" (ICON-01). Modern arc (rules 11-12) on the pattern that performs
// (owner, 2026-12-02: a hugely popular bottle + a surprising data-backed story + stacked peaks): the bottle from frame 0
// -> the only pre-1984 perfume in our top 200 -> sample five -> aldehydes -> one in three perfumes by the 1960s ->
// a thousand jasmine flowers -> the twist (she owned 10%) -> 2% in 1947 -> Monroe -> Guinness -> payoff -> app ->
// the only comment ask, at the end (rule 13).
// Facts and sources (kept here, never on screen; brand claims said as such):
// - Catalogue (scripts/fetch_assets.py story_chanel_no5, 140,297 perfumes): of the 200 most-rated, No 5 (1921) is the
//   oldest; the next oldest is 1984 (63 years later). Aldehydes: 3.5% of 1910s perfumes, 33.5% of the 1960s', 1.8% now.
// - Ernest Beaux showed two series of samples (1-5 and 20-24); she chose No 5 (Kraft, Ledard, Goutell, Perfumer &
//   Flavorist 32, Oct 2007; Time 1953). Launched 1921 (chanel.com history).
// - Aldehydes: lab molecules (2-methylundecanal...), used boldly by Beaux (chm.bris.ac.uk/motm/chanel5; Emsley, C&I 2008).
//   Not "the first" (Quelques Fleurs 1912) and the "overdose accident" is legend: neither is said.
// - ~1,000 jasmine flowers per 30 ml (Chanel estimate via Irish Examiner / Olivier Polge in Chanel's short film),
//   hand-picked at first light in Grasse (Pegomas, the Mul family).
// - 4 Apr 1924 agreement: the Wertheimers 70%, Bader 20%, Chanel 10%; 1947 settlement incl. 2% of No 5 sales
//   (Perfumer & Flavorist 2007; encyclopedia.com chanel-sa; thefashionlaw.com).
// - Monroe answered "Chanel No 5" to "what do you wear to bed?" (Chanel: LIFE 1952; her own voice in a 1960 interview
//   released by Chanel in 2013). The "five drops" wording is unsourced: not used.
// - Guinness World Records: the 2004 No 5 film (Kidman, Luhrmann) is the most expensive TV commercial, GBP 18m / $33m.

export const voice = { model: 'eleven_v4', tempo: 1.2 }

export const script: Record<string, string> = {
  hook: '[intrigued] The most famous perfume in the world... started as sample number five.',
  oldest: '[measured] Of the two hundred most-rated perfumes in our catalogue, every other one was born after nineteen eighty-four. This one? Nineteen twenty-one.',
  sample: '[warm, storytelling] The perfumer, Ernest Beaux, showed Coco Chanel two rows of samples. She picked number five, and kept the name.',
  aldehydes: '[intrigued] Its secret was a lab-made molecule: aldehydes, used in a dose that was bold for its time.',
  third: '[measured] And perfume followed. By the nineteen-sixties, one in three new perfumes in our catalogue had aldehydes.',
  jasmine: '[warm] Its heart still grows near Grasse. Chanel says one small bottle holds about a thousand jasmine flowers, picked by hand at dawn.',
  twist: "[curious] But here's the twist. The woman whose name is on the bottle owned just ten percent of it.",
  settled: '[thoughtful] She fought for more for over twenty years. In nineteen forty-seven, she settled for two percent of its sales.',
  monroe: '[warm] Then Marilyn Monroe was asked what she wore to bed. Her answer: Chanel No 5.',
  guinness: "[intrigued] And in two thousand four, its film became what Guinness lists as the most expensive TV commercial ever.",
  payoff: "[warm] A hundred and five years later, sample number five still sits among the most-rated perfumes on earth.",
  app: '[warm] Open it in Scent Atlas, and see which modern perfumes smell closest.',
  cta: '[friendly] Comment the oldest perfume on your shelf. And follow for the next one.',
}
