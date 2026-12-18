"""The idea bank, as data: every series (promise line, opener, template, app beat, CTA word) and its episodes.

    python3 video/ideas/build_ideas.py        -> writes video/ideas/ideas.json and video/ideas/SERIES.md

Edit THIS file to add series or episodes; re-run it. Statuses and story ids already in ideas.json are kept (a session
that makes an episode sets status/story in ideas.json and bumps nothing here). Hooks are drafts: every fact is checked
in the research step before it is scripted (playbook, section 2), and every episode follows the owner's rules
(positive, no deity names, real products, app + comment CTA).
"""
from __future__ import annotations

import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent

# ------------------------------------------------------------------------------------------------------------ series
# key: (name, promise line said at the bridge, SeriesCard tagline, recurring set piece, episode template, app beat, CTA word)
SERIES = {
    "nose": dict(
        name="Behind the Nose", tagline="the people behind the fragrance internet",
        promise="This is Behind the Nose: the series on the people who made fragrance a conversation, and how they got here.",
        set_piece="their real clips full screen and in PhoneMocks as visual aids on every beat, a catchphrase montage, their TikTok profile header with the counts, their favourite bottles (real cutouts)",
        template="hook (their own clip doing what they're known for + their name) -> super hook (how big they are now) -> series line -> where it started (visual aid) -> the turn that made them (visual aid) -> how they blew up (catchphrase montage, profile page) -> their taste (favourites, dupes, designer vs niche) -> their own perfume as a peak -> payoff -> app (go smell it) -> CTA",
        app="smells-like on their signature scent, or add it to your wishlist / display wall", cta="the creator's name",
        notes="Positive only. Research their own interviews and videos first; credit every clip. Check the exact handle spelling.",
    ),
    "house": dict(
        name="House Story", tagline="the big houses, the whole shelf",
        promise="This is House Story: the big perfume houses, every bottle, and the story behind them.",
        set_piece="the standardized open: every bottle the house makes standing on one long light shelf (real cutouts), the camera tracking along it; then a LightGlobe pin on its city, a FlipDate for the founding year, an ownership tree (house -> group) and a Plinth for the icon",
        template="hook (STANDARDIZED, fragrance-first: 'This is every <House> fragrance on one shelf. <N> bottles. And the one that built the house...' over the full line-up) -> peak: the bottle that built it -> series line -> the founder + the founding fact -> the icons men 20-30 wear now (3, real bottles) -> who owns it today (affiliations, deal size) -> the controversy, said factually and neutrally -> our pick: the bottle to start with -> app -> CTA ('Comment your <House> bottle')",
        app="the house's page in the app: every bottle, smells-like on its icon, add to your shelf", cta="the house name",
        notes="Owner 2026-12-08: only big houses we are unlikely to collaborate with (Dior, YSL, Chanel, Creed, PDM, Amouage, Byredo, Tom Ford...); small Middle Eastern houses are potential partners and stay out. Super interesting, a little research on each. Controversies are allowed: what credible press reported, neutral and attributed, landing positive. Brand myths are said as 'the house says'. The bottle count comes from the catalogue.",
    ),
    "rising": dict(
        name="Rising Houses", tagline="the new names everyone's talking about",
        promise="This is Rising Houses: the newer perfume brands taking over, and how they did it.",
        set_piece="CountryMap of the home country + MiniStacks of their real bottles + creator clips in PhoneMocks",
        template="hook (the moment it blew up) -> super hook (the scale now) -> series line -> where they started -> what they did differently -> the launch / viral moment -> payoff -> app -> CTA",
        app="add their bottles to your display wall; compare shelves with friends", cta="the brand name",
        notes="Episode 1 = Velixir (made), Bujairami was the pilot. Their numbers are their claims ('they say'). Never 'hype'.",
    ),
    "icon": dict(
        name="The Icon", tagline="one legendary bottle, the whole story",
        promise="This is The Icon: one legendary perfume, and the story inside the bottle.",
        set_piece="the hero bottle on a Plinth + its pyramid built from real note photos + a LightGlobe/FlipDate for its origin",
        template="hook (the surprising origin) -> super hook (how big it became) -> series line -> how it was made -> what's inside (notes as real objects) -> why it worked -> payoff -> app -> CTA",
        app="its page: pyramid, accords, smells-like, layering ideas", cta="the perfume's name",
        notes="Catalogue numbers (ratings, launch year, notes) come from fetch_assets.",
    ),
    "inside": dict(
        name="Inside the Bottle", tagline="how perfume is actually made",
        promise="This is Inside the Bottle: how perfume is really made, step by step.",
        set_piece="3D process diagrams (still, flask, field-to-bottle Flow) + real material photos as objects",
        template="hook (the astonishing number or process) -> super hook (why it matters for what you wear) -> series line -> step 1 -> step 2 -> step 3 -> payoff -> app -> CTA",
        app="the notes library: tap the material to see every perfume built on it", cta="the material",
        notes="Process facts from reputable sources (perfumery houses, suppliers, encyclopedias).",
    ),
    "science": dict(
        name="Scent Science", tagline="what science says about how perfume works",
        promise="This is Scent Science: what's really happening between your perfume, your skin and your brain.",
        set_piece="3D molecules (ember atoms) + the Blotter + a body/skin cross-section diagram",
        template="hook (the myth or the everyday mystery) -> super hook (the surprising science) -> series line -> mechanism 1 -> mechanism 2 -> what to do about it -> payoff -> app -> CTA",
        app="accords and the pyramid on any perfume page (what fades first, what stays)", cta="LAST (or the topic word)",
        notes="Cite studies in script.ts comments; say 'research suggests' where it's not settled.",
    ),
    "numbers": dict(
        name="The Numbers", tagline="what our data says about perfume",
        promise="This is The Numbers: what over a hundred and forty thousand perfumes tell us about the industry.",
        set_piece="3D data metaphors (sugar cubes, AccordTubes, FillGrid) built only from catalogue numbers",
        template="hook (a named bottle + a counter-intuitive number) -> super hook (the trend) -> series line -> beat 1 -> beat 2 -> the twist -> payoff with a judgment question -> app -> CTA",
        app="the matching search / filter in the app (accords, notes, years)", cta="DATA (or the topic word)",
        notes="Episode 1 = The Sugar Era (made). Every number from fetch_assets; trends people argue about drive comments.",
    ),
    "note": dict(
        name="One Note", tagline="one ingredient, everything about it",
        promise="This is One Note: one ingredient, where it comes from, and the perfumes built on it.",
        set_piece="the material as a real photo cutout + LightGlobe of where it grows + a Turntable of famous perfumes built on it",
        template="hook (the surprising fact about the material) -> super hook (how many perfumes use it: catalogue count) -> series line -> where it grows -> how it becomes a note -> what it smells like / pairs with -> payoff -> app -> CTA",
        app="the Notes library page for the note (every perfume built on it)", cta="the note's name",
        notes="perfume_count per note from the catalogue; photos via fimgs sastojci o.<id>.jpg.",
    ),
    "perfumer": dict(
        name="The Nose", tagline="the perfumers behind the bottles you know",
        promise="This is The Nose: the perfumers behind the bottles you know, and their signature.",
        set_piece="a Plinth gallery of their real bottles + a FlipDate timeline + their signature material as an object",
        template="hook (a famous bottle + 'the same person made…') -> super hook (their catalogue count) -> series line -> how they started -> the breakthrough -> their signature style -> payoff -> app -> CTA",
        app="smells-like / the perfumes they made", cta="the perfumer's name",
        notes="Perfume counts from the catalogue's perfumers field.",
    ),
    "history": dict(
        name="Scent History", tagline="the moments that changed how the world smells",
        promise="This is Scent History: the moments that changed how the world smells.",
        set_piece="LightGlobe + Treaty / FlipDate for the date + the bottle of the moment as an object",
        template="hook (the moment) -> super hook (what it changed) -> series line -> before -> the moment -> after (what we wear because of it) -> payoff -> app -> CTA",
        app="perfumes from that era / that family in the app", cta="the year or the name",
        notes="Hook the Velixir v2 way: a historic fact people retell.",
    ),
    "twin": dict(
        name="Twin Files", tagline="the bottles that smell closest",
        promise="This is Twin Files: when two bottles smell close, and what our engine says about why.",
        set_piece="the two bottles face to face (split warm/cool Stage) + the Reel landing on the match + ScoreRing",
        template="hook (a loved bottle + 'what smells closest?') -> super hook (the engine searched 140k) -> series line -> the closest -> what they share (notes as objects) -> what's different -> payoff -> app -> CTA",
        app="smells-like and dupes on the original's page", cta="the original's name",
        notes="Positive about both houses: same mood, different bottle. Engine numbers only.",
    ),
    "layer": dict(
        name="Layer Lab", tagline="two perfumes, one new scent",
        promise="This is Layer Lab: two perfumes, one new scent, and why they work together.",
        set_piece="two bottles pouring into one glass (Flow + FillGrid) + the pyramid merging",
        template="hook (an unexpected pair) -> super hook (why layering works) -> series line -> bottle A -> bottle B -> what they make together -> payoff -> app -> CTA",
        app="Layering in the app: verdict, how to, community votes", cta="LAYER",
        notes="Pairs from the app's curated / community layering data.",
    ),
    "arabia": dict(
        name="Scent of Arabia", tagline="the perfume culture of the Gulf and beyond",
        promise="This is Scent of Arabia: the perfume culture of the Gulf, from oud to bakhoor.",
        set_piece="CountryMap of the region + real material photos (oud chips, rose, saffron) + a Flow of smoke particles",
        template="hook (the tradition or fact) -> super hook (how it shapes perfume worldwide) -> series line -> the tradition -> the material -> how it's worn today -> payoff -> app -> CTA",
        app="the notes library (oud, saffron, rose) and Middle Eastern houses in the app", cta="the material or the tradition",
        notes="Respectful and celebratory; cultural, not religious framing.",
    ),
    "format": dict(
        name="Formats", tagline="borrowed formats, our own twist",
        promise="(no series line: each format is its own recurring show)",
        set_piece="one recurring set per format (the house, the bouncer's door, the tier board, the police line-up)",
        template="a format the owner liked (2026-12-08): the hook is the format's fixed line with a fragrance in it from frame 0, then the format plays out, opinionated, best for last -> app -> CTA",
        app="the app feature that fits the format (smells-like, shelf, pyramid)", cta="the comment prompt of the format",
        notes="Rule 21: borrowed formats always get our own twist. Rule 20: we are an opinionated creator; a low score says who it's for, never mockery.",
    ),
}

