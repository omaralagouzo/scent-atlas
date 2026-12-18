// Every post's cover (one entry per post id = its story id). The headline is a curiosity hook that fits the video's
// own hook, not its title. Kit and layout rules: ./Cover.tsx. Faces: ./faces.json + scripts/cover_faces.py.
// Render: node scripts/covers.mjs [ids…] -> out/covers/<id>.jpg
import type { CoverProps } from './Cover'
import althair from '../data/twins-althair.json'
import sauvage from '../data/twins-sauvage.json'
import angels from '../data/twins-angels-share.json'
import ultra from '../data/twins-ultra-male.json'
import goodGirl from '../data/twins-good-girl.json'
import invictus from '../data/twins-invictus.json'
import bleu from '../data/twins-bleu-de-chanel.json'
import lme from '../data/twins-le-male-elixir.json'
import layton from '../data/twins-layton.json'
import tygar from '../data/twins-tygar.json'
import yslY from '../data/twins-ysl-y.json'
import swyi from '../data/twins-swy-intensely.json'
import imagination from '../data/twins-imagination.json'
import adgProfumo from '../data/twins-adg-profumo.json'
import myslf from '../data/twins-myslf.json'
import erbaPura from '../data/twins-erba-pura.json'
import oneMillion from '../data/twins-one-million.json'
import tobaccoVanille from '../data/twins-tobacco-vanille.json'
import dhi from '../data/twins-dior-homme-intense.json'
import absav from '../data/twins-absolu-aventus.json'
import sedley from '../data/twins-sedley.json'
import ahs from '../data/twins-allure-sport.json'
import ombre from '../data/twins-ombre-nomade.json'
import lvLovers from '../data/twins-lv-lovers.json'
import pacificChill from '../data/twins-pacific-chill.json'
import afternoonSwim from '../data/twins-afternoon-swim.json'
import attrapeReves from '../data/twins-attrape-reves.json'
import limmensite from '../data/twins-limmensite.json'
import symphony from '../data/twins-symphony.json'
import cityOfStars from '../data/twins-city-of-stars.json'
import meteore from '../data/twins-meteore.json'
import stellarTimes from '../data/twins-stellar-times.json'
import moonTale from '../data/twins-moon-tale.json'
import rainTea from '../data/twins-rain-tea.json'
import spellOnYou from '../data/twins-spell-on-you.json'
import elves from '../data/twins-elves.json'
import roseDesVents from '../data/twins-rose-des-vents.json'
import onTheBeach from '../data/twins-on-the-beach.json'
import californiaDream from '../data/twins-california-dream.json'
import lesSablesRoses from '../data/twins-les-sables-roses.json'
import twGuidance from '../data/twins-guidance.json'
import twOutlands from '../data/twins-outlands.json'
import twReflectionMan from '../data/twins-reflection-man.json'
import twInterludeMan from '../data/twins-interlude-man.json'
import twDecision from '../data/twins-decision.json'
import twJubilationXxv from '../data/twins-jubilation-xxv.json'
import twMojaveGhost from '../data/twins-mojave-ghost.json'
import twBalDafrique from '../data/twins-bal-dafrique.json'
import twBoisImperial from '../data/twins-bois-imperial.json'
import twMyslfLabsolu from '../data/twins-myslf-labsolu.json'
import twMojaveGhostAbsolu from '../data/twins-mojave-ghost-absolu.json'
import twSuperleggera from '../data/twins-superleggera.json'
import twTheMostWanted from '../data/twins-the-most-wanted.json'
import twInterludeBlackIris from '../data/twins-interlude-black-iris.json'
import twHaltane from '../data/twins-haltane.json'
import twLeMaleLeParfum from '../data/twins-le-male-le-parfum.json'
import twHacivat from '../data/twins-hacivat.json'
import twVibrato from '../data/twins-vibrato.json'
import twAngelsShareOnTheRocks from '../data/twins-angels-share-on-the-rocks.json'
import twDrunkLovers from '../data/twins-drunk-lovers.json'
import twOudMaracuja from '../data/twins-oud-maracuja.json'
import twArabiansTonka from '../data/twins-arabians-tonka.json'
import twBlancheAbsolu from '../data/twins-blanche-absolu.json'
import twBabycat from '../data/twins-babycat.json'
import twVirginIslandWater from '../data/twins-virgin-island-water.json'
import twHalfeti from '../data/twins-halfeti.json'
import twNaxos from '../data/twins-naxos.json'
import twBlondeAmber from '../data/twins-blonde-amber.json'
import vicel from '../data/twins-victory-elixir.json'
import mostCopied from '../data/most-copied.json'

