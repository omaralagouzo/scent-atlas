"""New-release discovery: candidates found by research runs, reviewed by the owner, published into the catalogue.

Life of a candidate
  research (an engine run, or an imported JSON file) -> ingest(): cleaned, merged with an earlier find of the same
  perfume (key = brand | name | concentration), checked against the catalogue for duplicates, scored, image fetched
  -> state: incomplete | complete | duplicate -> owner: approve / reject / edit / "not a duplicate"
  -> approved -> publish -> published (merged into the catalogue the next time the app starts; see merged_catalog()).

Completeness: a candidate is complete when it has brand, name, a release year, at least MIN_NOTES notes, a fetched
image and a gender. Confidence is per field (0-1, as reported by the research, never raised by merging alone) plus an
overall weighted score.

Published perfumes get ids from ID_BASE upwards, so they never collide with catalogue ids.
"""
from __future__ import annotations

import io
import ipaddress
import json
import re
import shutil
import socket
import sqlite3
import threading
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

import sqlalchemy as sa

import avatar
import discovery_twins
from userdb import discovery_images, discovery_items, discovery_runs

ID_BASE = 10_000_000
MIN_NOTES = 3
LAYERS = ("top", "middle", "base", "general")
REQUIRED = ("brand", "name", "release_date", "notes", "image", "gender")
RECOMMENDED = ("perfumers", "concentration")
CONF_FIELDS = ("identity", "release_date", "notes", "perfumers", "image", "gender", "concentration")
WEIGHTS = {"identity": 0.3, "notes": 0.25, "release_date": 0.15, "image": 0.1, "perfumers": 0.1, "gender": 0.05,
           "concentration": 0.05}
STATES = ("incomplete", "complete", "duplicate", "approved", "published", "rejected")
SOURCE_KINDS = ("official", "retailer", "news", "aggregator", "social")
IMAGE_MAX_BYTES = 6_000_000

# The backlog: what research keeps looking for, per field, on candidates in the queue and on published perfumes.
GAP_FIELDS = ("notes", "image", "perfumers", "release_date", "gender")
GAP_RETRY_DAYS = (3, 10, 30)    # wait after the 1st, 2nd, 3rd and later searches that found nothing
GAP_AUTO_STOP = 3               # stop after this many empty searches (not notes: only the owner stops those)
NEVER_AUTO_STOP = ("notes",)
LIVE_FILL_MIN_CONF = 0.6        # a value found for an empty field of a live perfume goes live from this confidence
AUTO_STOPPED, OWNER_STOPPED = "auto", "owner"


# ---------------------------------------------------------------------------- cleaning
def norm(s: str | None) -> str:
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


CONC_WORDS = {
    "extrait de parfum": "Extrait de Parfum", "extrait": "Extrait de Parfum", "parfum": "Parfum", "pure parfum": "Parfum",
    "eau de parfum": "EDP", "edp": "EDP", "eau de toilette": "EDT", "edt": "EDT", "eau de cologne": "EDC", "edc": "EDC",
    "cologne": "Cologne", "perfume oil": "Perfume Oil", "oil": "Perfume Oil", "elixir": "Elixir", "body mist": "Body Mist",
    "hair mist": "Hair Mist", "eau fraiche": "Eau Fraiche", "intense": "Intense",
}


def clean_conc(c: str | None) -> str | None:
    if not c:
        return None
    k = norm(c)
    return CONC_WORDS.get(k, " ".join(w.capitalize() for w in str(c).split())[:40] or None)


def clean_str(s, n: int) -> str | None:
    s = " ".join(str(s or "").split())
    return s[:n] or None


def clean_date(d) -> str | None:
    m = re.match(r"^\s*(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?", str(d or ""))
    if not m:
        return None
    y = int(m.group(1))
    if not 1900 <= y <= 2100:
        return None
    out = f"{y}"
    if m.group(2) and 1 <= int(m.group(2)) <= 12:
        out += f"-{int(m.group(2)):02d}"
        if m.group(3) and 1 <= int(m.group(3)) <= 31:
            out += f"-{int(m.group(3)):02d}"
    return out


def clean_notes(notes) -> dict[str, list[str]]:
    out = {k: [] for k in LAYERS}
    if isinstance(notes, list):
        notes = {"general": notes}
    if not isinstance(notes, dict):
        return out
    seen = set()
    for layer in LAYERS:
        for n in notes.get(layer) or notes.get({"middle": "heart"}.get(layer, layer)) or []:
            name = clean_str(n, 60)
            if name and norm(name) not in seen and len(out[layer]) < 25:
                seen.add(norm(name))
                out[layer].append(name[0].upper() + name[1:])
    return out


def n_notes(notes: dict) -> int:
    return sum(len(notes.get(k) or []) for k in LAYERS)


def clean_url(u) -> str | None:
    u = str(u or "").strip()
    return u[:1000] if re.match(r"^https?://[^\s]+$", u) else None


def clean_sources(src) -> list[dict]:
    out, seen = [], set()
    for s in src or []:
        if not isinstance(s, dict):
            continue
        url = clean_url(s.get("url"))
        if not url or url in seen:
            continue
        seen.add(url)
        kind = s.get("kind") if s.get("kind") in SOURCE_KINDS else "news"
        supports = [x for x in (s.get("supports") or []) if x in CONF_FIELDS]
        out.append({"url": url, "title": clean_str(s.get("title"), 200), "kind": kind, "supports": supports})
    return out[:30]


def clean_conf(c) -> dict[str, float]:
    out = {}
    for k in CONF_FIELDS:
        try:
            v = float((c or {}).get(k))
        except (TypeError, ValueError):
            continue
        out[k] = max(0.0, min(1.0, round(v, 2)))
    return out


def clean_item(raw: dict) -> dict | None:
    """A research result -> a clean candidate dict (or None when brand / name are missing)."""
    brand, name = clean_str(raw.get("brand"), 120), clean_str(raw.get("name"), 160)
    if not brand or not name:
        return None
    gender = str(raw.get("gender") or "").strip().lower()
    gender = {"female": "women", "woman": "women", "feminine": "women", "male": "men", "man": "men",
              "masculine": "men", "shared": "unisex"}.get(gender, gender)
    perfumers = []
    for p in raw.get("perfumers") or []:
        p = clean_str(p, 80)
        if p and p not in perfumers:
            perfumers.append(p)
    status = str(raw.get("status") or raw.get("release_status") or "").lower()
    return {
        "brand": brand, "name": name, "concentration": clean_conc(raw.get("concentration")),
        "gender": gender if gender in ("women", "men", "unisex") else None,
        "release_date": clean_date(raw.get("release_date")),
        "release_status": status if status in ("released", "announced") else None,
        "perfumers": perfumers[:8], "notes": clean_notes(raw.get("notes")),
        "family": clean_str(raw.get("family"), 80), "description": clean_str(raw.get("description"), 600),
        "image_url": clean_url(raw.get("image_url")), "official_url": clean_url(raw.get("official_url")),
        "sources": clean_sources(raw.get("sources")), "confidence": clean_conf(raw.get("confidence")),
        "comment": clean_str(raw.get("comment"), 500),
    }


