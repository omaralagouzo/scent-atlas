"""Home page: what to wear now (time of day + weather), rounding out the shelf, and the weather proxy.   cd app && python -m pytest -q"""
from __future__ import annotations

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from test_api import img_server, tiny_db  # noqa: E402,F401  (shared fixtures)
from test_accounts import H, app, c, signup  # noqa: E402,F401

import home  # noqa: E402


def fake_weather(temp, code=0, is_day=1):
    return lambda url: {"utc_offset_seconds": 14400, "timezone": "Asia/Dubai",
                        "current": {"temperature_2m": temp, "apparent_temperature": temp, "relative_humidity_2m": 50,
                                    "weather_code": code, "is_day": is_day, "wind_speed_10m": 9},
                        "daily": {"temperature_2m_max": [temp + 2], "temperature_2m_min": [temp - 4],
                                  "sunrise": ["2026-12-15T06:58"], "sunset": ["2026-12-15T17:32"]}}


def test_parse_weather_and_cache():
    home._wcache.clear()
    calls = []

    def fetch(url):
        calls.append(url)
        return fake_weather(31, code=63)(url)

    w = home.weather(25.204, 55.27, fetch)
    assert w["temp"] == 31 and w["kind"] == "rain" and w["label"] == "rain" and w["high"] == 33
    assert home.weather(25.21, 55.27, fetch) is w and len(calls) == 1       # same ~10 km cell: cached
    assert "api.open-meteo.com" in calls[0] and "latitude=25.2" in calls[0]
    home._wcache.clear()
    assert home.weather(1, 2, lambda url: (_ for _ in ()).throw(OSError("down"))) is None


def test_moment_weight_follows_temperature_and_hour():
    hot = home.moment(14, 7, {"feels": 38, "humidity": 80, "kind": "clear"})
    cold_night = home.moment(23, 1, {"feels": -3, "humidity": 40, "kind": "snow"})
    assert hot["ideal_weight"] < 0.15 < cold_night["ideal_weight"] and cold_night["ideal_weight"] > 0.8
    assert hot["sprays"] < cold_night["sprays"] and cold_night["affinity"]["gourmand"] >= 0.9
    assert home.moment(8, 12, None)["daypart"] == "morning" and home.moment(8, 12, None)["estimated"]
    assert home.daypart(3)[0] == home.daypart(23)[0] == "night" and home.daypart(18)[0] == "evening"
    assert home.season_of(1, 50) == "winter" and home.season_of(1, -35) == "summer"


def test_home_for_visitors(c):
    r = c.get("/api/home?hour=21&month=12")
    assert r.status_code == 200
    d = r.json()
    assert d["signed_in"] is False and d["context"]["daypart"] == "evening" and d["context"]["estimated"]
    assert "pick" not in d and isinstance(d["catalogue_pick"], list)


def test_home_picks_from_the_shelf(c, monkeypatch):
    monkeypatch.setattr(home, "_get", fake_weather(12))
    monkeypatch.setattr("geo.reverse", lambda lat, lng: {"city": "Testville"})
    home._wcache.clear()
    signup(c)
    for pid in (1, 2, 3, 4):
        assert c.post("/api/me/collection", headers=H, json={"perfume_id": pid}).status_code == 200
    c.put("/api/me/perfumes/5", headers=H, json={"status": "wishlist"})
    d = c.get("/api/home?lat=25.2&lng=55.3").json()
    assert d["owned"] == 4 and d["context"]["weather"]["temp"] == 12 and d["context"]["place"] == "Testville"
    items = d["pick"]["items"] if d["pick"] else []
    for it in items:
        assert it["id"] in (1, 2, 3, 4) and 0 < it["match"] < 1 and "Testville" in it["reason"]
    assert [p["id"] for p in d["wishlist"]] == [5]
    for g in d["complements"]:
        assert all(p["id"] not in (1, 2, 3, 4, 5) for p in g["items"])
    # a bottle worn recently steps back
    if len(items) > 1:
        first = items[0]["id"]
        again = c.get(f"/api/home?lat=25.2&lng=55.3&recent={first}").json()
        assert again["pick"]["items"][0]["id"] != first
    assert c.get("/api/home?lat=999&lng=0").json()["context"]["weather"] is None   # invalid point: no lookup


def dubai_december(temp, hour_offset_ok=True):
    """Open-Meteo shaped answer with five past days of a Dubai December (lows ~19, highs ~27) and today."""
    import datetime as dt
    today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=4)).date()
    days = [(today - dt.timedelta(days=k)).isoformat() for k in range(5, -1, -1)]
    return lambda url: {"utc_offset_seconds": 14400, "timezone": "Asia/Dubai",
                        "current": {"temperature_2m": temp, "apparent_temperature": temp, "relative_humidity_2m": 60,
                                    "weather_code": 0, "is_day": 0, "wind_speed_10m": 8},
                        "daily": {"time": days, "temperature_2m_max": [27, 26, 28, 27, 26, 27],
                                  "temperature_2m_min": [19, 18, 20, 19, 19, 19],
                                  "sunrise": ["06:58"] * 6, "sunset": ["17:32"] * 6}}