# ------------------------------------------------------------------------------------------------------------ episodes
# (title, hook draft, angle) per series. Hooks are drafts: verify every fact before scripting.
EP: dict[str, list[tuple[str, str, str]]] = {
    "nose": [
        ("Jeremy Fragrance (made)", "This is Jeremy Fragrance. Millions of people let this man decide what they smell like.", "Made 2026-12-02 (story jeremy-fragrance, v4 on the owner's notes): opens on his dance clip + name; boy band (video still, single sleeve), A&F in Hawaii (Fierce), first review 2014, FiFi 2018 + push-ups, POWER montage in his voice, TikTok profile, his taste (D&G The One, Aventus, clones, never too strong), Office for Men by Morillas, 6,000 blind buyers, EUR 25k -> 780k."),
        ("Fragrance Flan (made)", "If a bottle just slid across the table... you are watching Fragrance Flan.", "Made 2026-12-04 (story flan, first in the safe-zone card layout with emphasis-only captions): the table slide; Ciaran Flanagan, UK-born, US-based, started spring 2025; NPR six weeks in; formats (Yes or No, Best and worst), 1.7M views; 435K / 14.9M / 147K; amber yes, lavender no; Outlands his favourite (9.9); dupes: a twist over a copy; Rasasi Hawas Boa, 150,000 bottles, sold out; day job not confirmed (not said)."),
        ("Noel Deyzel (made)", "If you're new to smelling good... you've probably met Noel Deyzel.", "Made 2026-12-06 (story noel-deyzel, episode 3): opens on his catchphrase in his voice; 8M fitness followers; a second page for fragrance (June 2025) inspired by Flan; 50K in seven hours; first fragrance a friend's empty Fahrenheit topped up with water; the gym test (leg day 'the ultimate stress test'); Outlands at a meet-and-greet (1,000+ people, ~100 compliments); Decision 'is my decision' in his voice; 2.1M / 47M; hosting Riiffs' New York launch; his own fragrance in the works (his words). Avoided: the Oct 2026 suspension and dispute, WhatsApp-fragrance videos, fitness-side health topics."),
        ("Top Frag (made)", "Two guys, two blotters, one sniff: first to name the perfume wins.", "Made 2026-12-06 (story topfrag, episode 4): opens on their 'Frag off. Go.'; first videos Oct 2025 blindfolded; Frag Off on day two (98.6K, ~10x); battle-cry montage (Frag Wars, Locked In, Layer Up); 9 of their 10 biggest are Frag Offs (1.8M); beat Rayhaan's owner 5-4 on his own perfumes, 50 bottles -> their 100K giveaway; 111K / 4M; #1s LV Imagination and Byredo Animalique; favourite inspired scent = Velixir's take on California Dream (its myth name never shown). Hosts' names are not public (not said)."),
        ("ScentTakes (made)", "Meet Michelle, from ScentTakes, packing for Paris.", "Made 2026-12-06 (v1, numbers-led), rebuilt 2026-12-07 as v2 (owner: person-first, modest images): opens on her in her scent room, packing for Paris; her own voice ('only people who are really into perfume…', 'I have a perfume addiction', 'Fragrantica 30 times a day'); her loves (orange blossom, neroli, vanilla, never a kid's birthday cake; Bianco Latte); '…in my entire collection' montage; British, LA, 'peace and comfort', first videos perfume shopping in London; the scent room (scared to go live, now 1,000 samples); terrified of turbulence, still flies to Paris, New York, Tokyo; Selena Gomez, Kurkdjian, first brand trip with Guerlain, Digital Voice of the Year; followers as the cherry on top. Surname not said."),
        ("Jaysmellys (made)", "This is literally rizz in a bottle.", "Made 2026-12-06 (story jaysmellys, episode 6): opens on his 'rizz in a bottle'; Stronger With You Parfum 9.7M; London; first videos Sept 2023 (Wanted By Night blind buy); women's perfumes men love 5.6M; ~40 bottles -> 550; 'date night / holiday... in a bottle' montage; 334K / 14M; clean + vanilla yes, mango + syrupy no; Clive Christian sent him Blonde Amber; Roja Lost in Paris his #1 (traded a bottle for 10 ml)."),
        ("Andrés Croxatto (made)", "That word? Espectacular.", "Made 2026-12-06 (story andresperfumeman, episode 7): opens on his 'espectacular'; 60 TikToks, 59 past 1M; Chile -> Sevilla; 2018 hands-only videos; live first impressions, buys a brand's whole line (Zara, Axe); 800 perfumes; Acqua di Giò his most-bought; 2.5M YouTube / 2.5M TikTok; Croxatto Man with Chris Maurice (1,000 in 18 minutes, his count); Croxatto Oud, his bottle, 750 gone in hours. Avoided: the 'don't buy' videos, religion and family."),
        ("Scents with Sean (made)", "That's Sean, from Scents with Sean: a union carpenter who tests his perfumes through a sweaty work day, on the job site.", "Made 2026-12-18 (story scentswithsean, episode 8, owner's brief: person first, no counts, no ages): opens on 'I'm a union carpenter… I swing a hammer for a living' in his voice; Reddit demon, 'dupes got me started', married in YSL Y; freshies, blues, metallics, ambers; #1 LV Imagination of 320 bottles; Brompton Immortals, BTSO Black Creme, Rose of No Man's Land ('the Byredo Bandit'); Creed 'does not perform' x3, yet Aventus is #7; Construction Scents ('simply perfection'); Scent Fest, Dubai, the Burj Khalifa; his decant shop ('content creation full time')."),
        ("Cal Cologne (made)", "That's Cal, from Cal Cologne. He loved one perfume so much, he bought it as soap, lotion, and body wash.", "Made 2026-12-18 (story calcologne, episode 9; the owner's 'Calcolone' pick, handle @calcologne): opens on 'sensational'; Halfeti as soap, lotion and body wash ('Halfeti toothpaste'); Zimbabwe -> Phoenix, 'since I was a wee lad'; Thallium in high school; 'the Prince of Dubai'; Oud for Greatness 'like a tire' (his joke); fantasy football trading, 50 -> 500 bottles; Rayhaan's yacht ('Am I consulting you right now?'), Tiger Cal Cologne Edition (rooibos tea), Thriller with Maison Asrar (6 months, 33 lab samples). Not said: England at 8 / US at 15 (third-party only)."),
        ("Neeb, from Aromatix (made)", "That's Neeb, from Aromatix. Before perfume, he ran hospital shifts, and everyone knew him as the cologne guy.", "Made 2026-12-18 (story neeb, episode 10; his line has its own video, aromatix): opens on 'I was known as the cologne guy'; D.C. and Yemen (his words), oils and bakhoor since childhood; the TJ Maxx tripod, first review Stronger With You; 'that's my life', 'I obsess'; oud, cardamom, caramel; Dior Homme Parfum and Dylan Blue for life; 'check this one out… or don't'; Aromatix x French Avenue ('They are me!'); Dubai, Grasse with IFF, a heritage line (bakhoor, qishr). Not said: full name, 'respiratory therapist'."),
        ("TJ Talks Scents (made)", "That's TJ, from TJ Talks Scents. His nose is on a wall in Liberty London. Literally.", "Made 2026-12-18 (story tjtalksscents, episode 11): opens on 'Yes people'; his nose on Liberty London's wall (hook and payoff); too shy for big stores, samples every week; Zara, Prada L'Homme, Bleu de Chanel, Noir Extreme 'changed the game'; faceless first TikTok (31 Oct 2022), posting every day of 2023; vanilla and gourmands; Cosmic Pepper 'a bad floor cleaner' (his joke); Angels' Share, 'No.', the broken bottle in Paris, 'she still loves me'; podcast, YouTube, Harrods evening, decants. Not said: age, family, 'Michelle's Story'."),
        ("Demi Rawling", "Draft after research: from her first video to a household name in fragrance.", "Her path, her signature taste, her community."),
        ("Gents Scents", "Draft after research: the reviewer many people learned fragrance from.", "Origin, teaching style, signature scents."),
        ("Aaron Terence Hughes", "Draft after research: the long-form reviewer with a loyal following.", "His story, his style, his top picks."),
        ("Chris Daceo", "Draft after research: how he became the go-to for new releases.", "New-release coverage, origin, favourites."),
        ("Mike (Colognes & Kicks)", "Draft after research: from sneakers to scent.", "Crossing from sneaker culture into fragrance."),
        ("TLTG Reviews", "Draft after research: the channel built on honest top lists.", "Origin, format, signature picks."),
        ("Redolessence", "Draft after research: the niche explorer.", "Niche discoveries and the community he built."),
        ("Fragrance Bros", "Draft after research: two friends, one camera, a whole community.", "Duo dynamic, origin, picks."),
        ("The fragrance creators of the Middle East", "Draft after research: the Gulf creators shaping what the world wears.", "A group episode: three creators from the region."),
    ],
    "house": [
        ("Chanel", "This is every Chanel bottle on one shelf: a hundred and sixty-eight. And the most famous one is named after a sample number.", "Full line-up open. No 5 (1921, Ernest Beaux, sample no. 5); Coco Chanel owned only 10% of the 1924 perfume company (Wertheimers 70%); Bleu de Chanel 2010 for the men. Owner: private, the Wertheimer brothers. Controversy (factual): in 1941, under the occupation, she tried to take the perfume company from the Wertheimer family. Our pick: Bleu de Chanel EDP."),
        ("Guerlain", "This is every Guerlain bottle on one shelf. One family made perfume in Paris for five generations.", "Full line-up open. 1828, Pierre-Francois-Pascal Guerlain; Jicky, Shalimar, the Guerlinade; LVMH since 1994. Research before scripting."),
        ("Diptyque", "This is every Diptyque bottle on one shelf, and the brand started as a fabric shop on a Paris boulevard.", "Full line-up open. Three friends, 34 boulevard Saint-Germain, candles to perfume. Research before scripting."),
        ("Le Labo", "This is every Le Labo bottle on one shelf, and the number on each one is a count, the house says.", "Full line-up open. 2006, Nolita, Fabrice Penot + Eddie Roschi; name = main note + number of ingredients (Santal 33 has 33, the house says); City Exclusives sold only in their city. Estee Lauder since 2014. Santal 33 (2011, Frank Voelkl), Another 13. No controversy found."),
        ("Byredo", "This is every Byredo bottle on one shelf, and the man behind it was a pro basketball player first.", "Full line-up open. Ben Gorham played pro in Italy and Germany; a refused Swedish citizenship ended it; art school, candles, then 2006 Stockholm ('by redolence'). Gypsy Water 2008, Bal d'Afrique 2009, Mojave Ghost 2014. Puig majority 2022 (~EUR 1bn reported). No controversy found."),
        ("Kilian Paris", "This is every Kilian bottle on one shelf, and the man behind it is a Hennessy.", "Full line-up open. Kilian Hennessy, grandson of the cognac house's co-patriarch; 2007 Paris; Angels' Share (2020) named after the cognac that evaporates from the barrels; Estee Lauder since 2016. No controversy found."),
        ("Maison Francis Kurkdjian", "This is every Kurkdjian bottle on one shelf, and he made Le Male at twenty-six.", "Full line-up open. Le Male 1995 at 26; MFK 2009 with Marc Chaya; BR540 began as Baccarat's 250th-anniversary commission; LVMH 2017; Dior's perfume creative director since 2021. No controversy found."),
        ("Amouage", "This is every Amouage bottle on one shelf, and the house says it was made to be the gift of kings.", "Full line-up open. 1983, Muscat; Gold by Guy Robert (Hermes Caleche); Interlude Man, Reflection Man, Guidance; Omani group-owned, 'independent'. Founder credits differ between sources: say 'founded in Oman in 1983'. No controversy found."),
        ("Parfums de Marly", "This is every Parfums de Marly bottle on one shelf, two rearing horses on each, and the house only started in two thousand nine.", "Full line-up open. 2009 Paris, Julien Sprecher; named after Louis XV's Chateau de Marly and its horses (the house says); Layton 2016, Althair 2023, Herod, Pegasus, Percival; independent. No controversy found."),
        ("Xerjoff", "This is every Xerjoff bottle on one shelf, and the name started as a grandmother's nickname.", "Full line-up open. 2007 Turin, Sergio Momo; 'Joff' -> 'Sir Joff'; bought Casamorati (1888, Bologna) in 2009; Naxos 2015, Erba Pura 2019; ATP Finals sponsor since 2021. No controversy found."),
        ("Nishane", "This is every Nishane bottle on one shelf, and the two men behind it say they're not perfumers.", "Full line-up open. Istanbul, Mert Guzel + Murat Katran (year disputed: 2012 or 2015, avoid saying it); 'Nisane' = symbol; Hacivat (2017) from the Shadow Play collection. No controversy found."),
        ("Jean Paul Gaultier", "This is every Gaultier bottle on one shelf: a torso in a tin can, again and again.", "Full line-up open. Le Male 1995 by a 26-year-old Kurkdjian, EU's top-selling men's fragrance in 2012; Ultra Male, Le Beau, Le Male Elixir; Puig majority 2011, fragrance licence 2016. No controversy found."),
        ("Dior", "This is every Dior bottle on one shelf: over three hundred. And the first one was named after a Resistance fighter.", "Full line-up open. Miss Dior 1947, named after Catherine Dior, a French Resistance fighter; Eau Sauvage 1966, Fahrenheit 1988, Sauvage 2015, Homme Intense 2011; LVMH. Controversy (factual): the 2019 Sauvage film pulled within hours over its Native American imagery (CNBC/CBC)."),
        ("Hermès", "This is every Hermès bottle on one shelf, from a house that started with saddles.", "Full line-up open. Craft, Terre d'Hermes, the in-house perfumers. Research before scripting."),
        ("Initio", "This is every Initio bottle on one shelf, and they're named like a pharmacy: Side Effect, Rehab, Musk Therapy.", "Full line-up open. 2015 Paris; Side Effect 2016, Oud for Greatness 2018. Founder and owner unverified: research before scripting."),
        ("Yves Saint Laurent", "This is every YSL bottle on one shelf, and their biggest perfume of the seventies had people protesting its name.", "Full line-up open. 1961 Paris, YSL + Pierre Berge; Opium 1977 (protests over the name; the publicity made it a best-seller); Kouros 1981, L'Homme, La Nuit de L'Homme, Y 2018, MYSLF 2023; L'Oreal since 2008 (~$1.8bn). Controversies (factual): the 2000 Sophie Dahl Opium posters withdrawn by the UK ASA (700+ complaints); keep media modest (rule 18): no ad images."),
        ("Creed", "This is every Creed bottle on one shelf. The house says seventeen-sixty. The paper trail says something else.", "Full line-up open. The house says 1760, London tailors; Wikipedia: no record before ~1970 (the dispute, said neutrally); Pierre Bourdon's claim on Green Irish Tweed; Aventus 2010; BlackRock 2020, Kering EUR 3.5bn 2023, L'Oreal 2026. Land positive: whatever the date, Aventus is the most-copied bottle we've measured (82 twins)."),
        ("Tom Ford", "This is every Tom Ford bottle on one shelf, and the whole brand sold for two point eight billion dollars.", "Full line-up open. 2005 with Domenico De Sole; Black Orchid 2006, Private Blend 2007 (Tobacco Vanille, Oud Wood, Tuscan Leather), Ombre Leather, Noir Extreme; Estee Lauder bought the brand for $2.8bn (2022-23). Controversies (factual): provocative ads, one banned in Italy (no images, rule 18); the 2017 'F. Fabulous' name, sold as 'Fabulous' in some markets."),
        ("Giorgio Armani", "This is every Armani bottle on one shelf, and the empire started, the story goes, with a sold Volkswagen Beetle.", "Full line-up open. 1975 Milan with Sergio Galeotti; Acqua di Gio 1996 (Morillas, Menardo, Dussoulier), SWY Intensely 2019, ADG Profumo 2015, Code; Armani died Sept 2025, the foundation must sell a 15% stake. Controversies (factual): 2024 judicial administration of a unit over a supply-chain labour probe; 2025 EUR 3.5m competition fine (leather goods)."),
    ],
    "rising": [
        ("Velixir (made)", "In sixteen sixty-seven, the Dutch gave up Manhattan to keep one tiny island in Indonesia.", "Episode 1, already made: the scent route reversed."),
        ("Lattafa", "A brand from the UAE became one of the most-talked-about names in perfume.", "Origins, Khamrah, the TikTok wave, the scale now."),
        ("French Avenue", "Draft after research: the fast-rising house with a French name.", "Origin, the hits, the community."),
        ("Maison Alhambra", "Draft after research: the house everyone keeps recommending.", "Origin, range, the rise."),
        ("Armaf", "One bottle from Armaf became one of the most famous in men's fragrance.", "Club de Nuit Intense, the house's range, growth."),
        ("Afnan", "Draft after research: the 9pm phenomenon.", "Afnan's story, 9pm, the range."),
        ("Rasasi", "Draft after research: the Dubai house since the seventies.", "Heritage, Hawas, global reach."),
        ("Al Haramain", "Draft after research: from a small shop to a global name.", "Origin, Amber Oud, the range."),
        ("Ajmal", "Draft after research: a family perfume house with deep roots.", "Family story, attars, modern lines."),
        ("Kayali", "A perfume line started by a beauty creator became a bestseller.", "Mona Kattan, the numbered names, the gourmand wave."),
        ("Ex Nihilo", "Draft after research: a Paris house built on custom perfume.", "The bespoke concept, Blue Talisman."),
        ("Alexandria Fragrances", "Draft after research: the house loved for its takes on niche icons.", "Origin, community, range."),
        ("Bujairami (made, pilot)", "Bujairami put out only four fragrances in twenty twenty.", "Pilot episode, already made."),
        ("NBDY (made)", "This perfume comes in a block of foam, taped shut, inside a giant green bag... and you open it wearing gloves.", "Made 2026-11-30 on the owner's brief (modern story arc): the cracked cap (Kintsugi), 'Nobody' had no TikTok in March, six Extraits by June, Volume II by a Dubai master perfumer who was a touring guitarist, Beautyworld Dubai."),
    ],
    "icon": [
        ("Chanel No 5 (made)", "The most famous perfume in the world... started as sample number five.", "Made 2026-12-02 (story chanel-no5): the only pre-1984 perfume among our 200 most-rated, aldehydes in one in three 1960s perfumes, a thousand jasmine flowers, she owned 10%, 2% in 1947, Monroe, the Guinness ad."),
        ("Shalimar", "A perfume inspired by a love story and a garden.", "Guerlain, 1925, vanilla."),
        ("Angel (Mugler)", "In nineteen ninety-two, one perfume smelled like dessert, and changed everything.", "The first modern gourmand; links to The Sugar Era."),
        ("CK One", "In nineteen ninety-four, one bottle said a perfume could be for everyone.", "Unisex before unisex was normal."),
        ("Cool Water", "One blue bottle in nineteen eighty-eight made the whole world smell like the sea.", "The aquatic wave."),
        ("Acqua di Giò", "A summer on an Italian island became one of the best-known men's perfumes.", "Pantelleria, 1996, the fresh era."),
        ("Le Male", "A perfume that came in a tin can became a pop icon.", "The torso bottle, the tin, 1995."),
        ("Baccarat Rouge 540 (made)", "One of the most copied perfumes on earth... was only meant to exist in two hundred and fifty bottles.", "Made 2026-11-30 (modern story arc): 250 crystal bottles, 540 = a temperature, the Neiman Marcus gift, TikTok, 54 twins (only Aventus has more), back into crystal at $28,000."),
        ("Aventus", "Draft after research: the most talked-about men's perfume of the 2010s.", "Its rise, its style, its family of twins (positive)."),
        ("Sauvage", "Draft after research: the blue bottle you've probably smelled today.", "The launch, the scale (reported), the family."),
        ("La Vie Est Belle", "Draft after research: the smile-shaped bottle.", "Its rise, the gourmand-iris idea."),
        ("Light Blue", "Draft after research: the summer bottle that never left.", "Its story, its lasting popularity (catalogue ratings)."),
        ("Terre d'Hermès", "Draft after research: a perfume about the earth.", "Ellena, minimalism."),
        ("Khamrah", "Draft after research: the bottle that made a whole generation look East.", "Lattafa, the gourmand spice, its rise."),
        ("Santal 33", "Draft after research: the scent of a city's coffee shops.", "Le Labo, sandalwood, cult status."),
        ("Oud Wood", "Draft after research: how oud entered Western designer perfume.", "Tom Ford, the oud wave."),
        ("Tobacco Vanille", "Draft after research: the cosy icon.", "Tom Ford Private Blend."),
        ("Delina", "Draft after research: the pink bottle with the horse.", "PdM, rose-lychee, its rise."),
        ("Cloud (Ariana Grande)", "Draft after research: a pop star's perfume with a cult following.", "Celebrity perfume done right."),
        ("Black Opium", "Draft after research: coffee in a perfume.", "YSL, the coffee note's moment."),
    ],
    "inside": [
        ("How perfume is made, start to finish", "One bottle of perfume can hold over a hundred ingredients.", "Brief to formula to maceration to bottle."),
        ("Rose: thousands of kilos for one", "It takes thousands of kilos of rose petals to make one kilo of rose oil.", "Harvest, distillation, rose otto vs absolute."),
        ("Jasmine picked at dawn", "Jasmine is picked before sunrise, by hand, flower by flower.", "Grasse and India, enfleurage history, absolutes."),
        ("Iris: the three-year root", "The most expensive note in perfume comes from a root that rests for years.", "Orris butter, ageing rhizomes, why iris is precious."),
        ("Vanilla: pollinated by hand", "Almost every vanilla flower is pollinated by hand.", "Edmond Albius, curing, Madagascar."),
        ("Ambergris: the ocean's treasure", "One of perfume's rarest ingredients floats in the sea.", "What it is, why it's prized, modern alternatives."),
        ("Oud: wood that fights back", "Real oud only forms when a tree is infected.", "Our take: process in 3D, the accord."),
        ("Steam distillation in 3D", "Most essential oils are made with steam.", "The still, explained visually."),
        ("Synthetics: the molecules that made modern perfume", "Some of the most loved smells don't exist in nature.", "Coumarin, aldehydes, Iso E Super, ambroxan."),
        ("EDT, EDP, Parfum, Extrait", "The word on your bottle tells you how much perfume is inside.", "Concentrations, what changes."),
        ("Why perfumes get reformulated", "Your favourite bottle may not smell like it did ten years ago, and here's why.", "Regulation, materials, positive framing."),
        ("Maceration: why new bottles change", "A new bottle can smell different after a few weeks.", "Maceration and air in the bottle."),
    ],
    "science": [
        ("Sillage vs projection vs longevity", "Three words get mixed up all the time, and they're not the same thing.", "3D scent cloud: trail, bubble, hours."),
        ("Why you stop smelling your own perfume (made)", "If your signature scent is Sauvage... everyone in the room knows. Except you.", "Made 2026-12-01 (story nose-blind): the 2-minute fade, #1 men's perfume, a mid-video 'how many sprays?', coffee beans = plain air, the Ambroxan gene, two weeks -> two more weeks."),
        ("Why it smells different on you", "The same perfume can smell different on two people.", "Skin chemistry, oil, temperature."),
        ("How to make perfume last longer", "Most people spray perfume on the wrong surface.", "Moisturised skin, clothes, hair, layering with unscented lotion."),
        ("Don't rub your wrists", "Rubbing your wrists after spraying changes how it smells.", "Friction and the top notes."),
        ("Where to keep your bottles", "The bathroom is the worst place for your perfume.", "Heat, light, humidity."),
        ("The coffee-bean myth", "Coffee beans at the perfume counter might not do what you think.", "What the research says."),
        ("Smell and memory", "A smell can bring back a memory faster than a photo.", "The olfactory bulb and the limbic system."),
        ("Why some people can't smell some musks", "Some people can't smell certain musks at all.", "Specific anosmia."),
        ("Why perfume is louder in summer", "The same spray can be twice as loud on a hot day.", "Heat and evaporation."),
        ("Does perfume expire?", "Your perfume probably lasts longer than you think.", "Shelf life, signs it's turned."),
        ("Top, heart, base: the timeline", "Every perfume is a story in three acts.", "Molecule weight and timing, our own visual spin."),
    ],
    "numbers": [
        ("The Sugar Era (made)", "Invictus used to smell like the sea. Its newest Elixir? Vanilla.", "Episode 1, already made."),
        ("The most-used note on earth", "One note appears in more perfumes than any other.", "Note perfume_count ranking (catalogue)."),
        ("The rise of oud", "Oud went from rare to everywhere.", "Oud launches by year (catalogue)."),
        ("The unisex takeover", "More new perfumes are now made for everyone than for men or women.", "Gender share by year (catalogue)."),
        ("The Elixir explosion", "Count the perfumes with 'Elixir' in their name, year by year.", "Names by year (catalogue)."),
        ("The year with the most launches", "Draft after data: more perfumes launched in one recent year than in whole decades.", "Launches per year (catalogue)."),
        ("The most-copied perfumes (made)", "Eighty-two perfumes... all trying to smell like this one bottle.", "Made 2026-12-01 (story most-copied): answers the BR540 cliffhanger - Aventus, 82 twins from 43 houses; the twin with more ratings; a mid-video 'original or twin?'; a twin every year since 2013."),
        ("Fresh vs sweet: who's winning", "Draft after data: the fresh perfume isn't dead.", "Lead accords over time."),
        ("The most prolific perfumers", "One perfumer has signed more perfumes than anyone else in our catalogue.", "Perfumers field counts."),
        ("How many notes in a perfume?", "Draft after data: perfumes are getting more complex, or simpler.", "Average notes per perfume by year."),
        ("The pistachio moment", "Draft after data: a nut became the trend of the year.", "Pistachio launches by year."),
        ("Cherry: the comeback", "Draft after data: cherry is back.", "Cherry note by year."),
        ('Most-copied: Dior Sauvage (made)', 'Thirty-seven perfumes... all trying to smell like this one bottle.', "Made 2026-12-03 (story twins-sauvage, twins template): 37 twins / 26 houses / 8 countries; Demachy 2015, bergamot + Ambroxan; LVMH: world's best-selling fragrance 2021; Kurkdjian 'everyone chases you'; Elixir 24 twins; a twin every year since 2016."),
        ("Most-copied: Kilian Angels' Share (made)", 'Thirty-six perfumes... all trying to smell like this one bottle.', "Made 2026-12-03 (story twins-angels-share): 36 twins; cognac + cinnamon; the angels' share and the Hennessy family; 'absolute top seller', $285; twist: Khamrah has more ratings; 14 twins in 2023."),
        ('Most-copied: JPG Ultra Male (made)', 'Twenty-five perfumes... all trying to smell like this one bottle.', "Made 2026-12-03 (story twins-ultra-male): 25 twins; Kurkdjian 2015, pear + black vanilla; sailor torso, tin can; Puig: Le Male #3 men's 2024; twist: Afnan 9pm has more ratings."),
        ('Most-copied: PDM Althaïr (made)', 'Twenty-seven perfumes... all trying to smell like this one bottle.', "Made 2026-12-03 (story twins-althair): 27 twins in under three years; Bourbon vanilla + praline; the Marly horses / 1743; Fragrantica best men's 2023, $400; twist: Liquid Brun has more ratings; 14 twins in 2025. Did extremely well; five trial-reel intros made 2026-12-05 (althair-hook-a..e)."),
        ('Most-copied: Carolina Herrera Good Girl (made)', 'Twenty-nine perfumes... all trying to smell like this one shoe.', 'Made 2026-12-03 (story twins-good-girl): 29 twins / 9 countries; Turner & Bisch 2016, jasmine + tonka; heel: 4 years, 600 tests; best-selling perfume in the US, Dec 2023; Lattafa, La Rive, Zara; a twin every year since 2017.'),
        ('Most-copied: Rabanne Invictus (made)', 'Thirty-seven perfumes... all trying to smell like this one bottle.', 'Made 2026-12-05 (story twins-invictus): 37 twins / 21 houses / 9 countries; 2013, grapefruit + sea air; the trophy bottle, FiFi 2014 three wins in one night; 11 of the 37 from Zara; Rasasi Hawas 11,389 ratings; a twin almost every year since 2014.'),
        ('Most-copied: Bleu de Chanel (made)', 'Twenty-seven perfumes... all trying to smell like this one bottle.', "Made 2026-12-05 (story twins-bleu-de-chanel): 27 twins / 18 houses / 9 countries; Jacques Polge 2010, grapefruit + sandalwood; Scorsese directed the 2010 film and the 2024 one with Chalamet; 'the last shade of blue before black'; the EDP has 14 twins of its own; a new twin every year 2013-2023."),
        ('Most-copied: JPG Le Male Elixir (made)', 'Fifteen perfumes... all trying to smell like this one bottle.', 'Made 2026-12-05 (story twins-le-male-elixir): 15 twins in two years; Quentin Bisch 2023, lavender + honey; torso and tin can from Kurkdjian 1995, turned gold; the most-rated release since 2023 in our catalogue; 8 twins in 2024, 6 in 2025; the Absolu has 7.'),
        ('Most-copied: PDM Layton (made)', 'Eighteen perfumes... all trying to smell like this one bottle.', 'Made 2026-12-05 (story twins-layton): 18 twins / 16 houses / 3 countries; Merati-Kashani 2016, apple + lavender; 18th-century gentlemen of taste, the French dandy; a house born in 2009, #8 most-rated unisex; Detour Noir 2021, 4 in 2022, 4 in 2023.'),
        ('Most-copied: Bvlgari Tygar (made)', 'Twenty-eight perfumes... all trying to smell like this one bottle.', 'Made 2026-12-05 (story twins-tygar): 28 twins / 23 houses, all since 2020; Cavallier 2016, grapefruit + ambergris; the Le Gemme tiger\'s-eye cap, ~AED 1,800; twist: Afnan Turathi Blue (~AED 65) has nearly twice the ratings; 11 twins in 2023.'),
        ('Most-copied: Emporio Armani Stronger With You', "Draft: only ten twins so far, a small wall; needs its own twist (the owner's suggestion, 2026-12-03).", 'Catalogue: SWY 10 twins, SWY Intensely 10 (Khamrah Qahwa, low confidence).'),
        ('Most-copied: YSL Y Eau de Parfum (made)', 'Fourteen perfumes, all trying to smell like this one blue bottle.', "Made 2026-12-08 (story twins-ysl-y; the new shape: the original's history, then the favourite twins on a podium, no ratings twist): Y was YSL's first perfume in 1964; 2017 'Y is Yves, the question, you'; Ropion 2018, apple + ginger; Lenny Kravitz; #5 most-rated men's; Yeah!, Odyssey Mega, Fakhar Black, all under $40."),
        ('Most-copied: Dior Sauvage Elixir', 'Draft: twenty-four perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08 (men 20-30, web-researched): 24 twins; Lattafa Asad the best known. Also a Lineup mini-series candidate (5 twins an episode).'),
        ('Most-copied: Armani Stronger With You Intensely', 'Draft: ten perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08: 10 twins; Lattafa Khamrah Qahwa (16k ratings) the best known.'),
        ("Most-copied: Acqua di Giò Profumo", 'Draft: twelve perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08: 12 twins; Lattafa Suqraat, Maison Alhambra Jorge di Profumo.'),
        ('Most-copied: Louis Vuitton Imagination', 'Draft: ten perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08: 10 twins; Al Haramain Amber Oud Aqua Dubai, Zara Sunrise on the Red Sand Dunes.'),
        ('Most-copied: YSL MYSLF', 'Draft: thirteen perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08: 13 twins; French Avenue Magnetiq. Austin Butler fronts MYSLF.'),
        ('Most-copied: Azzaro The Most Wanted', 'Draft: six perfumes... all trying to smell like this one bottle.', 'Owner list 2026-12-08: 6 twins; Lattafa Asad Bourbon.'),
        ("Which Aromatix should you get? (made)", "Have you heard the name Aromatix before?", "Made 2026-12-05 (story aromatix): the whole Aromatix x French Avenue line, notes and occasions in Neeb's words, cartoon Neeb, the surprise: Platine Blanc, credited to Neeb, the highest-rated of the ten."),
        ('Most-copied: Xerjoff Erba Pura', 'Draft: the most-twinned fruity musk of the decade, every twin in one shot.', "Owner list 2026-12-08: 42 catalogue matches; research (TikTok/YouTube reviewers) decides the real twins, including houses outside the catalogue. Origin: Xerjoff, Turin, 2019. Podium of the favourite three."),
        ('Most-copied: Rabanne 1 Million', 'Draft: the gold bar that half the cheap shelf is trying to be.', "Owner list 2026-12-08: 30 catalogue matches; research decides the real twins. Origin: 2008, the gold-ingot bottle. Podium of the favourite three."),
        ('Most-copied: Tom Ford Tobacco Vanille', 'Draft: a two-hundred-dollar pipe-tobacco perfume, and every bottle trying to be it.', "Owner list 2026-12-08: 23 catalogue matches; research decides the real twins. Origin: Private Blend 2007. Podium of the favourite three."),
        ('Most-copied: Dior Homme Intense', 'Draft: the iris perfume men get complimented on, and its twins.', "Owner list 2026-12-08: 16 catalogue matches; research decides the real twins. Origin: Demachy 2011, the lipstick-iris. Podium of the favourite three."),
    ],
    "note": [
        ("Vanilla", "The world's favourite perfume note is pollinated by hand.", "Madagascar, curing, perfumes built on it."),
        ("Rose", "Draft after research: the most loved flower in perfume.", "Taif, Bulgaria, Grasse; rose perfumes."),
        ("Oud", "Draft after research: the note that crossed the world.", "Agarwood, the accord, famous oud perfumes."),
        ("Iris", "Draft after research: the most expensive root in perfume.", "Orris, powdery, famous iris perfumes."),
        ("Vetiver", "Draft after research: a grass root that smells like rain on earth.", "Haiti, Java, vetiver perfumes."),
        ("Patchouli", "Nine in ten drops of the world's patchouli come from one country.", "Indonesia, the leaf, chypres."),
        ("Sandalwood", "Draft after research: the creamy wood.", "Mysore, Australia, sandalwood perfumes."),
        ("Bergamot", "Draft after research: the citrus in almost every perfume.", "Calabria, Earl Grey, fresh perfumes."),
        ("Lavender", "Draft after research: the backbone of the barbershop scent.", "Provence, fougères."),
        ("Tonka", "Draft after research: the bean behind the warm sweetness.", "Coumarin, gourmands."),
        ("Saffron", "Draft after research: the most expensive spice, in perfume.", "Harvest by hand, saffron perfumes."),
        ("Amber", "Amber in perfume isn't amber at all.", "The fantasy accord explained."),
        ("Musk (made)", "Most people have no idea what musk actually is. And no... not this Musk.", "Made 2026-12-02 (story musk), the first full-photo video, on the owner's reference: the musk deer and its pod, worth more than gold, a Silk Road letter c. 313, Josephine's room, CITES 1979, Baur's explosive (1888), Ruzicka's ring + Nobel, the laundry payoff, #1 note in the catalogue."),
        ("Leather", "Draft after research: how a perfume smells like leather.", "Birch tar, suede accords."),
        ("Tobacco", "Draft after research: a cosy smell in a bottle.", "Tobacco absolute, famous tobacco perfumes."),
        ("Coffee", "Draft after research: the morning in a bottle.", "Coffee perfumes."),
        ("Pistachio", "Draft after research: the newest gourmand star.", "Trend + perfumes."),
        ("Neroli", "Draft after research: the blossom of the bitter orange.", "Orange blossom vs neroli vs petitgrain."),
        ("Incense", "Draft after research: the smoke that travelled the world.", "Frankincense, Oman, incense perfumes."),
        ("Fig", "Draft after research: a fruit, a leaf and a tree in one note.", "Fig perfumes."),
    ],
    "perfumer": [
        ("Francis Kurkdjian", "The man behind Le Male also made Baccarat Rouge five-forty.", "His path, MFK, signature."),
        ("Alberto Morillas", "Draft after research: you've probably smelled his work today.", "Acqua di Giò, CK One, his style."),
        ("Olivier Cresp", "Draft after research: the perfumer behind Angel.", "The gourmand breakthrough."),
        ("Dominique Ropion", "Draft after research: a master of the big floral.", "Signature works."),
        ("Jean-Claude Ellena", "Draft after research: the minimalist.", "Hermès, less is more."),
        ("Ernest Beaux", "Draft after research: the perfumer of No 5.", "Aldehydes, Russia to Paris."),
        ("Jacques Guerlain", "Draft after research: Shalimar's maker.", "Guerlain dynasty."),
        ("Germaine Cellier", "Draft after research: the rule-breaker of the forties.", "Bandit, Fracas."),
        ("Quentin Bisch", "Draft after research: the new generation.", "His recent hits."),
        ("Christine Nagel", "Draft after research: Hermès' in-house perfumer.", "Signature works."),
    ],
    "history": [
        ("1709: Eau de Cologne", "The word 'cologne' comes from a German city.", "Farina, Cologne, the first fresh perfume."),
        ("1882: the first synthetic", "In eighteen eighty-two, a perfume used a molecule made in a lab.", "Fougère Royale, coumarin."),
        ("1889: Jicky", "Draft after research: the first modern perfume.", "Guerlain, abstraction."),
        ("1921: No 5 and the aldehydes", "Draft after research: the year perfume went abstract.", "Aldehydes, Chanel."),
        ("1947: the New Look and Miss Dior", "Draft after research: fashion meets perfume.", "Dior's launch."),
        ("1988-1994: the fresh decade", "Draft after research: the world decided to smell clean.", "Cool Water, Acqua di Giò, CK One."),
        ("1992: dessert enters perfume", "Draft after research: Angel and the gourmand.", "Links to The Sugar Era."),
        ("The spice routes", "Draft after research: the world traded empires for spices.", "Nutmeg, clove, pepper, trade routes (globe)."),
        ("The TikTok era", "Draft after research: the app that changed how perfume is sold.", "Creators, Arabian houses, the new discovery."),
        ("Grasse: the perfume capital", "Draft after research: a leather town became the world's perfume capital.", "Tanners, gloves, flowers."),
    ],
    "twin": [
        ("Baccarat Rouge 540: what smells closest?", "We searched over a hundred and forty thousand perfumes for the closest thing to Baccarat Rouge.", "Engine ranking, shared notes."),
        ("Aventus: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Santal 33: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Oud Wood: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Tobacco Vanille: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Erba Pura: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Delina: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Layton: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Lost Cherry: what smells closest?", "Draft after data.", "Engine ranking."),
        ("Grand Soir: what smells closest?", "Draft after data.", "Engine ranking."),
    ],
    "layer": [
        ("Vanilla + citrus", "Draft after data: two opposites that work.", "From the app's layering data."),
        ("Oud + rose", "Draft after data: the classic Middle Eastern pair.", "From the app's layering data."),
        ("The community's top pair", "Draft after data: the most upvoted layering combo in the app.", "Community votes."),
        ("Fresh + woody for the office", "Draft after data.", "Layering data."),
        ("Your two most-owned bottles", "Draft after data: the pair most people already have.", "Collection data (aggregate)."),
        ("A designer + an Arabian house", "Draft after data.", "Layering data."),
    ],
    "arabia": [
        ("Bakhoor: perfume you burn", "Draft after research: in the Gulf, homes are perfumed with smoke.", "Bakhoor, mabkhara, the ritual."),
        ("Attar: perfume oil", "Draft after research: perfume without alcohol, older than the bottle.", "Attars, oils, how they're worn."),
        ("Taif roses", "Draft after research: the roses harvested in the mountains of Arabia.", "Taif, the harvest, rose oil."),
        ("Oud culture", "Draft after research: where oud means hospitality.", "Wood, oil, oud in daily life."),
        ("Layering, Gulf style", "Draft after research: the region where layering was always normal.", "Oils + sprays + bakhoor."),
        ("Frankincense: Oman's gift", "Draft after research: a resin that was worth its weight in trade.", "Oman, the trade, perfume today."),
        ("Saffron and amber in Arabian perfumery", "Draft after research.", "Signature materials."),
        ("The perfume souks", "Draft after research: the markets where perfume is made in front of you.", "Souks, custom blends."),
    ],
    "format": [
        ("Open House", "What if Stronger With You Intensely was a three-story house?", "The same generated outside shot every episode, then we walk in: ground floor = top notes, stairs = heart, top floors = base. Each floor an over-the-top room of its notes (generated images + a video model for the walk-throughs, three.js where it helps). Pilot: Stronger With You Intensely."),
        ("The Bouncer", "Not in here. You'll gas out the squat rack.", "Our take on 'bad idea to the office': a drawn bouncer at the gym, office or date door turns bottles away with one blunt line each; the last one gets in. Roast the situation, never the perfume."),
        ("My tier list", "S-tier is not what you think.", "Our taste out loud: a reason for every placement, S-tier saved for last. A low tier means 'not for a 25-year-old' or 'not for this', never trash."),
        ("The Lineup", "Five twins of Sauvage Elixir step forward. Only one walks out clean.", "Police mini-series: the original is the witness, real Police-brand bottles are the cops, five twins per episode hold a number and get a score out of 10, best twin in the final episode. Sauvage Elixir (24 twins) = ~5 episodes; Erba Pura more. Open: whose scores (owner's nose or 'the community says')."),
        ("Your drink, your perfume", "If your go-to is an espresso martini, these three are yours.", "Opens on 'most of what you call taste is smell'; the drink's ingredients lead to the matching perfumes. One drink per episode: espresso martini, mojito, Coke, matcha."),
        ("The Draft", "You get one shelf, five picks, you're twenty-five. Pick one...", "Borrowed from the NFL draft: a draft board with player-style cards, our picks opinionated."),
        ("The Skill Tree", "Wearing Sauvage? Here's your upgrade path.", "Borrowed from games: starter -> mid-game -> endgame bottles; the app's smells-like shows the branches."),
        ("If it was a car", "If Sauvage Elixir was a car...", "Sister to Open House: each note becomes a part of the car, the car's character matches the vibe."),
        ("Rate your signature", "@you wears Y EDP. Here's the verdict.", "Reply-to-comment creator format: a quick, cheeky verdict on the wearer's choice; feeds comments into the next video."),
    ],
}