type TwinsData = { original: { id: number; name: string; votes: number }; twins: number; twin_list: { id: number | string }[]; top_twin: { id: number; name: string; votes: number }; top_twin_beats_original: boolean; hidden?: (number | string)[] }

const NOSE = 'Behind the Nose'
const TWINS = 'The most-copied'
const k = (n: number) => (n >= 10000 ? `${(n / 1000).toFixed(1)}K` : n.toLocaleString('en-US'))

/** The most-copied series: the original standing in front of its real twins, or (when a twin has more ratings) the two face to face. */
function twins(d: TwinsData, ep: number, hl = `${d.twins} perfumes\ncopy *this one*`): CoverProps {
  d = { ...d, twin_list: d.twin_list.filter((t) => !(d.hidden ?? []).includes(t.id)) }
  if (d.top_twin_beats_original) {
    return {
      series: TWINS, ep, headline: `${d.twins} copies.\nOne has *more fans*`, disc: { y: 1230, r: 430 },
      hero: { kind: 'vs', left: d.original.id, right: d.top_twin.id, h: 720, floor: 1530, labels: ['the original', 'the twin'],
        notes: [`${k(d.original.votes)} ratings`, `${k(d.top_twin.votes)} ratings`] },
    }
  }
  return {
    series: TWINS, ep, headline: hl, disc: { y: 1230, r: 440 },
    hero: { kind: 'bottle', id: d.original.id, h: 800, floor: 1630 },
    extras: [{ kind: 'wall', ids: d.twin_list.map((t) => t.id), floor: 1560 }],
  }
}

// twins of the Aventus list whose photos were never cut out (the video skipped them too)
const NO_CUT = [77861, 53691, 102813, 25890, 82815, 58870, 45249, 91004, 62641, 52968, 26800]

const AX = (n: string) => `img/aromatix/${n}.png`