def test_dubai_22_at_2am_in_december_reads_cool():
    home._wcache.clear()
    urls = []
    fetch = dubai_december(22)
    w = home.weather(25.2, 55.27, lambda u: (urls.append(u), fetch(u))[1])
    assert "past_days=5" in urls[0]
    assert w["recent_low"] == 19 and 26 <= w["recent_high"] <= 27.5 and w["high"] == 27 and w["low"] == 19
    m = home.moment(2, 12, w, 25.2)
    assert m["feel"] == "cool", m
    assert m["sprays"] >= 4 and m["daypart"] == "night"
    # the same 22 degrees on a London July afternoon (recent 13-23) is warm, and needs fewer sprays
    london = {"feels": 22, "humidity": 55, "kind": "clear", "recent_low": 13, "recent_high": 23}
    lm = home.moment(15, 7, london, 51.5)
    assert lm["feel"] in ("warm", "hot") and lm["sprays"] < m["sprays"] and lm["ideal_weight"] < m["ideal_weight"]
    # extremes stay absolute: 41 degrees is hot even where 42 is normal; -3 is freezing anywhere
    assert home.moment(15, 7, {"feels": 41, "humidity": 40, "kind": "clear", "recent_low": 31, "recent_high": 42}, 25)["sprays"] == 2
    assert home.moment(8, 1, {"feels": -3, "humidity": 40, "kind": "snow", "recent_low": -8, "recent_high": -1}, 60)["feel"] in ("freezing", "cold")


def test_reason_names_the_local_range(c, monkeypatch):
    monkeypatch.setattr(home, "_get", dubai_december(22))
    monkeypatch.setattr("geo.reverse", lambda lat, lng: {"city": "Dubai"})
    home._wcache.clear()
    d = c.get("/api/home?lat=25.2&lng=55.27").json()
    assert d["context"]["feel"] in ("cool", "mild", "warm", "cold", "hot", "freezing", "scorching")
    for p in d["catalogue_pick"]:
        assert "for here, where it has been 19–27°" in p["reason"]


def test_wear_log_add_layer_undo(c):
    import datetime as dt
    assert c.get("/api/me/wears").status_code == 401
    signup(c)
    day = dt.datetime.now(dt.timezone.utc).date().isoformat()
    r = c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 1, "sprays": 4}], "day": day})
    assert r.status_code == 201
    d = r.json()
    assert [w["perfume"]["id"] for w in d["today"]] == [1] and d["today"][0]["sprays"] == 4 and d["streak"] == 1
    # a layered pair shares a group
    d = c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 2, "sprays": 2}, {"perfume_id": 3, "sprays": 1}],
                                                  "layered": True, "day": day}).json()
    pair = [w for w in d["today"] if w["perfume"]["id"] in (2, 3)]
    assert len(pair) == 2 and pair[0]["layer_group"] and pair[0]["layer_group"] == pair[1]["layer_group"]
    assert d["week"] == 3 and d["days_worn_week"] == 1
    # validation
    assert c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 999999}]}).status_code == 404
    assert c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 1, "sprays": 0}]}).status_code == 422
    assert c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 2}, {"perfume_id": 2}], "layered": True}).status_code == 400
    assert c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 1}] * 3}).status_code == 422
    # undo one of the pair: the other stays, no longer layered
    d = c.delete(f"/api/me/wears/{pair[0]['id']}?day={day}", headers=H).json()
    left = [w for w in d["today"] if w["perfume"]["id"] in (2, 3)]
    assert len(left) == 1 and left[0]["layer_group"] is None
    assert c.delete(f"/api/me/wears/{pair[0]['id']}", headers=H).status_code == 404
    # the home payload carries today's wears; a far-off day falls back to today
    h = c.get(f"/api/home?day={day}").json()
    assert len(h["wears"]["today"]) == 2
    far = c.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 4}], "day": "1999-01-01"}).json()
    assert any(w["perfume"]["id"] == 4 and w["day"] == far["created"][0]["day"] for w in far["today"])


def test_wears_are_private_and_rotate_the_pick(app):
    from fastapi.testclient import TestClient
    import datetime as dt
    a, b = TestClient(app), TestClient(app)
    signup(a, "alice")
    signup(b, "bobby")
    a.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": 1}]})
    assert b.get("/api/me/wears").json()["today"] == []
    wid = a.get("/api/me/wears").json()["today"][0]["id"]
    assert b.delete(f"/api/me/wears/{wid}", headers=H).status_code == 404
    # yesterday's wear makes that bottle step back today
    for pid in (1, 2, 3, 4):
        b.post("/api/me/collection", headers=H, json={"perfume_id": pid})
    first = b.get("/api/home?hour=20&month=12").json()["pick"]
    if first and len(first["items"]) > 1:
        top = first["items"][0]["id"]
        yesterday = (dt.datetime.now(dt.timezone.utc).date() - dt.timedelta(days=1)).isoformat()
        b.post("/api/me/wears", headers=H, json={"items": [{"perfume_id": top}], "day": yesterday})
        assert b.get("/api/home?hour=20&month=12").json()["pick"]["items"][0]["id"] != top
