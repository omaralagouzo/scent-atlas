"""Write the one-line subject for each fragrance note's generated image (what the picture shows), with an OpenAI text
model, in batches. The image prompt is a fixed style + this subject (see generate_note_images.py).

Usage:  python pipeline/note_image_subjects.py --notes notes.json --out data/note_images/subjects.json [--limit N]
The API key is read from OPENAI_API_KEY (or injected by the environment's network proxy). Existing subjects are kept,
so a rerun only fills in missing notes; edit subjects.json by hand to fix one, then regenerate that note's image.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

MODEL = "gpt-5.4-mini"
BATCH = 60

INSTRUCTIONS = """You write the subject line for a product-style photograph that illustrates a perfume note on a website.
For each note you get its name and family. Return one subject per note: what the photo shows, concretely.

Rules:
- One recognisable physical subject (or a small group of the same thing), photographable as a studio still life.
- Be botanically and materially accurate: name the real plant part, fruit, spice, resin, wood, food or material,
  with colour and texture cues (e.g. "a few dark, resin-streaked agarwood chips").
- Origins and varieties ("Sicilian lemon", "Bulgarian rose", "Madagascar vanilla") change at most a detail; show the
  material itself.
- Abstract notes (accords, moods, "fresh notes", "powdery", "clean"), lab molecules (Iso E Super, Ambroxan, Hedione)
  and fantasy names: choose one evocative physical object that suggests the smell (e.g. sea notes -> "a single splash
  of clear turquoise sea water frozen in mid-air"; white musk -> "a soft, airy cloud of pure white cashmere fibres").
- Animal notes (musk, civet, castoreum, ambergris): show a material, never an animal.
- Never: people, hands, animals, perfume bottles, packaging, text, logos, brand names, scenery or rooms.
- At most 30 words, no full stop at the end.

Examples:
bergamot -> one whole bergamot orange (a round green-yellow citrus fruit with a bumpy rind) and one half showing its pale yellow flesh, with a single green leaf
oud -> a few pieces of agarwood (oud wood): dense dark brown-black wood chips streaked with glossy resin veins
tonka-bean -> a few wrinkled, glossy dark-brown tonka beans
leather -> a neatly folded piece of smooth cognac-brown leather
orris-root -> a purple iris flower lying beside a cleaned, pale beige orris root rhizome
ambroxan -> a glistening, smooth lump of pale grey-white ambergris

Answer with a JSON object mapping each note's slug to its subject, nothing else."""


def ask(notes: list[dict], tries: int = 6) -> dict[str, str]:
    lines = "\n".join(f"{n['slug']}: {n['name']} (family: {n.get('family') or 'other'})" for n in notes)
    body = {"model": MODEL, "response_format": {"type": "json_object"},
            "messages": [{"role": "system", "content": INSTRUCTIONS}, {"role": "user", "content": "Notes:\n" + lines}]}
    key = os.environ.get("OPENAI_API_KEY") or "proxy-injected"
    wait = 10.0
    for _ in range(tries):
        req = urllib.request.Request("https://api.openai.com/v1/chat/completions", data=json.dumps(body).encode(),
                                     headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.loads(r.read())
            out = json.loads(d["choices"][0]["message"]["content"])
            return {k: str(v).strip().rstrip(".") for k, v in out.items() if isinstance(v, str)}
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503):
                ra = e.headers.get("retry-after")
                time.sleep(float(ra) if ra else wait)
                wait = min(wait * 2, 120)
                continue
            raise SystemExit(f"OpenAI said {e.code}: {e.read()[:300]!r}")
        except (ValueError, KeyError):
            time.sleep(wait)
    raise SystemExit("OpenAI kept failing; rerun later (subjects so far are saved)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--notes", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    notes = json.load(open(a.notes))
    if a.limit:
        notes = notes[:a.limit]
    out = Path(a.out)
    subjects = json.loads(out.read_text()) if out.exists() else {}
    todo = [n for n in notes if n["slug"] not in subjects]
    print(f"{len(notes)} notes, {len(todo)} without a subject", file=sys.stderr)
    for i in range(0, len(todo), BATCH):
        batch = todo[i:i + BATCH]
        got = ask(batch)
        for n in batch:
            if got.get(n["slug"]):
                subjects[n["slug"]] = got[n["slug"]]
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(dict(sorted(subjects.items())), ensure_ascii=False, indent=0))
        print(f"  {min(i + BATCH, len(todo))}/{len(todo)}", file=sys.stderr)
    missing = [n["slug"] for n in notes if n["slug"] not in subjects]
    print(f"done; {len(missing)} still missing" + (f": {missing[:10]}" if missing else ""), file=sys.stderr)


if __name__ == "__main__":
    main()
