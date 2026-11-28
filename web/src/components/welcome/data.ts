// Curated catalogue entries for the welcome page. Real perfumes from the catalogue (ids, accord colours, notes and
// the Baccarat Rouge 540 / Club de Nuit Untold match score are taken from the live API), so every scene shows what
// the app really shows. The people in the friends scene are illustrative.

export interface Bottle {
  id: number
  name: string
  brand: string
  image: string
}

const b = (id: number, name: string, brand: string): Bottle => ({ id, name, brand, image: `https://fimgs.net/mdimg/perfume/375x500.${id}.jpg` })

export const P = {
  br540: b(33519, 'Baccarat Rouge 540', 'Maison Francis Kurkdjian'),
  sauvage: b(31861, 'Sauvage', 'Dior'),
  aventus: b(9828, 'Aventus', 'Creed'),
  santal: b(12201, 'Santal 33', 'Le Labo'),
  tobacco: b(1825, 'Tobacco Vanille', 'Tom Ford'),
  oudwood: b(1826, 'Oud Wood', 'Tom Ford'),
  libre: b(56077, 'Libre', 'Yves Saint Laurent'),
  khamrah: b(75805, 'Khamrah', 'Lattafa'),
  lavie: b(14982, 'La Vie Est Belle', 'Lancôme'),
  delina: b(43871, 'Delina', 'Parfums de Marly'),
  erba: b(55157, 'Erba Pura', 'Xerjoff'),
  lostcherry: b(51411, 'Lost Cherry', 'Tom Ford'),
  angels: b(62615, "Angels' Share", 'By Kilian'),
  blackopium: b(25324, 'Black Opium', 'Yves Saint Laurent'),
  untold: b(78476, 'Club de Nuit Untold', 'Armaf'),
} satisfies Record<string, Bottle>

export interface NoteBit {
  slug: string
  name: string
  color: string
  image: string
}
const n = (slug: string, name: string, color: string, img: number): NoteBit => ({ slug, name, color, image: `https://fimgs.net/mdimg/sastojci/t.${img}.jpg` })

/** The six notes Baccarat Rouge 540 and Club de Nuit Untold share (compare API). */
export const SHARED_NOTES: NoteBit[] = [
  n('saffron', 'Saffron', '#c4492f', 55),
  n('jasmine', 'Jasmine', '#e57fa3', 14),
  n('amberwood', 'Amberwood', '#9a6b3f', 691),
  n('ambergris', 'Ambergris', '#b59bb3', 524),
  n('cedar', 'Cedar', '#9a6b3f', 41),
  n('fir-resin', 'Fir Resin', '#c98a3b', 205),
]
/** compare(33519, 78476).score, rounded */
export const MATCH_PCT = 78

/** Layering: Tobacco Vanille + Oud Wood, and the accords the pair brings together. */
export const LAYER_ACCORDS = [
  { name: 'woody', color: '#8b5a2b', a: 0.55, b: 1 },
  { name: 'vanilla', color: '#f0d9a0', a: 1, b: 0 },
  { name: 'tobacco', color: '#7a4f2a', a: 0.9, b: 0 },
  { name: 'warm spicy', color: '#b8452c', a: 0.6, b: 0.75 },
  { name: 'oud', color: '#4a2c1a', a: 0, b: 0.7 },
]

export interface Friend {
  name: string
  top: Bottle
}
export const FRIENDS: Friend[] = [
  { name: 'Maya', top: P.delina },
  { name: 'Karim', top: P.aventus },
  { name: 'Sofia', top: P.br540 },
  { name: 'Jad', top: P.khamrah },
]

/** every image a scene uses, warmed up when the page opens so no scene pops in half-loaded */
export const ALL_IMAGES = [...Object.values(P).map((x) => x.image), ...SHARED_NOTES.map((x) => x.image)]
