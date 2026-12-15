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