def brand_key(brand: str | None) -> str:
    """"D.S. & Durga" and "DS&Durga" -> "dsanddurga"."""
    return norm(brand).replace(" ", "")


def name_key(name: str | None) -> str:
    """Word order doesn't matter: "305 Bois Darshan" and "Bois Darshan 305" -> "305 bois darshan"."""
    return " ".join(sorted(norm(name).split()))


def item_key(brand: str, name: str, conc: str | None) -> str:
    return f"{brand_key(brand)}|{name_key(name)}|{norm(conc or '')}"[:300]


BRAND_TAIL = re.compile(r"\b(perfumes?|parfums?|fragrances?|parfumerie|australia|paris|london|milano|dubai)\b")
BRAND_ALIASES = {   # research spelling -> the catalogue's (brand_key form)
    "maisonmargiela": "maisonmartinmargiela", "margiela": "maisonmartinmargiela", "rojaparfums": "rojadove",
    "roja": "rojadove", "pacorabanne": "rabanne", "annickgoutal": "goutal",
}


def _stem(brand: str | None) -> str:
    return BRAND_TAIL.sub(" ", norm(brand)).replace(" ", "")


def _brand_index(cat) -> tuple[dict, dict]:
    idx = getattr(cat, "_discovery_brands", None)
    if idx is None:
        exact, stem, clash = {}, {}, set()
        for b in getattr(cat, "brand_list", []) or []:
            if not brand_key(b):          # non-Latin names normalise to "" and must not match everything
                continue
            exact.setdefault(brand_key(b), b)
            k = _stem(b)
            if k in stem and stem[k] != b:
                clash.add(k)
            stem.setdefault(k, b)
        idx = cat._discovery_brands = (exact, {k: v for k, v in stem.items() if k and k not in clash})
    return idx


def canonical_brand(cat, brand: str) -> str:
    """The catalogue's spelling of a house ("Lattafa" -> "Lattafa Perfumes"), so a published perfume joins its brand."""
    exact, stem = _brand_index(cat)
    k = brand_key(brand)
    return exact.get(k) or exact.get(BRAND_ALIASES.get(k, "")) or stem.get(_stem(brand)) or brand


def same_brand(a: str | None, b: str | None) -> bool:
    ca, cb = brand_key(a), brand_key(b)
    if not ca or not cb:          # brands that normalise to "" (non-Latin script) match nothing
        return False
    return ca == cb or (min(len(ca), len(cb)) >= 4 and (ca in cb or cb in ca))


# ---------------------------------------------------------------------------- scoring
def score(row: dict, has_image: bool) -> tuple[list[str], float]:
    """(missing required fields, overall confidence 0-1)."""
    notes = row["notes"] if isinstance(row["notes"], dict) else json.loads(row["notes"] or "{}")
    missing = []
    if not row.get("release_date"):
        missing.append("release_date")
    if n_notes(notes) < MIN_NOTES:
        missing.append("notes")
    if not has_image:
        missing.append("image")
    if not row.get("gender"):
        missing.append("gender")
    conf = row["confidence"] if isinstance(row["confidence"], dict) else json.loads(row["confidence"] or "{}")
    present = {"identity": True, "notes": n_notes(notes) > 0, "release_date": bool(row.get("release_date")),
               "image": has_image, "perfumers": bool(json.loads(row["perfumers"]) if isinstance(row["perfumers"], str) else row["perfumers"]),
               "gender": bool(row.get("gender")), "concentration": bool(row.get("concentration"))}
    tot = sum(WEIGHTS.values())
    overall = sum(WEIGHTS[k] * (conf.get(k, 0.5 if k == "identity" else 0.0) if present[k] else 0.0) for k in WEIGHTS) / tot
    if conf.get("identity", 0.5) < 0.5:
        overall *= 0.6
    return missing, round(overall, 3)


# ---------------------------------------------------------------------------- catalogue duplicates
CONC_STRIP = re.compile(r"\b(eau de parfum|eau de toilette|eau de cologne|extrait de parfum|parfum|edp|edt|edc|extrait|intense)\b")


def catalogue_match(cat, brand: str, name: str, conc: str | None = None) -> int | None:
    """Catalogue perfume id this candidate seems to repeat (same brand, same name; concentration-aware)."""
    return catalogue_match_kind(cat, brand, name, conc)[0]


def catalogue_match_kind(cat, brand: str, name: str, conc: str | None = None) -> tuple[int | None, bool]:
    """(catalogue id it seems to repeat, exact). Exact = the very same brand and the very same name (word order and
    punctuation aside): the catalogue already has it. Not exact = a likely repeat worth a look (brand spelled a bit
    differently, or the same name once concentration words are set aside)."""
    nn = name_key(name)
    try:
        hits = cat.find_perfumes(f"{name}", 40, budget=0.05)
    except Exception:
        return None, False
    nc = norm(conc or "")
    loose = None
    for h in hits:
        hn = name_key(h.get("name"))
        if not hn or not same_brand(brand, h.get("brand")):
            continue
        if hn == nn or hn == name_key(display_name(name, conc)):
            if brand_key(brand) == brand_key(h.get("brand")):
                return int(h["id"]), True
            loose = loose or int(h["id"])
            continue
        # "Sauvage Elixir" vs "Sauvage" + conc "Elixir": compare with concentration words removed on both sides
        if (sorted(CONC_STRIP.sub("", hn).split()) == sorted(CONC_STRIP.sub("", nn).split())
                and (not nc or nc in norm(h.get("name")) or nc in norm(name))):
            loose = loose or int(h["id"])
    return loose, False


# ---------------------------------------------------------------------------- store helpers
def _row(c, iid: int) -> dict | None:
    r = c.execute(sa.select(discovery_items).where(discovery_items.c.id == iid)).mappings().first()
    return dict(r) if r else None


def _has_image(c, iid: int) -> bool:
    return c.execute(sa.select(discovery_images.c.item_id).where(discovery_images.c.item_id == iid)).first() is not None


def recompute(store, iid: int):
    """Refresh missing / overall / state after any change (sticky states are kept)."""
    with store.eng.begin() as c:
        r = _row(c, iid)
        if not r:
            return
        missing, overall = score(r, _has_image(c, iid))
        state = r["state"]
        if state in ("incomplete", "complete"):
            state = "complete" if not missing else "incomplete"
        vals = dict(missing=json.dumps(missing), overall=overall, state=state)
        if state != "published":    # a published row's updated_at is the published list's version: only real changes
            vals["updated_at"] = int(time.time())
        c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(**vals))


def _merge_list(a: list, b: list) -> list:
    out = list(a)
    for x in b:
        if norm(x) not in {norm(y) for y in out}:
            out.append(x)
    return out


# ---------------------------------------------------------------------------- the backlog (gaps)
def _jl(s, default):
    if isinstance(s, (dict, list)):
        return s
    try:
        return json.loads(s) if s else default
    except ValueError:
        return default


def gaps_of(row: dict, has_image: bool) -> list[str]:
    """The backlog fields this perfume still lacks."""
    out = []
    if n_notes(_jl(row.get("notes"), {})) < MIN_NOTES:
        out.append("notes")
    if not has_image:
        out.append("image")
    if not _jl(row.get("perfumers"), []):
        out.append("perfumers")
    if not row.get("release_date"):
        out.append("release_date")
    if not row.get("gender"):
        out.append("gender")
    return out


