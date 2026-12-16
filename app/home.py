"""The member home page: what to wear right now (time of day + local weather), bottles that round out the shelf,
and a few smaller daily picks.

Weather comes from Open-Meteo (free, no key), fetched by the server and cached per ~10 km cell for 15 minutes, so
the browser never talks to a third party (the page CSP stays connect-src 'self'). Without a location (or when the
weather service is down) the pick uses the time of day and the month only.

Everything else runs on the in-memory catalogue: a perfume's character is its share of the collection families
(collection.FAMILIES, from its accords), summarised as a single "weight" from airy (citrus, aquatic) to dense
(amber, gourmand, smoke). Weather and the hour set the ideal weight and the families that suit the moment.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
import math
import threading
import time
import urllib.parse
import urllib.request

import numpy as np

import catalog as cat_mod
import collection as coll

OPEN_METEO = "https://api.open-meteo.com/v1/forecast"
WEATHER_TTL = 900
PAST_DAYS = 5          # recent highs and lows: what "warm" means in this place right now
_wcache: dict[str, tuple[float, dict | None]] = {}
_wlock = threading.Lock()

# how dense / heavy each family reads on skin: 0 = airy, 1 = dense
WEIGHT = {"fresh": 0.05, "citrus": 0.05, "green": 0.2, "fruity": 0.35, "floral": 0.45, "musky": 0.4, "woody": 0.6,
          "spicy": 0.75, "amber": 0.85, "gourmand": 0.85, "smoky": 0.95}

# times of day: (key, label, start hour, families that suit it, shift of the ideal weight)
DAYPARTS = (
    ("night", "late night", 0, {"smoky": 1.0, "amber": 0.9, "gourmand": 0.8, "musky": 0.7, "spicy": 0.6, "woody": 0.5}, 0.18),
    ("morning", "morning", 5, {"citrus": 1.0, "fresh": 0.9, "green": 0.8, "floral": 0.45, "musky": 0.35, "fruity": 0.4}, -0.14),
    ("day", "afternoon", 12, {"fresh": 0.8, "floral": 0.8, "green": 0.7, "citrus": 0.7, "woody": 0.6, "fruity": 0.6, "musky": 0.5}, -0.06),
    ("evening", "evening", 17, {"amber": 0.9, "woody": 0.85, "spicy": 0.85, "floral": 0.6, "smoky": 0.6, "gourmand": 0.6, "musky": 0.5}, 0.08),
    ("night", "night", 22, {"smoky": 1.0, "amber": 0.9, "gourmand": 0.8, "musky": 0.7, "spicy": 0.6, "woody": 0.5}, 0.18),
)

# WMO weather codes (Open-Meteo) -> (label, kind)
WMO = {0: ("clear", "clear"), 1: ("mostly clear", "clear"), 2: ("partly cloudy", "cloud"), 3: ("overcast", "cloud"),
       45: ("foggy", "fog"), 48: ("foggy", "fog"), 51: ("drizzle", "rain"), 53: ("drizzle", "rain"), 55: ("drizzle", "rain"),
       56: ("freezing drizzle", "rain"), 57: ("freezing drizzle", "rain"), 61: ("light rain", "rain"), 63: ("rain", "rain"),
       65: ("heavy rain", "rain"), 66: ("freezing rain", "rain"), 67: ("freezing rain", "rain"), 71: ("light snow", "snow"),
       73: ("snow", "snow"), 75: ("heavy snow", "snow"), 77: ("snow grains", "snow"), 80: ("showers", "rain"),
       81: ("showers", "rain"), 82: ("heavy showers", "rain"), 85: ("snow showers", "snow"), 86: ("snow showers", "snow"),
       95: ("thunderstorms", "storm"), 96: ("thunderstorms", "storm"), 99: ("thunderstorms", "storm")}
# families that sing in a kind of weather
WEATHER_FAM = {"rain": {"green": 0.9, "woody": 0.8, "musky": 0.6, "floral": 0.4, "smoky": 0.4},
               "storm": {"woody": 0.8, "smoky": 0.8, "green": 0.6, "amber": 0.5},
               "snow": {"amber": 1.0, "gourmand": 0.9, "spicy": 0.9, "smoky": 0.6, "woody": 0.5},
               "fog": {"musky": 0.8, "woody": 0.7, "smoky": 0.5, "floral": 0.4},
               "clear": {}, "cloud": {}}

# why the pick's leading family suits the moment: (in warm air, in cool air); the subject is two of its notes
WHY = {
    "fresh": ("stay crisp and clean in the warmth", "cut through the cool air with a clean edge"),
    "citrus": ("sparkle in the heat without getting heavy", "bring a bright lift to a cool day"),
    "green": ("smell like fresh air and stay crisp in the warmth", "keep things clear-headed in the cool"),
    "fruity": ("stay juicy and light in the warmth", "add a playful brightness to the chill"),
    "floral": ("bloom beautifully with a little warmth on skin", "soften the chill with a polished glow"),
    "musky": ("sit close and clean, easy in the heat", "wrap you in a soft, skin-close warmth"),
    "woody": ("stay dry and polished without getting loud", "give a steady, warm backbone in cool air"),
    "spicy": ("glow warmly, best worn light in the heat", "glow and carry beautifully through the cold"),
    "amber": ("turn rich fast in heat, so keep it light", "bloom slowly and wrap you up against the cold"),
    "gourmand": ("can get sweet in the heat, so go easy", "feel cosy and delicious in cold air"),
    "smoky": ("turn dark and magnetic once the sun is down", "smoulder beautifully in the cold"),
}
TAIL = {"morning": "An easy start to the day.", "day": "It will carry you through the afternoon.",
        "evening": "Made for dinner and the walk home.", "night": "Close and magnetic for the late hours."}
SEASONAL_NOTES = {   # month -> notes for "note of the day" (northern hemisphere; flipped south of the equator)
    1: ["frankincense", "tonka-bean", "cinnamon", "oud", "leather", "vanilla", "benzoin"],
    2: ["iris", "rose", "violet", "cacao", "vanilla", "heliotrope", "musk"],
    3: ["mimosa", "violet-leaf", "galbanum", "hyacinth", "bergamot", "neroli"],
    4: ["lily-of-the-valley", "magnolia", "pear", "green-tea", "freesia", "peony"],
    5: ["peony", "rose", "orange-blossom", "lilac", "rhubarb", "petitgrain"],
    6: ["neroli", "lemon", "fig", "jasmine", "sea-notes", "mint"],
    7: ["grapefruit", "coconut", "sea-salt", "bergamot", "lime", "tiare-flower"],
    8: ["mango", "tuberose", "watermelon", "mandarin-orange", "frangipani", "ylang-ylang"],
    9: ["fig-leaf", "plum", "apple", "cardamom", "vetiver", "lavender"],
    10: ["patchouli", "chestnut", "saffron", "cedar", "pumpkin", "tobacco"],
    11: ["tobacco", "rum", "leather", "labdanum", "clove", "oakmoss"],
    12: ["cinnamon", "pine-tree-needles", "frankincense", "myrrh", "chestnut", "gingerbread", "fir"],
}


# --------------------------------------------------------------------------- weather
def _get(url: str, timeout: float = 4.0):
    req = urllib.request.Request(url, headers={"User-Agent": "ScentAtlas/1.0 (+https://scentatlas.app)"})
    with urllib.request.urlopen(req, timeout=timeout) as r:   # noqa: S310 (fixed https host)
        return json.loads(r.read().decode("utf-8"))


def parse_weather(d: dict) -> dict | None:
    cur = d.get("current") or {}
    if cur.get("temperature_2m") is None:
        return None
    code = int(cur.get("weather_code") or 0)
    label, kind = WMO.get(code, ("clear", "clear"))
    daily = d.get("daily") or {}
    off = int(d.get("utc_offset_seconds") or 0)
    local = dt.datetime.now(dt.timezone.utc) + dt.timedelta(seconds=off)
    today = local.date().isoformat()
    days = daily.get("time") or []
    t_idx = days.index(today) if today in days else (len(days) - 1 if days else 0)

    def at(key, k=None):
        v = daily.get(key) or []
        k = t_idx if k is None else k
        return v[k] if 0 <= k < len(v) and v[k] is not None else None

    # the local normal: mean high and low of the past days and today (what people there are used to right now)
    highs = [float(x) for x in (daily.get("temperature_2m_max") or [])[: t_idx + 1] if x is not None]
    lows = [float(x) for x in (daily.get("temperature_2m_min") or [])[: t_idx + 1] if x is not None]
    return {
        "temp": round(float(cur["temperature_2m"])),
        "feels": round(float(cur.get("apparent_temperature", cur["temperature_2m"]))),
        "humidity": int(cur.get("relative_humidity_2m") or 0),
        "wind": round(float(cur.get("wind_speed_10m") or 0)),
        "code": code, "label": label, "kind": kind, "is_day": bool(cur.get("is_day", 1)),
        "high": round(at("temperature_2m_max")) if at("temperature_2m_max") is not None else None,
        "low": round(at("temperature_2m_min")) if at("temperature_2m_min") is not None else None,
        "recent_high": round(sum(highs) / len(highs), 1) if highs else None,
        "recent_low": round(sum(lows) / len(lows), 1) if lows else None,
        "sunrise": at("sunrise"), "sunset": at("sunset"),
        "timezone": d.get("timezone"), "local_hour": local.hour, "local_month": local.month, "local_day": today,
    }


def weather(lat: float, lng: float, fetch=None) -> dict | None:
    """Current conditions at (lat, lng), or None when the service cannot be reached. Cached per ~10 km cell."""
    lat, lng = round(float(lat), 1), round(float(lng), 1)
    key = f"{lat},{lng}"
    now = time.time()
    with _wlock:
        hit = _wcache.get(key)
        if hit and now - hit[0] < (WEATHER_TTL if hit[1] else 120):
            return hit[1]
    params = {"latitude": lat, "longitude": lng, "timezone": "auto", "forecast_days": 1, "past_days": PAST_DAYS,
              "wind_speed_unit": "kmh",
              "current": "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m",
              "daily": "temperature_2m_max,temperature_2m_min,sunrise,sunset"}
    try:
        val = parse_weather((fetch or _get)(f"{OPEN_METEO}?{urllib.parse.urlencode(params)}"))
    except Exception:
        val = None
    with _wlock:
        if len(_wcache) > 5000:
            _wcache.clear()
        _wcache[key] = (now, val)
    return val


# --------------------------------------------------------------------------- the moment
def daypart(hour: int) -> tuple:
    hour = int(hour) % 24
    cur = DAYPARTS[0]
    for d in DAYPARTS:
        if hour >= d[2]:
            cur = d
    return cur


def season_of(month: int, lat: float | None) -> str:
    m = int(month)
    if lat is not None and lat < -15:
        m = (m + 5) % 12 + 1
    if lat is not None and abs(lat) < 15:
        return "dry" if m in (12, 1, 2, 3) else "wet" if m in (6, 7, 8, 9) else "warm"
    return "winter" if m in (12, 1, 2) else "spring" if m in (3, 4, 5) else "summer" if m in (6, 7, 8) else "autumn"


SEASON_TEMP = {"winter": 6, "spring": 16, "summer": 28, "autumn": 15, "dry": 27, "wet": 29, "warm": 30}


def warmth(t: float, wx: dict | None) -> tuple[float, float | None]:
    """How warm it reads on skin, 0 (freezing) .. 1 (hot), and the position within the local recent range (or None).

    Absolute temperature alone misleads: 22 degrees at 2 AM in a Dubai December is the cool end of the local range
    (recent lows ~19, highs ~27), while 22 on a London July afternoon is warm. So the absolute reading is blended with
    where the temperature sits between the place's recent lows and highs; at the extremes (frost, 40-degree heat) the
    absolute reading wins, because no amount of getting used to it changes how scent behaves."""
    absolute = min(max((t - 2.0) / 32.0, 0.0), 1.0)
    lo, hi = (wx or {}).get("recent_low"), (wx or {}).get("recent_high")
    if lo is None or hi is None:
        return absolute, None
    span = max(float(hi) - float(lo), 6.0)
    mid = (float(hi) + float(lo)) / 2
    rel = min(max((t - (mid - span / 2)) / span, 0.0), 1.0)
    w_rel = 0.5 * max(0.0, 1.0 - abs(absolute - 0.5) * 1.2)
    return (1 - w_rel) * absolute + w_rel * rel, rel


FEELS = ((0.8, "hot"), (0.66, "warm"), (0.55, "mild"), (0.36, "cool"), (0.1, "cold"), (-1.0, "freezing"))


def moment(hour: int, month: int, wx: dict | None, lat: float | None = None) -> dict:
    """The conditions a pick is made for: ideal weight (0 airy .. 1 dense), the families that suit it, and labels."""
    key, label, _start, fams, shift = daypart(hour)
    season = season_of(month, lat)
    t = float(wx["feels"]) if wx else float(SEASON_TEMP[season])
    w, rel = warmth(t, wx)
    ideal = min(max(0.95 - w, 0.0), 0.9) + shift
    affinity = dict(fams)
    if wx:
        if wx["humidity"] >= 70 and w >= 0.66:
            ideal -= 0.08      # heavy sweetness turns sticky in humid heat
        for f, v in WEATHER_FAM.get(wx["kind"], {}).items():
            affinity[f] = max(affinity.get(f, 0.0), v)
    ideal = min(max(ideal, 0.0), 1.0)
    # sprays: heat amplifies projection, cold mutes it
    sprays = 2 if w >= 0.8 else 3 if w >= 0.6 else 4 if w >= 0.4 else 5
    feel = next(lab for th, lab in FEELS if w >= th)
    if w >= 0.9:
        feel = "scorching"
    return {"daypart": key, "daypart_label": label, "season": season, "temp": round(t), "feel": feel, "hour": int(hour) % 24,
            "warmth": round(w, 3), "relative": None if rel is None else round(rel, 3),
            "ideal_weight": round(ideal, 3), "affinity": affinity, "sprays": sprays, "estimated": wx is None}


def clock(hour: int) -> str:
    h = int(hour) % 24
    return "midnight" if h == 0 else "noon" if h == 12 else f"{h % 12} {'AM' if h < 12 else 'PM'}"


# --------------------------------------------------------------------------- perfume character
class Traits:
    """Family shares + weight per catalogue row, computed lazily and cached on the catalogue object."""

    def __init__(self, cat):
        self.cat = cat
        self._fs: dict[int, dict[str, float]] = {}
        self._lock = threading.Lock()

    def shares(self, i: int) -> dict[str, float]:
        got = self._fs.get(i)
        if got is None:
            got = coll.family_shares(coll.accord_vector(self.cat, i))
            with self._lock:
                if len(self._fs) > 60000:
                    self._fs.clear()
                self._fs[i] = got
        return got

    def weight(self, i: int) -> float | None:
        fs = self.shares(i)
        if not fs:
            return None
        return sum(WEIGHT[f] * s for f, s in fs.items())

    def lead(self, i: int) -> str | None:
        fs = self.shares(i)
        return max(fs, key=fs.get) if fs else None


def traits_of(cat) -> Traits:
    t = cat.__dict__.get("_home_traits")
    if t is None:
        t = cat._home_traits = Traits(cat)
    return t


def popular_pool(cat, size: int = 4000) -> np.ndarray:
    """The best-known well-rated perfumes (row indices), cached on the catalogue."""
    pool = cat.__dict__.get("_home_pool")
    if pool is None or len(pool) == 0:
        score = cat.p_pop * 0.6 + np.where(cat.p_wrating > 0, (cat.p_wrating - 3.0) / 2.0, 0.0) * 0.4
        score = np.where((cat.p_votes >= 30) & (cat.p_nlinks == 0), score, -1.0)
        order = np.argsort(-score)[:size]
        pool = cat._home_pool = order[score[order] > 0]
    return pool


def _jitter(day: str, pid: int) -> float:
    return int(hashlib.sha1(f"{day}:{pid}".encode()).hexdigest()[:6], 16) / 0xFFFFFF


def fit(cat, tr: Traits, i: int, m: dict) -> tuple[float, float, float] | None:
    """(score 0..1, climate fit, moment affinity) of row i for the moment m; None for a perfume without accords."""
    w = tr.weight(i)
    if w is None:
        return None
    climate = max(0.0, 1.0 - abs(w - m["ideal_weight"]) * 1.5)
    fs = tr.shares(i)
    aff = sum(m["affinity"].get(f, 0.0) * s for f, s in fs.items())
    return 0.5 * climate + 0.5 * min(aff, 1.0), climate, aff


def signature_notes(cat, i: int, n: int = 2) -> list[str]:
    """The best-known top note and base note of row i (or its two best-known notes when it has no pyramid)."""
    by_layer: dict[int, tuple[int, int]] = {}
    flat: list[tuple[int, int]] = []
    for k in range(int(cat.pn_indptr[i]), int(cat.pn_indptr[i + 1])):
        j, L = int(cat.pn_note[k]), int(cat.pn_layer[k])
        df = int(cat.note_df[j])
        # distinctive but recognisable: the rarest note that still appears in a few hundred perfumes
        df = float(cat.idf[j]) if df >= 300 else -1.0 / (1 + df)
        if L in (0, 2) and (L not in by_layer or df > by_layer[L][0]):
            by_layer[L] = (df, j)
    picks = [by_layer[L][1] for L in (0, 2) if L in by_layer]
    if len(picks) < n:
        picks += [j for _df, j in sorted(flat, reverse=True) if j not in picks][: n - len(picks)]
    return [cat.note_name[j] for j in picks[:n]]


def reason(cat, tr: Traits, i: int, m: dict, wx: dict | None, place: str | None) -> str:
    lead = tr.lead(i) or "woody"
    where = f" in {place}" if place else ""
    if wx and m.get("relative") is not None:
        lo, hi = round(wx["recent_low"]), round(wx["recent_high"])
        head = f"{wx['temp']}° and {wx['label']}{where} at {clock(m.get('hour', 12))}: {m['feel']} for here, where it has been {lo}–{hi}°"
    elif wx:
        head = f"{wx['temp']}° and {wx['label']}{where} this {m['daypart_label']}"
    else:
        head = f"A {m['feel']} {m['season']} {m['daypart_label']}"
    phrase = WHY[lead][0 if m.get("warmth", 0.5) >= 0.55 else 1]
    notes = signature_notes(cat, i)
    if notes:
        subject = coll._join([notes[0]] + [x.lower() for x in notes[1:]])
        if len(notes) == 1:   # singular verb
            phrase = phrase.replace("stay ", "stays ", 1).replace("smell ", "smells ", 1)
        body = f"{subject} {phrase}" if len(notes) > 1 else f"{subject}: it will {phrase}"
    else:
        acc = [a["name"].lower() for a in cat.accords_out(i, 2)]
        body = f"Its {coll._join(acc)} {'accords' if len(acc) > 1 else 'accord'} will {phrase}" if acc else f"It will {phrase}"
    return f"{head}. {body}. {TAIL[m['daypart']]}"


def pick_for_moment(cat, rows: list[dict], m: dict, wx: dict | None, place: str | None, recent: set[int], day: str,
                    n_alt: int = 3) -> dict | None:
    """Choose what to wear from the owned rows (perfume_id, rank_pos, rating). Recently worn bottles step back."""
    tr = traits_of(cat)
    n_ranked = sum(1 for r in rows if r.get("rank_pos"))
    scored = []
    for r in rows:
        i = cat.idx_of(r["perfume_id"])
        if i is None:
            continue
        f = fit(cat, tr, i, m)
        if f is None:
            continue
        pref = coll.perfume_weight(r.get("rank_pos"), n_ranked, r.get("rating")) / 3.65   # 0..~1
        pid = int(cat.p_id[i])
        s = f[0] + 0.12 * min(pref, 1.0) + 0.07 * _jitter(day, pid) - (0.3 if pid in recent else 0.0)
        scored.append((s, i, f))
    if not scored:
        return None
    scored.sort(key=lambda t: -t[0])
    return {"items": [item_out(cat, tr, i, m, wx, place, f) for _s, i, f in scored[: 1 + n_alt]],
            "considered": len(scored)}


def item_out(cat, tr: Traits, i: int, m: dict, wx, place, f) -> dict:
    lead = tr.lead(i)
    return {**cat.summary(i), "match": round(min(0.35 + 0.75 * f[0], 0.98), 2), "lead": lead,
            "lead_label": coll.FAMILY_LABEL.get(lead) if lead else None, "reason": reason(cat, tr, i, m, wx, place)}


def catalogue_pick(cat, m: dict, wx, place, day: str, exclude: set[int], n: int = 4) -> list[dict]:
    """Visitors and empty shelves: the best-fitting well-loved perfumes for the moment, rotated daily."""
    tr = traits_of(cat)
    pool = popular_pool(cat)
    scored = []
    for i in pool[:1500]:
        i = int(i)
        pid = int(cat.p_id[i])
        if pid in exclude:
            continue
        f = fit(cat, tr, i, m)
        if f is None:
            continue
        scored.append((f[0] + 0.12 * _jitter(day, pid) + 0.25 * float(cat.p_pop[i]), i, f))
    scored.sort(key=lambda t: -t[0])
    return [item_out(cat, tr, i, m, wx, place, f) for _s, i, f in scored[:n]]


# --------------------------------------------------------------------------- rounding out the shelf
MAIN_FAMILIES = ("fresh", "citrus", "green", "floral", "fruity", "gourmand", "spicy", "amber", "woody", "smoky", "musky")
CLUSTERS = (("fresh", "citrus", "green"), ("gourmand", "amber", "spicy"), ("woody", "smoky"), ("floral", "fruity"), ("musky",))
GAP_TITLE = {
    "fresh": ("Something fresh", "For hot days, the gym and the office"),
    "citrus": ("A bright citrus", "The easiest morning spray there is"),
    "green": ("A green, aromatic scent", "Herbs, leaves and lavender for clear-headed days"),
    "floral": ("A floral", "Rose, iris or white flowers add range"),
    "fruity": ("Something fruity", "Juicy, playful and easy to like"),
    "gourmand": ("A gourmand", "Vanilla, tonka and sweets for cosy days"),
    "spicy": ("A warm spice", "Cinnamon, cardamom and pepper for cold evenings"),
    "amber": ("An amber", "Rich resin for long winter nights"),
    "woody": ("A woody signature", "Woods are the most versatile everyday base"),
    "smoky": ("Leather, smoke or tobacco", "Something darker for after hours"),
    "musky": ("A skin scent", "Soft musk and iris that wear close"),
}


def note_profile(cat, idx: list[int]) -> dict[int, float]:
    w: dict[int, float] = {}
    for i in idx:
        for k in range(int(cat.pn_indptr[i]), int(cat.pn_indptr[i + 1])):
            j = int(cat.pn_note[k])
            w[j] = w.get(j, 0.0) + float(cat.idf[j])
    return w


def gaps(profile: dict, n_owned: int) -> list[str]:
    """Families the shelf lacks, most missing first: the collection profile's essentials gaps, then low shares."""
    share = {f["key"]: f["share"] for f in profile.get("families") or []}
    ess = {"fresh": "fresh", "woody": "woody", "warm": "amber", "floral": "floral"}
    out = [ess[g["key"]] for g in profile.get("gaps") or [] if g["key"] in ess]
    # with a tiny shelf everything is a gap: lean on the classics first
    # a family counts as covered when its whole cluster is well represented (aquatic + citrus + green are all "fresh")
    cluster_share = {f: sum(share.get(x, 0.0) for x in c) for c in CLUSTERS for f in c}
    rest = sorted((f for f in MAIN_FAMILIES if f not in out), key=lambda f: share.get(f, 0.0))
    low = 0.06 if n_owned >= 6 else 0.12
    for f in rest:
        if share.get(f, 0.0) < low and cluster_share.get(f, 0.0) < 0.18:
            out.append(f)
    return out


