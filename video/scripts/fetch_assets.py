"""Build the data + image assets a video story needs, from our own catalog.

Every number shown in a video comes from here (the catalog DB and the app's API), never typed by hand,
so a re-run against a newer catalog refreshes the video's facts.

    python3 video/scripts/fetch_assets.py --story middle-east \
        --db /path/to/catalog.db --api http://localhost:8765

Writes video/src/data/<story>.json and downloads bottle / note images to video/public/img/{p,n}/.
Images are not committed (see video/.gitignore); this script re-fetches what is missing.
"""
from __future__ import annotations

import argparse
import json
import sqlite3
import sys
import time
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DATA = ROOT / "src" / "data"
IMG = ROOT / "public" / "img"
ME = "(select brand from brand_tags where tags like '%middle_eastern%')"
UA = {"User-Agent": "scent-atlas-video/0.1"}


def get_json(api: str, path: str):
    with urllib.request.urlopen(urllib.request.Request(api + path, headers=UA), timeout=60) as r:
        return json.load(r)


def download(url: str | None, dest: Path) -> str | None:
    """Returns the public path ('img/p/1.jpg') or None if there is no image."""
    if not url:
        return None
    if not dest.exists():
        dest.parent.mkdir(parents=True, exist_ok=True)
        for attempt in range(3):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={**UA, **({'Referer': 'https://www.parfumo.com/'} if 'parfumo.com' in url else {})}), timeout=30) as r:
                    dest.write_bytes(r.read())
                break
            except Exception as e:  # noqa: BLE001 - a missing image is not fatal
                if attempt == 2:
                    print(f"  ! {url}: {e}", file=sys.stderr)
                    return None
                time.sleep(1 + attempt)
    return str(dest.relative_to(ROOT / "public")).replace("\\", "/")


def perfume(api: str, pid: int, cache: dict) -> dict:
    if pid in cache:
        return cache[pid]
    d = get_json(api, f"/api/perfumes/{pid}")
    out = {
        "id": d["id"], "name": d["name"], "brand": d["brand"], "year": d.get("year"),
        "rating": d.get("rating"), "votes": d.get("rating_count"), "country": d.get("country"),
        "tags": d.get("brand_tags") or [],
        "accords": [{"name": a["name"], "strength": a["strength"], "color": a["color"]} for a in (d.get("accords") or [])[:6]],
        "img": download(d.get("image"), IMG / "p" / f"{d['id']}.jpg"),
        "pyramid": {
            layer: [note(n) for n in notes]
            for layer, notes in (d.get("pyramid") or {}).items() if notes
        },
    }
    cache[pid] = out
    return out


def note(n: dict) -> dict:
    return {"slug": n["slug"], "name": n["name"], "color": n.get("color"),
            "img": download(n.get("image"), IMG / "n" / f"{n['slug']}.jpg")}


def short(p: dict) -> dict:
    return {k: p[k] for k in ("id", "name", "brand", "year", "votes", "rating", "img", "tags")}