# A tiny visual per idea in the Studio's Idea Bucket: the bottle (Fragrantica id) the idea is about. Note episodes use
# their note photo; everything else gets its series icon (scripts/studio.py ideas-push draws them).
THUMB: dict[str, int] = {
    "Chanel No 5": 40069, "Shalimar": 53, "Angel (Mugler)": 704, "CK One": 276,
    "Cool Water": 507, "Acqua di Giò": 410, "Le Male": 430, "Baccarat Rouge 540": 33519,
    "Aventus": 9828, "Sauvage": 31861, "La Vie Est Belle": 14982, "Light Blue": 485,
    "Terre d'Hermès": 17, "Khamrah": 75805, "Santal 33": 12201, "Oud Wood": 1826,
    "Tobacco Vanille": 1825, "Delina": 43871, "Cloud (Ariana Grande)": 50384, "Black Opium": 25324,
    "Chanel": 25967, "Guerlain": 53, "Diptyque": 3865, "Le Labo": 12201,
    "Byredo": 3575, "Kilian Paris": 62615, "Maison Francis Kurkdjian": 33519, "Amouage": 15294,
    "Parfums de Marly": 39314, "Xerjoff": 55157, "Nishane": 44174, "Jean Paul Gaultier": 61856,
    "Dior": 31861, "Hermès": 17, "Initio": 42260, "Yves Saint Laurent": 50757,
    "Creed": 9828, "Tom Ford": 1825, "Giorgio Armani": 410, "Lattafa": 75805,
    "French Avenue": 94713, "Maison Alhambra": 83666, "Armaf": 34696, "Afnan": 65414,
    "Rasasi": 46890, "Al Haramain": 51816, "Ajmal": 15090, "Kayali": 52616,
    "Ex Nihilo": 27571, "Alexandria Fragrances": 50103, "Bujairami": 117823, "Velixir": 139663,
    "The rise of oud": 1826, "The Elixir explosion": 68415, "The most-copied perfumes": 9828, "The pistachio moment": 88726,
    "Cherry: the comeback": 51411, "The Sugar Era": 18471, "Most-copied: Dior Sauvage": 31861, "Most-copied: Kilian Angels' Share": 62615,
    "Most-copied: JPG Ultra Male": 30947, "Most-copied: PDM Althaïr": 84109, "Most-copied: Carolina Herrera Good Girl": 39681, "Most-copied: Rabanne Invictus": 18471,
    "Most-copied: Bleu de Chanel": 25967, "Most-copied: JPG Le Male Elixir": 81642, "Most-copied: PDM Layton": 39314, "Most-copied: Bvlgari Tygar": 41222,
    "Most-copied: Emporio Armani Stronger With You": 45258, "Most-copied: YSL Y Eau de Parfum": 50757, "Most-copied: Dior Sauvage Elixir": 68415, "Most-copied: Armani Stronger With You Intensely": 52802,
    "Most-copied: Acqua di Giò Profumo": 29727, "Most-copied: Louis Vuitton Imagination": 67370, "Most-copied: YSL MYSLF": 84094, "Most-copied: Azzaro The Most Wanted": 66826,
    "Most-copied: Xerjoff Erba Pura": 55157, "Most-copied: Rabanne 1 Million": 3747, "Most-copied: Tom Ford Tobacco Vanille": 1825, "Most-copied: Dior Homme Intense": 13016,
    "Baccarat Rouge 540: what smells closest?": 33519, "Aventus: what smells closest?": 9828, "Santal 33: what smells closest?": 12201, "Oud Wood: what smells closest?": 1826,
    "Tobacco Vanille: what smells closest?": 1825, "Erba Pura: what smells closest?": 55157, "Delina: what smells closest?": 43871, "Layton: what smells closest?": 39314,
    "Lost Cherry: what smells closest?": 51411, "Grand Soir: what smells closest?": 40816, "Bujairami: from one box store to the world": 117823, "The sugar era: perfume turned into dessert": 18471,
    "Velixir: the scent route, reversed": 139663,
}

