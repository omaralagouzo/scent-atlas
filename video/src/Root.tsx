import { AbsoluteFill, Composition, staticFile } from 'remotion'
import { ProgressRail } from './engine/components/chrome'
import { beatStarts, SfxGain, Story, tDur, type Beat, type VoWord } from './engine/story'
import { FRAME } from './engine/theme'
import { beats as bujairami } from './stories/bujairami'
import { beats as dupeMyth } from './stories/dupe-myth'
import { beats as lab } from './stories/lab'
import { beats as dustDemo } from './stories/dust-demo'
import { beats as middleEast } from './stories/middle-east'
import { beats as threeNotes } from './stories/three-notes'
import { beats as sugarEra } from './stories/sugar-era'
import { beats as velixir } from './stories/velixir'
import { beats as seriesDemo } from './stories/series-demo'
import { beats as baccaratRouge } from './stories/baccarat-rouge'
import { beats as nbdy } from './stories/nbdy'
import { beats as mostCopied } from './stories/most-copied'
import { beats as noseBlind } from './stories/nose-blind'
import { beats as chanelNo5 } from './stories/chanel-no5'
import { beats as jeremyFragrance } from './stories/jeremy-fragrance'
import { beats as musk } from './stories/musk'
import { beats as twinsSauvage } from './stories/twins-sauvage'
import { beats as twinsAngelsShare } from './stories/twins-angels-share'
import { beats as twinsUltraMale } from './stories/twins-ultra-male'
import { beats as twinsAlthair } from './stories/twins-althair'
import { beats as twinsInvictus } from './stories/twins-invictus'
import { beats as twinsBleu } from './stories/twins-bleu-de-chanel'
import { beats as twinsLeMaleElixir } from './stories/twins-le-male-elixir'
import { beats as twinsYslY } from './stories/twins-ysl-y'
import { beats as twinsSwyIntensely } from './stories/twins-swy-intensely'
import { beats as twinsImagination } from './stories/twins-imagination'
import { beats as twinsAdgProfumo } from './stories/twins-adg-profumo'
import { beats as twinsAbsoluAventus } from './stories/twins-absolu-aventus'
import { beats as twinsSedley } from './stories/twins-sedley'
import { beats as twinsAllureSport } from './stories/twins-allure-sport'
import { beats as twinsOmbreNomade } from './stories/twins-ombre-nomade'
import { beats as twinsLvLovers } from './stories/twins-lv-lovers'
import { beats as fragHeuresDabsence } from './stories/frag-heures-dabsence'
import { beats as fragMyriad } from './stories/frag-myriad'
import { beats as fragCactusGarden } from './stories/frag-cactus-garden'
import { beats as fragDansLaPeau } from './stories/frag-dans-la-peau'
import { beats as fragEpicWoman } from './stories/frag-epic-woman'
import { beats as fragMemoirMan } from './stories/frag-memoir-man'
import { beats as fragHonourWoman } from './stories/frag-honour-woman'
import { beats as fragSunshineWoman } from './stories/frag-sunshine-woman'
import { beats as fragEtoileFilante } from './stories/frag-etoile-filante'
import { beats as fragCoeurBattant } from './stories/frag-coeur-battant'
import { beats as fragInkMark } from './stories/frag-ink-mark'
import { beats as fragSunSong } from './stories/frag-sun-song'
import { beats as fragFantasmagory } from './stories/frag-fantasmagory'
import { beats as fragRhapsody } from './stories/frag-rhapsody'
import { beats as fragCosmicCloud } from './stories/frag-cosmic-cloud'
import { beats as fragDancingBlossom } from './stories/frag-dancing-blossom'
import { beats as fragLeJourSeLeve } from './stories/frag-le-jour-se-leve'
import { beats as fragMilleFeux } from './stories/frag-mille-feux'
import { beats as fragApogee } from './stories/frag-apogee'
import { beats as fragContreMoi } from './stories/frag-contre-moi'
import { beats as fragTurbulences } from './stories/frag-turbulences'
import { beats as fragMatiereNoire } from './stories/frag-matiere-noire'
import { beats as fragAuHasard } from './stories/frag-au-hasard'
import { beats as fragSurLaRoute } from './stories/frag-sur-la-route'
import { beats as fragOrage } from './stories/frag-orage'
import { beats as fragNouveauMonde } from './stories/frag-nouveau-monde'
import { beats as fragPurSantal } from './stories/frag-pur-santal'
import { beats as fragPurAmbre } from './stories/frag-pur-ambre'
import { beats as fragPurOud } from './stories/frag-pur-oud'
import { beats as fragFleurDuDesert } from './stories/frag-fleur-du-desert'
import { beats as fragNuitDeFeu } from './stories/frag-nuit-de-feu'
import { beats as fragAmbreLevant } from './stories/frag-ambre-levant'
import { beats as twinsPacificChill } from './stories/twins-pacific-chill'
import { beats as twinsAfternoonSwim } from './stories/twins-afternoon-swim'
import { beats as twinsAttrapeReves } from './stories/twins-attrape-reves'
import { beats as twinsLimmensite } from './stories/twins-limmensite'
import { beats as twinsSymphony } from './stories/twins-symphony'
import { beats as twinsCityOfStars } from './stories/twins-city-of-stars'
import { beats as twinsMeteore } from './stories/twins-meteore'
import { beats as twinsStellarTimes } from './stories/twins-stellar-times'
import { beats as twinsMoonTale } from './stories/twins-moon-tale'
import { beats as twinsRainTea } from './stories/twins-rain-tea'
import { beats as twinsSpellOnYou } from './stories/twins-spell-on-you'
import { beats as twinsElves } from './stories/twins-elves'
import { beats as twinsRoseDesVents } from './stories/twins-rose-des-vents'
import { beats as twinsOnTheBeach } from './stories/twins-on-the-beach'
import { beats as twinsCaliforniaDream } from './stories/twins-california-dream'
import { beats as twinsLesSablesRoses } from './stories/twins-les-sables-roses'
import { beats as twinsGuidance } from './stories/twins-guidance'
import { beats as twinsOutlands } from './stories/twins-outlands'
import { beats as twinsReflectionMan } from './stories/twins-reflection-man'
import { beats as twinsInterludeMan } from './stories/twins-interlude-man'
import { beats as twinsDecision } from './stories/twins-decision'
import { beats as twinsJubilationXxv } from './stories/twins-jubilation-xxv'
import { beats as twinsMojaveGhost } from './stories/twins-mojave-ghost'
import { beats as twinsBalDafrique } from './stories/twins-bal-dafrique'
import { beats as twinsBoisImperial } from './stories/twins-bois-imperial'
import { beats as twinsMyslfLabsolu } from './stories/twins-myslf-labsolu'
import { beats as twinsMojaveGhostAbsolu } from './stories/twins-mojave-ghost-absolu'
import { beats as twinsSuperleggera } from './stories/twins-superleggera'
import { beats as twinsTheMostWanted } from './stories/twins-the-most-wanted'
import { beats as twinsInterludeBlackIris } from './stories/twins-interlude-black-iris'
import { beats as twinsHaltane } from './stories/twins-haltane'
import { beats as twinsLeMaleLeParfum } from './stories/twins-le-male-le-parfum'
import { beats as twinsHacivat } from './stories/twins-hacivat'
import { beats as twinsVibrato } from './stories/twins-vibrato'
import { beats as twinsAngelsShareOnTheRocks } from './stories/twins-angels-share-on-the-rocks'
import { beats as twinsDrunkLovers } from './stories/twins-drunk-lovers'
import { beats as twinsOudMaracuja } from './stories/twins-oud-maracuja'
import { beats as twinsArabiansTonka } from './stories/twins-arabians-tonka'
import { beats as twinsBlancheAbsolu } from './stories/twins-blanche-absolu'
import { beats as twinsBabycat } from './stories/twins-babycat'
import { beats as twinsVirginIslandWater } from './stories/twins-virgin-island-water'
import { beats as twinsHalfeti } from './stories/twins-halfeti'
import { beats as twinsNaxos } from './stories/twins-naxos'
import { beats as twinsBlondeAmber } from './stories/twins-blonde-amber'
import { beats as twinsVictoryElixir } from './stories/twins-victory-elixir'
import { beats as twinsMyslf } from './stories/twins-myslf'
import { beats as twinsErbaPura } from './stories/twins-erba-pura'
import { beats as twinsOneMillion } from './stories/twins-one-million'
import { beats as twinsTobaccoVanille } from './stories/twins-tobacco-vanille'
import { beats as twinsDiorHommeIntense } from './stories/twins-dior-homme-intense'
import { beats as twinsLayton } from './stories/twins-layton'
import { beats as twinsTygar } from './stories/twins-tygar'
import { beats as jaysmellys } from './stories/jaysmellys'
import { beats as scentswithsean } from './stories/scentswithsean'
import { beats as calcologne } from './stories/calcologne'
import { beats as neeb } from './stories/neeb'
import { beats as tjtalksscents } from './stories/tjtalksscents'
import { beats as topfrag } from './stories/topfrag'
import { beats as noelDeyzel } from './stories/noel-deyzel'
import { beats as scenttakes } from './stories/scenttakes'
import { beats as andresperfumeman } from './stories/andresperfumeman'
import { hookVariants as althairHooks } from './stories/althair-hooks'
import { hookVariants as swyiHooks } from './stories/swyi-hooks'
import { hookVariants as imaginationHooks } from './stories/imagination-hooks'
import { hookVariants as profumoHooks } from './stories/profumo-hooks'
import { hookVariants as myslfHooks } from './stories/myslf-hooks'
import { hookVariants as erbaHooks } from './stories/erba-hooks'
import { hookVariants as millionHooks } from './stories/million-hooks'
import { hookVariants as tobaccoHooks } from './stories/tobacco-hooks'
import { hookVariants as dhiHooks } from './stories/dhi-hooks'
import { hookVariants as absavHooks } from './stories/absav-hooks'
import { hookVariants as twinsTheMostWantedHooks } from './stories/twins-the-most-wanted-hooks'
import { hookVariants as twinsMyslfLabsoluHooks } from './stories/twins-myslf-labsolu-hooks'
import { hookVariants as twinsMojaveGhostAbsoluHooks } from './stories/twins-mojave-ghost-absolu-hooks'
import { hookVariants as twinsSuperleggeraHooks } from './stories/twins-superleggera-hooks'
import { hookVariants as twinsLeMaleLeParfumHooks } from './stories/twins-le-male-le-parfum-hooks'
import { hookVariants as twinsVibratoHooks } from './stories/twins-vibrato-hooks'
import { hookVariants as twinsAngelsShareOnTheRocksHooks } from './stories/twins-angels-share-on-the-rocks-hooks'
import { hookVariants as twinsOudMaracujaHooks } from './stories/twins-oud-maracuja-hooks'
import { hookVariants as twinsBabycatHooks } from './stories/twins-babycat-hooks'
import { hookVariants as twinsVirginIslandWaterHooks } from './stories/twins-virgin-island-water-hooks'
import { hookVariants as twinsNaxosHooks } from './stories/twins-naxos-hooks'
import { hookVariants as twinsBoisImperialHooks } from './stories/twins-bois-imperial-hooks'
import { hookVariants as twinsDecisionHooks } from './stories/twins-decision-hooks'
import { hookVariants as twinsOutlandsHooks } from './stories/twins-outlands-hooks'
import { hookVariants as twinsBalDafriqueHooks } from './stories/twins-bal-dafrique-hooks'
import { hookVariants as twinsCaliforniaDreamHooks } from './stories/twins-california-dream-hooks'
import { hookVariants as twinsMeteoreHooks } from './stories/twins-meteore-hooks'
import { hookVariants as twinsPacificChillHooks } from './stories/twins-pacific-chill-hooks'
import { hookVariants as twinsYslYHooks } from './stories/twins-ysl-y-hooks'
import { hookVariants as twinsTygarHooks } from './stories/twins-tygar-hooks'
import { hookVariants as twinsLeMaleElixirHooks } from './stories/twins-le-male-elixir-hooks'
import { hookVariants as twinsLaytonHooks } from './stories/twins-layton-hooks'
import { hookVariants as twinsInvictusHooks } from './stories/twins-invictus-hooks'
import { hookVariants as twinsBleuDeChanelHooks } from './stories/twins-bleu-de-chanel-hooks'
import { hookVariants as twinsUltraMaleHooks } from './stories/twins-ultra-male-hooks'
import { hookVariants as twinsSauvageHooks } from './stories/twins-sauvage-hooks'
import { hookVariants as twinsGoodGirlHooks } from './stories/twins-good-girl-hooks'
import { hookVariants as twinsAngelsShareHooks } from './stories/twins-angels-share-hooks'
import { hookVariants as sedleyHooks } from './stories/sedley-hooks'
import { hookVariants as ahsHooks } from './stories/ahs-hooks'
import { hookVariants as ombreHooks } from './stories/ombre-hooks'
import { hookVariants as vicelHooks } from './stories/vicel-hooks'
import { beats as twinsGoodGirl } from './stories/twins-good-girl'
import { beats as flan } from './stories/flan'
import { beats as axLab } from './stories/ax-lab'
import { beats as aromatix } from './stories/aromatix'
import { coverStills } from './covers/stills'