# --------------------------------------------------------------------------- stories
def story_middle_east(db: sqlite3.Connection, api: str) -> dict:
    cache: dict = {}
    by_year = []
    for y in range(2014, 2026):
        tot, votes = db.execute("select count(*), coalesce(sum(rating_count),0) from perfumes where year=?", (y,)).fetchone()
        me, me_votes = db.execute(f"select count(*), coalesce(sum(rating_count),0) from perfumes where year=? and brand in {ME}", (y,)).fetchone()
        by_year.append({"year": y, "releases": tot, "me_releases": me, "vote_share": round(100 * me_votes / max(votes, 1), 1)})

    top_since_2020 = [r[0] for r in db.execute("select id from perfumes where year>=2020 order by rating_count desc limit 5")]

    def me_dupes_of(pid: int, n: int):
        rows = db.execute(f"""select p.id from perfume_dupes d join perfumes p on p.id=d.perfume_id
            where d.target_id=? and p.brand in {ME} order by (d.confidence='high') desc, p.rating_count desc""", (pid,)).fetchall()
        picked, per_brand = [], {}
        for (pid_,) in rows:  # variety on screen: at most two per house
            b = db.execute("select brand from perfumes where id=?", (pid_,)).fetchone()[0]
            if per_brand.get(b, 0) < 2 and len(picked) < n:
                picked.append(pid_)
                per_brand[b] = per_brand.get(b, 0) + 1
        return len(rows), picked

    aventus_n, aventus_ids = me_dupes_of(9828, 12)
    br_n, _ = me_dupes_of(33519, 0)
    most_duped = [{"id": r[0], "name": r[1], "brand": r[2], "n": r[3]} for r in db.execute(f"""
        select t.id, t.name, t.brand, count(*) from perfume_dupes d join perfumes p on p.id=d.perfume_id
        join perfumes t on t.id=d.target_id where p.brand in {ME} group by t.id order by 4 desc limit 5""")]

    def accord_share(where: str):
        cnt, n = {}, 0
        for (a,) in db.execute(f"select accords from perfumes where {where}"):
            if not a:
                continue
            n += 1
            for x in json.loads(a)[:3]:
                cnt[x["name"]] = cnt.get(x["name"], 0) + 1
        return {k: round(100 * v / n, 1) for k, v in cnt.items()}

    me_acc = accord_share(f"year in (2024,2025) and brand in {ME}")
    rest_acc = accord_share(f"year in (2024,2025) and brand not in {ME}")
    accords = [{"name": k, "me": me_acc.get(k, 0), "rest": rest_acc.get(k, 0)} for k in ("sweet", "vanilla", "amber", "warm spicy")]

    khamrah = perfume(api, 75805, cache)
    cmp_k = get_json(api, "/api/perfumes/75805/compare/62615")
    cmp_a = get_json(api, "/api/perfumes/34696/compare/9828")
    similar = get_json(api, "/api/perfumes/75805/similar?limit=6")["results"]
    layering = get_json(api, "/api/layering/75805?limit=4")["catalog"]["items"]

    totals = {
        "perfumes": db.execute("select count(*) from perfumes").fetchone()[0],
        "notes": db.execute("select count(*) from notes where perfume_count>0").fetchone()[0],
        "dupe_links": db.execute("select count(*) from perfume_dupes").fetchone()[0],
        "me_brands": db.execute("select count(*) from brand_tags where tags like '%middle_eastern%'").fetchone()[0],
    }

    def notes_of(p, slugs):
        out = {}
        for layer in p["pyramid"].values():
            for n in layer:
                out[n["slug"]] = n
        return [out[s] for s in slugs if s in out]

    angels = perfume(api, 62615, cache)
    aventus = perfume(api, 9828, cache)
    cdnim = perfume(api, 34696, cache)
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "totals": totals,
        "by_year": by_year,
        "top_since_2020": [short(perfume(api, i, cache)) for i in top_since_2020],
        "khamrah": khamrah,
        "angels_share": short(angels),
        "khamrah_vs_angels": {"shared": notes_of(khamrah, cmp_k["shared"]) or notes_of(angels, cmp_k["shared"]),
                              "accord_similarity": cmp_k["accord_similarity"], "basis": cmp_k["link"]["basis_label"]},
        "aventus": short(aventus),
        "aventus_me_dupes_total": aventus_n,
        "aventus_me_dupes": [short(perfume(api, i, cache)) for i in aventus_ids],
        "br540_me_dupes_total": br_n,
        "most_duped": most_duped,
        "cdnim": short(cdnim),
        "cdnim_vs_aventus": {"shared": notes_of(cdnim, cmp_a["shared"]) or notes_of(aventus, cmp_a["shared"]),
                             "accord_similarity": cmp_a["accord_similarity"], "note_score": cmp_a["note_score"]},
        "accords_2024_25": accords,
        "similar_to_khamrah": [dict(short(perfume(api, s["id"], cache)), score=round(s["score"], 3)) for s in similar[:6]],
        "layers_with_khamrah": [dict(short(perfume(api, s["id"], cache)), verdict=s["pair"]["verdict_label"],
                                     why=(s["pair"].get("why") or [{}])[0].get("title")) for s in layering[:4]],
    }


def story_dupe_myth(db: sqlite3.Connection, api: str) -> dict:
    """How alike are dupes, really? Note match vs accord match over every known dupe link."""
    from concurrent.futures import ThreadPoolExecutor
    from statistics import median

    cache: dict = {}
    rows = db.execute("select perfume_id, target_id, confidence from perfume_dupes").fetchall()

    def cmp(r):
        try:
            d = get_json(api, f"/api/perfumes/{r[0]}/compare/{r[1]}")
            return {"conf": r[2], "notes": d["note_score"], "accords": d["accord_similarity"], "shared": len(d["shared"])}
        except Exception:  # noqa: BLE001 - a pair the API cannot compare is skipped
            return None

    with ThreadPoolExecutor(8) as ex:
        pairs = [x for x in ex.map(cmp, rows) if x]
    high = [x for x in pairs if x["conf"] == "high"]

    def hist(vals, bins=10):
        h = [0] * bins
        for v in vals:
            h[min(bins - 1, int(v * bins))] += 1
        return h

    def stats(ps):
        return {
            "n": len(ps),
            "note_median": round(median(p["notes"] for p in ps), 3),
            "accord_median": round(median(p["accords"] for p in ps), 3),
            "half_notes_or_more": round(sum(p["notes"] >= 0.5 for p in ps) / len(ps), 3),
            "accord_90_plus": round(sum(p["accords"] >= 0.9 for p in ps) / len(ps), 3),
            "two_notes_or_fewer": round(sum(p["shared"] <= 2 for p in ps) / len(ps), 3),
            "shared_median": median(p["shared"] for p in ps),
            "note_hist": hist([p["notes"] for p in ps]),
            "accord_hist": hist([p["accords"] for p in ps]),
        }

    def pair(a: int, b: int):
        d = get_json(api, f"/api/perfumes/{a}/compare/{b}")
        pa, pb = perfume(api, a, cache), perfume(api, b, cache)
        notes = {n["slug"]: n for p in (pa, pb) for layer in p["pyramid"].values() for n in layer}
        return {"a": short(pa), "b": short(pb), "score": d["score"], "note_score": d["note_score"], "accord_similarity": d["accord_similarity"],
                "shared": [notes[s] for s in d["shared"] if s in notes], "only_a": d["only_a"], "only_b": d["only_b"]}

    aventus = get_json(api, "/api/perfumes/9828")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "totals": {"dupe_links": len(rows), "compared": len(pairs), "perfumes": db.execute("select count(*) from perfumes").fetchone()[0]},
        "high": stats(high),
        "all": stats(pairs),
        "aventus_alternatives": aventus.get("dupes_total"),
        "aventus_counts": aventus.get("dupes_counts"),
        "cdnim_vs_aventus": pair(34696, 9828),
        "khamrah_vs_angels": pair(75805, 62615),
    }


