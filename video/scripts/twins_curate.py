#!/usr/bin/env python3
"""The most-copied series' twin list from research, not just the catalogue (owner, 2026-12-08: "some twins don't have
similar notes but they are actually twins" - a twin is what the community calls one; a perfume with the same notes
that nobody calls a twin is not).

    python3 scripts/twins_curate.py <story> <research.json> --db /path/catalog.db

reads a research file (shape: $SCRATCH/research/BRIEF.md: twins[] with verdict confirmed|likely|reject, evidence,
image_url) and writes src/stories/<story>/twins.json: every confirmed + likely twin (rejects dropped), each resolved to
its catalogue id when the catalogue has it, else to a string id "x-<brand>-<name>" whose photo comes from image_url.
fetch_assets.py's story_twins() then uses this list instead of the catalogue's dupe table for the episode's numbers.
"""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def slug(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def find(db: sqlite3.Connection, name: str, brand: str) -> int | None:
    b = brand.split("(")[0].strip()
    for q, args in (("name=? and brand like ?", (name, f"%{b}%")), ("name like ? and brand like ?", (f"{name}%", f"%{b}%")),
                    ("name=? and brand like ?", (name.split("(")[0].strip(), f"%{b.split()[0]}%"))):
        r = db.execute(f"select id from perfumes where {q} order by rating_count desc limit 1", args).fetchone()
        if r:
            return r[0]
    return None


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("research")
    ap.add_argument("--db", required=True)
    a = ap.parse_args()
    db = sqlite3.connect(f"file:{a.db}?mode=ro", uri=True)
    r = json.loads(Path(a.research).read_text())
    out = []
    for t in r["twins"]:
        if t.get("verdict") not in {"confirmed", "likely"}:
            continue
        pid = find(db, (t.get("catalogue_name") or t["name"]).split(" | ")[0], t["brand"]) or find(db, t["name"], t["brand"])
        row = {"id": pid if pid else f"x-{slug(t['brand'])}-{slug(t['name'])}"[:60], "name": t["name"], "brand": t["brand"],
               "country": t.get("country") or None, "year": t.get("year") or None, "verdict": t["verdict"],
               "image_url": t.get("image_url") or None, "source": (t.get("evidence") or [{}])[0].get("url")}
        if not pid and not row["image_url"]:
            print(f"  ! no photo, left out: {t['brand']} {t['name']}")
            continue
        out.append(row)
    top = []
    for t in r.get("top3", []):
        m = next((x for x in out if x["name"] == t["name"] and x["brand"].split()[0] == t["brand"].split()[0]), None)
        top.append(m["id"] if m else None)
    dest = ROOT / "src" / "stories" / a.story / "twins.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps({"from": Path(a.research).name, "twins": out, "top3": top}, indent=1, ensure_ascii=False) + "\n")
    n_cat = sum(1 for x in out if isinstance(x["id"], int))
    print(f"{dest.relative_to(ROOT)}: {len(out)} twins ({n_cat} in the catalogue, {len(out) - n_cat} outside), top3 {top}")


if __name__ == "__main__":
    main()