type Props = { vo: boolean; bed: boolean; durs: Record<string, number>; cues: Record<string, VoWord[]>; voTag?: string }

/**
 * Beats with durations stretched so each voiceover line fits (line + a short breath), never shortened. The next
 * beat's transition overlaps this one, so its length is added: the breath survives a long (dust) transition.
 */
function fitted(beats: Beat[], durs: Record<string, number>) {
  return beats.map((b, i) => (durs[b.id] ? { ...b, dur: Math.max(b.dur, durs[b.id] + (beats[i + 1] ? tDur(beats[i + 1]) : 0)) } : b))
}

/**
 * One story = one composition. With `vo: true` the voiceover in public/vo/<id>/ (scripts/voiceover.mts) is mixed in
 * and every beat is lengthened to fit its line.
 */
function storyComposition(id: string, beats: Beat[]) {
  const Comp = ({ vo, bed, durs, cues, voTag }: Props) => (
    <AbsoluteFill>
      <SfxGain.Provider value={vo ? 0.7 : 1}>
      <Story beats={fitted(beats, durs)} bed={bed ? 'sfx/bed.wav' : undefined} bedVolume={vo ? 0.1 : 0.18} voFolder={vo ? `vo/${id}${voTag ? '@' + voTag : ''}` : undefined} cues={vo ? cues : {}} />
      </SfxGain.Provider>
      <ProgressRail />
    </AbsoluteFill>
  )
  return (
    <Composition key={id} id={id} component={Comp} fps={FRAME.fps} width={FRAME.w} height={FRAME.h}
      durationInFrames={beatStarts(beats).total}
      defaultProps={{ vo: false, bed: false, durs: {}, cues: {} } as Props}
      calculateMetadata={async ({ props }) => {
        if (!props.vo) return { durationInFrames: beatStarts(beats).total, props: { ...props, durs: {}, cues: {} } }
        type Entry = number | { sec: number; words: VoWord[] }
        const man: Record<string, Entry> = await (await fetch(staticFile(`vo/${id}${props.voTag ? '@' + props.voTag : ''}/manifest.json`))).json()
        // a beat whose id has no recording would play another line's leftover file over the next beat (ScentTakes v2)
        const missing = beats.filter((b) => b.vo && !(b.id in man)).map((b) => b.id)
        if (missing.length) throw new Error(`${id}: no voice recording for beat(s) ${missing.join(', ')}: the beat id must match its script key (re-run voiceover.mts)`)
        const sec = (e: Entry) => (typeof e === 'number' ? e : e.sec)
        const durs = Object.fromEntries(Object.entries(man).map(([k, e]) => [k, Math.ceil(sec(e) * FRAME.fps) + 12]))
        const cues = Object.fromEntries(Object.entries(man).map(([k, e]) => [k, typeof e === 'number' ? [] : e.words]))
        return { durationInFrames: beatStarts(fitted(beats, durs)).total, props: { ...props, durs, cues } }
      }} />
  )
}