def post_json(api: str, path: str, body: dict):
    req = urllib.request.Request(api + path, data=json.dumps(body).encode(), headers={**UA, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


# the experiment: each round is three signature notes, in the layers the original lists them in
THREE_NOTES_ROUNDS = [
    {"id": "aventus", "target": 9828, "notes": [("black-currant", "top"), ("pineapple", "middle"), ("birch", "base")]},
    {"id": "br540", "target": 33519, "notes": [("saffron", "top"), ("jasmine", "top"), ("amberwood", "middle")]},
]
THREE_NOTES_MIN_VOTES = 1000  # only perfumes people know (the same filter is preset in the recording)


def story_three_notes(db: sqlite3.Connection, api: str) -> dict:
    """Experiment: can three notes find a perfume among the whole catalog?"""
    cache: dict = {}
    rounds = []
    for r in THREE_NOTES_ROUNDS:
        res = post_json(api, "/api/similar", {"notes": [{"slug": s, "layer": l} for s, l in r["notes"]],
                                              "filters": {"votes_min": THREE_NOTES_MIN_VOTES}, "offset": 0, "limit": 60})
        ids = [x["id"] for x in res["results"]]
        target = perfume(api, r["target"], cache)
        notes = {n["slug"]: n for layer in target["pyramid"].values() for n in layer}
        def all_notes(p):
            return [n["name"] for layer in ("top", "middle", "base", "general") for n in p["pyramid"].get(layer, [])]

        top = [dict(short(perfume(api, x["id"], cache)), score=round(x["score"], 3),
                    notes=all_notes(perfume(api, x["id"], cache))) for x in res["results"][:3]]
        rounds.append({
            "id": r["id"],
            "notes": [dict(notes[s], layer=l) if s in notes else {"slug": s, "name": s, "layer": l} for s, l in r["notes"]],
            "target": dict(short(target), notes=all_notes(target)),
            "target_rank": ids.index(r["target"]) + 1 if r["target"] in ids else None,
            "candidates": res["total"],
            "top": top,
        })
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "totals": {"perfumes": db.execute("select count(*) from perfumes").fetchone()[0],
                   "known": db.execute("select count(*) from perfumes where rating_count >= ?", (THREE_NOTES_MIN_VOTES,)).fetchone()[0]},
        "min_votes": THREE_NOTES_MIN_VOTES,
        "rounds": rounds,
    }


def story_bujairami(db: sqlite3.Connection, api: str) -> dict:
    """Bujairami feature. Catalog facts (launches by year, top ratings); brand facts are cited in the story's script.ts."""
    by_year = [{"year": y, "n": n} for y, n in db.execute(
        "select year, count(*) from perfumes where brand='Bujairami' and year between 2020 and 2026 group by year order by year")]
    hectic = db.execute("select id, name, rating, rating_count from perfumes where brand='Bujairami' and name='Hectic'").fetchone()

    def bottle(pid: int) -> dict:
        r = db.execute("select id, name, brand, year, rating, rating_count from perfumes where id=?", (pid,)).fetchone()
        img = download(f"https://fimgs.net/mdimg/perfume/375x500.{r[0]}.jpg", IMG / "p" / f"{r[0]}.jpg")
        return {"id": r[0], "name": r[1], "brand": r[2], "year": r[3], "rating": r[4], "votes": r[5], "img": img}

    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": db.execute("select count(*) from perfumes where brand='Bujairami'").fetchone()[0],
        "by_year": by_year,
        "hectic": {"rating": round(hectic[2], 2), "votes": hectic[3]},
        "originals": {"hectic": bottle(67370), "too-damn-good": bottle(108421), "boss-life": bottle(97924)},
    }


def accord_colors() -> dict:
    """The app's accord colours (app/palette.py), so a video's accord marks match the site."""
    sys.path.insert(0, str(ROOT.parent))
    from app import palette  # noqa: PLC0415
    return dict(palette.ACCORD_COLORS)


SWEET = ("sweet", "vanilla", "caramel", "chocolate", "cacao", "honey")


