"""The home page API: /api/home (what to wear now, gaps on the shelf, daily picks) and /api/weather."""
from __future__ import annotations

import datetime as dt

from fastapi import APIRouter, Depends, Query, Response

import collection
import geo
import home
import layering as L
import similarity as sim


def make_router(ctx, current_user, require_user) -> APIRouter:
    store, cat = ctx.store, ctx.cat
    router = APIRouter()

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
        day = day or now.date().isoformat()
        m = home.moment(hour, month, wx, lat)
        recent_ids = {int(x) for x in recent.split(",") if x.strip().isdigit()}
        ctx_out = {"weather": wx, "place": place, "hour": hour, "month": month, "day": day,
                   **{k: v for k, v in m.items() if k != "affinity"}}
        out = {"context": ctx_out, "signed_in": bool(user), "note": home.note_of_the_day(cat, month, lat, day)}
        if not user:
            out["catalogue_pick"] = home.catalogue_pick(cat, m, wx, place, day, set())
            return out

        uid = user["id"]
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