def gap_info(row: dict, has_image: bool) -> dict:
    """{field: {attempts, last_at, next_at, stopped}} for every field still missing (fresh fields have attempts 0)."""
    g = _jl(row.get("gaps"), {})
    return {f: {"attempts": 0, "last_at": None, "next_at": None, "stopped": None, **(g.get(f) or {})}
            for f in gaps_of(row, has_image)}


def due_gaps(row: dict, has_image: bool, now: float | None = None) -> list[str]:
    """Missing fields research should look for now: not stopped, and their wait after the last search is over."""
    now = time.time() if now is None else now
    return [f for f, g in gap_info(row, has_image).items()
            if not g["stopped"] and (not g["next_at"] or g["next_at"] <= now)]


def note_search(store, iid: int, fields: list[str], now: int | None = None):
    """Record that research looked for `fields` of this perfume: fields still missing wait longer before the next
    search (GAP_RETRY_DAYS) and stop after GAP_AUTO_STOP empty searches (never for notes); found ones leave the
    backlog."""
    now = int(time.time()) if now is None else now
    with store.eng.begin() as c:
        r = _row(c, iid)
        if not r:
            return
        still = set(gaps_of(r, _has_image(c, iid)))
        g = {f: v for f, v in _jl(r["gaps"], {}).items() if f in still}
        for f in fields:
            if f not in still:
                continue
            e = dict(g.get(f) or {})
            e["attempts"] = int(e.get("attempts") or 0) + 1
            e["last_at"] = now
            e["next_at"] = now + GAP_RETRY_DAYS[min(e["attempts"], len(GAP_RETRY_DAYS)) - 1] * 86400
            if e["attempts"] >= GAP_AUTO_STOP and f not in NEVER_AUTO_STOP and not e.get("stopped"):
                e["stopped"] = AUTO_STOPPED
            g[f] = e
        c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(gaps=json.dumps(g)))


def set_gap_stopped(store, ids: list[int], field: str, stop: bool) -> int:
    """The owner stops (or resumes) the search for one field of these perfumes. Resuming searches again at the next run."""
    if field not in GAP_FIELDS:
        raise ValueError("unknown field")
    n = 0
    with store.eng.begin() as c:
        for iid in ids:
            r = _row(c, iid)
            if not r:
                continue
            g = _jl(r["gaps"], {})
            e = dict(g.get(field) or {})
            if stop:
                e["stopped"] = OWNER_STOPPED
            else:
                e.update(stopped=None, next_at=None, attempts=0)
            g[field] = e
            c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(gaps=json.dumps(g)))
            n += 1
    return n


# ---------------------------------------------------------------------------- merging into a published perfume
def _merge_notes(old: dict, new: dict) -> dict:
    """old's notes kept as they are, new ones added layer by layer (nothing the owner approved is removed)."""
    out = {k: list(old.get(k) or []) for k in LAYERS}
    seen = {norm(n) for k in LAYERS for n in out[k]}
    for k in LAYERS:
        for n in new.get(k) or []:
            if norm(n) not in seen and len(out[k]) < 25:
                seen.add(norm(n))
                out[k].append(n)
    return out


def _supporting(sources: list[dict], conf_field: str) -> list[str]:
    return [s["url"] for s in sources if conf_field in (s.get("supports") or [])][:5]


def _merge_live(cur: dict, it: dict, run_id, now: int) -> tuple[dict, bool]:
    """A new finding about a perfume that is already on the site. Empty fields are filled at once when the finding is
    confident enough (LIVE_FILL_MIN_CONF): research filling a blank is what the backlog is for. Anything that would
    change a value already there (or a fill that is not confident enough) waits in `pending` for the owner.
    Returns (column updates, whether the site's catalogue data changed)."""
    conf_old, conf_new = _jl(cur["confidence"], {}), it["confidence"]
    pending = _jl(cur["pending"], {})
    upd: dict = {}
    live = False

    def propose(field, value, conf_field):
        pending[field] = {"value": value, "confidence": conf_new.get(conf_field, 0), "run_id": run_id,
                          "found_at": now, "sources": _supporting(it["sources"], conf_field)}

    def fill(field, value, conf_field, column=None):
        nonlocal live
        upd[column or field] = value if not isinstance(value, (list, dict)) else json.dumps(value)
        conf_old[conf_field] = max(conf_old.get(conf_field, 0), conf_new.get(conf_field, 0))
        pending.pop(field, None)
        live = True

    for field in ("release_date", "gender"):
        v = it[field]
        if not v or v == cur[field]:
            continue
        if not cur[field] and conf_new.get(field, 0) >= LIVE_FILL_MIN_CONF:
            fill(field, v, field)
        else:
            propose(field, v, field)
    notes_old, notes_new = _jl(cur["notes"], {}), it["notes"]
    if n_notes(notes_new):
        merged = _merge_notes(notes_old, notes_new)
        if n_notes(notes_old) < MIN_NOTES and conf_new.get("notes", 0) >= LIVE_FILL_MIN_CONF:
            if n_notes(merged) > n_notes(notes_old):
                fill("notes", merged, "notes")
        elif n_notes(merged) > n_notes(notes_old) or n_notes(notes_old) < MIN_NOTES:
            propose("notes", notes_new, "notes")
    perf_old = _jl(cur["perfumers"], [])
    if it["perfumers"]:
        merged_p = _merge_list(perf_old, it["perfumers"])
        if not perf_old and conf_new.get("perfumers", 0) >= LIVE_FILL_MIN_CONF:
            fill("perfumers", merged_p, "perfumers")
        elif len(merged_p) > len(perf_old):
            propose("perfumers", it["perfumers"], "perfumers")
    if it["image_url"] and it["image_url"] != cur["image_url"]:
        # the image itself is only fetched (and checked) afterwards; an image already shown is never swapped here
        if not cur["image_url"] or cur.get("_no_image"):
            upd["image_url"] = it["image_url"]
            conf_old["image"] = max(conf_old.get("image", 0), conf_new.get("image", 0))
        else:
            propose("image_url", it["image_url"], "image")
    for f in ("family", "description", "official_url", "release_status"):
        if it[f] and not cur[f]:
            upd[f] = it[f]
    srcs = _jl(cur["sources"], [])
    urls = {s["url"] for s in srcs}
    upd["sources"] = json.dumps((srcs + [s for s in it["sources"] if s["url"] not in urls])[:30])
    upd["confidence"] = json.dumps(conf_old)
    upd["pending"] = json.dumps(pending) if pending else None
    upd.update(last_run_id=run_id, attempts=(cur["attempts"] or 0) + 1)
    if live:
        upd["updated_at"] = now     # the published list's version changes (dev follows it)
    return upd, live