def story_sugar_era(db: sqlite3.Connection, api: str) -> dict:
    """'Perfume turned into dessert': the share of popular launches (100+ ratings) whose strongest accord is sweet.
    Catalog only (no API). Images: the larger o.<id>.jpg photos, cut out by scripts/cutout.py."""
    MIN = 100

    def lead(acc: str | None):
        a = json.loads(acc or "[]")
        return a[0]["name"] if a else None

    def share(year: int, gender: str | None = None) -> dict:
        q = "select accords from perfumes where year=? and rating_count>=?" + (" and gender=?" if gender else "")
        rows = [lead(a) for (a,) in db.execute(q, (year, MIN, gender) if gender else (year, MIN))]
        rows = [r for r in rows if r]
        s = sum(r in SWEET for r in rows)
        return {"year": year, "n": len(rows), "sweet": s, "pct": round(100 * s / len(rows), 1)}

    def ranking(year: int, k: int = 6) -> list:
        from collections import Counter
        c = Counter(lead(a) for (a,) in db.execute("select accords from perfumes where year=? and rating_count>=?", (year, MIN)))
        c.pop(None, None)
        n = sum(c.values())
        return [{"accord": a, "pct": round(100 * v / n, 1)} for a, v in c.most_common(k)]

    def bottle(pid: int) -> dict:
        r = db.execute("select id, name, brand, year, gender, rating_count, accords from perfumes where id=?", (pid,)).fetchone()
        img = download(f"https://fimgs.net/mdimg/perfume/o.{r[0]}.jpg", IMG / "p" / f"{r[0]}.jpg")
        acc = [{"name": x["name"], "strength": x["strength"]} for x in json.loads(r[6] or "[]")][:6]
        return {"id": r[0], "name": r[1], "brand": r[2], "year": r[3], "gender": r[4], "votes": r[5], "accords": acc,
                "lead": acc[0]["name"] if acc else None, "img": img}

    pairs = [(18471, 126365), (3747, 71708), (430, 81642)]  # Invictus, 1 Million, Le Male -> their vanilla-led Elixirs
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "min_ratings": MIN, "sweet_accords": list(SWEET),
        "catalog_count": db.execute("select count(*) from perfumes").fetchone()[0],
        "accord_colors": accord_colors(),
        "by_year": [share(y) for y in range(2005, 2026)],
        "men": {"2015": share(2015, "men"), "2025": share(2025, "men")},
        "ranking": {"2015": ranking(2015, 10), "2025": ranking(2025, 10)},
        "pairs": [{"original": bottle(a), "flanker": bottle(b)} for a, b in pairs],
        # sweet-led bestsellers of 2023-2025 (the wall behind the headline number)
        "sweet_wall": [bottle(pid) for (pid,) in db.execute(
            "select id from perfumes where year between 2023 and 2025 and rating_count>=3000 and json_extract(accords,'$[0].name') in "
            "('sweet','vanilla','caramel','chocolate','cacao','honey') order by rating_count desc limit 12")],
    }


def story_velixir(db: sqlite3.Connection, api: str) -> dict:
    """Velixir (Indonesian 'inspired by' house, Greek-god names). For every pairing the brand's own catalogue prints
    ("inspired by ..."), where the original ranks in our 'smells like' list for the Velixir perfume (all houses but
    Velixir, whole catalogue), and its score. Needs a running app (--api). Brand facts are cited in script.ts."""
    import urllib.parse
    pairs = [  # Velixir id -> original id (Velixir catalogue PDF, Feb 2026; LV pairings via retailer listings)
        (127589, 84224), (127600, 81642), (127606, 51016), (127608, 73344), (127609, 93785), (127597, 0),
        (127607, 53947), (127604, 62251), (127601, 60388), (127593, 50757), (127596, 88836), (127598, 84109),
        (127599, 78740), (127605, 67370), (127603, 68357), (127595, 43871),
    ]
    pairs = [(v, o) for v, o in pairs if o]

    def bottle(pid: int) -> dict:
        r = db.execute("select id, name, brand, year, rating, rating_count from perfumes where id=?", (pid,)).fetchone()
        img = download(f"https://fimgs.net/mdimg/perfume/o.{r[0]}.jpg", IMG / "p" / f"{r[0]}.jpg")
        return {"id": r[0], "name": r[1], "brand": r[2], "year": r[3], "rating": r[4], "votes": r[5], "img": img}

    checks = []
    for v, o in pairs:
        d = get_json(api, f"/api/perfumes/{v}/similar?limit=200&exclude_brand=1")
        ids = [r["id"] for r in d["results"]]
        top = d["results"][0]
        hit = next((r for r in d["results"] if r["id"] == o), None)
        checks.append({"velixir": bottle(v), "original": bottle(o), "rank": ids.index(o) + 1 if o in ids else None,
                       "score": round(hit["score"], 3) if hit else None,
                       "top": {"id": top["id"], "name": top["name"], "brand": top["brand"], "score": round(top["score"], 3)}})
    icarus = get_json(api, "/api/perfumes/127589/similar?limit=5&exclude_brand=1")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": db.execute("select count(*) from perfumes").fetchone()[0],
        "velixir_count": db.execute("select count(*) from perfumes where brand='Velixir'").fetchone()[0],
        "checks": checks,
        "checked": len(checks),
        "top5": sum(1 for c in checks if c["rank"] and c["rank"] <= 5),
        "outside200": sum(1 for c in checks if not c["rank"]),
        # real catalogue names for the "searching 140,000 perfumes" reel (popular ones, so they read as real)
        "reel": [f"{n} · {b}" for n, b in db.execute(
            "select name, brand from perfumes where rating_count >= 3000 order by (id * 7919) % 10007 limit 60")],
        "icarus_list": [{"id": r["id"], "name": r["name"], "brand": r["brand"], "score": round(r["score"], 3)} for r in icarus["results"][:5]],
    }


