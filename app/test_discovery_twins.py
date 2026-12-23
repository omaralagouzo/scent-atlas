"""Twin links for published new releases (discovery_twins.add_twins).

    cd app && python -m pytest test_discovery_twins.py -q

Needs only the standard library, so it also runs as: python test_discovery_twins.py
"""
from __future__ import annotations

import json
import sqlite3
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import discovery_twins as dt  # noqa: E402

BASE = 10_000_000


def _db() -> sqlite3.Connection:
    con = sqlite3.connect(":memory:")
    con.executescript("""
        CREATE TABLE perfumes (id INTEGER PRIMARY KEY, name TEXT, brand TEXT);
        CREATE TABLE perfume_dupes (perfume_id INTEGER NOT NULL, target_id INTEGER NOT NULL, confidence TEXT NOT NULL,
          basis TEXT NOT NULL, sources TEXT, rank INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (perfume_id, target_id)) WITHOUT ROWID;
        CREATE TABLE perfume_dupe_status (perfume_id INTEGER PRIMARY KEY, is_original INTEGER NOT NULL, notes TEXT);
        INSERT INTO perfumes VALUES (1, 'Imagination', 'Louis Vuitton'), (2, 'Aventus', 'Creed'), (3, 'Hectic', 'Bujairami');
        INSERT INTO perfume_dupes VALUES (3, 1, 'high', 'brand_stated', '[]', 0);
        INSERT INTO perfumes VALUES (10000005, 'Breezy', 'Bujairami'), (10000006, 'Ripper', 'Bujairami'),
                                    (10000007, 'Ruthless Vanilla', 'Bujairami'), (10000008, 'Kingsman', 'Bujairami');
    """)
    return con


def _write(tmp: Path, recs) -> Path:
    d = tmp / "twins"
    d.mkdir(exist_ok=True)
    (d / "a.json").write_text(json.dumps(recs))
    return d


ROWS = [
    {"id": 5, "perfume_id": 10000005, "brand": "Bujairami", "name": "Breezy", "concentration": "EDP"},
    {"id": 6, "perfume_id": None, "brand": "Bujairami", "name": "Ripper", "concentration": "EDP"},
    {"id": 7, "perfume_id": 10000007, "brand": "Bujairami", "name": "Ruthless Vanilla", "concentration": "EDP"},
    {"id": 8, "perfume_id": 10000008, "brand": "Bujairami", "name": "Kingsman", "concentration": "Extrait de Parfum"},
]
RECS = [
    {"brand": "bujairami", "name": "BREEZY", "concentration": "Eau de Parfum",
     "dupe_of": [{"target_id": 1, "confidence": "high", "basis": "brand_stated", "sources": ["https://example.com/x"]}]},
    {"brand": "Bujairami", "name": "Ripper", "concentration": "EDP",
     "dupe_of": [{"target_id": 2, "confidence": "high", "basis": "brand_stated"},
                 {"target_id": 999, "confidence": "high", "basis": "web"},        # not in the catalogue: skipped
                 {"target_id": 10000006, "confidence": "high", "basis": "web"}]},  # itself: skipped
    {"brand": "Bujairami", "name": "Ruthless Vanilla", "concentration": "EDP", "dupe_of": [], "is_original": True},
    {"brand": "Bujairami", "name": "Kingsman", "concentration": "Extrait de Parfum",
     "dupe_of": [{"target_id": 2, "confidence": "certain", "basis": "vibes"}]},     # bad values fall back
]


def test_links_written(tmp_path):
    con = _db()
    n = dt.add_twins(con, ROWS, _write(tmp_path, RECS), BASE)
    links = {(p, t): (c, b, json.loads(s), r) for p, t, c, b, s, r in con.execute("SELECT * FROM perfume_dupes")}
    assert n == 3
    assert links[(10000005, 1)] == ("high", "brand_stated", ["https://example.com/x"], 0)   # case/EDP-insensitive match
    assert links[(10000006, 2)][:2] == ("high", "brand_stated")                              # id from ID_BASE + id
    assert (10000006, 999) not in links and (10000006, 10000006) not in links
    assert links[(10000008, 2)][:2] == ("low", "web")
    assert links[(3, 1)] == ("high", "brand_stated", [], 0)                                  # catalogue link untouched
    st = dict(con.execute("SELECT perfume_id, is_original FROM perfume_dupe_status"))
    assert st == {10000005: 0, 10000006: 0, 10000007: 1, 10000008: 0}


def test_rerun_is_idempotent_and_catalogue_ids_ignored(tmp_path):
    con = _db()
    folder = _write(tmp_path, RECS + [{"brand": "Bujairami", "name": "Hectic", "dupe_of": [{"target_id": 2}]}])
    rows = ROWS + [{"id": 0, "perfume_id": 3, "brand": "Bujairami", "name": "Hectic", "concentration": None}]
    dt.add_twins(con, rows, folder, BASE)
    first = sorted(con.execute("SELECT * FROM perfume_dupes"))
    dt.add_twins(con, rows, folder, BASE)
    assert sorted(con.execute("SELECT * FROM perfume_dupes")) == first
    assert con.execute("SELECT target_id FROM perfume_dupes WHERE perfume_id=3").fetchall() == [(1,)]


def test_no_folder_bad_file_or_no_table(tmp_path):
    con = _db()
    assert dt.add_twins(con, ROWS, None, BASE) == 0
    assert dt.add_twins(con, ROWS, tmp_path / "missing", BASE) == 0
    d = tmp_path / "bad"
    d.mkdir()
    (d / "x.json").write_text("{not json")
    assert dt.add_twins(con, ROWS, d, BASE) == 0
    bare = sqlite3.connect(":memory:")
    bare.execute("CREATE TABLE perfumes (id INTEGER PRIMARY KEY)")
    assert dt.add_twins(bare, ROWS, _write(tmp_path, RECS), BASE) == 0


def test_brand_name_fallback_only_when_unique(tmp_path):
    con = _db()
    recs = [{"brand": "Bujairami", "name": "Breezy", "concentration": "Extrait", "dupe_of": [{"target_id": 1, "confidence": "high", "basis": "web"}]}]
    assert dt.add_twins(con, ROWS[:1], _write(tmp_path, recs), BASE) == 1          # only one record: used
    con = _db()
    recs.append({"brand": "Bujairami", "name": "Breezy", "concentration": "EDT", "dupe_of": [{"target_id": 2}]})
    assert dt.add_twins(con, ROWS[:1], _write(tmp_path, recs), BASE) == 0          # two, neither EDP: none


if __name__ == "__main__":
    import tempfile
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            with tempfile.TemporaryDirectory() as t:
                fn(Path(t))
            print("ok", name)
