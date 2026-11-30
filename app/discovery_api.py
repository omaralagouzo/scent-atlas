"""Admin API for new-release discovery (review queue, edits, approve / publish, research runs) and the public image route.

Mounted on the admin router (its sign-in, CSRF and host rules). Published candidates join the catalogue the next time
the app starts (discovery.merged_catalog); with RENDER_DEPLOY_HOOK_URL set, publishing starts that restart itself.
"""
from __future__ import annotations

import json
import hmac
import os
import signal
import threading
import time
import urllib.request

import sqlalchemy as sa
from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from pydantic import BaseModel, Field

import catalog as cat_mod
import discovery as dz
import discovery_engine as de
import images
import palette
from userdb import discovery_images, discovery_items, discovery_runs

SORTS = {
    "confidence": (discovery_items.c.overall.desc(), discovery_items.c.id.desc()),
    "newest": (discovery_items.c.id.desc(),),
    "release": (discovery_items.c.release_date.desc(), discovery_items.c.id.desc()),
    "brand": (discovery_items.c.brand, discovery_items.c.name),
}


class Notes(BaseModel):
    top: list[str] = Field(default_factory=list, max_length=25)
    middle: list[str] = Field(default_factory=list, max_length=25)
    base: list[str] = Field(default_factory=list, max_length=25)
    general: list[str] = Field(default_factory=list, max_length=25)


class ItemPatch(BaseModel):
    """Owner edits. A field the owner sets counts as verified (confidence 1)."""
    brand: str | None = Field(default=None, max_length=120)
    name: str | None = Field(default=None, max_length=160)
    concentration: str | None = Field(default=None, max_length=40)
    gender: str | None = Field(default=None, max_length=10)
    release_date: str | None = Field(default=None, max_length=10)
    release_status: str | None = Field(default=None, max_length=10)
    perfumers: list[str] | None = Field(default=None, max_length=8)
    notes: Notes | None = None
    family: str | None = Field(default=None, max_length=80)
    description: str | None = Field(default=None, max_length=600)
    image_url: str | None = Field(default=None, max_length=1000)
    official_url: str | None = Field(default=None, max_length=1000)
    comment: str | None = Field(default=None, max_length=500)


class ApproveBody(BaseModel):
    force: bool = False          # approve even though data is missing / it looks like a duplicate


class RejectBody(BaseModel):
    reason: str | None = Field(default=None, max_length=300)


class DuplicateBody(BaseModel):
    perfume_id: int


class BulkBody(BaseModel):
    ids: list[int] = Field(min_length=1, max_length=1000)
    action: str = Field(pattern="^(approve|reject|restore)$")
    reason: str | None = Field(default=None, max_length=300)
    force: bool = False          # approve: also the incomplete ones / possible duplicates you selected


class RunBody(BaseModel):
    kind: str = Field(pattern="^(discover|complete|full)$")
    segments: list[str] | None = None
    model: str = Field(default="sonnet", pattern="^(sonnet|haiku)$")
    complete_model: str = Field(default="haiku", pattern="^(sonnet|haiku)$")
    budget_usd: float = Field(default=de.DEFAULT_BUDGET_USD, gt=0, le=200)
    max_items: int = Field(default=60, ge=1, le=500)
    since: str = Field(default="2026-07-01", pattern=r"^\d{4}-\d{2}-\d{2}$")


class GapStopBody(BaseModel):
    ids: list[int] = Field(min_length=1, max_length=2000)
    field: str = Field(max_length=20)
    stop: bool = True            # False: search for it again from the next run


class PendingBody(BaseModel):
    field: str = Field(max_length=20)
    accept: bool


class SettingsBody(BaseModel):
    auto_approve: bool


def _j(s, default):
    try:
        return json.loads(s) if s else default
    except ValueError:
        return default


def admin_image_url(iid: int, fetched_at: int | None) -> str | None:
    return f"/api/admin/discovery/images/{iid}.webp?v={fetched_at}" if fetched_at else None