def story_baccarat_rouge(db: sqlite3.Connection, api: str) -> dict:
    """Baccarat Rouge 540 (MFK). Its known twins in the catalogue (perfume_dupes: perfumes listed as dupes /
    alternatives of the EDP), how it ranks among the most-twinned perfumes, and its 'smells like' top 5 (needs a
    running app, --api). Brand facts are cited in script.ts."""
    br = 33519
    count = lambda q, *a: db.execute(q, a).fetchone()[0]
    ranking = [{"id": r[0], "name": r[1], "brand": r[2], "twins": r[3]} for r in db.execute(
        "select d.target_id, p.name, p.brand, count(distinct d.perfume_id) n from perfume_dupes d join perfumes p on p.id=d.target_id "
        "group by d.target_id order by n desc limit 5")]
    twins = [{"id": r[0], "name": r[1], "brand": r[2], "country": r[3]} for r in db.execute(
        "select p.id, p.name, p.brand, p.country from perfume_dupes d join perfumes p on p.id=d.perfume_id where d.target_id=? "
        "order by coalesce(p.rating_count,0) desc", (br,))]
    for pid in [br, 46066, 29224] + [t["id"] for t in twins[:14]]:
        download(f"https://fimgs.net/mdimg/perfume/o.{pid}.jpg", IMG / "p" / f"{pid}.jpg")
    sim = get_json(api, f"/api/perfumes/{br}/similar?limit=5&exclude_brand=1")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": count("select count(*) from perfumes"),
        "twins": len(twins),
        "twin_houses": len({t.get("house") or t["brand"] for t in twins}),
        "twin_countries": len({t["country"] for t in twins if t["country"]}),
        "rank": next(i + 1 for i, r in enumerate(ranking) if r["id"] == br),
        "ranking": ranking,
        "twin_list": twins[:20],
        "similar": [{"id": r["id"], "name": r["name"], "brand": r["brand"], "score": round(r["score"], 3)} for r in sim["results"]],
    }


def story_most_copied(db: sqlite3.Connection, api: str) -> dict:
    """The most-copied perfume (NUMBERS-07, answers the BR540 cliffhanger): the top of the catalogue's twin ranking
    (perfume_dupes: perfumes listed as dupes / alternatives of an original), Aventus' twins (houses, countries, years,
    confidence), and its best-known twin's ratings next to the original's. Brand facts are cited in script.ts."""
    av, cdn = 9828, 34696
    one = lambda q, *a: db.execute(q, a).fetchone()[0]
    ranking = [{"id": r[0], "name": r[1], "brand": r[2], "twins": r[3]} for r in db.execute(
        "select d.target_id, p.name, p.brand, count(distinct d.perfume_id) n from perfume_dupes d join perfumes p on p.id=d.target_id "
        "group by d.target_id order by n desc limit 6")]
    twins = [{"id": r[0], "name": r[1], "brand": r[2], "country": r[3], "year": r[4], "votes": r[5], "confidence": r[6]} for r in db.execute(
        "select p.id, p.name, p.brand, p.country, p.year, p.rating_count, d.confidence from perfume_dupes d join perfumes p on p.id=d.perfume_id "
        "where d.target_id=? order by coalesce(p.rating_count,0) desc", (av,))]
    by_country: dict = {}
    for t in twins:
        if t["country"]:
            by_country[t["country"]] = by_country.get(t["country"], 0) + 1
    years = sorted({t["year"] for t in twins if t["year"]})
    per_year = {y: sum(1 for t in twins if t["year"] == y) for y in years}
    rated = lambda pid: db.execute("select rating_count from perfumes where id=?", (pid,)).fetchone()[0]
    for pid in [av, cdn] + [r["id"] for r in ranking] + [t["id"] for t in twins[:12]]:
        download(f"https://fimgs.net/mdimg/perfume/o.{pid}.jpg", IMG / "p" / f"{pid}.jpg")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": one("select count(*) from perfumes"),
        "originals_with_twins": one("select count(distinct target_id) from perfume_dupes"),
        "twins": len(twins),
        "twin_houses": len({t.get("house") or t["brand"] for t in twins}),
        "twin_countries": len(by_country),
        "by_country": dict(sorted(by_country.items(), key=lambda kv: -kv[1])),
        "first_twin_year": years[0] if years else None,
        "per_year": per_year,
        "confidence": {c: sum(1 for t in twins if t["confidence"] == c) for c in ("high", "medium", "low")},
        "ratings": {"aventus": rated(av), "club_de_nuit_intense_man": rated(cdn)},
        "ranking": ranking,
        "twin_list": twins[:20],
    }


def story_nose_blind(db: sqlite3.Connection, api: str) -> dict:
    """Why you stop smelling your own perfume (SCIENCE-02), hooked on Sauvage: its rank among men's perfumes by
    ratings, its Ambroxan base and how many catalogue perfumes list Ambroxan. Science facts are cited in script.ts."""
    sv = 31861
    one = lambda q, *a: db.execute(q, a).fetchone()[0]
    men = [{"id": r[0], "name": r[1], "brand": r[2], "votes": r[3]} for r in db.execute(
        "select id, name, brand, rating_count from perfumes where gender='men' order by rating_count desc limit 5")]
    notes = [{"name": r[0], "layer": r[1]} for r in db.execute(
        "select n.name, pn.layer from perfume_notes pn join notes n on n.id=pn.note_id where pn.perfume_id=? order by pn.layer, pn.position", (sv,))]
    download(f"https://fimgs.net/mdimg/perfume/o.{sv}.jpg", IMG / "p" / f"{sv}.jpg")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": one("select count(*) from perfumes"),
        "sauvage_votes": one("select rating_count from perfumes where id=?", sv),
        "men_rank": next(i + 1 for i, r in enumerate(men) if r["id"] == sv),
        "men_top": men,
        "notes": notes,
        "ambroxan_perfumes": one("select count(distinct pn.perfume_id) from perfume_notes pn join notes n on n.id=pn.note_id where lower(n.name)='ambroxan'"),
    }


