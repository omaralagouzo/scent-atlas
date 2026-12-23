"""Twin links for published new releases (perfumes with ids from discovery.ID_BASE up).

The catalogue's own twin links (perfume_dupes) come from pipeline/tagging and only cover catalogue perfumes. A
perfume published from the New releases queue gets its id when it is published, so its links are kept by name in
data/discovery/twins/*.json and added to the merged catalogue copy each time it is built (see
discovery.merged_catalog()).

A file is a list of {"brand", "name", "concentration", "dupe_of": [{"target_id", "confidence", "basis",
"sources", ...}], "is_original": bool}. A record matches a published perfume with the same brand, name and
concentration (case, accents and punctuation ignored; "EDP" = "Eau de Parfum"), or with the same brand and name when
only one record has them. Links to a perfume that isn't in the catalogue are skipped. Standard library only.
"""
from __future__ import annotations

import json
import re
import sqlite3
import unicodedata
from pathlib import Path

CONFIDENCE = ("low", "medium", "high")
BASIS = ("name", "community", "brand_stated", "web")
MAX_LINKS = 6


def _norm(s: str | None) -> str:
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def _conc(c: str | None) -> str:
    k = _norm(c)
    if "extrait" in k:
        return "extrait"
    if k in ("edp", "eau de parfum"):
        return "edp"
    if k in ("edt", "eau de toilette"):
        return "edt"
    if k in ("edc", "eau de cologne", "cologne"):
        return "edc"
    return k


def load_twins(folder: Path | None) -> tuple[dict, dict]:
    """(by brand|name|concentration, by brand|name -> [records]) from every *.json in folder."""
    full: dict = {}
    loose: dict = {}
    if folder is None or not Path(folder).is_dir():
        return full, loose
    for f in sorted(Path(folder).glob("*.json")):
        try:
            recs = json.loads(f.read_text("utf-8"))
        except (OSError, ValueError) as e:
            print(f"[scent-atlas] discovery twins: could not read {f.name} ({e})")
            continue
        for r in recs if isinstance(recs, list) else []:
            if not isinstance(r, dict) or not r.get("brand") or not r.get("name"):
                continue
            bn = (_norm(r["brand"]), _norm(r["name"]))
            full[bn + (_conc(r.get("concentration")),)] = r       # a later file wins
            loose.setdefault(bn, []).append(r)
    return full, loose


def _match(row: dict, full: dict, loose: dict) -> dict | None:
    bn = (_norm(row.get("brand")), _norm(row.get("name")))
    r = full.get(bn + (_conc(row.get("concentration")),))
    if r is not None:
        return r
    cands = loose.get(bn) or []
    return cands[0] if len(cands) == 1 else None


def add_twins(con: sqlite3.Connection, rows: list[dict], folder: Path | None, id_base: int) -> int:
    """Write the twin links of the published rows into con's perfume_dupes / perfume_dupe_status. Returns the
    number of links written. The catalogue's own links (ids below id_base) are never touched."""
    tables = {t for (t,) in con.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    if "perfume_dupes" not in tables:
        return 0
    full, loose = load_twins(folder)
    if not full:
        return 0
    has_status = "perfume_dupe_status" in tables
    written = 0
    for row in rows:
        pid = row.get("perfume_id") or id_base + int(row["id"])
        if pid < id_base:
            continue
        rec = _match(row, full, loose)
        if rec is None:
            continue
        con.execute("DELETE FROM perfume_dupes WHERE perfume_id=?", (pid,))
        rank = 0
        for link in rec.get("dupe_of") or []:
            try:
                tid = int(link["target_id"])
            except (KeyError, TypeError, ValueError):
                continue
            conf = link.get("confidence") if link.get("confidence") in CONFIDENCE else "low"
            basis = link.get("basis") if link.get("basis") in BASIS else "web"
            if tid == pid or not con.execute("SELECT 1 FROM perfumes WHERE id=?", (tid,)).fetchone():
                continue
            con.execute("INSERT OR REPLACE INTO perfume_dupes (perfume_id, target_id, confidence, basis, sources, rank) "
                        "VALUES (?, ?, ?, ?, ?, ?)",
                        (pid, tid, conf, basis, json.dumps([s for s in link.get("sources") or [] if isinstance(s, str)][:5]), rank))
            rank += 1
            written += 1
            if rank >= MAX_LINKS:
                break
        if has_status and (rank or rec.get("is_original")):
            con.execute("INSERT OR REPLACE INTO perfume_dupe_status (perfume_id, is_original, notes) VALUES (?, ?, ?)",
                        (pid, 1 if rec.get("is_original") and not rank else 0, rec.get("notes")))
    return written