class LiveRefresh:
    """Brings approvals onto the site. The catalogue is loaded once at start (there is no room for a second copy in
    512 MB), so the app restarts once, `delay` seconds (30) after the last approval: several approvals, one restart.

    The restart is a Render deploy when RENDER_DEPLOY_HOOK_URL is set (no downtime). Otherwise, on Render, the app
    stops itself and Render starts it again (about half a minute offline); elsewhere it only logs that a restart is
    due."""

    def __init__(self, ctx, log, delay: float | None = None, restart=None):
        self.ctx, self.log = ctx, log
        self.delay = float(os.environ.get("DISCOVERY_RESTART_DELAY") or 30) if delay is None else delay
        self._restart = restart or self.restart_now
        self._lock = threading.Lock()
        self._timer: threading.Timer | None = None
        self.due_at: float | None = None

    @staticmethod
    def hook() -> str | None:
        h = os.environ.get("RENDER_DEPLOY_HOOK_URL") or ""
        return h if h.startswith("https://") else None

    def mode(self) -> str:
        return "deploy_hook" if self.hook() else ("self_restart" if os.environ.get("RENDER") else "manual")

    RUN_WAIT = 60.0      # while a research run is going, check again this often (a restart would end the run)

    def schedule(self, delay: float | None = None):
        delay = self.delay if delay is None else delay
        with self._lock:
            if self._timer:
                self._timer.cancel()
            self.due_at = time.time() + delay
            self._timer = threading.Timer(delay, self._fire)
            self._timer.daemon = True
            self._timer.start()

    def waiting_for_run(self) -> bool:
        eng = getattr(self.ctx, "discovery_engine", None)
        return bool(eng and eng.running())

    def _fire(self):
        with self._lock:
            self._timer = None
        if self.waiting_for_run():
            self.log.info("new releases: waiting for the research run to finish before going live")
            self.schedule(self.RUN_WAIT)
            return
        try:
            self._restart()
        except Exception as e:   # noqa: BLE001
            self.log.warning("could not restart to publish new releases: %s", e)
            self.due_at = None

    def restart_now(self):
        hook = self.hook()
        if hook:
            urllib.request.urlopen(urllib.request.Request(hook, method="POST"), timeout=15).read()  # noqa: S310
            self.log.info("new releases: deploy hook called, the new catalogue goes live with the deploy")
        elif os.environ.get("RENDER"):
            self.log.info("new releases: restarting so the catalogue includes them")
            self.ctx.restart_requested = True       # server.py exits non-zero after a clean shutdown; Render restarts
            os.kill(os.getpid(), signal.SIGTERM)
        else:
            self.log.info("new releases published: restart the app to show them")
            self.due_at = None