def story_chanel_no5(db: sqlite3.Connection, api: str) -> dict:
    """Chanel No 5 (ICON-01): its place among the most-rated perfumes (the launch years of the 200 most-rated: No 5 is
    the oldest by decades), its versions and their combined ratings, and aldehydes per decade in the catalogue (share
    of that decade's perfumes). Brand facts are cited in script.ts."""
    no5 = 28711
    one = lambda q, *a: db.execute(q, a).fetchone()[0]
    top = [{"id": r[0], "name": r[1], "brand": r[2], "year": r[3], "votes": r[4]} for r in db.execute(
        "select id, name, brand, year, rating_count from perfumes where rating_count is not null order by rating_count desc limit 200")]
    dated = sorted([t for t in top if t["year"]], key=lambda t: t["year"])
    versions = "brand='Chanel' and (name like '%No 5%' or name like '%N°5%')"
    decades = {}
    for d, n in db.execute("select (p.year/10)*10, count(distinct p.id) from perfume_notes pn join notes n on n.id=pn.note_id "
                           "join perfumes p on p.id=pn.perfume_id where lower(n.name) like 'aldehyde%' and p.year between 1900 and 2029 group by 1"):
        tot = one("select count(*) from perfumes where year between ? and ?", d, d + 9)
        decades[str(d)] = {"aldehydes": n, "perfumes": tot, "share": round(n / tot, 4)}
    for pid in [no5, 40069, 609] + [t["id"] for t in top[:24]]:
        download(f"https://fimgs.net/mdimg/perfume/o.{pid}.jpg", IMG / "p" / f"{pid}.jpg")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": one("select count(*) from perfumes"),
        "rank": next(i + 1 for i, t in enumerate(top) if t["id"] == no5),
        "top200_years": [t["year"] for t in top],
        "oldest": dated[:3],
        "gap_years": dated[1]["year"] - dated[0]["year"],
        "versions": one(f"select count(*) from perfumes where {versions}"),
        "versions_votes": one(f"select sum(rating_count) from perfumes where {versions}"),
        "no5_votes": one("select rating_count from perfumes where id=?", no5),
        "aldehydes_by_decade": decades,
        "top24": top[:24],
    }


def story_jeremy_fragrance(db: sqlite3.Connection, api: str) -> dict:
    """Behind the Nose #1, Jeremy Fragrance: his brand Fragrance One in the catalogue (launches, ratings) and the
    'smells like' top 5 of Office for Men (needs a running app, --api). Creator facts are cited in script.ts."""
    line = [{"id": r[0], "name": r[1], "year": r[2], "votes": r[3]} for r in db.execute(
        "select id, name, year, rating_count from perfumes where brand='Fragrance One' order by coalesce(rating_count,0) desc")]
    sim = get_json(api, "/api/perfumes/55166/similar?limit=5&exclude_brand=1")
    # his own line + the bottles of his story: Fierce (the Abercrombie store, Hawaii), his all-time #1 D&G The One EDP,
    # Creed Aventus, Dior Sauvage, Prada L'Homme, Acqua di Gio Profumo (his "All Time Top 50", 2021 / 2017 lists)
    taste = [3508, 31909, 9828, 31861, 39029, 29727]
    for pid in [t["id"] for t in line[:8]] + taste:
        download(f"https://fimgs.net/mdimg/perfume/o.{pid}.jpg", IMG / "p" / f"{pid}.jpg")
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "taste": [{"id": r[0], "name": r[1], "brand": r[2], "year": r[3]} for r in db.execute(
            f"select id, name, brand, year from perfumes where id in ({','.join(map(str, taste))})")],
        "fragrance_one": line,
        "fragrance_one_count": len(line),
        "fragrance_one_votes": sum(t["votes"] or 0 for t in line),
        "office_similar": [{"id": r["id"], "name": r["name"], "brand": r["brand"], "score": round(r["score"], 3)} for r in sim["results"]],
    }


def story_musk(db: sqlite3.Connection, api: str) -> dict:
    """What musk really is (owner brief 2026-12-02): musk's rank among notes by the number of perfumes listing it,
    the musk family's reach, and white musk by decade. History facts are cited in script.ts."""
    one = lambda q, *a: db.execute(q, a).fetchone()[0]
    top = [{"name": r[0], "perfumes": r[1]} for r in db.execute(
        "select n.name, count(distinct pn.perfume_id) c from perfume_notes pn join notes n on n.id=pn.note_id group by n.id order by c desc limit 8")]
    fam = [r[0] for r in db.execute("select id from notes where lower(name) like '%musk%'")]
    white = {str(d): n for d, n in db.execute(
        "select (p.year/10)*10, count(distinct p.id) from perfume_notes pn join notes n on n.id=pn.note_id join perfumes p on p.id=pn.perfume_id "
        "where lower(n.name)='white musk' and p.year between 1960 and 2029 group by 1")}
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": one("select count(*) from perfumes"),
        "top_notes": top,
        "musk_rank": next(i + 1 for i, t in enumerate(top) if t["name"] == "Musk"),
        "musk_family_perfumes": one(f"select count(distinct perfume_id) from perfume_notes where note_id in ({','.join(map(str, fam))})"),
        "white_musk_by_decade": white,
    }