PRIORITY = ["rising", "icon", "science", "numbers", "note", "house", "nose", "inside", "history", "twin", "perfumer", "layer", "arabia", "format"]


def thumb_for(series: str, title: str) -> str:
    if title in THUMB:
        return f"perfume:{THUMB[title]}"
    if series == "note":
        return "note:" + title.lower().split(" (")[0]
    if series == "format":  # every format has its own drawn icon (scripts/idea_thumbs.py)
        return "icon:" + re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return f"icon:{series}"


def main() -> None:
    path = HERE / "ideas.json"
    old = {i["id"]: i for i in json.loads(path.read_text())} if path.exists() else {}
    out = [i for i in old.values() if not i.get("series")]  # the pre-series ideas (IDEA-001..006) stay as they are
    for i in out:
        i["thumb"] = thumb_for("idea", i["title"])
    for key, eps in EP.items():
        s = SERIES[key]
        for n, (title, hook, angle) in enumerate(eps, 1):
            iid = f"{key.upper()}-{n:02d}"
            prev = old.get(iid, {})
            made = "(made" in title
            out.append({
                "id": iid, "series": key, "series_name": s["name"], "episode": n, "title": title.replace(" (made)", "").replace(" (made, pilot)", ""),
                "hook": hook, "angle": angle, "app": s["app"], "cta_word": s["cta"],
                "status": prev.get("status", "rendered" if made else "backlog"), "story": prev.get("story", {"Velixir": "velixir", "Bujairami": "bujairami", "The Sugar Era": "sugar-era", "NBDY": "nbdy", "Baccarat Rouge 540": "baccarat-rouge", "Why you stop smelling your own perfume": "nose-blind", "The most-copied perfumes": "most-copied", "Chanel No 5": "chanel-no5", "Jeremy Fragrance": "jeremy-fragrance", "Musk": "musk", "Which Aromatix should you get?": "aromatix", "Fragrance Flan": "flan", "Noel Deyzel": "noel-deyzel", "Top Frag": "topfrag", "ScentTakes": "scenttakes", "Jaysmellys": "jaysmellys", "Andrés Croxatto": "andresperfumeman", "Scents with Sean": "scentswithsean", "Cal Cologne": "calcologne", "Neeb, from Aromatix": "neeb", "TJ Talks Scents": "tjtalksscents", "Most-copied: Dior Sauvage": "twins-sauvage", "Most-copied: Kilian Angels' Share": "twins-angels-share", "Most-copied: JPG Ultra Male": "twins-ultra-male", "Most-copied: PDM Althaïr": "twins-althair", "Most-copied: Carolina Herrera Good Girl": "twins-good-girl", "Most-copied: Rabanne Invictus": "twins-invictus", "Most-copied: Bleu de Chanel": "twins-bleu-de-chanel", "Most-copied: JPG Le Male Elixir": "twins-le-male-elixir", "Most-copied: PDM Layton": "twins-layton", "Most-copied: Bvlgari Tygar": "twins-tygar", "Most-copied: YSL Y Eau de Parfum": "twins-ysl-y"}.get(title.split(" (")[0])),
                "priority": PRIORITY.index(key) + 1, "thumb": thumb_for(key, title.replace(" (made)", "").replace(" (made, pilot)", "")), "notes": prev.get("notes", ""), "added_by": "claude", "added": prev.get("added", "2026-11-30"),
            })
    path.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

    md = ["# Series and episodes\n",
          "Generated by `video/ideas/build_ideas.py` (edit that file, then re-run). Episode statuses live in `ideas.json`.",
          "How an episode is made: `.claude/skills/scent-atlas-video/SKILL.md` (sections 2-4). The series line is said at the",
          "**bridge after the super hook, never first**, over `SeriesCard` (`video/src/engine/components/series.tsx`).\n"]
    total = 0
    for key in PRIORITY:
        s = SERIES[key]
        eps = EP[key]
        total += len(eps)
        md += [f"## {s['name']}  (`{key}`, {len(eps)} episodes)\n",
               f"- **Promise line (at the bridge):** \"{s['promise']}\"",
               f"- **SeriesCard tagline:** {s['tagline']}",
               f"- **Recurring set piece:** {s['set_piece']}",
               f"- **Template:** {s['template']}",
               f"- **App beat:** {s['app']}",
               f"- **CTA:** a comment prompt that fits the episode (playbook rule 13): e.g. \"Comment the word {('[' + s['cta'][4:] + ']') if s['cta'].startswith('the ') else s['cta']} and we'll send you the link\", \"comment which one you own\", \"comment your favourite\"; only at the very end (a mid-video prompt makes viewers think it's over). Then \"And follow for episode N+1.\"",
               f"- **Notes:** {s['notes']}\n",
               "| # | Episode | Hook draft | Angle |", "|---|---|---|---|"]
        for n, (title, hook, angle) in enumerate(eps, 1):
            md.append(f"| {n} | {title} | {hook} | {angle} |")
        md.append("")
    md.insert(4, f"**{len(SERIES)} series, {total} episodes.** Every series is open-ended: new brands, creators, notes and perfumes extend it.\n")
    (HERE / "SERIES.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print(f"{len(SERIES)} series, {total} episodes -> ideas.json ({len(out)} ideas), SERIES.md")


if __name__ == "__main__":
    main()