def make_admin_routes(router: APIRouter, ctx, require_admin, log, ip_of):
    store, cat = ctx.store, ctx.cat
    engine = getattr(ctx, "discovery_engine", None) or de.Engine(store, cat)
    ctx.discovery_engine = engine
    live = getattr(ctx, "live_refresh", None) or LiveRefresh(ctx, log)
    ctx.live_refresh = live
    engine.on_live_change = live.schedule     # a run that published or changed live perfumes deploys once it ends
    auth = [Depends(require_admin)]

    def images_of(ids: list[int]) -> dict[int, int]:
        if not ids:
            return {}
        with store.eng.connect() as c:
            return {r.item_id: r.fetched_at for r in c.execute(
                sa.select(discovery_images.c.item_id, discovery_images.c.fetched_at)
                .where(discovery_images.c.item_id.in_(ids)))}

    def dup_out(pid: int | None):
        if pid is None:
            return None
        i = cat.idx_of(pid)
        if i is None:
            return {"id": pid}
        s = cat.summary(i)
        return {k: s.get(k) for k in ("id", "name", "brand", "year", "gender", "image")}

    def note_meta(notes: dict) -> dict:
        """Each note with a colour: its accord's colour when it has one ("Cherry"), else its catalogue family's."""
        meta = {}
        for layer in dz.LAYERS:
            row = []
            for n in notes.get(layer) or []:
                acc = dz.ACCORD_BY_NOTE.get(dz.norm(n))
                j = cat.note_index.get(cat_mod.slugify(n))
                fam = cat.note_family[j] if j is not None else None
                row.append({"name": n, "family": fam,
                            "color": palette.accord_color(acc) if acc else palette.family_color(fam)})
            meta[layer] = row
        return meta

    def out(r: dict, img: int | None, full: bool = False) -> dict:
        notes = _j(r["notes"], {})
        d = {"id": r["id"], "state": r["state"], "brand": r["brand"], "name": r["name"],
             "concentration": r["concentration"], "gender": r["gender"], "release_date": r["release_date"],
             "release_status": r["release_status"], "perfumers": _j(r["perfumers"], []), "notes": notes,
             "note_count": dz.n_notes(notes), "note_meta": note_meta(notes), "family": r["family"], "description": r["description"],
             "image": admin_image_url(r["id"], img), "image_url": r["image_url"], "official_url": r["official_url"],
             "sources": _j(r["sources"], []), "confidence": _j(r["confidence"], {}), "overall": r["overall"],
             "missing": _j(r["missing"], []), "duplicate_of": dup_out(r["duplicate_of"]), "perfume_id": r["perfume_id"],
             "review_note": r["review_note"], "comment": r["comment"], "origin": r["origin"], "attempts": r["attempts"],
             "created_at": r["created_at"], "updated_at": r["updated_at"], "reviewed_at": r["reviewed_at"],
             "published_at": r["published_at"], "approved_by": r.get("approved_by"),
             "image_check": r.get("image_check"), "pending": _j(r.get("pending"), {}),
             "gaps": dz.gap_info(r, img is not None)}
        if r["state"] == "published":
            d["live"] = r["perfume_id"] is not None and cat.idx_of(r["perfume_id"]) is not None
        return d

    def get(iid: int) -> dict:
        with store.eng.connect() as c:
            r = c.execute(sa.select(discovery_items).where(discovery_items.c.id == iid)).mappings().first()
        if not r:
            raise HTTPException(404, "Candidate not found.")
        return dict(r)

    def put(iid: int, **vals):
        vals["updated_at"] = int(time.time())
        with store.eng.begin() as c:
            c.execute(discovery_items.update().where(discovery_items.c.id == iid).values(**vals))

    def one_out(iid: int) -> dict:
        return out(get(iid), images_of([iid]).get(iid), full=True)

    def counts() -> dict:
        with store.eng.connect() as c:
            got = dict(c.execute(sa.select(discovery_items.c.state, sa.func.count())
                                 .group_by(discovery_items.c.state)).all())
        return {s: int(got.get(s, 0)) for s in dz.STATES}

    # ------------------------------------------------------------ queue
    @router.get("/discovery/items", dependencies=auth)
    def list_items(response: Response, state: str = Query("complete", max_length=12), q: str = Query("", max_length=100),
                   sort: str = Query("confidence", max_length=12), limit: int = Query(200, ge=1, le=1000),
                   offset: int = Query(0, ge=0)):
        response.headers["Cache-Control"] = "no-store"
        if state != "all" and state not in dz.STATES:
            raise HTTPException(422, "Unknown state.")
        sel = sa.select(discovery_items)
        if state != "all":
            sel = sel.where(discovery_items.c.state == state)
        for tok in dz.norm(q).split()[:6]:
            sel = sel.where(discovery_items.c.key.like(f"%{tok}%"))
        with store.eng.connect() as c:
            total = int(c.execute(sa.select(sa.func.count()).select_from(sel.subquery())).scalar() or 0)
            rows = [dict(r) for r in c.execute(sel.order_by(*SORTS.get(sort, SORTS["confidence"]))
                                               .limit(limit).offset(offset)).mappings()]
        imgs = images_of([r["id"] for r in rows])
        return {"items": [out(r, imgs.get(r["id"])) for r in rows], "total": total, "counts": counts()}

    @router.get("/discovery/items/{iid}", dependencies=auth)
    def item(iid: int, response: Response):
        response.headers["Cache-Control"] = "no-store"
        return one_out(iid)

    @router.patch("/discovery/items/{iid}", dependencies=auth)
    def edit(iid: int, body: ItemPatch, request: Request):
        r = get(iid)
        if r["state"] == "published":
            raise HTTPException(409, "Unpublish it first to edit.")
        given = body.model_dump(exclude_unset=True)
        raw = {"brand": r["brand"], "name": r["name"], "concentration": r["concentration"], "gender": r["gender"],
               "release_date": r["release_date"], "status": r["release_status"], "perfumers": _j(r["perfumers"], []),
               "notes": _j(r["notes"], {}), "family": r["family"], "description": r["description"],
               "image_url": r["image_url"], "official_url": r["official_url"], "comment": r["comment"]}
        for k, v in given.items():
            raw["status" if k == "release_status" else k] = v
        it = dz.clean_item(raw)
        if not it:
            raise HTTPException(422, "Brand and name are required.")
        if "gender" in given and given["gender"] and not it["gender"]:
            raise HTTPException(422, "Gender is women, men or unisex.")
        if "release_date" in given and given["release_date"] and not it["release_date"]:
            raise HTTPException(422, "Release date is YYYY, YYYY-MM or YYYY-MM-DD.")
        if "image_url" in given and given["image_url"] and not it["image_url"]:
            raise HTTPException(422, "Image URL must start with http:// or https://.")
        key = dz.item_key(it["brand"], it["name"], it["concentration"])
        if key != r["key"]:
            with store.eng.connect() as c:
                if c.execute(sa.select(discovery_items.c.id).where(discovery_items.c.key == key)).first():
                    raise HTTPException(409, "Another candidate already has this brand, name and concentration.")
        conf = _j(r["confidence"], {})
        field_conf = {"brand": "identity", "name": "identity", "concentration": "concentration", "gender": "gender",
                      "release_date": "release_date", "perfumers": "perfumers", "notes": "notes", "image_url": "image"}
        for k in given:
            if k in field_conf and k != "image_url":
                conf[field_conf[k]] = 1.0
        vals = dict(key=key, brand=it["brand"], name=it["name"], concentration=it["concentration"], gender=it["gender"],
                    release_date=it["release_date"], release_status=it["release_status"],
                    perfumers=json.dumps(it["perfumers"]), notes=json.dumps(it["notes"]), family=it["family"],
                    description=it["description"], image_url=it["image_url"], official_url=it["official_url"],
                    comment=it["comment"], confidence=json.dumps(conf))
        put(iid, **vals)
        if "image_url" in given and it["image_url"] != r["image_url"]:
            with store.eng.begin() as c:
                c.execute(discovery_images.delete().where(discovery_images.c.item_id == iid))
            if it["image_url"] and dz.fetch_image(store, iid):
                conf["image"] = 1.0
                put(iid, confidence=json.dumps(conf))
        dz.recompute(store, iid)
        log.info("admin edited discovery item %s from %s", iid, ip_of(request))
        return one_out(iid)

    # ------------------------------------------------------------ decisions
    def approve_one(iid: int, force: bool) -> dict:
        r = get(iid)
        if r["state"] in ("approved", "published"):
            return r
        if r["state"] == "rejected":
            raise HTTPException(409, "Restore it before approving.")
        # anything that isn't a possible duplicate can go live with gaps: the backlog keeps researching them
        if not force and r["state"] == "duplicate":
            raise HTTPException(409, "It looks like a catalogue perfume. Approve anyway with force.")
        if not force and _j(r["confidence"], {}).get("identity", 0.5) < 0.5:
            raise HTTPException(409, "Research could not confirm it exists. Approve anyway with force.")
        now = int(time.time())   # approving publishes: it joins the site's catalogue at the restart that follows
        put(iid, state="published", perfume_id=r["perfume_id"] or dz.ID_BASE + iid, reviewed_at=now, published_at=now,
            review_note=None, approved_by="owner")
        return r

    def reject_one(iid: int, reason: str | None):
        r = get(iid)
        if r["state"] == "published":
            raise HTTPException(409, "Unpublish it first.")
        put(iid, state="rejected", review_note=reason, reviewed_at=int(time.time()))

    def restore_one(iid: int):
        r = get(iid)
        if r["state"] == "published":
            raise HTTPException(409, "Unpublish it first.")
        put(iid, state="duplicate" if r["duplicate_of"] else "incomplete", review_note=None)
        dz.recompute(store, iid)

    @router.post("/discovery/items/{iid}/approve", dependencies=auth)
    def approve(iid: int, body: ApproveBody, request: Request):
        approve_one(iid, body.force)
        live.schedule()
        log.info("admin approved discovery item %s from %s", iid, ip_of(request))
        return one_out(iid)

    @router.post("/discovery/items/{iid}/reject", dependencies=auth)
    def reject(iid: int, body: RejectBody, request: Request):
        reject_one(iid, body.reason)
        log.info("admin rejected discovery item %s from %s", iid, ip_of(request))
        return one_out(iid)

    @router.post("/discovery/items/{iid}/restore", dependencies=auth)
    def restore(iid: int):
        restore_one(iid)
        return one_out(iid)

    @router.post("/discovery/items/{iid}/not-duplicate", dependencies=auth)
    def not_duplicate(iid: int):
        r = get(iid)
        if r["state"] == "published":
            raise HTTPException(409, "Already published.")
        put(iid, duplicate_of=None, state="incomplete" if r["state"] == "duplicate" else r["state"])
        dz.recompute(store, iid)
        return one_out(iid)

    @router.post("/discovery/items/{iid}/duplicate", dependencies=auth)
    def mark_duplicate(iid: int, body: DuplicateBody):
        r = get(iid)
        if r["state"] == "published":
            raise HTTPException(409, "Unpublish it first.")
        if cat.idx_of(body.perfume_id) is None:
            raise HTTPException(422, "Unknown catalogue perfume.")
        put(iid, duplicate_of=body.perfume_id, state="duplicate")
        return one_out(iid)

    @router.post("/discovery/items/{iid}/refetch-image", dependencies=auth)
    def refetch(iid: int):
        r = get(iid)
        if not r["image_url"]:
            raise HTTPException(422, "It has no image URL.")
        if not dz.fetch_image(store, iid, force=True):
            raise HTTPException(502, "Could not download a usable image from that URL.")
        return one_out(iid)

    @router.post("/discovery/bulk", dependencies=auth)
    def bulk(body: BulkBody, request: Request):
        done, failed = [], []
        for iid in dict.fromkeys(body.ids):
            try:
                if body.action == "approve":
                    approve_one(iid, body.force)
                elif body.action == "reject":
                    reject_one(iid, body.reason)
                else:
                    restore_one(iid)
                done.append(iid)
            except HTTPException as e:
                failed.append({"id": iid, "error": e.detail})
        if body.action == "approve" and done:
            live.schedule()
        log.info("admin bulk %s on %s discovery items from %s", body.action, len(done), ip_of(request))
        return {"done": done, "failed": failed, "counts": counts()}

    # ------------------------------------------------------------ publishing
    def pending_restart() -> int:
        return sum(1 for r in dz.published_rows(store) if cat.idx_of(r["perfume_id"] or 0) is None)

    @router.post("/discovery/publish", dependencies=auth)
    def publish(request: Request):
        """Publish anything left in "approved" (approving now publishes directly) and bring it live."""
        now = int(time.time())
        with store.eng.begin() as c:
            n = c.execute(discovery_items.update().where(discovery_items.c.state == "approved")
                          .values(state="published", published_at=now, updated_at=now)).rowcount
        if n or pending_restart():
            live.schedule()
        log.info("admin published %s discovery items from %s", n, ip_of(request))
        return {"published": n, "pending_restart": pending_restart(), "live": live_out(), "counts": counts()}

    @router.post("/discovery/items/{iid}/unpublish", dependencies=auth)
    def unpublish(iid: int, request: Request):
        """Take it off the site (at the restart that follows) and back into the queue."""
        r = get(iid)
        if r["state"] not in ("published", "approved"):
            raise HTTPException(409, "It is not published.")
        put(iid, state="duplicate" if r["duplicate_of"] else "incomplete", published_at=None)
        dz.recompute(store, iid)
        live.schedule()
        log.info("admin unpublished discovery item %s from %s", iid, ip_of(request))
        return one_out(iid)

    def live_out() -> dict:
        return {"mode": live.mode(), "due_at": int(live.due_at) if live.due_at else None,
                "waiting_for_run": bool(live.due_at) and live.waiting_for_run()}

    # ------------------------------------------------------------ runs
    def run_out(r: dict, full: bool = False) -> dict:
        d = {"id": r["id"], "kind": r["kind"], "status": r["status"], "model": r["model"], "params": _j(r["params"], {}),
             "stats": _j(r["stats"], {}), "error": r["error"], "created_at": r["created_at"],
             "started_at": r["started_at"], "finished_at": r["finished_at"]}
        if full:
            d["log"] = (r["log"] or "").splitlines()[-200:]
        return d

    @router.get("/discovery/config", dependencies=auth)
    def config(response: Response):
        response.headers["Cache-Control"] = "no-store"
        with store.eng.connect() as c:
            n_pending = sum(1 for (p,) in c.execute(sa.select(discovery_items.c.pending)
                                                    .where(discovery_items.c.pending.is_not(None))) if _j(p, {}))
        return {"engine_ready": engine.ready(), "running": engine.running(), "deploy_hook": bool(live.hook()),
                "pending_restart": pending_restart(), "live": live_out(), "counts": counts(),
                "auto_approve": dz.auto_approve_on(store), "pending_changes": n_pending,
                "backlog": backlog_counts(backlog_rows()),
                "segments": [{"key": s["key"], "title": s["title"]} for s in de.SEGMENTS],
                "models": {"sonnet": de.MODELS["sonnet"], "haiku": de.MODELS["haiku"]},
                "default_budget_usd": de.DEFAULT_BUDGET_USD}

    @router.get("/discovery/runs", dependencies=auth)
    def runs(response: Response, limit: int = Query(30, ge=1, le=200)):
        response.headers["Cache-Control"] = "no-store"
        with store.eng.connect() as c:
            rows = [dict(r) for r in c.execute(sa.select(discovery_runs).order_by(discovery_runs.c.id.desc())
                                               .limit(limit)).mappings()]
        return {"runs": [run_out(r) for r in rows], "running": engine.running()}

    @router.get("/discovery/runs/{rid}", dependencies=auth)
    def run(rid: int, response: Response):
        response.headers["Cache-Control"] = "no-store"
        with store.eng.connect() as c:
            r = c.execute(sa.select(discovery_runs).where(discovery_runs.c.id == rid)).mappings().first()
        if not r:
            raise HTTPException(404, "Run not found.")
        return run_out(dict(r), full=True)

    @router.post("/discovery/runs", dependencies=auth)
    def start(body: RunBody, request: Request):
        if not engine.ready():
            raise HTTPException(409, "Set ANTHROPIC_API_KEY on the server to run research from here.")
        try:
            rid = engine.start(body.kind, segments=body.segments, model=body.model, complete_model=body.complete_model,
                               budget_usd=body.budget_usd, max_items=body.max_items, since=body.since)
        except RuntimeError as e:
            raise HTTPException(409, str(e))
        except ValueError as e:
            raise HTTPException(422, str(e))
        log.info("admin started discovery run %s (%s) from %s", rid, body.kind, ip_of(request))
        return run(rid, Response())

    @router.post("/discovery/scheduled")
    def scheduled(request: Request, min_hours: float = Query(60, ge=0, le=24 * 30),
                  budget_usd: float = Query(5.0, gt=0, le=50)):
        """Machine trigger for the recurring research run (a cron job calls it; no admin session, a bearer token).
        Off unless DISCOVERY_CRON_TOKEN (24+ chars) is set. Starts a `full` run (discover new releases, then fill the
        gaps of incomplete ones) with default settings and a `budget_usd` cap, unless one is going or one started
        within `min_hours` (a daily cron + min_hours=60 = one run every 3 days)."""
        token = os.environ.get("DISCOVERY_CRON_TOKEN") or ""
        given = (request.headers.get("authorization") or "").removeprefix("Bearer ").strip()
        if len(token) < 24 or not hmac.compare_digest(given.encode(), token.encode()):
            raise HTTPException(404, "Not found.")
        if not engine.ready():
            raise HTTPException(409, "Set ANTHROPIC_API_KEY on the server to run research.")
        if engine.running():
            return {"started": False, "reason": "a run is already going", "running": engine.running()}
        with store.eng.connect() as c:
            last = c.execute(sa.select(sa.func.max(discovery_runs.c.created_at))
                             .where(discovery_runs.c.kind != "import")).scalar()
        if last and time.time() - last < min_hours * 3600:
            return {"started": False, "reason": f"last run started {round((time.time() - last) / 3600, 1)}h ago"}
        body = RunBody(kind="full", budget_usd=budget_usd)
        rid = engine.start(body.kind, segments=body.segments, model=body.model, complete_model=body.complete_model,
                           budget_usd=body.budget_usd, max_items=body.max_items, since=body.since)
        log.info("scheduled discovery run %s started (from %s)", rid, ip_of(request))
        return {"started": True, "run": run(rid, Response())}

    @router.post("/discovery/runs/{rid}/cancel", dependencies=auth)
    def cancel(rid: int, request: Request):
        if not engine.cancel(rid):
            raise HTTPException(409, "That run is not going.")
        log.info("admin cancelled discovery run %s from %s", rid, ip_of(request))
        return {"ok": True}

    # ------------------------------------------------------------ the backlog
    def backlog_rows() -> list[tuple[dict, bool]]:
        with store.eng.connect() as c:
            rows = [dict(r) for r in c.execute(sa.select(discovery_items).where(
                discovery_items.c.state.in_(("published", "incomplete", "complete")))).mappings()]
        imgs = images_of([r["id"] for r in rows])
        return [(r, r["id"] in imgs) for r in rows]

    def backlog_counts(rows) -> dict:
        out = {f: {"live": 0, "queue": 0, "searching": 0, "stopped": 0} for f in dz.GAP_FIELDS}
        for r, has_img in rows:
            for f, g in dz.gap_info(r, has_img).items():
                out[f]["live" if r["state"] == "published" else "queue"] += 1
                out[f]["stopped" if g["stopped"] else "searching"] += 1
        return out

    @router.get("/discovery/backlog", dependencies=auth)
    def backlog(response: Response, field: str = Query("notes", max_length=20),
                scope: str = Query("live", pattern="^(live|queue|all)$"),
                status: str = Query("all", pattern="^(all|searching|stopped)$")):
        """Perfumes still missing `field` (notes: fewer than 3), with how long they have been live like that, how often
        research looked, when it looks next, and whether the search was stopped (by the owner or after empty tries)."""
        response.headers["Cache-Control"] = "no-store"
        if field not in dz.GAP_FIELDS:
            raise HTTPException(422, "Unknown field.")
        rows = backlog_rows()
        imgs = images_of([r["id"] for r, has_img in rows if has_img])
        now = int(time.time())
        items = []
        for r, has_img in rows:
            g = dz.gap_info(r, has_img).get(field)
            if g is None:
                continue
            is_live = r["state"] == "published"
            if (scope == "live" and not is_live) or (scope == "queue" and is_live):
                continue
            if (status == "searching" and g["stopped"]) or (status == "stopped" and not g["stopped"]):
                continue
            notes = _j(r["notes"], {})
            items.append({"id": r["id"], "brand": r["brand"], "name": r["name"], "concentration": r["concentration"],
                          "state": r["state"], "perfume_id": r["perfume_id"], "published_at": r["published_at"],
                          "days_live": (now - r["published_at"]) // 86400 if r["published_at"] else None,
                          "created_at": r["created_at"], "note_count": dz.n_notes(notes),
                          "image": admin_image_url(r["id"], imgs.get(r["id"])),
                          "gap": g, "approved_by": r.get("approved_by")})
        items.sort(key=lambda x: (x["published_at"] or x["created_at"] or 0))     # longest waiting first
        return {"field": field, "items": items, "counts": backlog_counts(rows)}

    @router.post("/discovery/backlog/stop", dependencies=auth)
    def backlog_stop(body: GapStopBody, request: Request):
        try:
            n = dz.set_gap_stopped(store, body.ids, body.field, body.stop)
        except ValueError:
            raise HTTPException(422, "Unknown field.")
        log.info("admin %s the %s search for %s perfumes from %s", "stopped" if body.stop else "resumed",
                 body.field, n, ip_of(request))
        return {"changed": n}

    # ------------------------------------------------------------ changes waiting for review (live perfumes)
    @router.get("/discovery/pending", dependencies=auth)
    def pending_list(response: Response):
        response.headers["Cache-Control"] = "no-store"
        with store.eng.connect() as c:
            rows = [dict(r) for r in c.execute(sa.select(discovery_items).where(discovery_items.c.pending.is_not(None))
                                               .where(discovery_items.c.pending != "{}")
                                               .order_by(discovery_items.c.updated_at.desc())).mappings()]
        imgs = images_of([r["id"] for r in rows])
        return {"items": [out(r, imgs.get(r["id"])) for r in rows if _j(r["pending"], {})]}

    @router.post("/discovery/items/{iid}/pending", dependencies=auth)
    def pending_decide(iid: int, body: PendingBody, request: Request):
        get(iid)
        found, changed = dz.apply_pending(store, iid, body.field, body.accept)
        if not found:
            raise HTTPException(404, "No such change waiting.")
        if body.accept and body.field == "image_url":
            if not dz.fetch_image(store, iid, force=True):
                raise HTTPException(502, "Could not download a usable image from that URL.")
        if changed and get(iid)["state"] == "published":
            live.schedule()
        log.info("admin %s the %s change of discovery item %s from %s", "accepted" if body.accept else "dismissed",
                 body.field, iid, ip_of(request))
        return one_out(iid)

    @router.post("/discovery/settings", dependencies=auth)
    def settings(body: SettingsBody, request: Request):
        store.set_meta(dz.AUTO_APPROVE_META, "1" if body.auto_approve else "0")
        log.info("admin turned auto-approval %s from %s", "on" if body.auto_approve else "off", ip_of(request))
        return {"auto_approve": dz.auto_approve_on(store)}

    # ------------------------------------------------------------ admin image preview
    @router.get("/discovery/images/{iid}.webp", dependencies=auth)
    def admin_image(iid: int):
        with store.eng.connect() as c:
            r = c.execute(sa.select(discovery_images.c.data, discovery_images.c.mime)
                          .where(discovery_images.c.item_id == iid)).first()
        if not r:
            raise HTTPException(404, "No image.")
        return Response(r.data, media_type=r.mime or "image/webp", headers={"Cache-Control": "private, max-age=86400"})