def story_twins(db: sqlite3.Connection, pid: int, base: str, curated: dict | None = None) -> dict:
    """The most-copied series ("N perfumes, all trying to smell like this one bottle", on the Aventus format): one
    original's twins (perfume_dupes: whatever the catalogue lists as a dupe / alternative, at any confidence, good or
    bad, notes alike or not), their houses, countries and years, the original's rank among the most-copied, the
    most-rated twin next to the original (the twist), and the twins of its flankers. Brand facts are in script.ts."""
    one = lambda q, *a: db.execute(q, a).fetchone()[0]
    o = db.execute("select id, name, brand, year, gender, rating_count from perfumes where id=?", (pid,)).fetchone()
    twins = [{"id": r[0], "name": r[1], "brand": r[2], "country": r[3], "year": r[4], "votes": r[5] or 0, "confidence": r[6]} for r in db.execute(
        "select p.id, p.name, p.brand, p.country, p.year, p.rating_count, d.confidence from perfume_dupes d join perfumes p on p.id=d.perfume_id "
        "where d.target_id=? order by coalesce(p.rating_count,0) desc", (pid,))]
    if curated:  # the researched list (scripts/twins_curate.py): community-called twins, in the catalogue or not
        twins = []
        for c in curated["twins"]:
            row = db.execute("select name, brand, country, year, rating_count from perfumes where id=?", (c["id"],)).fetchone() if isinstance(c["id"], int) else None
            twins.append({"id": c["id"], "name": c["name"], "brand": row[1] if row else c["brand"], "country": (row[2] if row and row[2] else c["country"]),
                          "year": (row[3] if row and row[3] else c["year"]), "votes": (row[4] or 0) if row else 0, "confidence": c["verdict"],
                          "house": c.get("house")})  # house: one maker under two labels (FA Paris Niche = French Avenue) counts once
            if not row and c.get("image_url"):
                download(c["image_url"], IMG / "p" / f"{c['id']}.jpg")
        twins.sort(key=lambda t: -t["votes"])
    by_country: dict = {}
    for t in twins:
        if t["country"]:
            by_country[t["country"]] = by_country.get(t["country"], 0) + 1
    years = sorted({t["year"] for t in twins if t["year"]})
    counts = [r[0] for r in db.execute("select count(distinct perfume_id) n from perfume_dupes group by target_id order by n desc")]
    ranking = [{"id": r[0], "name": r[1], "brand": r[2], "twins": r[3]} for r in db.execute(
        "select d.target_id, p.name, p.brand, count(distinct d.perfume_id) n from perfume_dupes d join perfumes p on p.id=d.target_id "
        "group by d.target_id order by n desc limit 12")]
    flankers = [{"id": r[0], "name": r[1], "year": r[2], "twins": r[3]} for r in db.execute(
        "select p.id, p.name, p.year, (select count(distinct perfume_id) from perfume_dupes where target_id=p.id) n from perfumes p "
        "where p.brand=? and p.name like ? and p.id<>? order by n desc limit 6", (o[2], base + "%", pid)) if r[3]]
    for q in [pid] + [t["id"] for t in twins if isinstance(t["id"], int)] + [r["id"] for r in ranking[:6]]:
        download(f"https://fimgs.net/mdimg/perfume/o.{q}.jpg", IMG / "p" / f"{q}.jpg")
    top = twins[0] if twins else None
    return {
        "generated": time.strftime("%Y-%m-%d"),
        "catalog_count": one("select count(*) from perfumes"),
        "original": {"id": o[0], "name": o[1], "brand": o[2], "year": o[3], "gender": o[4], "votes": o[5]},
        "gender_rank": one("select count(*)+1 from perfumes where gender=? and rating_count>?", o[4], o[5]),
        "twins": len(twins),
        "twin_houses": len({t.get("house") or t["brand"] for t in twins}),
        "twin_countries": len(by_country),
        "by_country": dict(sorted(by_country.items(), key=lambda kv: -kv[1])),
        "first_twin_year": years[0] if years else None,
        "per_year": {y: sum(1 for t in twins if t["year"] == y) for y in years},
        "copied_rank": sum(1 for c in counts if c > len(twins)) + 1,
        "more_copied": sum(1 for c in counts if c > len(twins)),
        "ranking": ranking,
        "top_twin": top,
        "top_twin_beats_original": bool(top and top["votes"] > (o[5] or 0)),
        "flankers": flankers,
        "twin_list": twins,
        "curated": bool(curated),
        "top3": (curated or {}).get("top3", []),
    }


def story_aromatix(db: sqlite3.Connection, api: str) -> dict:
    """Which Aromatix should you get? (owner brief 2026-12-05): the ten Aromatix x French Avenue bottles in the catalogue,
    release order, ratings (the highest-rated is the video's surprise) and perfumer credits. Notes and occasions are cited
    in script.ts (shoparomatix.com, Neeb's own videos)."""
    rows = [{"id": r[0], "name": r[1], "year": r[2], "rating": round(r[3] or 0, 2), "votes": r[4] or 0, "perfumers": r[5]} for r in db.execute(
        "select id, name, year, rating, rating_count, perfumers from perfumes where brand='Aromatix X French Avenue' order by year, id")]
    for t in rows:
        download(f"https://fimgs.net/mdimg/perfume/o.{t['id']}.jpg", IMG / "p" / f"{t['id']}.jpg")
    return {"generated": time.strftime("%Y-%m-%d"), "line": rows, "count": len(rows),
            "top_rated": max(rows, key=lambda t: t["rating"])["name"] if rows else None}


def curated_twins(story: str) -> dict | None:
    """src/stories/<story>/twins.json, written by scripts/twins_curate.py from the episode's research (if any)."""
    f = ROOT / "src" / "stories" / story / "twins.json"
    return json.loads(f.read_text()) if f.exists() else None