def apply_pending(store, iid: int, field: str, accept: bool) -> tuple[bool, bool]:
    """The owner accepts or dismisses one waiting change. Returns (found, the site's catalogue data changed).
    An accepted value counts as verified (confidence 1). An accepted image URL is fetched by the caller."""
    with store.eng.begin() as c:
        r = _row(c, iid)
        pending = _jl(r["pending"], {}) if r else {}
        if field not in pending:
            return False, False
        p = pending.pop(field)
        vals: dict = {"pending": json.dumps(pending) if pending else None}
        live = False
        if accept:
            conf = _jl(r["confidence"], {})
            v = p["value"]
            if field == "notes":
                vals["notes"] = json.dumps(_merge_notes(_jl(r["notes"], {}), v) if n_notes(_jl(r["notes"], {})) else v)
                conf["notes"] = 1.0
            elif field == "perfumers":
                vals["perfumers"] = json.dumps(_merge_list(_jl(r["perfumers"], []), v))
                conf["perfumers"] = 1.0
            elif field in ("release_date", "gender"):
                vals[field] = v
                conf[field] = 1.0
            elif field == "image_url":
                vals["image_url"] = v
            vals["confidence"] = json.dumps(conf)
            live = field != "image_url"
            if live:
                vals["updated_at"] = int(time.time())
        c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(**vals))
    recompute(store, iid)
    return True, live


def ingest(store, cat, raws: list[dict], run_id: int | None = None, origin: str = "engine") -> dict:
    """Add or merge research results. Returns {new, updated, skipped, ids, live_changed, rejected}.
    live_changed: published perfumes whose catalogue data changed (they need a deploy to show it)."""
    now = int(time.time())
    stats = {"new": 0, "updated": 0, "skipped": 0, "ids": [], "live_changed": [], "rejected": 0}
    for raw in raws:
        it = clean_item(raw) if isinstance(raw, dict) else None
        if not it:
            stats["skipped"] += 1
            continue
        it["brand"] = canonical_brand(cat, it["brand"])
        key = item_key(it["brand"], it["name"], it["concentration"])
        target = raw.get("item_id")
        with store.eng.begin() as c:
            cur = None
            if isinstance(target, int) and not isinstance(target, bool):   # completing a known candidate
                cur = c.execute(sa.select(discovery_items).where(discovery_items.c.id == target)).mappings().first()
            if cur is None:
                cur = c.execute(sa.select(discovery_items).where(discovery_items.c.key == key)).mappings().first()
            if cur is None:   # the same perfume reported once with and once without a concentration
                base = key.rsplit("|", 1)[0] + "|"
                for r in c.execute(sa.select(discovery_items).where(discovery_items.c.key.like(base + "%"))).mappings():
                    if not it["concentration"] or not r["concentration"]:
                        cur = r
                        break
            if cur is None:
                dup, exact = catalogue_match_kind(cat, it["brand"], it["name"], it["concentration"])
                vals = {k: it[k] for k in ("brand", "name", "concentration", "gender", "release_date", "release_status",
                                           "family", "description", "image_url", "official_url", "comment")}
                # the very same brand and name is already in the catalogue: set aside at once (Restore brings it back)
                state = "rejected" if exact else ("duplicate" if dup else "incomplete")
                vals.update(key=key, perfumers=json.dumps(it["perfumers"]), notes=json.dumps(it["notes"]),
                            sources=json.dumps(it["sources"]), confidence=json.dumps(it["confidence"]), overall=0.0,
                            missing="[]", state=state, duplicate_of=dup, origin=origin[:60],
                            review_note="Already in the catalogue (set aside automatically)" if exact else None,
                            first_run_id=run_id, last_run_id=run_id, attempts=1, created_at=now, updated_at=now)
                iid = int(c.execute(discovery_items.insert().values(**vals)).inserted_primary_key[0])
                stats["new"] += 1
                stats["rejected"] += int(exact)
            else:
                cur = dict(cur)
                iid = cur["id"]
                if cur["state"] == "rejected":
                    stats["skipped"] += 1
                    continue
                if cur["state"] == "published":
                    cur["_no_image"] = not _has_image(c, iid)
                    upd, live = _merge_live(cur, it, run_id, now)
                    c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(**upd))
                    stats["updated"] += 1
                    if live:
                        stats["live_changed"].append(iid)
                else:
                    _merge_queued(c, cur, it, key, run_id, now)
                    stats["updated"] += 1
        stats["ids"].append(iid)
        recompute(store, iid)
    return stats


def _merge_queued(c, cur: dict, it: dict, key: str, run_id, now: int):
    """A new finding about a candidate still in review: fields are filled or replaced by more confident findings."""
    conf_old, conf_new = json.loads(cur["confidence"] or "{}"), it["confidence"]
    notes_old = json.loads(cur["notes"] or "{}")
    upd: dict = {}
    # a field is replaced when it was empty, or the new finding is more confident about it
    def better(field):
        return conf_new.get(field, 0) > conf_old.get(field, 0)
    for f, conf_f in (("release_date", "release_date"), ("gender", "gender"), ("concentration", "concentration")):
        if it[f] and (not cur[f] or better(conf_f)):
            upd[f] = it[f]
    if upd.get("concentration") and not cur["concentration"] and key != cur["key"] and not c.execute(
            sa.select(discovery_items.c.id).where(discovery_items.c.key == key)).first():
        upd["key"] = key
    if n_notes(it["notes"]) and (n_notes(notes_old) < MIN_NOTES or better("notes")):
        upd["notes"] = json.dumps(it["notes"])
    if it["perfumers"]:
        upd["perfumers"] = json.dumps(_merge_list(json.loads(cur["perfumers"] or "[]"), it["perfumers"]))
    for f in ("family", "description", "official_url", "release_status", "comment"):
        if it[f] and not cur[f]:
            upd[f] = it[f]
    if it["image_url"] and (not cur["image_url"] or better("image")):
        upd["image_url"] = it["image_url"]
    srcs = json.loads(cur["sources"] or "[]")
    urls = {s["url"] for s in srcs}
    upd["sources"] = json.dumps((srcs + [s for s in it["sources"] if s["url"] not in urls])[:30])
    upd["confidence"] = json.dumps({k: max(conf_old.get(k, 0), conf_new.get(k, 0))
                                    for k in set(conf_old) | set(conf_new)})
    upd.update(last_run_id=run_id, attempts=(cur["attempts"] or 0) + 1, updated_at=now)
    c.execute(discovery_items.update().where(discovery_items.c.id == cur["id"]).values(**upd))


# ---------------------------------------------------------------------------- images
def _public_host(host: str) -> bool:
    """Refuse URLs that resolve to private / loopback / link-local addresses (the URLs come from research output)."""
    try:
        infos = socket.getaddrinfo(host, None)
    except OSError:
        return False
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast or ip.is_unspecified:
            return False
    return True