def wears(profile: dict) -> int | None:
    """The gender code to leave out of suggestions: a shelf that is >= 70% men's skips women's releases and vice versa."""
    g = profile.get("genders") or {}
    tot = sum(g.values()) or 1
    men, women = g.get("men", 0) / tot, g.get("women", 0) / tot
    if men >= 0.4 and women <= 0.15:
        return cat_mod.GENDERS["women"]
    if women >= 0.4 and men <= 0.15:
        return cat_mod.GENDERS["men"]
    return None


def complements(cat, owned_idx: list[int], profile: dict, exclude: set[int], per_gap: int = 5, max_gaps: int = 3) -> list[dict]:
    """For each missing family: well-loved perfumes strong in it that share notes with what the member already loves."""
    tr = traits_of(cat)
    skip_gender = wears(profile)
    mine = note_profile(cat, owned_idx)
    norm = math.sqrt(sum(v * v for v in mine.values())) or 1.0
    top_notes = sorted(mine, key=lambda j: -mine[j])[:40]
    top_set = set(top_notes)
    pool = popular_pool(cat)
    used: set[int] = set()
    out = []
    for fam in gaps(profile, len(owned_idx))[:max_gaps]:
        cands = []
        for i in pool:
            i = int(i)
            pid = int(cat.p_id[i])
            if pid in exclude or pid in used or cat.p_votes[i] < 250:
                continue
            if skip_gender is not None and int(cat.p_gender[i]) == skip_gender:
                continue
            s = tr.shares(i).get(fam, 0.0)
            if s < 0.38:
                continue
            notes = {int(cat.pn_note[k]) for k in range(int(cat.pn_indptr[i]), int(cat.pn_indptr[i + 1]))}
            shared = [j for j in notes if j in top_set]
            bridge = sum(mine[j] for j in shared) / norm
            quality = float(cat.p_wrating[i]) / 5.0 if cat.p_wrating[i] > 0 else 0.6
            cands.append((0.35 * min(bridge, 1.0) + 0.3 * quality + 0.3 * float(cat.p_pop[i]) + 0.05 * s, i, shared))
        cands.sort(key=lambda t: -t[0])
        items = []
        brands = set()
        for _s, i, shared in cands:
            if cat.brand(i) in brands:   # one per house keeps the row varied
                continue
            brands.add(cat.brand(i))
            used.add(int(cat.p_id[i]))
            shared.sort(key=lambda j: -mine[j])
            names = [cat.note_name[j] for j in shared[:2]]
            why = f"Shares {coll._join(names).lower()} with your shelf" if names else "A new direction for your shelf"
            items.append({**cat.summary(i), "why": why})
            if len(items) >= per_gap:
                break
        if items:
            title, hint = GAP_TITLE[fam]
            out.append({"family": fam, "label": coll.FAMILY_LABEL[fam], "color": coll.FAMILY_COLOR[fam], "title": title,
                        "hint": hint, "items": items})
    return out


def note_of_the_day(cat, month: int, lat: float | None, day: str) -> dict | None:
    m = int(month)
    if lat is not None and lat < -15:
        m = (m + 5) % 12 + 1
    slugs = [s for s in SEASONAL_NOTES.get(m, []) if s in cat.note_index]
    if not slugs:
        return None
    slug = slugs[int(hashlib.sha1(day.encode()).hexdigest()[:6], 16) % len(slugs)]
    return cat.note_obj(cat.note_index[slug])