def add_public_routes(app, store, cat, source: str | None = None, cache_dir=None):
    """/img/discovery/{id}.webp: the stored image of a published candidate (a drawn bottle when it has none), and
    /api/catalog/additions: the published list another environment can follow (see discovery.synced_rows).
    With `source` set, this environment follows that list: its images come from there too."""

    @app.get("/api/catalog/additions")
    def catalog_additions(response: Response):
        response.headers["Cache-Control"] = "public, max-age=60"
        return dz.export_published(store)

    @app.get("/img/discovery/{iid}.webp")
    def discovery_image(iid: int):
        if source:
            data = dz.source_image(source, iid, cache_dir)
            if not data:
                raise HTTPException(404, "Not found.")
            return Response(data, media_type="image/webp", headers={"Cache-Control": "public, max-age=86400"})
        with store.eng.connect() as c:
            r = c.execute(sa.select(discovery_items.c.state, discovery_items.c.brand, discovery_items.c.name,
                                    discovery_images.c.data, discovery_images.c.mime)
                          .select_from(discovery_items.outerjoin(discovery_images,
                                                                 discovery_images.c.item_id == discovery_items.c.id))
                          .where(discovery_items.c.id == iid)).first()
        if not r or r.state != "published":
            raise HTTPException(404, "Not found.")
        if r.data:
            return Response(r.data, media_type=r.mime or "image/webp", headers={"Cache-Control": "public, max-age=86400"})
        svg = images.bottle_svg(r.brand, r.name, palette.DEFAULT_ACCENT, str(dz.ID_BASE + iid))
        return Response(svg, media_type="image/svg+xml", headers={"Cache-Control": "public, max-age=3600"})