class _NoRedirectToPrivate(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        host = urllib.parse.urlsplit(newurl).hostname or ""
        if not newurl.startswith(("http://", "https://")) or not _public_host(host):
            raise urllib.error.URLError("redirect to a disallowed address")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


WP_CDN = re.compile(r"^https?://i[0-3]\.wp\.com/([^?#]+)")


def sized_url(url: str, width: int = 1200) -> str:
    """Ask image CDNs that resize on request (Shopify: cdn.shopify.com and shops' /cdn/shop/ paths) for a small copy:
    their originals can be 5000 px images that would take hundreds of MB to decode."""
    parts = urllib.parse.urlsplit(url)
    if parts.hostname == "cdn.shopify.com" or parts.path.startswith("/cdn/shop/"):
        q = [(k, v) for k, v in urllib.parse.parse_qsl(parts.query, keep_blank_values=True) if k not in ("width", "height")]
        return urllib.parse.urlunsplit(parts._replace(query=urllib.parse.urlencode(q + [("width", str(width))])))
    return url


def download_image(url: str) -> bytes:
    """The image at url; for a WordPress CDN copy (i0.wp.com/<site>/...) the original file on the site itself."""
    url = sized_url(url)
    m = WP_CDN.match(url)
    if m:
        try:
            return _download(f"https://{m.group(1)}")
        except Exception:   # noqa: BLE001
            pass
    return _download(url)


def _download(url: str) -> bytes:
    parts = urllib.parse.urlsplit(url)
    if parts.scheme not in ("http", "https") or not parts.hostname or not _public_host(parts.hostname):
        raise ValueError("image URL not allowed")
    opener = urllib.request.build_opener(_NoRedirectToPrivate)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; ScentAtlasBot/1.0; +https://scentatlas.app)",
                                               "Accept": "image/jpeg,image/png;q=0.9,image/webp;q=0.8,image/*;q=0.5"})
    with opener.open(req, timeout=15) as r:   # noqa: S310 (scheme and host checked above)
        ctype = (r.headers.get("Content-Type") or "").lower()
        if ctype and not ctype.startswith("image/"):
            raise ValueError(f"not an image ({ctype})")
        data = r.read(IMAGE_MAX_BYTES + 1)
    if len(data) > IMAGE_MAX_BYTES:
        raise ValueError("image too large")
    return data


IMAGE_SIDE = 800
IMAGE_MAX_PIXELS = 40_000_000      # JPEG: decoded at reduced size (draft), so large ones are cheap
IMAGE_MAX_PIXELS_FULL = 9_000_000  # other formats decode at full size (about 4 bytes a pixel, several copies)
_image_lock = threading.Lock()      # one decode at a time: the app runs in 512 MB next to the catalogue


def bottle_webp(raw: bytes) -> bytes:
    """A bottle image as a WebP at most IMAGE_SIDE px, made with little memory.

    JPEGs are decoded at reduced size (draft), and every image is shrunk *before* any mode conversion, so a
    5000 x 5000 PNG never exists as several full-size copies. Metadata (EXIF, GPS) is dropped."""
    from PIL import Image, ImageOps
    with _image_lock, Image.open(io.BytesIO(raw)) as im:
        if im.format not in avatar.FORMATS:
            raise ValueError("unsupported image format")
        if im.width * im.height > (IMAGE_MAX_PIXELS if im.format == "JPEG" else IMAGE_MAX_PIXELS_FULL):
            raise ValueError("image too large")
        if im.format == "JPEG":
            im.draft("RGB", (IMAGE_SIDE * 2, IMAGE_SIDE * 2))
        im.seek(0)
        im.thumbnail((IMAGE_SIDE, IMAGE_SIDE), Image.Resampling.LANCZOS, reducing_gap=2.0)
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA", "P", "PA"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (255, 255, 255))
            bg.paste(im, mask=im.getchannel("A"))
            im = bg
        elif im.mode != "RGB":
            im = im.convert("RGB")
        im = standard_frame(im)
        out = io.BytesIO()
        im.save(out, "WEBP", quality=82, method=4)
        return out.getvalue()


FRAME_MARGIN = 0.06       # white space on each side of the bottle, as a share of the frame
LIGHT = 236               # a pixel is background when all its channels are at least this