export function Root() {
  return (
    <>
      {storyComposition('middle-east', middleEast)}
      {storyComposition('dupe-myth', dupeMyth)}
      {storyComposition('three-notes', threeNotes)}
      {storyComposition('dust-demo', dustDemo)}
      {storyComposition('bujairami', bujairami)}
      {storyComposition('lab', lab)}
      {storyComposition('sugar-era', sugarEra)}
      {storyComposition('velixir', velixir)}
      {storyComposition('series-demo', seriesDemo)}
      {storyComposition('baccarat-rouge', baccaratRouge)}
      {storyComposition('nbdy', nbdy)}
      {storyComposition('most-copied', mostCopied)}
      {storyComposition('nose-blind', noseBlind)}
      {storyComposition('chanel-no5', chanelNo5)}
      {storyComposition('jeremy-fragrance', jeremyFragrance)}
      {storyComposition('musk', musk)}
      {storyComposition('twins-sauvage', twinsSauvage)}
      {storyComposition('twins-angels-share', twinsAngelsShare)}
      {storyComposition('twins-ultra-male', twinsUltraMale)}
      {storyComposition('twins-althair', twinsAlthair)}
      {storyComposition('twins-invictus', twinsInvictus)}
      {storyComposition('twins-bleu-de-chanel', twinsBleu)}
      {storyComposition('twins-le-male-elixir', twinsLeMaleElixir)}
      {storyComposition('twins-ysl-y', twinsYslY)}
      {storyComposition('twins-swy-intensely', twinsSwyIntensely)}
      {storyComposition('twins-imagination', twinsImagination)}
      {storyComposition('twins-adg-profumo', twinsAdgProfumo)}
      {storyComposition('twins-absolu-aventus', twinsAbsoluAventus)}
      {storyComposition('twins-sedley', twinsSedley)}
      {storyComposition('twins-allure-sport', twinsAllureSport)}
      {storyComposition('twins-ombre-nomade', twinsOmbreNomade)}
      {storyComposition('twins-lv-lovers', twinsLvLovers)}
      {storyComposition('frag-heures-dabsence', fragHeuresDabsence)}
      {storyComposition('frag-myriad', fragMyriad)}
      {storyComposition('frag-cactus-garden', fragCactusGarden)}
      {storyComposition('frag-dans-la-peau', fragDansLaPeau)}
      {storyComposition('frag-epic-woman', fragEpicWoman)}
      {storyComposition('frag-memoir-man', fragMemoirMan)}
      {storyComposition('frag-honour-woman', fragHonourWoman)}
      {storyComposition('frag-sunshine-woman', fragSunshineWoman)}
      {storyComposition('frag-etoile-filante', fragEtoileFilante)}
      {storyComposition('frag-coeur-battant', fragCoeurBattant)}
      {storyComposition('frag-ink-mark', fragInkMark)}
      {storyComposition('frag-sun-song', fragSunSong)}
      {storyComposition('frag-fantasmagory', fragFantasmagory)}
      {storyComposition('frag-rhapsody', fragRhapsody)}
      {storyComposition('frag-cosmic-cloud', fragCosmicCloud)}
      {storyComposition('frag-dancing-blossom', fragDancingBlossom)}
      {storyComposition('frag-le-jour-se-leve', fragLeJourSeLeve)}
      {storyComposition('frag-mille-feux', fragMilleFeux)}
      {storyComposition('frag-apogee', fragApogee)}
      {storyComposition('frag-contre-moi', fragContreMoi)}
      {storyComposition('frag-turbulences', fragTurbulences)}
      {storyComposition('frag-matiere-noire', fragMatiereNoire)}
      {storyComposition('frag-au-hasard', fragAuHasard)}
      {storyComposition('frag-sur-la-route', fragSurLaRoute)}
      {storyComposition('frag-orage', fragOrage)}
      {storyComposition('frag-nouveau-monde', fragNouveauMonde)}
      {storyComposition('frag-pur-santal', fragPurSantal)}
      {storyComposition('frag-pur-ambre', fragPurAmbre)}
      {storyComposition('frag-pur-oud', fragPurOud)}
      {storyComposition('frag-fleur-du-desert', fragFleurDuDesert)}
      {storyComposition('frag-nuit-de-feu', fragNuitDeFeu)}
      {storyComposition('frag-ambre-levant', fragAmbreLevant)}
      {storyComposition('twins-pacific-chill', twinsPacificChill)}
      {storyComposition('twins-afternoon-swim', twinsAfternoonSwim)}
      {storyComposition('twins-attrape-reves', twinsAttrapeReves)}
      {storyComposition('twins-limmensite', twinsLimmensite)}
      {storyComposition('twins-symphony', twinsSymphony)}
      {storyComposition('twins-city-of-stars', twinsCityOfStars)}
      {storyComposition('twins-meteore', twinsMeteore)}
      {storyComposition('twins-stellar-times', twinsStellarTimes)}
      {storyComposition('twins-moon-tale', twinsMoonTale)}
      {storyComposition('twins-rain-tea', twinsRainTea)}
      {storyComposition('twins-spell-on-you', twinsSpellOnYou)}
      {storyComposition('twins-elves', twinsElves)}
      {storyComposition('twins-rose-des-vents', twinsRoseDesVents)}
      {storyComposition('twins-on-the-beach', twinsOnTheBeach)}
      {storyComposition('twins-california-dream', twinsCaliforniaDream)}
      {storyComposition('twins-les-sables-roses', twinsLesSablesRoses)}
      {storyComposition('twins-guidance', twinsGuidance)}
      {storyComposition('twins-outlands', twinsOutlands)}
      {storyComposition('twins-reflection-man', twinsReflectionMan)}
      {storyComposition('twins-interlude-man', twinsInterludeMan)}
      {storyComposition('twins-decision', twinsDecision)}
      {storyComposition('twins-jubilation-xxv', twinsJubilationXxv)}
      {storyComposition('twins-mojave-ghost', twinsMojaveGhost)}
      {storyComposition('twins-bal-dafrique', twinsBalDafrique)}
      {storyComposition('twins-bois-imperial', twinsBoisImperial)}
      {storyComposition('twins-myslf-labsolu', twinsMyslfLabsolu)}
      {storyComposition('twins-mojave-ghost-absolu', twinsMojaveGhostAbsolu)}
      {storyComposition('twins-superleggera', twinsSuperleggera)}
      {storyComposition('twins-the-most-wanted', twinsTheMostWanted)}
      {storyComposition('twins-interlude-black-iris', twinsInterludeBlackIris)}
      {storyComposition('twins-haltane', twinsHaltane)}
      {storyComposition('twins-le-male-le-parfum', twinsLeMaleLeParfum)}
      {storyComposition('twins-hacivat', twinsHacivat)}
      {storyComposition('twins-vibrato', twinsVibrato)}
      {storyComposition('twins-angels-share-on-the-rocks', twinsAngelsShareOnTheRocks)}
      {storyComposition('twins-drunk-lovers', twinsDrunkLovers)}
      {storyComposition('twins-oud-maracuja', twinsOudMaracuja)}
      {storyComposition('twins-arabians-tonka', twinsArabiansTonka)}
      {storyComposition('twins-blanche-absolu', twinsBlancheAbsolu)}
      {storyComposition('twins-babycat', twinsBabycat)}
      {storyComposition('twins-virgin-island-water', twinsVirginIslandWater)}
      {storyComposition('twins-halfeti', twinsHalfeti)}
      {storyComposition('twins-naxos', twinsNaxos)}
      {storyComposition('twins-blonde-amber', twinsBlondeAmber)}
      {storyComposition('twins-victory-elixir', twinsVictoryElixir)}
      {storyComposition('twins-myslf', twinsMyslf)}
      {storyComposition('twins-erba-pura', twinsErbaPura)}
      {storyComposition('twins-one-million', twinsOneMillion)}
      {storyComposition('twins-tobacco-vanille', twinsTobaccoVanille)}
      {storyComposition('twins-dior-homme-intense', twinsDiorHommeIntense)}
      {storyComposition('twins-layton', twinsLayton)}
      {storyComposition('twins-tygar', twinsTygar)}
      {storyComposition('jaysmellys', jaysmellys)}
      {storyComposition('scentswithsean', scentswithsean)}
      {storyComposition('calcologne', calcologne)}
      {storyComposition('neeb', neeb)}
      {storyComposition('tjtalksscents', tjtalksscents)}
      {storyComposition('topfrag', topfrag)}
      {storyComposition('noel-deyzel', noelDeyzel)}
      {storyComposition('scenttakes', scenttakes)}
      {storyComposition('andresperfumeman', andresperfumeman)}
      {Object.entries(althairHooks).map(([k, b]) => storyComposition(`althair-hook-${k}`, b))}
      {Object.entries(swyiHooks).map(([k, b]) => storyComposition(`swyi-hook-${k}`, b))}
      {Object.entries(imaginationHooks).map(([k, b]) => storyComposition(`imagination-hook-${k}`, b))}
      {Object.entries(profumoHooks).map(([k, b]) => storyComposition(`profumo-hook-${k}`, b))}
      {Object.entries(myslfHooks).map(([k, b]) => storyComposition(`myslf-hook-${k}`, b))}
      {Object.entries(erbaHooks).map(([k, b]) => storyComposition(`erba-hook-${k}`, b))}
      {Object.entries(millionHooks).map(([k, b]) => storyComposition(`million-hook-${k}`, b))}
      {Object.entries(tobaccoHooks).map(([k, b]) => storyComposition(`tobacco-hook-${k}`, b))}
      {Object.entries(dhiHooks).map(([k, b]) => storyComposition(`dhi-hook-${k}`, b))}
      {Object.entries(absavHooks).map(([k, b]) => storyComposition(`absav-hook-${k}`, b))}
      {Object.entries(twinsTheMostWantedHooks).map(([k, b]) => storyComposition(`twins-the-most-wanted-hook-${k}`, b))}
      {Object.entries(twinsMyslfLabsoluHooks).map(([k, b]) => storyComposition(`twins-myslf-labsolu-hook-${k}`, b))}
      {Object.entries(twinsMojaveGhostAbsoluHooks).map(([k, b]) => storyComposition(`twins-mojave-ghost-absolu-hook-${k}`, b))}
      {Object.entries(twinsSuperleggeraHooks).map(([k, b]) => storyComposition(`twins-superleggera-hook-${k}`, b))}
      {Object.entries(twinsLeMaleLeParfumHooks).map(([k, b]) => storyComposition(`twins-le-male-le-parfum-hook-${k}`, b))}
      {Object.entries(twinsVibratoHooks).map(([k, b]) => storyComposition(`twins-vibrato-hook-${k}`, b))}
      {Object.entries(twinsAngelsShareOnTheRocksHooks).map(([k, b]) => storyComposition(`twins-angels-share-on-the-rocks-hook-${k}`, b))}
      {Object.entries(twinsOudMaracujaHooks).map(([k, b]) => storyComposition(`twins-oud-maracuja-hook-${k}`, b))}
      {Object.entries(twinsBabycatHooks).map(([k, b]) => storyComposition(`twins-babycat-hook-${k}`, b))}
      {Object.entries(twinsVirginIslandWaterHooks).map(([k, b]) => storyComposition(`twins-virgin-island-water-hook-${k}`, b))}
      {Object.entries(twinsNaxosHooks).map(([k, b]) => storyComposition(`twins-naxos-hook-${k}`, b))}
      {Object.entries(twinsBoisImperialHooks).map(([k, b]) => storyComposition(`twins-bois-imperial-hook-${k}`, b))}
      {Object.entries(twinsDecisionHooks).map(([k, b]) => storyComposition(`twins-decision-hook-${k}`, b))}
      {Object.entries(twinsOutlandsHooks).map(([k, b]) => storyComposition(`twins-outlands-hook-${k}`, b))}
      {Object.entries(twinsBalDafriqueHooks).map(([k, b]) => storyComposition(`twins-bal-dafrique-hook-${k}`, b))}
      {Object.entries(twinsCaliforniaDreamHooks).map(([k, b]) => storyComposition(`twins-california-dream-hook-${k}`, b))}
      {Object.entries(twinsMeteoreHooks).map(([k, b]) => storyComposition(`twins-meteore-hook-${k}`, b))}
      {Object.entries(twinsPacificChillHooks).map(([k, b]) => storyComposition(`twins-pacific-chill-hook-${k}`, b))}
      {Object.entries(twinsYslYHooks).map(([k, b]) => storyComposition(`twins-ysl-y-hook-${k}`, b))}
      {Object.entries(twinsTygarHooks).map(([k, b]) => storyComposition(`twins-tygar-hook-${k}`, b))}
      {Object.entries(twinsLeMaleElixirHooks).map(([k, b]) => storyComposition(`twins-le-male-elixir-hook-${k}`, b))}
      {Object.entries(twinsLaytonHooks).map(([k, b]) => storyComposition(`twins-layton-hook-${k}`, b))}
      {Object.entries(twinsInvictusHooks).map(([k, b]) => storyComposition(`twins-invictus-hook-${k}`, b))}
      {Object.entries(twinsBleuDeChanelHooks).map(([k, b]) => storyComposition(`twins-bleu-de-chanel-hook-${k}`, b))}
      {Object.entries(twinsUltraMaleHooks).map(([k, b]) => storyComposition(`twins-ultra-male-hook-${k}`, b))}
      {Object.entries(twinsSauvageHooks).map(([k, b]) => storyComposition(`twins-sauvage-hook-${k}`, b))}
      {Object.entries(twinsGoodGirlHooks).map(([k, b]) => storyComposition(`twins-good-girl-hook-${k}`, b))}
      {Object.entries(twinsAngelsShareHooks).map(([k, b]) => storyComposition(`twins-angels-share-hook-${k}`, b))}
      {Object.entries(sedleyHooks).map(([k, b]) => storyComposition(`sedley-hook-${k}`, b))}
      {Object.entries(ahsHooks).map(([k, b]) => storyComposition(`ahs-hook-${k}`, b))}
      {Object.entries(ombreHooks).filter(([k]) => ['a', 'b', 'c', 'd'].includes(k)).map(([k, b]) => storyComposition(`ombre-hook-${k}`, b))}
      {Object.entries(vicelHooks).filter(([k]) => ['a', 'b', 'c', 'd'].includes(k)).map(([k, b]) => storyComposition(`vicel-hook-${k}`, b))}
      {storyComposition('twins-good-girl', twinsGoodGirl)}
      {storyComposition('flan', flan)}
      {storyComposition('ax-lab', axLab)}
      {storyComposition('aromatix', aromatix)}
      {coverStills()}
    </>
  )
}
