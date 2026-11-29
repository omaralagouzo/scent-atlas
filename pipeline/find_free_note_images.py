"""Find a commercially usable photo for every fragrance note (replacement for the hotlinked Fragrantica note images).

Only free licences that allow commercial use are accepted: public domain / CC0, CC BY and CC BY-SA (the last two
need an attribution line wherever the photo is shown). Every candidate's licence is read from Wikimedia's own
metadata (extmetadata), never assumed.

Search order per note (first hit wins; the "match" field says which):
  exact      Wikipedia article with the note's own name (after redirects), with a lead photo
  base       the same after dropping qualifiers: origins ("Sicilian lemon"), forms ("rose absolute", "oud accord")
  variant    a disambiguated article: "<term> (plant)", "(fruit)", "(spice)", ...
  search     Wikipedia full-text search, top article whose title contains the term
  commons    Wikimedia Commons file search (photos only)
Abstract notes ("fresh", "powdery accord", "skin") and brand/molecule names whose only pictures are diagrams end up
in the not-found list (candidates for generated artwork).

Writes a JSON report (one entry per note) for the review page. Nothing is downloaded or changed in the catalogue.
Usage:  python pipeline/find_free_note_images.py --notes notes.json --out report.json
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request

UA = "ScentAtlasNoteImages/1.0 (https://scentatlas.app; finds freely licensed note photos)"
WP = "https://en.wikipedia.org/w/api.php"
COMMONS = "https://commons.wikimedia.org/w/api.php"
THUMB = 480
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
           "caribbean", "wild", "sweet", "bitter", "black", "white", "red", "pink", "green", "yellow", "blue", "golden",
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
            "symphonide", "ambrofix", "ambroxan", "ambrox", "ambroxide", "iso e super", "hedione", "cetalox", "javanol",
            "sandalore", "galaxolide", "habanolide", "helvetolide", "ethylene brassylate", "calone", "dihydromyrcenol",
            "norlimbanol", "akigalawood", "clearwood", "georgywood", "cashmeran", "karanal", "timbersilk", "safraleine",
            "ambrocenide", "amber xtreme", "orcanox", "paradisone", "romandolide", "serenolide", "pomarose", "aurelione"}
# Hand-picked Wikipedia articles: the term's own title is ambiguous ("Oud" is the instrument, "Cedar" a disambiguation)
# or a more specific article has the better photo. Checked before anything else ("hint").
HINTS = {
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
    "frangipani": "Plumeria", "plumeria": "Plumeria", "orris": "Orris root", "orris root": "Orris root",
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

NON_PHOTO = re.compile(r"(structur|formula|molecul|skelet|ball.and.stick|space.fill|3d|diagram|chart|map\b|range|distribution|"
                       r"logo|icon|symbol|flag|coat.of.arms|label|illustration|drawing|plate|herbarium|k(o|ö|oe)hler|koeh-|medizinal|"
                       r"thom[eé]|flora.von|botanical|lithograph|engraving|painting|woodcut|stamp|banknote|coin|met.dp|"
                       r"\.svg$|\.gif$|\.tif|\.pdf$|\.webm|\.ogv)", re.I)
FREE = re.compile(r"^(cc0|public domain|pd|cc by(-sa)?( \d(\.\d)?)?( [a-z]{2})?|attribution|attribution-sharealike)", re.I)


def get(url: str, params: dict, tries: int = 4) -> dict:
    params = {**params, "format": "json", "formatversion": "2", "maxlag": "5"}
    q = url + "?" + urllib.parse.urlencode(params)
    for i in range(tries):
        try:
            req = urllib.request.Request(q, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=40) as r:
                d = json.loads(r.read())
            if d.get("error", {}).get("code") == "maxlag":
                time.sleep(5)
                continue
            time.sleep(0.12)
            return d
        except Exception:
            time.sleep(2 * (i + 1))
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
    for t, how in list(out):                                                # plural -> singular
        if t.endswith("ies") and len(t) > 5:
            add([t[:-3] + "y"], how)
        elif t.endswith("s") and not t.endswith("ss") and len(t) > 4:
            add([t[:-1]], how)
    return out


def is_abstract(name: str) -> bool:
    w = words(name)
    core = " ".join(x for x in w if x not in FORM_WORDS - WEAK_FORM_WORDS)
    stripped = [x for x in w if x not in FORM_WORDS and x not in ORIGINS]
    return " ".join(w) in ABSTRACT or core in ABSTRACT or not stripped or all(x in ABSTRACT for x in stripped)


def page_info(titles: list[str]) -> dict[str, dict]:
    """title -> {title, disambig, image} for existing articles (after redirects)."""
    res: dict[str, dict] = {}
    queue = [titles[i:i + 50] for i in range(0, len(titles), 50)]
    while queue:
        batch = queue.pop(0)
        d = get(WP, {"action": "query", "titles": "|".join(batch), "redirects": "1", "prop": "pageimages|pageprops",
                     "piprop": "name", "ppprop": "disambiguation"})
        if "query" not in d:
            if len(batch) > 1:
                queue += [batch[j:j + 5] for j in range(0, len(batch), 5)]
            else:
                print(f"  lookup failed: {batch[0]}", file=sys.stderr)
            continue
        q = d.get("query", {})
        alias = {}
        for k in ("normalized", "redirects"):
            for m in q.get(k, []):
                alias[m["from"]] = m["to"]
        pages = {p["title"]: p for p in q.get("pages", [])}
        for t in batch:
            cur = t
            for _ in range(3):
                cur = alias.get(cur, cur)
            p = pages.get(cur)
            if p and not p.get("missing"):
                res[t] = {"title": p["title"], "disambig": "disambiguation" in p.get("pageprops", {}), "image": p.get("pageimage")}
    return res


def wp_search(term: str) -> dict | None:
    d = get(WP, {"action": "query", "list": "search", "srsearch": term, "srlimit": "5", "srnamespace": "0",
                 "srwhat": "text", "srprop": ""})
    hits = [h["title"] for h in d.get("query", {}).get("search", [])]
    key = term.lower()
    hits = [h for h in hits if re.sub(r"\s*\(.*\)$", "", h).lower() == key and "(disambiguation)" not in h.lower()]
    if not hits:
        return None
    info = page_info(hits[:3])
    for h in hits[:3]:
        p = info.get(h)
        if p and not p["disambig"] and p["image"]:
            return p
    return None


def article_files(titles: list[str]) -> dict[str, list[str]]:
    """article -> its image files (jpg/png), to fall back on when the lead image is a diagram or not freely licensed."""
    out: dict[str, list[str]] = {}
    for i in range(0, len(titles), 20):
        batch = titles[i:i + 20]
        d = get(WP, {"action": "query", "titles": "|".join(batch), "prop": "images", "imlimit": "max"})
        for p in d.get("query", {}).get("pages", []):
            fs = [im["title"] for im in p.get("images", []) if re.search(r"\.(jpe?g|png|webp)$", im["title"], re.I)]
            out[p["title"]] = [f for f in fs if not NON_PHOTO.search(f)][:12]
    return out


def commons_search(term: str) -> list[str]:
    d = get(COMMONS, {"action": "query", "list": "search", "srsearch": f"{term} filetype:bitmap", "srnamespace": "6",
                      "srlimit": "8", "srprop": ""})
    files = [h["title"] for h in d.get("query", {}).get("search", [])]
    key = term.lower().split()
    return [f for f in files if all(k in f.lower() for k in key)][:4]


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--notes", required=True, help="JSON list from /api/notes (slug, name, family, count, image)")
    ap.add_argument("--out", required=True)
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    notes = json.load(open(a.notes))
    if a.limit:
        notes = notes[:a.limit]

    # 1. every lookup term, in one batched pass
    plan = {n["slug"]: ([] if is_abstract(n["name"]) else terms_for(n["name"])) for n in notes}
    all_titles = sorted({t[:1].upper() + t[1:] for ts in plan.values() for t, _ in ts} | {h for h in HINTS.values() if h})
    print(f"{len(notes)} notes, {sum(1 for v in plan.values() if not v)} abstract, {len(all_titles)} titles to look up", file=sys.stderr)
    info = page_info(all_titles)
    ambiguous = [T for T, p in info.items() if p["disambig"]]
    variants = [f"{T} ({v})" for T in ambiguous for v in VARIANTS]
    print(f"{len(ambiguous)} ambiguous titles, {len(variants)} variants to look up", file=sys.stderr)
    info.update(page_info(variants))

    # 2. choose an article (or a few commons files) per note
    chosen: dict[str, list[tuple[str, str, str]]] = {}   # slug -> [(file, match, article)]
    for k, n in enumerate(notes):
        slug, cands = n["slug"], []
        for t, _ in plan[slug]:
            if t in HINTS:
                h = HINTS[t]
                p = info.get(h) if h else None
                if p and not p["disambig"]:
                    cands.append(("File:" + p["image"] if p["image"] else "", "hint", p["title"]))
                break
        for t, how in ([] if cands or any(t in HINTS and HINTS[t] is None for t, _ in plan[slug]) else plan[slug]):
            T = t[:1].upper() + t[1:]
            p = info.get(T)
            if p and not p["disambig"]:
                cands.append(("File:" + p["image"] if p["image"] else "", how, p["title"]))
                break
            if p and p["disambig"]:
                for v in VARIANTS:
                    pv = info.get(f"{T} ({v})")
                    if pv and not pv["disambig"] and pv["image"]:
                        cands.append(("File:" + pv["image"], "variant", pv["title"]))
                        break
                if cands:
                    break
        if not cands and plan[slug]:
            for t, how in plan[slug][:2]:
                p = wp_search(t)
                if p:
                    cands.append(("File:" + p["image"], "search", p["title"]))
                    break
        chosen[slug] = cands
        if k % 200 == 0:
            print(f"  {k}/{len(notes)}", file=sys.stderr)

    # 3. every article's other photos, then licences
    arts = sorted({a for c in chosen.values() for _, _, a in c if a})
    print(f"listing photos of {len(arts)} articles", file=sys.stderr)
    af = article_files(arts)
    names = {n["slug"]: n["name"] for n in notes}
    for slug, c in chosen.items():
        more = []
        for f, how, art in c:
            if f:
                more.append((f, how, art))
            key = {w for w in words(names[slug]) + words(art) if len(w) >= 4 and w not in FORM_WORDS and w not in ORIGINS}
            related = [g for g in af.get(art, []) if g != f and any(k in g.lower() for k in key)]
            more += [(g, how, art) for g in related]
        chosen[slug] = more
    files = sorted({f for c in chosen.values() for f, _, _ in c})
    print(f"checking {len(files)} files", file=sys.stderr)
    fi = file_info(files)

    # 4. still nothing usable: a direct Commons photo search on the best term
    def first_usable(slug):
        return next((f for f, _, _ in chosen[slug] if usable(fi.get(f)) is None), None)
    retry = [n for n in notes if plan[n["slug"]] and not first_usable(n["slug"])]
    print(f"commons search for {len(retry)} notes", file=sys.stderr)
    extra = {}
    for n in retry:
        t = plan[n["slug"]][min(1, len(plan[n["slug"]]) - 1)][0]
        extra[n["slug"]] = [(f, "commons", "") for f in commons_search(t) if f not in {x for x, _, _ in chosen[n["slug"]]}]
    fi.update(file_info(sorted({f for c in extra.values() for f, _, _ in c} - set(fi))))
    for slug, c in extra.items():
        chosen[slug] += c

    report = []
    for n in notes:
        entry = {"slug": n["slug"], "name": n["name"], "family": n.get("family"), "count": n.get("count", 0),
                 "old": n.get("image") if str(n.get("image", "")).startswith("http") else None,
                 "abstract": not plan[n["slug"]], "new": None, "rejected": []}
        for f, how, article in chosen[n["slug"]]:
            why = usable(fi.get(f))
            if why is None:
                x = fi[f]
                entry["new"] = {"thumb": x["thumb"], "page": x["page"], "file": x["file"], "licence": x["licence"],
                                "licence_url": x["licence_url"], "artist": x["artist"], "match": how, "article": article,
                                "attribution": not re.match(r"^(cc0|public domain|pd)", x["licence"], re.I),
                                "lead": f == (chosen[n["slug"]][0][0] if chosen[n["slug"]] else None)}
                break
            if len(entry["rejected"]) < 6:
                entry["rejected"].append({"file": f, "why": why})
        report.append(entry)
    json.dump(report, open(a.out, "w"), indent=0)
    found = sum(1 for r in report if r["new"])
    print(f"found {found} / {len(report)}", file=sys.stderr)


if __name__ == "__main__":
    main()