def standard_frame(im):
    """Every bottle the same way: on a plain light background, trim it to the bottle, centre it on a white square
    with the same margin (FRAME_MARGIN) and make the near-white background pure white, so bottles look alike in
    the app and the admin. Photos on a dark, coloured or busy background are left as they are (the image check
    turns those down)."""
    from PIL import Image, ImageChops
    w, h = im.size
    if w < 40 or h < 40:
        return im
    lum = ImageChops.darker(ImageChops.darker(*im.split()[:2]), im.split()[2])    # min channel: low = not white
    border = [lum.getpixel((x, y)) for x in range(0, w, max(1, w // 60)) for y in (0, 1, h - 2, h - 1)] + \
             [lum.getpixel((x, y)) for y in range(0, h, max(1, h // 60)) for x in (0, 1, w - 2, w - 1)]
    if sum(v >= LIGHT for v in border) < 0.9 * len(border):
        return im                                   # not a plain light background: leave it
    mask = lum.point(lambda v: 255 if v < LIGHT else 0)
    # ignore specks: a column / row counts as bottle only when about 0.5% of it is not background
    cols = mask.resize((w, 1), Image.Resampling.BOX).tobytes()     # mean of each column, 0-255
    rows = mask.resize((1, h), Image.Resampling.BOX).tobytes()
    xs = [x for x, v in enumerate(cols) if v >= 255 * max(2, h // 200) / h]
    ys = [y for y, v in enumerate(rows) if v >= 255 * max(2, w // 200) / w]
    if not xs or not ys:
        return im
    box = (xs[0], ys[0], xs[-1] + 1, ys[-1] + 1)
    bw, bh = box[2] - box[0], box[3] - box[1]
    if bw < w * 0.08 or bh < h * 0.08:
        return im                                   # only a speck found: not a bottle photo
    im = im.crop(box)
    im.paste((255, 255, 255), mask=lum.crop(box).point(lambda v: 255 if v >= 248 else 0))   # off-white -> white
    side = min(IMAGE_SIDE, round(max(bw, bh) / (1 - 2 * FRAME_MARGIN)))
    scale = side * (1 - 2 * FRAME_MARGIN) / max(bw, bh)
    if scale < 1:
        im = im.resize((max(1, round(bw * scale)), max(1, round(bh * scale))), Image.Resampling.LANCZOS)
    out = Image.new("RGB", (side, side), (255, 255, 255))
    out.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    return out


def _give_back_memory():
    """Return freed heap to the system after an image (glibc otherwise keeps it, and RSS only grows)."""
    try:
        import ctypes
        ctypes.CDLL("libc.so.6").malloc_trim(0)
    except Exception:   # noqa: BLE001  (not glibc: nothing to do)
        pass


def fetch_image(store, iid: int, verify=None, force: bool = False) -> bool:
    """Download, re-encode (WebP, <= 800 px, metadata dropped) and store the candidate's image.

    verify(webp_bytes, row) -> (ok, reason) is the vision check (see discovery_engine): its verdict is kept in
    image_check. A published perfume's image goes live the moment it is stored, so there it is only stored when the
    check passes; without a check (or when it fails) the URL waits in `pending` for the owner. An image already shown
    on a published perfume is never replaced here. force: the owner chose this image (accepted / edited)."""
    with store.eng.connect() as c:
        r = _row(c, iid)
        stored = c.execute(sa.select(discovery_images.c.source_url).where(discovery_images.c.item_id == iid)).first()
    had = stored is not None
    if not r or not r["image_url"]:
        return False
    if had and stored.source_url == r["image_url"] and not force and r.get("image_check"):
        return True       # already fetched (and checked) from this very address
    live = r["state"] == "published" and not force
    if live and had:
        return False
    try:
        data = bottle_webp(download_image(r["image_url"]))
    except Exception:
        return False
    finally:
        _give_back_memory()
    check = None
    if verify is not None and not force:
        try:
            ok, reason = verify(data, r)
            check = "ok" if ok else f"no: {reason or 'not a bottle of this perfume'}"[:300]
        except Exception as e:   # noqa: BLE001  (the check could not run: treat as unchecked)
            check = None
            print(f"[scent-atlas] image check failed for discovery item {iid}: {e!r}")
    if (live and check != "ok") or (check or "").startswith("no"):
        # live: only a checked image goes on the site. In review: an image the check turns down (a box, a scene,
        # another product...) is not stored either, so the backlog keeps looking for a clean bottle photo. Both
        # wait under Changes to review, where the owner can still accept them.
        with store.eng.begin() as c:
            pending = _jl(_row(c, iid)["pending"], {})
            pending["image_url"] = {"value": r["image_url"], "confidence": _jl(r["confidence"], {}).get("image", 0),
                                    "found_at": int(time.time()), "run_id": r["last_run_id"],
                                    "sources": [], "check": check or "not checked"}
            c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(
                pending=json.dumps(pending), image_check=check, image_url=None))
        return False
    with store.eng.begin() as c:
        c.execute(discovery_images.delete().where(discovery_images.c.item_id == iid))
        c.execute(discovery_images.insert().values(item_id=iid, data=data, mime="image/webp",
                                                   source_url=r["image_url"], fetched_at=int(time.time())))
        c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(
            image_check="ok" if force else check))
    recompute(store, iid)
    return True


def fetch_images_async(store, ids: list[int], workers: int = 4, verify=None, done=None):
    """Fetch these candidates' images in the background; done() is called once all have been tried."""
    def run():
        from concurrent.futures import ThreadPoolExecutor
        try:
            with ThreadPoolExecutor(workers) as ex:
                list(ex.map(lambda i: fetch_image(store, i, verify=verify), ids))
        finally:
            if done:
                done()
    t = threading.Thread(target=run, daemon=True, name="discovery-images")
    t.start()
    return t


# ---------------------------------------------------------------------------- auto-approval
AUTO_MIN_IDENTITY = 0.9
AUTO_MIN_NOTES = 0.6


def _domain(url: str) -> str:
    h = (urllib.parse.urlsplit(url).hostname or "").lower()
    return h[4:] if h.startswith("www.") else h


def auto_approvable(row: dict) -> tuple[bool, str]:
    """Can this candidate go live without the owner? Complete, not a possible duplicate, identity confirmed by the
    brand's own site or by two independent sites, confident notes, and a bottle image that passed the vision check."""
    if row["state"] != "complete":
        return False, "not complete"
    if (row.get("origin") or "").startswith("import:"):
        return False, "imported for the owner to review"     # a batch prepared on purpose (e.g. one brand) waits for you
    if row["duplicate_of"]:
        return False, "looks like a catalogue perfume"
    conf = _jl(row["confidence"], {})
    if conf.get("identity", 0) < AUTO_MIN_IDENTITY:
        return False, "identity not confirmed enough"
    if conf.get("notes", 0) < AUTO_MIN_NOTES:
        return False, "notes not confident enough"
    if row.get("image_check") != "ok":
        return False, "image not checked"
    srcs = [x for x in _jl(row["sources"], []) if "identity" in (x.get("supports") or [])]
    official = any(x.get("kind") == "official" for x in srcs)
    if not official and len({_domain(x["url"]) for x in srcs}) < 2:
        return False, "needs the brand's own page or two independent sources"
    return True, ""


def auto_approve(store) -> list[int]:
    """Publish every candidate auto_approvable() accepts (approved_by = auto). Returns their ids."""
    done = []
    with store.eng.begin() as c:
        rows = [dict(r) for r in c.execute(sa.select(discovery_items).where(discovery_items.c.state == "complete")).mappings()]
        now = int(time.time())
        for r in rows:
            ok, _ = auto_approvable(r)
            if ok:
                c.execute(discovery_items.update().where(discovery_items.c.id == r["id"]).values(
                    state="published", perfume_id=r["perfume_id"] or ID_BASE + r["id"], reviewed_at=now,
                    published_at=now, updated_at=now, approved_by="auto",
                    review_note="Approved automatically: complete, confirmed, image checked"))
                done.append(r["id"])
    return done


AUTO_APPROVE_META = "discovery_auto_approve"


def auto_approve_on(store) -> bool:
    return (store.get_meta(AUTO_APPROVE_META) or "1") == "1"     # on unless the owner switched it off


def image_url(iid: int) -> str:
    """Public address of a published candidate's image (the admin previews through its own route)."""
    return f"/img/discovery/{iid}.webp"


# ---------------------------------------------------------------------------- accords from notes (published perfumes)
ACCORD_BY_NOTE = {
    "vanilla": "vanilla", "rose": "rose", "oud": "oud", "agarwood": "oud", "leather": "leather", "tobacco": "tobacco",
    "coffee": "coffee", "patchouli": "patchouli", "lavender": "lavender", "iris": "iris", "orris": "iris",
    "violet": "violet", "tuberose": "tuberose", "honey": "honey", "cinnamon": "cinnamon", "almond": "almond",
    "coconut": "coconut", "caramel": "caramel", "cherry": "cherry", "rum": "rum", "cacao": "cacao", "chocolate": "chocolate",
    "jasmine": "white floral", "orange blossom": "white floral", "neroli": "white floral", "gardenia": "white floral",
    "pink pepper": "fresh spicy", "black pepper": "fresh spicy", "pepper": "fresh spicy", "ginger": "fresh spicy",
    "cardamom": "fresh spicy", "saffron": "warm spicy", "clove": "warm spicy", "nutmeg": "warm spicy",
    "incense": "smoky", "olibanum": "smoky", "birch": "smoky", "musk": "musky", "white musk": "musky",
    "ambroxan": "amber", "amberwood": "woody", "cedar": "woody", "sandalwood": "woody", "vetiver": "earthy",
    "oakmoss": "mossy", "sea salt": "salty", "salt": "salty", "aldehydes": "aldehydic", "tonka bean": "sweet",
}
ACCORD_BY_FAMILY = {"citrus": "citrus", "floral": "floral", "gourmand": "sweet", "fruity": "fruity", "woody": "woody",
                    "green": "green", "herbal/aromatic": "aromatic", "spicy": "warm spicy", "musky/animalic": "musky",
                    "resinous/amber": "amber", "aquatic": "aquatic"}
LAYER_WEIGHT = {"top": 0.8, "middle": 0.95, "base": 1.0, "general": 0.9}


def derive_accords(notes: dict, family_of) -> list[dict]:
    """Approximate main accords from the notes (what the catalogue shows as accord bars)."""
    score_: dict[str, float] = {}
    for layer in LAYERS:
        for n in notes.get(layer) or []:
            k = norm(n)
            acc = ACCORD_BY_NOTE.get(k)
            fam = family_of(k)
            for a, w in ((acc, 1.0), (ACCORD_BY_FAMILY.get(fam or ""), 0.8)):
                if a:
                    score_[a] = score_.get(a, 0.0) + w * LAYER_WEIGHT[layer]
    if not score_:
        return []
    top = max(score_.values())
    return [{"name": a, "strength": round(v / top, 2)} for a, v in sorted(score_.items(), key=lambda kv: -kv[1])[:6]]


# ---------------------------------------------------------------------------- publishing into the catalogue
def published_rows(store) -> list[dict]:
    try:
        with store.eng.connect() as c:
            return [dict(r) for r in c.execute(sa.select(discovery_items).where(discovery_items.c.state == "published")
                                               .order_by(discovery_items.c.id)).mappings()]
    except Exception:
        return []


QUIET_CONC = {"EDP", "EDT", "EDC", None}


def display_name(name: str, conc: str | None) -> str:
    """Catalogue-style name: "Sauvage Elixir", but plain "Libre" for an ordinary EDP / EDT."""
    if conc in QUIET_CONC or norm(conc) in norm(name):
        return name
    return f"{name} {conc}"


TWINS_DIR = Path(__file__).resolve().parent.parent / "data" / "discovery" / "twins"


def merged_catalog(base: Path, rows: list[dict], work_dir: Path, twins_dir: Path | None = TWINS_DIR) -> Path:
    """A copy of the catalogue database with the published discoveries added (base is never modified), with their
    twin links from twins_dir (see discovery_twins)."""
    work_dir.mkdir(parents=True, exist_ok=True)
    out = work_dir / "catalog-with-discoveries.db"
    tmp = work_dir / "catalog-with-discoveries.tmp"
    shutil.copyfile(base, tmp)
    con = sqlite3.connect(tmp)
    try:
        cols = {r[1] for r in con.execute("PRAGMA table_info(perfumes)")}
        notes = {norm(name): (nid, fam) for nid, name, fam in con.execute("SELECT id, name, family FROM notes")}
        slugs = {s for (s,) in con.execute("SELECT slug FROM notes")}
        next_note = (con.execute("SELECT MAX(id) FROM notes").fetchone()[0] or 0) + 1
        for r in rows:
            pid = r["perfume_id"] or ID_BASE + r["id"]
            nts = json.loads(r["notes"] or "{}")
            name = display_name(r["name"], r["concentration"])
            year = int(r["release_date"][:4]) if r["release_date"] else None
            accords = derive_accords(nts, lambda k: (notes.get(k) or (None, None))[1])
            vals = {"id": pid, "fragrantica_id": None, "name": name, "brand": r["brand"], "year": year,
                    "gender": r["gender"], "country": None, "rating": None, "rating_count": None,
                    "url": r["official_url"], "image_url": None,
                    "perfumers": json.dumps(json.loads(r["perfumers"] or "[]")), "accords": json.dumps(accords)}
            vals = {k: v for k, v in vals.items() if k in cols}
            con.execute(f"INSERT OR REPLACE INTO perfumes ({','.join(vals)}) VALUES ({','.join('?' * len(vals))})", list(vals.values()))
            con.execute("DELETE FROM perfume_notes WHERE perfume_id=?", (pid,))
            for layer in LAYERS:
                for pos, n in enumerate(nts.get(layer) or []):
                    k = norm(n)
                    if k not in notes:
                        slug = re.sub(r"\s+", "-", k) or f"note-{next_note}"
                        while slug in slugs:
                            slug += "-x"
                        con.execute("INSERT INTO notes (id, slug, name, family, perfume_count) VALUES (?, ?, ?, ?, 0)",
                                    (next_note, slug, n, "other"))
                        notes[k] = (next_note, "other")
                        slugs.add(slug)
                        next_note += 1
                    con.execute("INSERT OR IGNORE INTO perfume_notes (perfume_id, note_id, layer, position) VALUES (?, ?, ?, ?)",
                                (pid, notes[k][0], layer, pos))
        try:
            discovery_twins.add_twins(con, rows, twins_dir, ID_BASE)
        except Exception as e:  # noqa: BLE001  (a bad twins file must not keep the new releases off the site)
            print(f"[scent-atlas] discovery twins skipped ({e!r})")
        con.execute("UPDATE notes SET perfume_count = (SELECT COUNT(DISTINCT perfume_id) FROM perfume_notes WHERE note_id = notes.id) "
                    "WHERE id IN (SELECT note_id FROM perfume_notes WHERE perfume_id >= ?)", (ID_BASE,))
        con.commit()
    finally:
        con.close()
    tmp.replace(out)
    return out


# ---------------------------------------------------------------------------- research files committed to the repo
def import_files(store, cat, folder: Path, fetch: bool = True, to_publish: list | None = None) -> list[int]:
    """Import data/discovery/*.json once each (tracked by file name in meta), as runs of kind "import".

    A file is a list of fragrances, or {"fragrances": [...]}. With {"publish": true, "fragrances": [...]} the owner
    has already approved them: their ids are added to `to_publish`, and startup_import() publishes them (after their
    prepared images are in place)."""
    if not folder.is_dir():
        return []
    done = set(json.loads(store.get_meta("discovery_imports") or "[]"))
    runs = []
    for f in sorted(folder.glob("*.json")):
        if f.name in done:
            continue
        publish = False
        try:
            raws = json.loads(f.read_text("utf-8"))
            if isinstance(raws, dict):
                publish = raws.get("publish") is True
                raws = raws.get("fragrances") or raws.get("items") or []
        except (OSError, ValueError) as e:
            print(f"[scent-atlas] discovery import: could not read {f.name} ({e})")
            continue
        now = int(time.time())
        with store.eng.begin() as c:
            rid = int(c.execute(discovery_runs.insert().values(
                kind="import", status="running", params=json.dumps({"file": f.name}), stats="{}", log="",
                created_at=now, started_at=now)).inserted_primary_key[0])
        res = ingest(store, cat, raws if isinstance(raws, list) else [], run_id=rid, origin=f"import:{f.name}"[:60])
        if publish and to_publish is not None:
            to_publish.extend(res["ids"])
        done.add(f.name)
        store.set_meta("discovery_imports", json.dumps(sorted(done)))
        if fetch:
            for iid in res["ids"]:
                fetch_image(store, iid)
        with store.eng.begin() as c:
            c.execute(discovery_runs.update().where(discovery_runs.c.id == rid).values(
                status="done", finished_at=int(time.time()),
                stats=json.dumps({k: res[k] for k in ("new", "updated", "skipped")}),
                log=f"Imported {f.name}: {res['new']} new, {res['updated']} updated, {res['skipped']} skipped"))
        runs.append(rid)
    return runs


# ---------------------------------------------------------------------------- cleaned-up bottle images in the repo
def apply_image_files(store, folder: Path) -> int:
    """Bottle images prepared offline (background removed, centred on white) for candidates still in review.

    data/discovery/images/manifest.json lists {"key", "file", "source"}; each entry is applied once (tracked in meta)
    to the candidate with that key, unless it is already published (live images are left alone).

    An entry with "replace_live": true (and the perfume's "id") is a replacement the owner asked for, e.g. a bottle
    photo that showed the box: it replaces the image of that perfume even when it is published. The id must belong
    to the same brand and name as the key, so an entry can never land on another perfume."""
    manifest = folder / "manifest.json"
    if not manifest.is_file():
        return 0
    try:
        entries = json.loads(manifest.read_text("utf-8"))
    except (OSError, ValueError):
        return 0
    done = set(json.loads(store.get_meta("discovery_image_files") or "[]"))
    applied = 0
    for e in entries:
        sig = f"{e.get('key')}|{e.get('file')}" + (f"|live:{e.get('id')}" if e.get("replace_live") is True else "")
        path = folder / str(e.get("file") or "")
        if sig in done or not e.get("key") or path.parent != folder or not path.is_file():
            continue
        replace_live = e.get("replace_live") is True
        with store.eng.begin() as c:
            sel = sa.select(discovery_items.c.id, discovery_items.c.state, discovery_items.c.confidence,
                            discovery_items.c.key)
            base = e["key"].rsplit("|", 1)[0] + "|"
            if replace_live:
                r = c.execute(sel.where(discovery_items.c.id == int(e.get("id") or 0))).first()
                if r is not None and not r.key.startswith(base):
                    r = None              # that id is another perfume here (another database): leave it
            else:
                r = c.execute(sel.where(discovery_items.c.key == e["key"])).first()
                if r is None:   # its concentration was filled in since: same brand and name, one candidate only
                    alike = c.execute(sel.where(discovery_items.c.key.like(base + "%"))).all()
                    r = alike[0] if len(alike) == 1 else None
            if r and (r.state != "published" or replace_live):
                conf = json.loads(r.confidence or "{}")
                conf["image"] = max(conf.get("image", 0), 0.95)
                c.execute(discovery_images.delete().where(discovery_images.c.item_id == r.id))
                c.execute(discovery_images.insert().values(item_id=r.id, data=path.read_bytes(), mime="image/webp",
                                                           source_url=e.get("source"), fetched_at=int(time.time())))
                vals = {"confidence": json.dumps(conf), "image_check": "ok"}
                if r.state != "published":   # a published row's updated_at is the published list's version
                    vals["updated_at"] = int(time.time())
                if clean_url(e.get("source")):
                    vals["image_url"] = e["source"]
                c.execute(discovery_items.update().where(discovery_items.c.id == r.id).values(**vals))
                applied += 1
        if r:
            if r.state != "published":
                recompute(store, r.id)
            done.add(sig)
            store.set_meta("discovery_image_files", json.dumps(sorted(done)))
    return applied


def publish_imported(store, ids: list[int], note: str = "Published directly (owner-approved research file)") -> list[int]:
    """Publish candidates the owner approved in advance. Possible duplicates (and anything set aside) are left in
    the queue for review. Returns the ids published."""
    done = []
    now = int(time.time())
    with store.eng.begin() as c:
        for iid in dict.fromkeys(ids):
            r = _row(c, iid)
            if not r or r["state"] not in ("complete", "incomplete"):
                continue
            c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(
                state="published", perfume_id=r["perfume_id"] or ID_BASE + iid, reviewed_at=now, published_at=now,
                updated_at=now, approved_by="owner", review_note=note))
            done.append(iid)
    return done


def startup_import(store, cat, folder: Path, on_published=None):
    """At start: research files first (data/discovery/*.json), then the prepared images (data/discovery/images/),
    then the perfumes of files marked "publish" (images first: prepared images never touch a published perfume).
    on_published() is called once when something was published (it brings the catalogue up to date)."""
    to_publish: list[int] = []
    import_files(store, cat, folder, to_publish=to_publish)
    apply_image_files(store, folder / "images")
    if to_publish and publish_imported(store, to_publish) and on_published:
        on_published()


# ---------------------------------------------------------------------------- one perfume list for every environment
# Production is the only place perfumes are approved. It publishes the list at /api/catalog/additions (public: the
# perfumes are on the site anyway); another environment (dev) started with CATALOG_SOURCE_URL=https://scentatlas.app
# loads that list instead of its own, checks it every few minutes and restarts when it changes. Nothing is ever
# written to the source: dev can't change production's list.
def export_published(store) -> dict:
    rows = published_rows(store)
    perfumes = [{"perfume_id": r["perfume_id"] or ID_BASE + r["id"], "brand": r["brand"], "name": r["name"],
                 "concentration": r["concentration"], "gender": r["gender"], "release_date": r["release_date"],
                 "perfumers": json.loads(r["perfumers"] or "[]"), "notes": json.loads(r["notes"] or "{}"),
                 "official_url": r["official_url"], "updated_at": r["updated_at"]} for r in rows]
    import hashlib
    version = hashlib.sha256(json.dumps([(p["perfume_id"], p["updated_at"]) for p in perfumes]).encode()).hexdigest()[:16]
    return {"version": version, "perfumes": perfumes}


def _get_json(url: str, timeout: float = 20):
    req = urllib.request.Request(url, headers={"User-Agent": "ScentAtlas-sync/1.0", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:   # noqa: S310 (a configured https origin)
        return json.loads(r.read(20_000_000))


def synced_rows(source: str, cache_dir: Path) -> tuple[list[dict], str | None]:
    """The source environment's published perfumes as rows for merged_catalog(), and the list's version.
    The last good copy is kept on disk, so a source that is briefly down doesn't empty the catalogue."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    cached = cache_dir / "catalog-additions.json"
    try:
        data = _get_json(source.rstrip("/") + "/api/catalog/additions")
        cached.write_text(json.dumps(data))
    except Exception as e:   # noqa: BLE001
        print(f"[scent-atlas] could not read the perfume list from {source} ({e!r}); using the last copy")
        try:
            data = json.loads(cached.read_text())
        except (OSError, ValueError):
            return [], None
    rows = []
    for p in data.get("perfumes") or []:
        pid = int(p["perfume_id"])
        rows.append({"id": pid - ID_BASE, "perfume_id": pid, "brand": p["brand"], "name": p["name"],
                     "concentration": p.get("concentration"), "gender": p.get("gender"),
                     "release_date": p.get("release_date"), "official_url": p.get("official_url"),
                     "perfumers": json.dumps(p.get("perfumers") or []), "notes": json.dumps(p.get("notes") or {})})
    return rows, data.get("version")


def watch_source(source: str, version: str | None, on_change, every: float = 600, stop: threading.Event | None = None):
    """Check the source's list every `every` seconds; call on_change() once when its version differs."""
    stop = stop or threading.Event()
    while not stop.wait(every):
        try:
            v = _get_json(source.rstrip("/") + "/api/catalog/additions").get("version")
        except Exception:   # noqa: BLE001  (the source is down: try again later)
            continue
        if v and v != version:
            print(f"[scent-atlas] the perfume list at {source} changed; reloading")
            on_change()
            return


def source_image(source: str, iid: int, cache_dir: Path) -> bytes | None:
    """A published perfume's image from the source environment, kept on disk after the first fetch."""
    path = cache_dir / "discovery-images" / f"{int(iid)}.webp"
    if path.is_file():
        return path.read_bytes()
    try:
        req = urllib.request.Request(f"{source.rstrip('/')}/img/discovery/{int(iid)}.webp",
                                     headers={"User-Agent": "ScentAtlas-sync/1.0"})
        with urllib.request.urlopen(req, timeout=15) as r:   # noqa: S310
            if not (r.headers.get("Content-Type") or "").startswith("image/webp"):
                return None
            data = r.read(IMAGE_MAX_BYTES)
    except Exception:   # noqa: BLE001
        return None
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return data
