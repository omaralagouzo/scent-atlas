"""Find a commercially usable photo for every fragrance note (replacement for the hotlinked Fragrantica note images).

Only free licences that allow commercial use are accepted: public domain / CC0, CC BY and CC BY-SA (the last two
need an attribution line wherever the photo is shown). Every candidate's licence is read from Wikimedia's own
metadata (extmetadata), never assumed.

Search per note, first hit wins (the "match" field says which):
  hint       a hand-picked Wikipedia article (HINTS) or file (FILE_HINTS) for notes whose name is ambiguous
  exact      a Wikidata item whose English label or alias is the note's name
  base       the same after dropping qualifiers: origins ("Sicilian lemon"), forms ("rose absolute", "oud accord")
Items come from the Wikidata Query Service (their "image", P18), people / works / places / colours are left out, and
plants, foods and materials win over namesakes. Up to five candidate photos per note; licences are checked through the
Commons API in batches of 50, paced for this network's limit (the Action API allows unidentified clients 10/min).
Abstract notes ("fresh", "powdery accord", "skin") and brand/molecule names whose only pictures are diagrams end up
in the not-found list (candidates for generated artwork).

Writes a JSON report (one entry per note) and, with --admin-out, data/note_photos/candidates.json, which the admin's
Note photos tab reads for review. Nothing is downloaded or changed in the catalogue.
Usage:  python pipeline/find_free_note_images.py --notes notes.json --out report.json --cache .cache/note-photos \
            --admin-out data/note_photos/candidates.json      (notes.json: every page of /api/notes)
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.error
import urllib.request
from pathlib import Path

UA = "ScentAtlasNoteImages/1.0 (https://scentatlas.app; finds freely licensed note photos)"
WP = "https://en.wikipedia.org/w/api.php"
COMMONS = "https://commons.wikimedia.org/w/api.php"
THUMB = 330   # one of Wikimedia's standard thumbnail widths
VARIANTS = ("plant", "fruit", "spice", "flower", "food", "herb", "tree", "resin", "beverage")

# words that describe a form or preparation of the material, not a different thing
FORM_WORDS = {"accord", "accords", "note", "notes", "absolute", "absolu", "essence", "essential", "oil", "oils", "extract",
              "co2", "resinoid", "tincture", "infusion", "concrete", "attar", "otto", "heart", "fraction", "molecule",
              "flavor", "flavour", "aroma", "scent", "nectar", "distillate", "hydrosol", "water", "juice", "pulp",
              "zest", "peel", "rind", "leaf", "leaves", "flower", "flowers", "blossom", "blossoms", "bud", "buds",
              "seed", "seeds", "root", "roots", "bark", "wood", "woods", "resin", "gum", "balsam", "berry", "berries"}
# kept as a fallback only: "orange blossom" -> "orange" is worse than "orange blossom"
WEAK_FORM_WORDS = {"zest", "peel", "rind", "leaf", "leaves", "flower", "flowers", "blossom", "blossoms", "bud", "buds",
                   "seed", "seeds", "root", "roots", "bark", "wood", "woods", "resin", "gum", "balsam", "berry", "berries",
                   "water", "juice", "pulp"}
ORIGINS = {"italian", "sicilian", "calabrian", "calabria", "bulgarian", "turkish", "egyptian", "indian", "haitian",
           "madagascar", "madagascan", "malagasy", "tunisian", "moroccan", "mysore", "australian", "virginian", "virginia",
           "atlas", "texan", "chinese", "japanese", "thai", "vietnamese", "indonesian", "javanese", "java", "sri",
           "lankan", "ceylon", "grasse", "french", "spanish", "portuguese", "greek", "persian", "iranian", "afghan",
           "arabian", "omani", "yemeni", "saudi", "somali", "ethiopian", "african", "brazilian", "mexican", "peruvian",
           "guatemalan", "colombian", "venezuelan", "tahitian", "bourbon", "reunion", "comoros", "kenyan", "nepalese",
           "himalayan", "tibetan", "siberian", "russian", "canadian", "american", "californian", "florida", "english",
           "scottish", "irish", "british", "german", "bavarian", "tuscan", "provencal", "provence", "corsican",
           "andalusian", "damascena", "damask", "taif", "cambodian", "laotian", "hainan", "papuan", "new", "caledonian",
           "yunnan", "kashmiri", "kashmir", "anatolian", "balkan", "mediterranean", "alpine", "nordic", "jamaican",
           "caribbean", "amalfi", "sorrento", "capri", "ligurian", "sardinian", "sicily", "wild", "sweet", "bitter", "black", "white", "red", "pink", "green", "yellow", "blue", "golden",
           "dark", "fresh", "dried", "dry", "roasted", "toasted", "smoked", "smoky", "candied", "sugared", "crushed",
           "ripe", "juicy", "creamy", "iced", "frozen", "warm", "hot", "cold", "soft", "young", "aged", "old", "mature",
           "organic", "natural", "pure", "noble", "precious", "rare", "royal", "sacred", "holy", "true", "common",
           "garden", "mountain", "forest", "desert", "sea", "night", "morning", "winter", "summer", "spring"}
# nothing photographable stands behind these on their own
ABSTRACT = {"fresh", "sweet", "warm", "woody", "floral", "florals", "fruity", "spicy", "powdery", "powder", "aromatic",
            "green", "greens", "clean", "soft", "ozonic", "ozone", "aquatic", "solar", "musky", "animalic", "balsamic",
            "citrusy", "herbal", "earthy", "metallic", "mineral", "salty", "creamy", "milky", "boozy", "gourmand",
            "oriental", "chypre", "fougere", "aldehydic", "aldehydes", "aldehyde", "skin", "cashmere", "suede", "velvet",
            "silk", "musk", "musks", "white musk", "warm notes", "notes", "accord", "accords", "nutty", "sugary",
            "amber woods", "ambery", "woods", "spices", "fruits", "flowers", "florals", "resins", "mystika", "nirvanolide",
            "symphonide", "woodsy", "watery", "amberwood", "ambery woods", "ambrofix", "ambroxan", "ambrox", "ambroxide", "iso e super", "hedione", "cetalox", "javanol",
            "sandalore", "galaxolide", "habanolide", "helvetolide", "ethylene brassylate", "calone", "dihydromyrcenol",
            "norlimbanol", "akigalawood", "clearwood", "georgywood", "cashmeran", "karanal", "timbersilk", "safraleine",
            "ambrocenide", "amber xtreme", "orcanox", "paradisone", "romandolide", "serenolide", "pomarose", "aurelione"}
# Notes whose Wikidata item has no photo: the photo the Wikipedia article itself uses (its licence is still checked).
FILE_HINTS = {"oud": "File:Agarwood.jpg", "agarwood": "File:Agarwood.jpg", "agarwood oud": "File:Agarwood.jpg"}

# Hand-picked Wikipedia articles: the term's own title is ambiguous ("Oud" is the instrument, "Cedar" a disambiguation)
# or a more specific article has the better photo. Checked before anything else ("hint").
HINTS = {
    "vanille": "Vanilla", "jasmine sambac": "Jasminum sambac", "sambac": "Jasminum sambac", "palisander": "Dalbergia",
    "palisander rosewood": "Dalbergia", "cypriol or nagarmotha": "Cyperus scariosus", "elemi": "Canarium luzonicum",
    "petitgrain": "Petitgrain", "amalfi lemon": "Lemon",
    "oud": "Agarwood", "agarwood": "Agarwood", "cedar": "Cedrus", "cedarwood": "Cedrus", "bergamot": "Bergamot orange",
    "orange": "Orange (fruit)", "sweet orange": "Orange (fruit)", "bitter orange": "Bitter orange", "lavender": "Lavandula",
    "mint": "Mentha", "peppermint": "Peppermint", "spearmint": "Spearmint", "citrus": "Citrus", "citruses": "Citrus",
    "incense": "Incense", "olibanum": "Frankincense", "frankincense": "Frankincense", "myrrh": "Myrrh",
    "elemi": "Canarium luzonicum", "guaiac": "Guaiacum", "guaiac wood": "Guaiacum", "cypress": "Cupressus", "pine": "Pine",
    "fir": "Fir", "juniper": "Juniperus communis", "juniper berries": "Juniperus communis", "birch": "Birch", "oak": "Oak",
    "papyrus": "Cyperus papyrus", "bamboo": "Bamboo", "hay": "Hay", "tea": "Tea", "black tea": "Black tea",
    "green tea": "Green tea", "mate": "Yerba mate", "basil": "Basil", "sage": "Salvia officinalis", "clary sage": "Salvia sclarea",
    "rosemary": "Rosemary", "thyme": "Thymus vulgaris", "tarragon": "Tarragon", "cumin": "Cumin", "coriander": "Coriander",
    "anise": "Anise", "aniseed": "Anise", "star anise": "Illicium verum", "licorice": "Liquorice", "liquorice": "Liquorice",
    "mango": "Mango", "melon": "Melon", "watermelon": "Watermelon", "lychee": "Lychee", "litchi": "Lychee",
    "passion fruit": "Passion fruit", "passionfruit": "Passion fruit", "banana": "Banana", "pomegranate": "Pomegranate",
    "strawberry": "Strawberry", "blackberry": "Blackberry", "blueberry": "Blueberry", "cranberry": "Cranberry",
    "quince": "Quince", "apricot": "Apricot", "nectarine": "Nectarine", "kiwi": "Kiwifruit", "lime": "Lime (fruit)",
    "yuzu": "Yuzu", "tangerine": "Tangerine", "clementine": "Clementine", "kumquat": "Kumquat", "petitgrain": "Petitgrain",
    "heliotrope": "Heliotropium arborescens", "mimosa": "Acacia dealbata", "carnation": "Dianthus caryophyllus",
    "gardenia": "Gardenia jasminoides", "lotus": "Nelumbo nucifera", "water lily": "Nymphaea", "orchid": "Orchidaceae",
    "lily": "Lilium", "hyacinth": "Hyacinthus orientalis", "narcissus": "Narcissus (plant)", "osmanthus": "Osmanthus fragrans",
    "honeysuckle": "Lonicera periclymenum", "cyclamen": "Cyclamen", "champaca": "Magnolia champaca",
    "frangipani": "Plumeria", "plumeria": "Plumeria", "orris": "Iris pallida", "orris root": "Iris pallida", "orris butter": "Iris pallida",
    "myrtle": "Myrtus communis", "cistus": "Cistus", "styrax": "Styrax", "opoponax": "Opopanax (plant)",
    "tolu balsam": "Balsam of Tolu", "peru balsam": "Balsam of Peru", "castoreum": "Castoreum", "beeswax": "Beeswax",
    "honey": "Honey", "coffee": "Coffee bean", "cacao": "Cocoa bean", "cocoa": "Cocoa bean", "chocolate": "Chocolate",
    "praline": "Praline (nut confection)", "almond": "Almond", "coconut": "Coconut", "apple": "Apple", "peach": "Peach",
    "plum": "Plum", "cherry": "Cherry", "fig": "Common fig", "date": "Date palm", "dates": "Date palm", "olive": "Olive",
    "rice": "Rice", "sugar": "Sugar", "salt": "Salt", "sea salt": "Sea salt", "cotton": "Cotton", "smoke": "Smoke",
    "rain": "Rain", "snow": "Snow", "ink": "Ink", "paper": "Paper", "rum": "Rum", "cognac": "Cognac", "whiskey": "Whisky",
    "whisky": "Whisky", "wine": "Wine", "champagne": "Champagne", "milk": "Milk", "cream": "Cream", "butter": "Butter",
    "caramel": "Caramel", "toffee": "Toffee", "marshmallow": "Marshmallow", "cotton candy": "Cotton candy",
    "hazelnut": "Hazelnut", "pistachio": "Pistachio", "walnut": "Walnut", "chestnut": "Chestnut", "peanut": "Peanut",
    "rhubarb": "Rhubarb", "tomato": "Tomato", "cucumber": "Cucumber", "carrot": "Carrot", "celery": "Celery",
    "violet leaf": "Viola odorata", "violet": "Viola odorata", "iris": "Iris germanica", "rose": "Rose", "jasmine": "Jasmine",
    "orange blossom": "Orange blossom", "neroli": "Neroli", "tuberose": "Polianthes tuberosa", "magnolia": "Magnolia",
    "galbanum": "Galbanum", "angelica": "Angelica archangelica", "davana": "Artemisia pallens", "costus": "Saussurea costus",
    "nagarmotha": "Cyperus scariosus", "cypriol": "Cyperus scariosus", "vetiver": "Chrysopogon zizanioides",
    "patchouli": "Pogostemon cablin", "sandalwood": "Santalum album", "rosewood": "Aniba rosaeodora",
    "ebony": "Ebony", "teak": "Teak", "mahogany": "Mahogany", "cashmere wood": None, "driftwood": "Driftwood",
    "seaweed": "Seaweed", "algae": "Algae", "sea": "Sea", "ocean": "Ocean", "musk mallow": "Abelmoschus moschatus",
    "ambrette": "Abelmoschus moschatus", "ambrette seed": "Abelmoschus moschatus", "civet": "African civet",
    "lemon": "Lemon", "grapefruit": "Grapefruit", "mandarin": "Mandarin orange", "mandarin orange": "Mandarin orange",
    "pink pepper": "Schinus molle", "black pepper": "Black pepper", "pepper": "Black pepper", "cardamom": "Cardamom",
    "cinnamon": "Cinnamon", "nutmeg": "Nutmeg", "clove": "Clove", "cloves": "Clove", "saffron": "Saffron",
    "ginger": "Ginger", "vanilla": "Vanilla", "tonka bean": "Dipteryx odorata", "tonka": "Dipteryx odorata",
    "benzoin": "Benzoin (resin)", "labdanum": "Labdanum", "amber": "Amber", "ambergris": "Ambergris", "oakmoss": "Oakmoss",
    "moss": "Moss", "tobacco": "Tobacco", "leather": "Leather", "suede": "Suede", "geranium": "Pelargonium graveolens",
    "ylang ylang": "Cananga odorata", "ylang": "Cananga odorata", "freesia": "Freesia", "peony": "Peony",
    "lily of the valley": "Lily of the valley", "muguet": "Lily of the valley", "pineapple": "Pineapple", "pear": "Pear",
    "raspberry": "Raspberry", "black currant": "Blackcurrant", "blackcurrant": "Blackcurrant", "cassis": "Blackcurrant",
}

NON_PHOTO = re.compile(r"(structur|formula|molecul|skelet|ball.and.stick|space.fill|\b3d\b|diagram|\bchart\b|\bmaps?\b|"
                       r"\brange\b|distribution|\blogo|\bicons?\b|\bsymbol|\bflag\b|coat.of.arms|\blabel\b|illustration|"
                       r"drawing|\bplates?\b|herbari|erbario|herbier|exsiccat|k(o|ö|oe)hler|koeh-|medizinal|thom[eé]|flora.von|botanical|lithograph|"
                       r"engraving|painting|woodcut|\bstamp|banknote|\bcoins?\b|met.dp|haeckel|larousse|blackwell|curtis|"
                       r"redout|besler|plantae|tafel|\.svg$|\.gif$|\.tiff?$|\.pdf$|\.webm$|\.ogv$|\.djvu$)", re.I)
FREE = re.compile(r"^(cc0|public domain|pd|cc by(-sa)?( \d(\.\d)?)?( [a-z]{2})?|attribution|attribution-sharealike)", re.I)


CACHE: "Path | None" = None      # set by --cache: every API answer is kept, so a rerun repeats no request
MIN_GAP = 6.0                     # seconds between Action API calls: this network gets the 10/min "unidentified" limit
_last = [0.0]


def get(url: str, params: dict, tries: int = 6) -> dict:
    """One polite API call: cached on disk, paced, and backing off on 429/503 as Wikimedia asks (Retry-After, else 5 s+)."""
    params = {**params, "format": "json", "formatversion": "2", "maxlag": "5"}
    q = url + "?" + urllib.parse.urlencode(sorted(params.items()))
    key = None
    if CACHE:
        key = CACHE / (hashlib.sha1(q.encode()).hexdigest() + ".json")
        if key.exists():
            return json.loads(key.read_text())
    wait = 5.0
    for _ in range(tries):
        gap = MIN_GAP - (time.time() - _last[0])
        if gap > 0:
            time.sleep(gap)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(q, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=40) as r:
                d = json.loads(r.read())
            if d.get("error", {}).get("code") == "maxlag":
                time.sleep(wait)
                wait *= 2
                continue
            if key:
                key.write_text(json.dumps(d))
            return d
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                ra = e.headers.get("Retry-After")
                pause = float(ra) if ra and ra.isdigit() else wait
                print(f"  {e.code}: waiting {pause:.0f}s", file=sys.stderr)
                time.sleep(pause)
                wait = min(wait * 2, 300)
                continue
            return {}
        except Exception:
            time.sleep(wait)
            wait = min(wait * 2, 120)
    return {}


def words(name: str) -> list[str]:
    s = re.sub(r"\(.*?\)", " ", name.lower())
    s = s.replace("&", " and ").replace("'s", "")
    return [w for w in re.split(r"[^a-z0-9]+", s) if w]


def terms_for(name: str) -> list[tuple[str, str]]:
    """(term, how) to look up, best first."""
    out: list[tuple[str, str]] = []

    def add(ws, how):
        t = " ".join(ws).strip()
        if t and len(t) >= 3 and t not in [x for x, _ in out]:
            out.append((t, how))

    w = words(name)
    add(w, "exact")
    core = [x for x in w if x not in FORM_WORDS - WEAK_FORM_WORDS]        # drop "accord", "absolute", ...
    add(core, "base")
    trimmed = list(core)
    while len(trimmed) > 1 and trimmed[0] in ORIGINS:                       # "sicilian lemon" -> "lemon"
        trimmed = trimmed[1:]
        add(trimmed, "base")
    loose = [x for x in trimmed if x not in WEAK_FORM_WORDS] or trimmed     # "orange blossom" -> "orange" (last resort)
    if loose != trimmed:
        add(loose, "base")
    for t, how in list(out):                                                # plural -> singular (a guess: "orris" is
        if t.endswith("ies") and len(t) > 5:                                # not a plural), so always checked closely
            add([t[:-3] + "y"], "base")
        elif t.endswith("s") and not t.endswith("ss") and len(t) > 4:
            add([t[:-1]], "base")
    return out


def is_abstract(name: str) -> bool:
    w = words(name)
    core = " ".join(x for x in w if x not in FORM_WORDS - WEAK_FORM_WORDS)
    stripped = [x for x in w if x not in FORM_WORDS and x not in ORIGINS]
    return " ".join(w) in ABSTRACT or core in ABSTRACT or not stripped or all(x in ABSTRACT for x in stripped)


WDQS = "https://query.wikidata.org/sparql"
# Wikidata classes whose items are never the note itself (people, names, works, places, colours, instruments, ...)
BLOCK = {"Q5", "Q202444", "Q101352", "Q4167410", "Q11424", "Q482994", "Q134556", "Q7366", "Q215380", "Q5398426",
         "Q571", "Q3305213", "Q1075", "Q43229", "Q891723", "Q4830453", "Q15632617", "Q95074", "Q7889", "Q34379",
         "Q1254773", "Q532", "Q515", "Q3957", "Q4022", "Q8502", "Q23397", "Q3624078", "Q6256", "Q484170", "Q11446",
         "Q16970", "Q13442814", "Q732577", "Q7725634", "Q47461344", "Q838948", "Q1004", "Q11032", "Q41298", "Q1002697",
         "Q15416", "Q169930", "Q1371849", "Q4502142", "Q14897293", "Q105543609", "Q2088357", "Q4164871", "Q3331189",
         "Q2424752", "Q1107679"}
# classes that are what a note usually is: a plant, fruit, spice, food, drink, material, resin, animal product
PREFER = {"Q16521", "Q2095", "Q1364", "Q42527", "Q185217", "Q28803", "Q40050", "Q11004", "Q27668", "Q214609", "Q178694",
          "Q11173", "Q756", "Q10884", "Q506", "Q25403900", "Q1440300", "Q2934", "Q10675206", "Q19861951", "Q3314483"}


def sparql(query: str, tries: int = 14) -> list[dict]:
    """Wikidata Query Service (not under the Action API's request limits); cached like the API calls."""
    key = CACHE / ("wdqs-" + hashlib.sha1(query.encode()).hexdigest() + ".json") if CACHE else None
    if key and key.exists():
        return json.loads(key.read_text())
    wait = 5.0
    for _ in range(tries):
        try:
            data = urllib.parse.urlencode({"query": query}).encode()
            req = urllib.request.Request(WDQS, data=data, headers={"User-Agent": UA, "Accept": "application/sparql-results+json"})
            with urllib.request.urlopen(req, timeout=90) as r:
                rows = json.loads(r.read())["results"]["bindings"]
            out = [{k: v["value"] for k, v in row.items()} for row in rows]
            if key:
                key.write_text(json.dumps(out))
            time.sleep(4)        # this network shares the service with others: stay well under its limits
            return out
        except urllib.error.HTTPError as e:
            ra = e.headers.get("Retry-After")
            pause = max(float(ra) if ra and ra.isdigit() else 0, wait)
            print(f"  wdqs {e.code}: waiting {pause:.0f}s", file=sys.stderr)
            time.sleep(pause)
            wait = min(wait * 2, 300)
        except Exception:
            time.sleep(wait)
            wait = min(wait * 2, 300)
    raise SystemExit("Wikidata Query Service kept refusing; rerun later (answers so far are cached)")


def lit(t: str) -> str:
    return '"' + t.replace("\\", "\\\\").replace('"', '\\"') + '"@en'


def items_by_label(terms: list[str]) -> dict[str, list[dict]]:
    """term (lower case) -> Wikidata items whose English label or alias is the term, each with its photos."""
    out: dict[str, list[dict]] = {}
    forms = sorted({f for t in terms for f in (t, t[:1].upper() + t[1:], t.title())})
    for i in range(0, len(forms), 120):
        vals = " ".join(lit(f) for f in forms[i:i + 120])
        rows = sparql(f"""SELECT ?term ?item ?img ?links (GROUP_CONCAT(DISTINCT ?cls; separator=" ") AS ?types) WHERE {{
  VALUES ?term {{ {vals} }}
  ?item rdfs:label|skos:altLabel ?term ; wdt:P18 ?img ; wikibase:sitelinks ?links .
  OPTIONAL {{ ?item wdt:P31 ?cls }}
}} GROUP BY ?term ?item ?img ?links""")
        for r in rows:
            out.setdefault(r["term"].lower(), []).append(r)
        print(f"  labels {min(i + 120, len(forms))}/{len(forms)}", file=sys.stderr)
    return out


def items_by_article(titles: list[str]) -> dict[str, list[dict]]:
    """English Wikipedia title -> its Wikidata item's photos (for the hand-picked HINTS)."""
    out: dict[str, list[dict]] = {}
    for i in range(0, len(titles), 150):
        vals = " ".join(lit(t) for t in titles[i:i + 150])
        rows = sparql(f"""SELECT ?title ?item ?img ?links WHERE {{
  VALUES ?title {{ {vals} }}
  ?article schema:name ?title ; schema:isPartOf <https://en.wikipedia.org/> ; schema:about ?item .
  ?item wdt:P18 ?img ; wikibase:sitelinks ?links .
}}""")
        for r in rows:
            out.setdefault(r["title"], []).append(r)
    return out


def related_species(parents: list[str]) -> dict[str, list[tuple[str, str]]]:
    """item -> [(child taxon, File:...)] for taxa whose parent taxon (P171) is the item, best known first."""
    out: dict[str, list[tuple[str, str]]] = {}
    for i in range(0, len(parents), 80):
        vals = " ".join(f"wd:{p}" for p in parents[i:i + 80])
        rows = sparql(f"""SELECT ?parent ?child ?img ?links WHERE {{
  VALUES ?parent {{ {vals} }}
  ?child wdt:P171 ?parent ; wdt:P18 ?img ; wikibase:sitelinks ?links .
}} ORDER BY DESC(?links) LIMIT 2000""")
        for r in rows:
            f = "File:" + urllib.parse.unquote(r["img"].rsplit("/", 1)[-1]).replace("_", " ")
            out.setdefault(r["parent"].rsplit("/", 1)[-1], []).append((r["child"].rsplit("/", 1)[-1], f))
    return out


def rank_items(rows: list[dict]) -> list[tuple[str, list[str]]]:
    """[(item, [file, ...])] best first: preferred classes, then the most Wikipedia languages; blocked classes dropped."""
    items: dict[str, dict] = {}
    for r in rows:
        it = items.setdefault(r["item"], {"links": int(r.get("links", 0)), "types": set(), "imgs": []})
        it["types"] |= {t.rsplit("/", 1)[-1] for t in r.get("types", "").split()}
        f = "File:" + urllib.parse.unquote(r["img"].rsplit("/", 1)[-1]).replace("_", " ")
        if f not in it["imgs"]:
            it["imgs"].append(f)
    keep = [(k, v) for k, v in items.items() if not (v["types"] & BLOCK)]
    # when the name belongs to a plant, food or material, never fall back to a namesake (a district, an aircraft)
    if any(v["types"] & PREFER for _, v in keep):
        keep = [(k, v) for k, v in keep if v["types"] & PREFER]
    keep.sort(key=lambda kv: (bool(kv[1]["types"] & PREFER), kv[1]["links"]), reverse=True)
    return [(k.rsplit("/", 1)[-1], v["imgs"]) for k, v in keep]


def file_info(files: list[str]) -> dict[str, dict]:
    """File:Name -> licence + thumb info (only usable, freely licensed photos)."""
    out: dict[str, dict] = {}
    for i in range(0, len(files), 50):
        batch = files[i:i + 50]
        d = get(COMMONS, {"action": "query", "titles": "|".join(batch), "prop": "imageinfo",
                          "iiprop": "url|size|mime|extmetadata", "iiurlwidth": str(THUMB),
                          "iiextmetadatafilter": "LicenseShortName|Artist|Credit|UsageTerms|NonFree|Restrictions|LicenseUrl"})
        q = d.get("query", {})
        alias = {m["from"]: m["to"] for m in q.get("normalized", [])}
        pages = {p["title"]: p for p in q.get("pages", [])}
        for f in batch:
            p = pages.get(alias.get(f, f))
            if not p or not p.get("imageinfo"):
                continue
            ii = p["imageinfo"][0]
            md = {k: (v or {}).get("value", "") for k, v in (ii.get("extmetadata") or {}).items()}
            lic = html.unescape(re.sub(r"<[^>]+>", "", md.get("LicenseShortName", ""))).strip()
            artist = html.unescape(re.sub(r"<[^>]+>", "", md.get("Artist", ""))).strip() or "Unknown"
            out[f] = {"file": p["title"], "licence": lic, "licence_url": md.get("LicenseUrl", ""), "artist": artist[:160],
                      "nonfree": str(md.get("NonFree", "")).lower() in ("true", "1"), "restrictions": md.get("Restrictions", ""),
                      "mime": ii.get("mime", ""), "w": ii.get("width", 0), "h": ii.get("height", 0),
                      "thumb": ii.get("thumburl") or ii.get("url"), "page": ii.get("descriptionurl", "")}
    return out


def usable(fi: dict | None) -> str | None:
    """None when usable, else the reason it is not."""
    if not fi:
        return "no file info"
    if fi["nonfree"] or not FREE.match(fi["licence"] or ""):
        return f"licence: {fi['licence'] or 'unknown'}"
    if "nc" in fi["licence"].lower().split("-") or "nd" in fi["licence"].lower().split("-"):
        return f"licence: {fi['licence']}"
    if fi["mime"] not in ("image/jpeg", "image/png", "image/webp"):
        return f"not a photo ({fi['mime']})"
    if NON_PHOTO.search(fi["file"]):
        return "diagram/map/drawing"
    if min(fi["w"], fi["h"]) < 300:
        return "too small"
    return None


def write_admin_file(report: list[dict], path: str):
    """The admin's Note photos list: every note with its best candidate and alternatives (no rejection log)."""
    notes = [{k: r[k] for k in ("slug", "name", "family", "count", "old", "abstract", "new", "alts")} for r in report]
    meta = {"generated": time.strftime("%Y-%m-%d"), "source": "Wikidata (P18) + hand-picked Wikipedia articles; "
            "licences read from Wikimedia Commons metadata (public domain, CC0, CC BY, CC BY-SA only)",
            "found": sum(1 for n in notes if n["new"]), "total": len(notes)}
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_text(json.dumps({"meta": meta, "notes": notes}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--notes", required=True, help="JSON list from /api/notes (slug, name, family, count, image)")
    ap.add_argument("--out", required=True)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--cache", help="directory that keeps every API answer (reruns repeat no request)")
    ap.add_argument("--admin-out", help="also write the admin's Note photos file (e.g. data/note_photos/candidates.json)")
    a = ap.parse_args()
    global CACHE
    if a.cache:
        CACHE = Path(a.cache)
        CACHE.mkdir(parents=True, exist_ok=True)
    notes = json.load(open(a.notes))
    if a.limit:
        notes = notes[:a.limit]

    # 1. Wikidata: items for every lookup term, and for the hand-picked articles
    plan = {n["slug"]: ([] if is_abstract(n["name"]) else terms_for(n["name"])) for n in notes}
    terms = sorted({t for ts in plan.values() for t, _ in ts})
    print(f"{len(notes)} notes, {sum(1 for v in plan.values() if not v)} abstract, {len(terms)} terms", file=sys.stderr)
    by_label = items_by_label(terms)
    by_article = items_by_article(sorted({h for h in HINTS.values() if h}))

    # 2. candidate photos per note (up to 4, from the best two items), best first
    chosen: dict[str, list[tuple[str, str, str]]] = {}
    for n in notes:
        slug, cands = n["slug"], []
        cands += [(FILE_HINTS[t], "hint", "") for t, _ in plan[slug][:1] if t in FILE_HINTS]
        hint = next((HINTS[t] for t, _ in plan[slug] if t in HINTS), "")
        if hint:
            for item, imgs in rank_items(by_article.get(hint, []))[:1]:
                cands += [(f, "hint", item) for f in imgs[:3]]
        if hint is not None:   # name matches too: the main pick when there is no hint, backups when there is
            for t, how in plan[slug]:
                ranked = rank_items(by_label.get(t, []))
                if ranked:
                    for item, imgs in ranked[:3]:
                        cands += [(f, how, item) for f in imgs[:2] if f not in {c[0] for c in cands}]
                    break
        chosen[slug] = [c for c in cands if not NON_PHOTO.search(c[0])][:5]

    # 3. licences: first candidates for everyone, then the next ones only where the first failed
    fi: dict[str, dict] = {}
    for depth in range(5):
        want = []
        for slug, c in chosen.items():
            if len(c) > depth and not any(usable(fi.get(f)) is None for f, _, _ in c[:depth]):
                want.append(c[depth][0])
        want = sorted(set(want) - set(fi))
        if not want:
            break
        print(f"licence check, round {depth + 1}: {len(want)} files", file=sys.stderr)
        fi.update(file_info(want))

    # 4. still nothing usable but we know the plant: a closely related species' photo (Lavandula -> Lavandula
    #    angustifolia, Betula -> Betula pendula), marked "relative" so the review checks it
    stuck = {slug: [it for _, _, it in c if it] for slug, c in chosen.items()
             if c and not any(usable(fi.get(f)) is None for f, _, _ in c)}
    parents = sorted({it for its in stuck.values() for it in its[:2]})
    kids = related_species(parents)
    extra = {}
    for slug, its in stuck.items():
        for it in its[:2]:
            extra.setdefault(slug, [])
            extra[slug] += [(f, "relative", child) for child, f in kids.get(it, [])[:3] if not NON_PHOTO.search(f)]
    want = sorted({f for c in extra.values() for f, _, _ in c} - set(fi))
    print(f"related species for {len(stuck)} notes: {len(want)} files", file=sys.stderr)
    fi.update(file_info(want))
    for slug, c in extra.items():
        chosen[slug] = chosen[slug] + c

    report = []
    for n in notes:
        entry = {"slug": n["slug"], "name": n["name"], "family": n.get("family"), "count": n.get("count", 0),
                 "old": n.get("image") if str(n.get("image", "")).startswith("http") else None,
                 "abstract": not plan[n["slug"]], "new": None, "rejected": []}
        entry["alts"] = []
        for f, how, item in chosen[n["slug"]]:
            why = usable(fi.get(f))
            if why is None:
                x = fi[f]
                c = {"thumb": x["thumb"], "page": x["page"], "file": x["file"], "licence": x["licence"],
                     "licence_url": x["licence_url"], "artist": x["artist"], "match": how, "wikidata": item,
                     "attribution": not re.match(r"^(cc0|public domain|pd)", x["licence"], re.I)}
                if entry["new"] is None:
                    entry["new"] = c
                else:
                    entry["alts"].append(c)
            elif len(entry["rejected"]) < 6:
                entry["rejected"].append({"file": f, "why": why})
        report.append(entry)
    json.dump(report, open(a.out, "w"), indent=0)
    if a.admin_out:
        write_admin_file(report, a.admin_out)
    found = sum(1 for r in report if r["new"])
    print(f"found {found} / {len(report)}", file=sys.stderr)


if __name__ == "__main__":
    main()
