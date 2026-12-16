"""The home page API: /api/home (what to wear now, gaps on the shelf, daily picks) and /api/weather."""
from __future__ import annotations

import datetime as dt

import re

from fastapi import APIRouter, Depends, HTTPException, Query, Response
from pydantic import BaseModel, Field

import collection
import geo
import home
import layering as L
import similarity as sim


DAY_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


class WearItem(BaseModel):
    perfume_id: int
    sprays: int = Field(3, ge=1, le=20)


class WearBody(BaseModel):
    items: list[WearItem] = Field(min_length=1, max_length=2)
    layered: bool = False
    day: str | None = Field(None, max_length=10)


def valid_day(day: str | None) -> str:
    """The member's local date: accepted within a day of the server's UTC date (time zones), else today in UTC."""
    today = dt.datetime.now(dt.timezone.utc).date()
    if day and DAY_RE.match(day):
        try:
            d = dt.date.fromisoformat(day)
        except ValueError:
            d = None
        if d and abs((d - today).days) <= 1:
            return d.isoformat()
    return today.isoformat()


def make_router(ctx, current_user, require_user) -> APIRouter:
    store, cat = ctx.store, ctx.cat
    router = APIRouter()

    # ---- wear log ---------------------------------------------------------------------------------------------
    def wear_out(r):
        i = cat.idx_of(r["perfume_id"])
        if i is None:
            return None
        s = cat.summary(i)
        return {"id": int(r["id"]), "day": r["day"], "sprays": int(r["sprays"]), "layer_group": r["layer_group"],
                "perfume": {k: s[k] for k in ("id", "name", "brand", "image", "accords") if k in s}}

    def wears_summary(uid: int, day: str) -> dict:
        since = (dt.date.fromisoformat(day) - dt.timedelta(days=29)).isoformat()
        rows = [w for w in (wear_out(r) for r in store.list_wears(uid, since)) if w]
        week_start = (dt.date.fromisoformat(day) - dt.timedelta(days=6)).isoformat()
        week = [w for w in rows if w["day"] >= week_start]
        counts: dict[int, int] = {}
        for w in rows:
            counts[w["perfume"]["id"]] = counts.get(w["perfume"]["id"], 0) + 1
        top = max(counts, key=counts.get) if counts else None
        days = sorted({w["day"] for w in rows}, reverse=True)
        streak, cur = 0, dt.date.fromisoformat(day)
        if days and days[0] != day:          # a streak still counts until the end of today
            cur -= dt.timedelta(days=1)
        for d in days:
            if d == cur.isoformat():
                streak += 1
                cur -= dt.timedelta(days=1)
            elif d < cur.isoformat():
                break
        return {"today": [w for w in rows if w["day"] == day], "week": len(week), "streak": streak,
                "days_worn_week": len({w["day"] for w in week}),
                "top": next((w["perfume"] for w in rows if w["perfume"]["id"] == top), None) if top else None,
                "top_count": counts.get(top, 0) if top else 0}

    @router.get("/me/wears")
    def list_wears(response: Response, day: str | None = Query(None, max_length=10), user=Depends(require_user)):
        response.headers["Cache-Control"] = "no-store"
        return wears_summary(user["id"], valid_day(day))

    @router.post("/me/wears", status_code=201)
    def add_wears(body: WearBody, user=Depends(require_user)):
        day = valid_day(body.day)
        ids = [it.perfume_id for it in body.items]
        if any(cat.idx_of(pid) is None for pid in ids):
            raise HTTPException(404, "perfume not found")
        if len(set(ids)) != len(ids):
            raise HTTPException(400, "a layered pair needs two different perfumes")
        try:
            rows = store.add_wears(user["id"], [(it.perfume_id, it.sprays) for it in body.items], day,
                                   layered=body.layered and len(ids) == 2)
        except ValueError:
            raise HTTPException(429, "That is a lot of perfume for one day. Undo one first.")
        return {"created": [w for w in (wear_out(r) for r in rows) if w], **wears_summary(user["id"], day)}

    @router.delete("/me/wears/{wid}")
    def delete_wear(wid: int, day: str | None = Query(None, max_length=10), user=Depends(require_user)):
        if not store.delete_wear(user["id"], wid):
            raise HTTPException(404, "wear not found")
        return wears_summary(user["id"], valid_day(day))

    def place_of(lat, lng) -> str | None:
        try:
            r = geo.reverse(lat, lng)
        except Exception:
            return None
        return (r.get("city") or r.get("area") or r.get("region")) if r else None

    def where(lat, lng, place):
        ok = lat is not None and lng is not None and geo.valid_point(lat, lng)
        if not ok:
            return None, None, None
        wx = home.weather(lat, lng)
        return wx, (place or place_of(lat, lng)), (round(lat, 2), round(lng, 2))

    @router.get("/weather")
    def get_weather(lat: float, lng: float, response: Response, place: str | None = Query(None, max_length=80)):
        response.headers["Cache-Control"] = "private, max-age=300"
        wx, place, _pt = where(lat, lng, place)
        return {"weather": wx, "place": place}

    @router.get("/home")
    def get_home(response: Response, lat: float | None = None, lng: float | None = None,
                 hour: int | None = Query(None, ge=0, le=23), month: int | None = Query(None, ge=1, le=12),
                 day: str | None = Query(None, max_length=10), place: str | None = Query(None, max_length=80),
                 recent: str = Query("", max_length=400), user=Depends(current_user)):
        """Everything the home page shows. hour / month / day are the visitor's local clock (the weather's own
        timezone wins when a location is given); recent = ids worn in the last few days (kept in the browser)."""
        response.headers["Cache-Control"] = "no-store"
        wx, place, _pt = where(lat, lng, place)
        now = dt.datetime.now(dt.timezone.utc)
        if wx:
            hour, month = wx["local_hour"], wx["local_month"]
        hour = now.hour if hour is None else hour
        month = now.month if month is None else month
        # the member's own date (their wear log follows their clock); the weather place's date only without one
        day = valid_day(day) if day else (wx["local_day"] if wx and wx.get("local_day") else valid_day(None))
        m = home.moment(hour, month, wx, lat)
        recent_ids = {int(x) for x in recent.split(",") if x.strip().isdigit()}
        ctx_out = {"weather": wx, "place": place, "hour": hour, "month": month, "day": day,
                   **{k: v for k, v in m.items() if k != "affinity"}}
        out = {"context": ctx_out, "signed_in": bool(user), "note": home.note_of_the_day(cat, month, lat, day)}
        if not user:
            out["catalogue_pick"] = home.catalogue_pick(cat, m, wx, place, day, set())
            return out

        uid = user["id"]
        # bottles worn in the last three days (not today) step back so the pick rotates through the shelf
        three = (dt.date.fromisoformat(day) - dt.timedelta(days=3)).isoformat()
        recent_ids |= {int(r["perfume_id"]) for r in store.list_wears(uid, three, 100) if r["day"] != day}
        out["wears"] = wears_summary(uid, day)
        rows = [r for r in store.list_status(uid, "owned") if cat.idx_of(r["perfume_id"]) is not None]
        statuses = store.list_status(uid)
        known = {int(r["perfume_id"]) for r in statuses}
        owned_idx = [cat.idx_of(r["perfume_id"]) for r in rows]
        profile = collection.build(cat, rows)
        pick = home.pick_for_moment(cat, rows, m, wx, place, recent_ids, day)
        out["owned"] = len(rows)
        out["archetype"] = profile.get("archetype")
        out["families"] = profile.get("families", [])[:5] if rows else []
        out["pick"] = pick
        if not pick:
            out["catalogue_pick"] = home.catalogue_pick(cat, m, wx, place, day, known)

        # bottles that round out the shelf
        out["complements"] = home.complements(cat, owned_idx, profile, known) if rows else []

        # because you love <one of the top 3, rotated daily>
        ranked = sorted((r for r in rows if r.get("rank_pos")), key=lambda r: r["rank_pos"])[:3] or rows[:3]
        if ranked:
            anchor = ranked[int(home._jitter(day, 0) * len(ranked)) % len(ranked)]
            ai = cat.idx_of(anchor["perfume_id"])
            res, _acc = sim.similar_to_perfume(cat, ai, cat.p_votes >= 250, 0, 40)
            items, same_house = [], 0
            for i, sc in zip(res.idx, res.score):
                i = int(i)
                if int(cat.p_id[i]) in known or cat.p_nlinks[i]:
                    continue
                if cat.p_brand_idx[i] == cat.p_brand_idx[ai]:
                    same_house += 1
                    if same_house > 2:
                        continue
                items.append({**cat.summary(i), "score": round(float(sc), 3)})
                if len(items) >= 8:
                    break
            out["because"] = {"anchor": cat.summary(ai), "items": items}

        # one layering idea for tonight, using today's pick when it pairs with something on the shelf
        out["layer"] = None
        if len(owned_idx) >= 2:
            try:
                pairs = L.within(cat, owned_idx[:40], limit=40)
            except Exception:
                pairs = []
            if pairs:
                pid0 = pick["items"][0]["id"] if pick else None
                with_pick = [p for p in pairs if pid0 in (int(cat.p_id[p[0]]), int(cat.p_id[p[1]]))]
                i, j, b = (with_pick or pairs)[int(home._jitter(day, 1) * min(len(with_pick or pairs), 3))]
                out["layer"] = {"a": cat.summary(i), "b": cat.summary(j), "pair": b}

        wish = [r for r in statuses if r.get("status") == "wishlist" and cat.idx_of(r["perfume_id"]) is not None]
        wish.sort(key=lambda r: -r["updated_at"])
        out["wishlist"] = [cat.summary(cat.idx_of(r["perfume_id"])) for r in wish[:10]]
        return out

    return router