TWIN_EPISODES = {"twins-sauvage": (31861, "Sauvage"), "twins-angels-share": (62615, "Angels"), "twins-ultra-male": (30947, "Ultra Male"),
                 "twins-althair": (84109, "Alth"), "twins-good-girl": (39681, "Good Girl"),
                 "twins-invictus": (18471, "Invictus"), "twins-bleu-de-chanel": (9099, "Bleu de Chanel"), "twins-le-male-elixir": (81642, "Le Male Elixir"),
                 "twins-layton": (39314, "Layton"), "twins-tygar": (41222, "Tygar"),
                 "twins-ysl-y": (50757, "Y "),
                 "twins-swy-intensely": (52802, "Emporio Armani Stronger With You"), "twins-imagination": (67370, "Imagination"),
                 "twins-adg-profumo": (29727, "Acqua di Gio Profumo"), "twins-myslf": (84094, "MYSLF"), "twins-erba-pura": (55157, "Erba"),
                 "twins-one-million": (3747, "1 Million"), "twins-tobacco-vanille": (1825, "Tobacco"), "twins-dior-homme-intense": (13016, "Dior Homme"),
                 "twins-sedley": (56273, "Sedley"), "twins-victory-elixir": (78575, "Invictus Victory Elixir"),
                 "twins-allure-sport": (607, "Allure Homme Sport"), "twins-ombre-nomade": (49755, "Ombre Nomade"),
                 "twins-absolu-aventus": (84112, "Absolu Aventus"), "twins-lv-lovers": (93785, "LV Lovers"),
                 "twins-pacific-chill": (81423, "Pacific Chill"), "twins-afternoon-swim": (53947, "Afternoon Swim"),
                 "twins-attrape-reves": (51016, "Attrape-Rêves"), "twins-limmensite": (49751, "L'Immensité"), "twins-symphony": (68357, "Symphony"), "twins-city-of-stars": (73344, "City of Stars"), "twins-meteore": (62251, "Météore"), "twins-stellar-times": (68356, "Stellar Times"), "twins-moon-tale": (115408, "Moon Tale"), "twins-rain-tea": (115406, "Rain Tea"), "twins-spell-on-you": (68960, "Spell On You"), "twins-elves": (104087, "eLVes"), "twins-rose-des-vents": (40495, "Rose des Vents"), "twins-on-the-beach": (66060, "On The Beach"), "twins-california-dream": (60388, "California Dream"), "twins-les-sables-roses": (55040, "Les Sables Roses"),
                 "twins-guidance": (78656, "Guidance"), "twins-outlands": (97924, "Outlands"), "twins-reflection-man": (920, "Reflection Man"), "twins-interlude-man": (15294, "Interlude Man"), "twins-decision": (103892, "Decision"), "twins-mojave-ghost": (27040, "Mojave Ghost"), "twins-bal-dafrique": (6458, "Bal d'Afrique"), "twins-jubilation-xxv": (2366, "Jubilation XXV"), "twins-bois-imperial": (64338, "Bois Impérial"), "twins-halfeti": (31396, "Halfeti"), "twins-naxos": (30529, "Naxos"), "twins-blonde-amber": (73595, "Blonde Amber"), "twins-virgin-island-water": (111515, "Virgin Island Water"), "twins-babycat": (73149, "Babycat"), "twins-blanche-absolu": (103743, "Blanche Absolu"), "twins-arabians-tonka": (57384, "Arabians Tonka"), "twins-oud-maracuja": (83842, "Oud Maracuj"), "twins-drunk-lovers": (81882, "Drunk Lovers"), "twins-angels-share-on-the-rocks": (113083, "On The Rocks"), "twins-vibrato": (75930, "Vibrato"), "twins-hacivat": (44174, "Hacivat"), "twins-le-male-le-parfum": (61856, "Le Male Le Parfum"), "twins-haltane": (70776, "Haltane"), "twins-interlude-black-iris": (60929, "Black Iris"), "twins-the-most-wanted": (66826, "Most Wanted"), "twins-superleggera": (95753, "Superleggera"), "twins-mojave-ghost-absolu": (97879, "Mojave Ghost Absolu"), "twins-myslf-labsolu": (107428, "Absolu")}

STORIES = {"middle-east": story_middle_east, "dupe-myth": story_dupe_myth, "three-notes": story_three_notes, "bujairami": story_bujairami, "sugar-era": story_sugar_era, "velixir": story_velixir, "baccarat-rouge": story_baccarat_rouge, "most-copied": story_most_copied, "nose-blind": story_nose_blind, "chanel-no5": story_chanel_no5, "jeremy-fragrance": story_jeremy_fragrance, "musk": story_musk, "aromatix": story_aromatix,
           **{k: (lambda db, api, _p=v[0], _b=v[1], _k=k: story_twins(db, _p, _b, curated_twins(_k))) for k, v in TWIN_EPISODES.items()}}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--story", required=True, choices=sorted(STORIES))
    ap.add_argument("--db", required=True, help="catalog SQLite (gunzip data/deploy/catalog.db.gz)")
    ap.add_argument("--api", default="http://localhost:8765", help="a running Scent Atlas server")
    a = ap.parse_args()
    db = sqlite3.connect(f"file:{a.db}?mode=ro", uri=True)
    data = STORIES[a.story](db, a.api.rstrip("/"))
    DATA.mkdir(parents=True, exist_ok=True)
    out = DATA / f"{a.story}.json"
    out.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