export const COVERS: Record<string, CoverProps> = {
  // ---------------------------------------------------------------------------------------- Behind the Nose
  'jeremy-fragrance': {
    series: NOSE, ep: 1, kicker: 'This man decides', headline: 'what *millions*\nsmell like', disc: { y: 1230, r: 430 },
    hero: { kind: 'face', key: 'jeremy', w: 1150, x: 520 },
    extras: [{ kind: 'bubble', text: 'Power!', x: 850, y: 1010, rotate: 8, tail: 'left', size: 80 }],
  },
  flan: {
    series: NOSE, ep: 2, kicker: 'One bottle slid across a table', headline: 'and the *internet*\nwas hooked', disc: { y: 1260, r: 420 },
    hero: { kind: 'face', key: 'flan', w: 1160 },
  },
  'noel-deyzel': {
    series: NOSE, ep: 3, kicker: '8M followers. A bodybuilder.', headline: 'He tests cologne\non *leg day*', disc: { y: 1270, r: 430 },
    hero: { kind: 'face', key: 'noel', w: 1100, x: 520 },
  },
  topfrag: {
    series: NOSE, ep: 4, kicker: 'Two guys. Two blotters. One sniff.', headline: 'First to name it\n*wins*', disc: { y: 1220, r: 420 },
    hero: { kind: 'face', key: 'topfrag', w: 1300, bottom: 1700, fade: 200 },
    extras: [{ kind: 'bubble', text: 'Frag off. Go!', x: 540, y: 930, rotate: -4, tail: 'left', size: 70 }],
  },
  scenttakes: {
    // v2 (owner, 2026-12-07): person-first, no view counts
    series: NOSE, ep: 5, kicker: 'Meet Michelle, ScentTakes', headline: '“I have a\n*perfume addiction*”', disc: { y: 1260, r: 420 },
    hero: { kind: 'face', key: 'scenttakes', w: 920, x: 500 },
    extras: [{ kind: 'badge', big: '1,000', small: 'samples', x: 860, y: 1060, rotate: 8, size: 100 }],
  },
  jaysmellys: {
    series: NOSE, ep: 6, kicker: 'Meet Jaysmellys', headline: '*Rizz*\nin a bottle', size: 170, disc: { y: 1290, r: 420 },
    hero: { kind: 'face', key: 'jaysmellys', w: 1150 },
  },
  andresperfumeman: {
    series: NOSE, ep: 7, kicker: '59 of his 60 TikToks passed 1M', headline: 'That word?\n*¡Espectacular!*', disc: { y: 1270, r: 430 },
    hero: { kind: 'face', key: 'andres', w: 1200 },
  },
  scentswithsean: {
    series: NOSE, ep: 8, kicker: 'Meet Scents with Sean', headline: 'A union carpenter\nwith *320 perfumes*', disc: { y: 1290, r: 420 },
    hero: { kind: 'face', key: 'sean', w: 1100 },
    extras: [{ kind: 'bubble', text: 'Simply perfection.', x: 640, y: 960, rotate: 5, tail: 'left', size: 56 }],
  },
  calcologne: {
    series: NOSE, ep: 9, kicker: 'Meet Cal Cologne', headline: 'He bought his favourite\nas *soap*', disc: { y: 1290, r: 420 },
    hero: { kind: 'face', key: 'cal', w: 1100, x: 640 },
    extras: [{ kind: 'bubble', text: 'Sensational!', x: 250, y: 860, rotate: -5, tail: 'right', size: 56 }],
  },
  neeb: {
    series: NOSE, ep: 10, kicker: 'Meet Neeb, from Aromatix', headline: 'The hospital’s\n*cologne guy*', disc: { y: 1290, r: 420 },
    hero: { kind: 'face', key: 'neeb', w: 1100, x: 640 },
    extras: [{ kind: 'bubble', text: 'They are me!', x: 250, y: 860, rotate: -5, tail: 'right', size: 56 }],
  },
  tjtalksscents: {
    series: NOSE, ep: 11, kicker: 'Meet TJ Talks Scents', headline: 'His nose is\n*on a wall*', size: 160, disc: { y: 1290, r: 420 },
    hero: { kind: 'face', key: 'tj', w: 1100, x: 640 },
    extras: [{ kind: 'bubble', text: 'Yes people!', x: 250, y: 860, rotate: -5, tail: 'right', size: 56 }],
  },

  // ---------------------------------------------------------------------------------------- The most-copied
  'twins-sauvage': twins(sauvage as TwinsData, 1),
  'twins-angels-share': twins(angels as TwinsData, 2),
  'twins-ultra-male': twins(ultra as TwinsData, 3),
  'twins-althair': twins(althair as TwinsData, 4),
  'twins-good-girl': twins(goodGirl as TwinsData, 5, `${goodGirl.twins} perfumes\ncopy *this shoe*`),
  'twins-invictus': twins(invictus as TwinsData, 6),
  'twins-bleu-de-chanel': twins(bleu as TwinsData, 7),
  'twins-le-male-elixir': twins(lme as TwinsData, 8),
  'twins-layton': twins(layton as TwinsData, 9),
  'twins-tygar': twins(tygar as TwinsData, 10),
  'twins-ysl-y': twins(yslY as TwinsData, 11),
  'twins-swy-intensely': twins(swyi as TwinsData, 12),
  'twins-imagination': twins(imagination as TwinsData, 13),
  'twins-adg-profumo': twins(adgProfumo as TwinsData, 14, `${adgProfumo.twins} perfumes\nbring *this one* back`),
  'twins-myslf': twins(myslf as TwinsData, 15),
  'twins-erba-pura': twins(erbaPura as TwinsData, 16),
  'twins-one-million': twins(oneMillion as TwinsData, 17, `${oneMillion.twins} perfumes\nall copying *this gold bar*`),
  'twins-tobacco-vanille': twins(tobaccoVanille as TwinsData, 18),
  'twins-dior-homme-intense': twins(dhi as TwinsData, 19),
  'twins-absolu-aventus': twins(absav as TwinsData, 20),
  'twins-sedley': twins(sedley as TwinsData, 21),
  'twins-allure-sport': twins(ahs as TwinsData, 22),
  'twins-ombre-nomade': twins(ombre as TwinsData, 23),
  'twins-lv-lovers': twins(lvLovers as TwinsData, 25),
  'twins-pacific-chill': twins(pacificChill as TwinsData, 26),
  'twins-afternoon-swim': twins(afternoonSwim as TwinsData, 27),
  'twins-attrape-reves': twins(attrapeReves as TwinsData, 28),
  'twins-limmensite': twins(limmensite as TwinsData, 29),
  'twins-symphony': twins(symphony as TwinsData, 30),
  'twins-city-of-stars': twins(cityOfStars as TwinsData, 31),
  'twins-meteore': twins(meteore as TwinsData, 32),
  'twins-stellar-times': twins(stellarTimes as TwinsData, 33),
  'twins-moon-tale': twins(moonTale as unknown as TwinsData, 34),
  'twins-rain-tea': twins(rainTea as unknown as TwinsData, 35),
  'twins-spell-on-you': twins(spellOnYou as unknown as TwinsData, 36),
  'twins-elves': twins(elves as unknown as TwinsData, 37),
  'twins-rose-des-vents': twins(roseDesVents as unknown as TwinsData, 38),
  'twins-on-the-beach': twins(onTheBeach as unknown as TwinsData, 39),
  'twins-california-dream': twins(californiaDream as unknown as TwinsData, 40),
  'twins-les-sables-roses': twins(lesSablesRoses as unknown as TwinsData, 41),
  'twins-guidance': twins(twGuidance as unknown as TwinsData, 42),
  'twins-outlands': twins(twOutlands as unknown as TwinsData, 43),
  'twins-reflection-man': twins(twReflectionMan as unknown as TwinsData, 44),
  'twins-interlude-man': twins(twInterludeMan as unknown as TwinsData, 45),
  'twins-decision': twins(twDecision as unknown as TwinsData, 46),
  'twins-jubilation-xxv': twins(twJubilationXxv as unknown as TwinsData, 47),
  'twins-mojave-ghost': twins(twMojaveGhost as unknown as TwinsData, 48),
  'twins-bal-dafrique': twins({ ...twBalDafrique, twin_list: twBalDafrique.twin_list.filter((t) => !['x-aromara-mirage', 'x-cocomora-no-104', 'x-eclat-965-vip'].includes(String(t.id))) } as unknown as TwinsData, 49), // v2: no-photo twins off the wall
  'twins-bois-imperial': twins(twBoisImperial as unknown as TwinsData, 50),
  'twins-myslf-labsolu': twins(twMyslfLabsolu as unknown as TwinsData, 69),
  'twins-mojave-ghost-absolu': twins(twMojaveGhostAbsolu as unknown as TwinsData, 68),
  'twins-superleggera': twins(twSuperleggera as unknown as TwinsData, 67),
  'twins-the-most-wanted': twins(twTheMostWanted as unknown as TwinsData, 66),
  'twins-interlude-black-iris': twins(twInterludeBlackIris as unknown as TwinsData, 65),
  'twins-haltane': twins(twHaltane as unknown as TwinsData, 64),
  'twins-le-male-le-parfum': twins(twLeMaleLeParfum as unknown as TwinsData, 63),
  'twins-hacivat': twins(twHacivat as unknown as TwinsData, 62),
  'twins-vibrato': twins(twVibrato as unknown as TwinsData, 61),
  'twins-angels-share-on-the-rocks': twins(twAngelsShareOnTheRocks as unknown as TwinsData, 60),
  'twins-drunk-lovers': twins(twDrunkLovers as unknown as TwinsData, 59),
  'twins-oud-maracuja': twins(twOudMaracuja as unknown as TwinsData, 58),
  'twins-arabians-tonka': twins(twArabiansTonka as unknown as TwinsData, 57),
  'twins-blanche-absolu': twins(twBlancheAbsolu as unknown as TwinsData, 56),
  'twins-babycat': twins(twBabycat as unknown as TwinsData, 55),
  'twins-virgin-island-water': twins(twVirginIslandWater as unknown as TwinsData, 54),
  'twins-halfeti': twins(twHalfeti as unknown as TwinsData, 51),
  'twins-naxos': twins({ ...twNaxos, twin_list: twNaxos.twin_list.filter((t) => t.id !== 71569) } as unknown as TwinsData, 52), // Mead: no bottle photo
  'twins-blonde-amber': twins(twBlondeAmber as unknown as TwinsData, 53),
  'twins-victory-elixir': twins(vicel as TwinsData, 24, `${vicel.twins} perfumes\ncopy *this trophy*`),

  // ---------------------------------------------------------------------------------------- standalones
  'most-copied': {
    headline: `*${mostCopied.twins}* perfumes\ncopy this one`, disc: { y: 1200, r: 420 },
    hero: { kind: 'bottle', id: 9828, h: 800, floor: 1630 },
    extras: [{ kind: 'wall', ids: mostCopied.twin_list.map((t) => t.id).filter((id) => !NO_CUT.includes(id)), floor: 1560 }],
  },
  'baccarat-rouge': {
    kicker: 'One of the most copied perfumes', headline: 'was meant for\nonly *250 bottles*', disc: { y: 1230, r: 420 },
    hero: { kind: 'bottle', id: 33519, h: 830, floor: 1630 },
    extras: [{ kind: 'bottle', id: 29224, h: 380, x: 880, floor: 1640, tilt: 6, blur: 1 }],
  },
  'frag-heures-dabsence': {
    kicker: "Louis Vuitton's first perfume", headline: 'nobody knows\nwhat it *smelled like*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 59485, h: 820, floor: 1630 },
  },
  'frag-myriad': {
    kicker: 'Louis Vuitton says it reserved it all', headline: 'so nobody else\ncould have *this oud*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 85363, h: 820, floor: 1630 },
  },
  'frag-cactus-garden': {
    kicker: 'Louis Vuitton named it after a cactus', headline: "but there's\n*no cactus* in it", disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 53946, h: 820, floor: 1630 },
  },
  'frag-ambre-levant': {
    kicker: "Louis Vuitton's newest amber", headline: 'is not made of\n*amber stone*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 122775, h: 820, floor: 1630 },
  },
  'frag-nuit-de-feu': {
    kicker: 'A Louis Vuitton desert perfume', headline: 'so why is it called\n*night of fire?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 60031, h: 820, floor: 1630 },
  },
  'frag-fleur-du-desert': {
    kicker: 'The flowers of Grasse', headline: 'so why did LV\n*take them to the desert?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 73006, h: 820, floor: 1630 },
  },
  'frag-pur-oud': {
    kicker: 'Louis Vuitton Pur Oud', headline: 'has only\n*three ingredients*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 66436, h: 820, floor: 1630 },
  },
  'frag-pur-ambre': {
    kicker: 'Real ambergris inside', headline: "you can't grow it,\n*so where is it found?*", disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 90204, h: 820, floor: 1630 },
  },
  'frag-pur-santal': {
    kicker: "Louis Vuitton's secret sandalwood", headline: 'so where\n*does it grow?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 90205, h: 820, floor: 1630 },
  },
  'frag-nouveau-monde': {
    kicker: "Louis Vuitton's first men's perfumes", headline: 'started with\n*one cup of chocolate*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 49753, h: 820, floor: 1630 },
  },
  'frag-orage': {
    kicker: 'Orage means storm', headline: "but there's\n*no rain in it*", disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 49752, h: 820, floor: 1630 },
  },
  'frag-sur-la-route': {
    kicker: 'Louis Vuitton Sur la Route', headline: 'Peru balsam\n*not from Peru*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 49754, h: 820, floor: 1630 },
  },
  'frag-au-hasard': {
    kicker: 'It smells of pear', headline: "but there's\n*no pear in it*", disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 49756, h: 820, floor: 1630 },
  },
  'frag-matiere-noire': {
    kicker: 'It had a secret code name', headline: 'Matière Noire\n*was called something else*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40496, h: 820, floor: 1630 },
  },
  'frag-turbulences': {
    kicker: 'One moment from his life', headline: 'bottled in\n*Turbulences*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40499, h: 820, floor: 1630 },
  },
  'frag-contre-moi': {
    kicker: 'Contre Moi means against me', headline: 'so why give a vanilla\n*that name?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40501, h: 820, floor: 1630 },
  },
  'frag-apogee': {
    kicker: 'Its star is lily of the valley', headline: 'which gives perfumers\n*no oil at all*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40498, h: 820, floor: 1630 },
  },
  'frag-mille-feux': {
    kicker: 'A Louis Vuitton leather perfume', headline: 'so why is there\n*a raspberry in it?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40497, h: 820, floor: 1630 },
  },
  'frag-le-jour-se-leve': {
    kicker: 'Louis Vuitton wanted a sunrise', headline: "but you can't bottle\n*sunlight*", disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 48305, h: 820, floor: 1630 },
  },
  'frag-dancing-blossom': {
    kicker: 'Four flowers in one perfume', headline: 'and one of them\n*smells like a fruit*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 68358, h: 820, floor: 1630 },
  },
  'frag-cosmic-cloud': {
    kicker: 'No sugar in its notes', headline: 'so why does it\n*smell sweet?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 68355, h: 820, floor: 1630 },
  },
  'frag-rhapsody': {
    kicker: 'Rhapsody belongs to a family', headline: 'named after\n*an island*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 68359, h: 820, floor: 1630 },
  },
  'frag-fantasmagory': {
    kicker: 'Named after an old show', headline: 'so why does it\n*smell of vanilla?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 116625, h: 820, floor: 1630 },
  },
  'frag-sun-song': {
    kicker: 'Louis Vuitton brought it back', headline: 'in a bottle tinted\n*like sunglasses*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 107116, h: 820, floor: 1630 },
  },
  'frag-ink-mark': {
    kicker: 'A perfume made from writing', headline: 'that disappears\n*on its own*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 115407, h: 820, floor: 1630 },
  },
  'frag-coeur-battant': {
    kicker: 'Louis Vuitton took over the Louvre', headline: 'and turned it\n*into what?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 57129, h: 820, floor: 1630 },
  },
  'frag-etoile-filante': {
    kicker: 'He first smelled it at eleven', headline: 'then found it again\n*far from home*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 64314, h: 820, floor: 1630 },
  },
  'frag-sunshine-woman': {
    kicker: 'Amouage’s yellow bottle', headline: 'The *dog* behind\nthis collection', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 28182, h: 820, floor: 1630 },
  },
  'frag-honour-woman': {
    kicker: 'Amouage’s white bottle', headline: 'Researched where\nperfumers *never go*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 12762, h: 820, floor: 1630 },
  },
  'frag-memoir-man': {
    kicker: 'Amouage’s black bottle', headline: 'Chapter four of\na *story*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 10145, h: 820, floor: 1630 },
  },
  'frag-epic-woman': {
    kicker: 'Amouage’s green bottle', headline: 'It began with\nan *opera*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 6538, h: 820, floor: 1630 },
  },
  'frag-dans-la-peau': {
    kicker: 'Real Louis Vuitton leather inside', headline: 'how do you put\n*a bag in a bottle?*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 40500, h: 820, floor: 1630 },
  },
  'chanel-no5': {
    kicker: 'The most famous perfume on earth', headline: 'started as\n*sample No. 5*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 28711, h: 820, floor: 1630 },
  },
  'nose-blind': {
    kicker: 'Wear Sauvage every day?', headline: 'Everyone knows.\n*Except you.*', disc: { y: 1220, r: 420 },
    hero: { kind: 'bottle', id: 31861, h: 840, floor: 1630 },
  },
  musk: {
    kicker: 'Most people have no idea', headline: 'musk came\nfrom *this*', disc: { y: 1280, r: 430 },
    hero: { kind: 'face', key: 'musk-deer', w: 640, x: 560 },
  },
  nbdy: {
    kicker: 'A perfume in a foam block, taped shut', headline: 'you open it\nwith *gloves*', disc: { y: 1240, r: 430 },
    hero: { kind: 'object', src: 'img/cut/nbdy-block-open.png', w: 1000, y: 900, rotate: -4 },
  },
  aromatix: {
    kicker: 'Ten bottles. One creator.', headline: 'Which one\nis *yours?*', disc: { y: 1240, r: 430 },
    hero: { kind: 'stand', src: AX('platine-blanc'), aspect: 819 / 1162, h: 640, x: 540, floor: 1600 },
    extras: [
      { kind: 'stand', src: AX('royal-taboo'), aspect: 821 / 1172, h: 470, x: 240, floor: 1560, blur: 0.6 },
      { kind: 'stand', src: AX('sun-kissed'), aspect: 815 / 1161, h: 470, x: 840, floor: 1560, blur: 0.6 },
      { kind: 'sticker', key: 'img/aromatix/neeb-head.png', w: 270, x: 860, y: 860, rotate: 8 },
    ],
  },
}
