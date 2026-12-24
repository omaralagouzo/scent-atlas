"""Write the four trial-reel intros (A-D) of a most-copied episode from its own data, on the shared formats of
src/stories/twins/hooks.tsx (owner 2026-12-08; batch for every posted episode 2026-12-24).

    python3 scripts/make_trials.py twins-the-most-wanted [twins-...]     (writes files, registers them in Root.tsx)
    python3 scripts/make_trials.py --dry twins-the-most-wanted           (prints the lines only)

For an episode <s> it writes src/stories/<s>-hooks/{lines.ts,index.tsx} and src/stories/<s>-hook-<k>/script.ts (k = a-d).
Every fact comes from the episode: the twin, house and country counts in its data json, the name as its reveal line says
it, the two podium twins at #3 and #2 (the #1 stays a surprise), the notes of its origin beat. A and B reuse the Althaïr
hook clips word for word (the same line on every episode); C's super is the episode's own reveal line (its clip is reused).
Voice: scripts/trial_voice.sh <s> copies the episode's clips and records only the new lines.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ST = ROOT / "src/stories"

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def words(n: int) -> str:
    if n < 20:
        return ONES[n]
    if n < 100:
        t, o = divmod(n, 10)
        return TENS[t] + ("" if o == 0 else " " + ONES[o])
    h, r = divmod(n, 100)
    return ONES[h] + " hundred" + ("" if r == 0 else " and " + words(r))


A_HOOK = "[intrigued, fast-paced] One of these is the original. The other two are copies. Can you tell which?"
B_HOOK = "[intrigued, fast-paced] In fragrance, you know you've made it when everyone starts making their own version."
STOP = {"the", "le", "la", "l'", "les", "a", "an", "of", "by", "de", "du"}


def short_house(h: str) -> str:
    h = re.sub(r"\s*\(.*?\)", "", h or "")
    for suf in [" Perfumes", " Parfums", " Fragrances", " Perfume", " Parfum"]:
        if h.endswith(suf):
            h = h[: -len(suf)]
    return h.strip()


def cue_word(phrase: str) -> str:
    """the first distinctive word of a phrase, as written (useCue matches word starts)"""
    for w in re.findall(r"[A-Za-zÀ-ÿ0-9'’]+", phrase):
        if w.lower() not in STOP and len(w) > 1:
            return re.sub(r"['’]s$", "", w)
    return phrase.split()[0]


def read_script(s: str) -> dict:
    src = (ST / s / "script.ts").read_text()
    out = {}
    for m in re.finditer(r"^  (\w+): ([\"'`])(.*?)(?<!\\)\2,?\s*$", src, re.M):
        out[m.group(1)] = m.group(3).replace("\\'", "'")
    return out


def info(s: str) -> dict:
    data = json.loads((ROOT / f"src/data/{s}.json").read_text())
    sc = read_script(s)
    idx = (ST / s / "index.tsx").read_text()
    reveal = sc["reveal"]
    m = re.search(r"\] It(?:'|’)s (.+?)\.(?:\s|$)", reveal)
    phrase = m.group(1) if m else f"{short_house(data['original']['brand'])}'s {data['original']['name']}"
    n, houses, countries = data["twins"], data.get("twin_houses"), data.get("twin_countries")
    hidden = set(map(str, data.get("hidden") or []))
    visible = [t for t in data["twin_list"] if str(t["id"]) not in hidden]
    shown = [str(t["id"]) for t in visible if (ROOT / f"public/img/cut/{t['id']}.png").exists()]
    # the podium's #3 and #2 (PODIUM lists places 3, 2, 1); else the two most-rated twins with a cut-out
    pod = re.search(r"const PODIUM[^=]*= \[(.*?)\]", idx)
    picks = {}
    for pm in re.finditer(r"\{ id: ([^,]+), name: [\"']([^\"']+)[\"'], house: [\"']([^\"']+)[\"'], place: (\d)", idx):
        picks[pm.group(1).strip().strip("'\"")] = (pm.group(3), int(pm.group(4)))
    # the podium's #3 and #2, by their place (the #1 stays a surprise)
    two = [(i, h) for i, (h, pl) in sorted(picks.items(), key=lambda kv: -kv[1][1]) if pl in (2, 3)][:2]
    if len(two) < 2:
        cands = sorted(visible, key=lambda t: -(t.get("votes") or 0))
        two = [(str(t["id"]), short_house(t["brand"])) for t in cands if (ROOT / f"public/img/cut/{t['id']}.png").exists()][:2]
    notes = []
    for nm in re.finditer(r"\{ img: (?:N\([\"']([^\"']+)[\"']\)|[\"']img/notes/([^\"']+)\.jpg[\"']), label: [\"']([^\"']+)[\"']", idx):
        img, lab = nm.group(1) or nm.group(2), nm.group(3)
        if lab not in [x[1] for x in notes]:
            notes.append((img, lab))
    notes = notes[:3]
    return dict(s=s, data=data, shown=shown, phrase=phrase, n=n, houses=houses, countries=countries, two=two, notes=notes, reveal=reveal,
                name=data["original"]["name"], brand=short_house(data["original"]["brand"]))


def counts(i: dict, with_countries=True) -> str:
    t = f"by {words(i['houses'])} houses" if i["houses"] and i["houses"] > 1 else ""
    if with_countries and i["countries"] and i["countries"] > 1:
        t += f", in {words(i['countries'])} countries"
    return t


def ood(t: str) -> str:
    """oud is said "ood" (owner, 2026-12-18): the voice text spells it so; captions keep "Oud" """
    return re.sub(r"\b([Oo])ud\b", lambda m: m.group(1) + "od", t)


def lines(i: dict) -> dict:
    L = _lines(i)
    return {k: {"hook": ood(v["hook"]), "super": v["super"] if k == "c" else ood(v["super"])} for k, v in L.items()}


def _lines(i: dict) -> dict:
    N = words(i["n"])
    ph = i["phrase"]
    ph_subj = ph + ("," if ", by " in ph else "")
    note_words = [lab if k == 0 else lab.lower() for k, (_, lab) in enumerate(i["notes"])]
    if len(note_words) >= 3:
        notes_txt = f"{note_words[0]}, {note_words[1]} and {note_words[2]}"
    elif len(note_words) == 2:
        notes_txt = f"{note_words[0]} and {note_words[1]}"
    else:
        notes_txt = note_words[0] if note_words else ""
    c = counts(i)
    return {
        "a": {"hook": A_HOOK, "super": f"[intrigued, fast-paced] It's this one: {ph}. And those two? Just two of its {N} twins."},
        "b": {"hook": B_HOOK, "super": f"[intrigued, fast-paced] {ph_subj} has been copied {N} times" + (f", {c}." if c else ".")},
        "c": {"hook": f"[curious, fast-paced] {notes_txt}. {N[0].upper() + N[1:]} perfumes are chasing this one smell. Do you know it?",
              "super": i["reveal"]},
        "d": {"hook": f"[intrigued, fast-paced] {cap(words(len(i['shown']) + 1))} bottles. {cap(words(len(i['shown'])))} are twins. Only one is the original. Can you find it?",
              "super": f"[intrigued, fast-paced] It's this one: {ph}. Every other bottle here is one of its twins" + (f", from {words(i['houses'])} houses." if i["houses"] and i["houses"] > 1 else ".")},
    }


def num_cues(text: str, phrases: list) -> list:
    """for each number phrase, in order, a cue object string { cue: 'first', nth: k } placed on its own occurrence"""
    toks = [re.sub(r"[^a-z']", "", w.lower()) for w in re.sub(r"\[[^\]]*\]", "", text).split()]
    out, start = [], 0
    for ph in phrases:
        pw = ph.split()
        pos = next((j for j in range(start, len(toks) - len(pw) + 1) if toks[j:j + len(pw)] == pw), None)
        if pos is None:
            out.append(f"{{ cue: '{pw[0]}' }}")
            continue
        k = toks[:pos + 1].count(pw[0])
        out.append(f"{{ cue: '{pw[0]}'" + (f", nth: {k}" if k > 1 else "") + " }")
        start = pos + len(pw)
    return out


def cap(t: str) -> str:
    return t[0].upper() + t[1:]


def ts(x: str) -> str:
    return json.dumps(x, ensure_ascii=False)


def card(segs, size):
    parts = []
    for sg in segs:
        kv = [f"t: {ts(sg['t'])}", f"cue: {ts(sg['cue'])}"]
        if sg.get("big"):
            kv.insert(1, "big: true")
            kv.insert(2, f"hl: HL.{sg.get('hl', 'gold')}")
        if sg.get("br"):
            kv.append("br: true")
        if sg.get("nth"):
            kv.append(f"nth: {sg['nth']}")
        parts.append("{ " + ", ".join(kv) + " }")
    return "{ segs: [" + ", ".join(parts) + f"], size: {size} }}"


def write(i: dict, L: dict) -> None:
    s = i["s"]
    N, Nnum = words(i["n"]), i["n"]
    Ncap = N[0].upper() + N[1:]
    ncue = N.split()[0]
    Ncue = Ncap.split()[0]
    n1 = words(len(i["shown"]) + 1)
    n1cap = n1[0].upper() + n1[1:]
    namecue = cue_word(ood(i["phrase"]))
    brand, name = i["brand"], i["name"]
    hcue = words(i["houses"]).split()[0] if i["houses"] else None
    ccue = words(i["countries"]).split()[0] if i["countries"] else None
    big_name = 130 if len(name) > 14 else 150
    d = ST / f"{s}-hooks"
    d.mkdir(exist_ok=True)
    (d / "lines.ts").write_text(
        f"// {name}: four trial-reel intros (owner 2026-12-24: trial reels for every posted episode), on the shared formats of\n"
        "// ../twins/hooks.tsx, written by scripts/make_trials.py from the episode's own data. a and b reuse the Althaïr hook\n"
        "// clips word for word; c's super is the episode's reveal line (its clip is reused). Nothing new is claimed.\n"
        "export const HOOKS: Record<string, { hook: string; super: string }> = {\n"
        + "".join(f"  {k}: {{\n    hook: {ts(v['hook'])},\n    super: {ts(v['super'])},\n  }},\n" for k, v in L.items())
        + "}\n")
    def chips(text, first_label):
        items = [(str(Nnum), first_label, words(Nnum))]
        if i["houses"] and i["houses"] > 1:
            items.append((str(i["houses"]), "houses", words(i["houses"])))
        if i["countries"] and i["countries"] > 1 and words(i["countries"]) in text.lower():
            items.append((str(i["countries"]), "countries", words(i["countries"])))
        cues = num_cues(text, [w for _, _, w in items])
        return [f"['{n}', '{lab}', {c}]" for (n, lab, _), c in zip(items, cues)]
    chips_b = chips(L["b"]["super"], "copies")
    chips_c = chips(L["c"]["super"], "twins")
    rev_cue = cue_word(re.sub(r"^\[[^\]]*\]\s*It's\s*", "", i["reveal"]))
    notes_ts = ",\n    ".join(f"{{ img: 'img/notes/{img}.jpg', label: {ts(lab)}, when: {{ cue: {ts(ood(lab.split()[0] if k == 0 else lab.split()[0].lower()))} }} }}"
                                for k, (img, lab) in enumerate(i["notes"]))
    first_note = (i["notes"][0][1].split()[0]) if i["notes"] else Ncue
    two = ", ".join(f"{{ id: {ts(x) if not x.isdigit() else x}, house: {ts(h)} }}" for x, h in i["two"])
    idx = f"""// {name}: the four trial-reel intros (formats in ../twins/hooks.tsx, voice lines in ./lines.ts, both written by
// scripts/make_trials.py). Each variant is a story of its own (src/stories/{s}-hook-<k>/script.ts); "// beat: <k>.<beat>"
// markers let scripts/cuecheck.py check every cue word against that variant's voice.
import data from '../../data/{s}.json'
import {{ HL }} from '../twins/lines'
import {{ trialVariants }} from '../twins/hooks'
import type {{ TwinsData }} from '../twins/template'
import {{ beats }} from '../{s}'
import {{ HOOKS }} from './lines'

// beat: a.hook
const aHook = {{ shuffle: {{ cue: 'copies', offset: 6 }}, pills: {{ cue: 'Can' }}, lines: [
  {card([{'t': 'One of these is', 'cue': 'One'}, {'t': 'the original.', 'big': True, 'cue': 'original', 'br': True}], 140)},
  {card([{'t': 'The other two are', 'cue': 'other'}, {'t': 'copies.', 'big': True, 'hl': 'twist', 'cue': 'copies', 'br': True}], 150)},
  {card([{'t': 'Can you tell', 'cue': 'Can'}, {'t': 'which one?', 'big': True, 'hl': 'amber', 'cue': 'which', 'br': True}], 150)},
] }}
// beat: a.super
const aSuper = {{ thisOne: {{ cue: 'this' }}, name: {{ cue: {ts(namecue)} }}, those: {{ cue: 'those' }}, num: {{ cue: {ts(ncue)} }}, lines: [
  {card([{'t': "It's", 'cue': "It's"}, {'t': 'this one.', 'big': True, 'cue': 'this'}], 150)},
  {card([{'t': brand, 'cue': namecue}, {'t': name + '.', 'big': True, 'hl': 'twist', 'cue': namecue, 'br': True}], big_name)},
  {card([{'t': 'Just two of its', 'cue': 'Just'}, {'t': f'{Nnum} twins.', 'big': True, 'hl': 'twist', 'cue': ncue, 'br': True}], 150)},
] }}
// beat: b.hook
const bHook = {{ made: {{ cue: 'made' }}, every: {{ cue: 'everyone' }}, lines: [
  {card([{'t': "In fragrance, you know you've", 'cue': 'fragrance'}, {'t': 'made it…', 'big': True, 'cue': 'made', 'br': True}], 160)},
  {card([{'t': 'when everyone starts making', 'cue': 'when'}, {'t': 'their own version.', 'big': True, 'hl': 'twist', 'cue': 'their', 'br': True}], 130)},
] }}
// beat: b.super
const bSuper = {{ name: {{ cue: {ts(namecue)} }}, copied: {{ cue: 'copied' }}, chips: [
    {', '.join(chips_b)},
  ] as [string, string, {{ cue: string; nth?: number }}][], lines: [
  {card([{'t': brand, 'cue': namecue}, {'t': name + '.', 'big': True, 'hl': 'twist', 'cue': namecue, 'br': True}], big_name)},
  {card([{'t': 'copied', 'cue': 'copied'}, {'t': f'{Nnum} times.', 'big': True, 'hl': 'twist', 'cue': ncue}], 150)},
] }}
// beat: c.hook
const cHook = {{ notes: [
    {notes_ts},
  ], num: {{ cue: {ts(Ncue)} }}, ask: {{ cue: 'know' }}, lines: [
  {card([{'t': f'{Nnum} perfumes', 'big': True, 'hl': 'twist', 'cue': Ncue}, {'t': 'chase this one smell.', 'cue': 'chasing', 'br': True}], 150)},
  {card([{'t': 'Do you', 'cue': 'Do'}, {'t': 'know it?', 'big': True, 'cue': 'know'}], 170)},
] }}
// beat: c.super (the episode's reveal line)
const cSuper = {{ name: {{ cue: {ts(rev_cue)} }}, chips: [
    {', '.join(chips_c)},
  ] as [string, string, {{ cue: string; nth?: number }}][], lines: [
  {card([{'t': "It's", 'cue': "It's"}, {'t': name + '.', 'big': True, 'hl': 'twist', 'cue': rev_cue, 'br': True}], big_name)},
] }}
// beat: d.hook
const dHook = {{ num: {{ cue: {ts(n1cap.split()[0])} }}, find: {{ cue: 'find' }}, lines: [
  {card([{'t': f'{len(i["shown"]) + 1} bottles.', 'big': True, 'hl': 'num', 'cue': n1cap.split()[0]}], 170)},
  {card([{'t': 'Only one is', 'cue': 'Only'}, {'t': 'the original.', 'big': True, 'cue': 'original', 'br': True}], 150)},
  {card([{'t': 'Can you', 'cue': 'Can'}, {'t': 'find it?', 'big': True, 'hl': 'amber', 'cue': 'find'}], 170)},
] }}
// beat: d.super
const dSuper = {{ thisOne: {{ cue: 'this' }}, name: {{ cue: {ts(namecue)} }}, chips: [
    ['{Nnum}', 'twins', {{ cue: 'twins' }}]{f", ['{i['houses']}', 'houses', {{ cue: '{hcue}' }}]" if i['houses'] and i['houses'] > 1 else ''},
  ] as [string, string, {{ cue: string; nth?: number }}][], lines: [
  {card([{'t': "It's", 'cue': "It's"}, {'t': 'this one.', 'big': True, 'cue': 'this'}], 150)},
  {card([{'t': brand, 'cue': namecue}, {'t': name + '.', 'big': True, 'hl': 'twist', 'cue': namecue, 'br': True}], big_name)},
  {card([{'t': 'Every other bottle:', 'cue': 'Every'}, {'t': 'a twin.', 'big': True, 'hl': 'twist', 'cue': 'twins'}], 150)},
] }}
// beat: end

// the twins on screen: visible in the episode and with a cut-out (a twin without a photo is counted, never drawn)
const SHOWN = new Set<string>({json.dumps(i["shown"])})
const D = {{ ...(data as unknown as TwinsData), twin_list: (data as unknown as TwinsData).twin_list.filter((t) => SHOWN.has(String(t.id))) }}

export const hookVariants = trialVariants({{
  data: D, base: beats, hooks: HOOKS,
  a: {{ twins: [{two}], hook: aHook, super: aSuper }},
  b: {{ hook: bHook, super: bSuper }},
  c: {{ notes: cHook.notes, hook: cHook, super: cSuper }},
  d: {{ hook: dHook, super: dSuper }},
}})
"""
    (d / "index.tsx").write_text(idx)
    for k in "abcd":
        v = ST / f"{s}-hook-{k}"
        v.mkdir(exist_ok=True)
        (v / "script.ts").write_text(
            f"// {name} trial-reel intro \"{k}\": a new hook + super hook, then the episode from its third beat (../{s}-hooks).\n"
            f"import {{ script as base, voice as baseVoice }} from '../{s}/script'\n"
            f"import {{ HOOKS }} from '../{s}-hooks/lines'\n\n"
            "export const voice = baseVoice\n"
            "const { hook: _hook, reveal: _reveal, ...rest } = base\n"
            f"export const script: Record<string, string> = {{ ...HOOKS.{k}, ...rest }}\n")
    # Root.tsx
    root = ROOT / "src/Root.tsx"
    r = root.read_text()
    var = re.sub(r"[^A-Za-z0-9]", "", s.title().replace("-", "")) + "Hooks"
    var = var[0].lower() + var[1:]
    if f"./stories/{s}-hooks'" not in r:
        imp = f"import {{ hookVariants as {var} }} from './stories/{s}-hooks'\n"
        anchor = "import { hookVariants as absavHooks } from './stories/absav-hooks'\n"
        r = r.replace(anchor, anchor + imp, 1)
        comp = f"      {{Object.entries({var}).map(([k, b]) => storyComposition(`{s}-hook-${{k}}`, b))}}\n"
        anchor2 = "      {Object.entries(absavHooks).map(([k, b]) => storyComposition(`absav-hook-${k}`, b))}\n"
        r = r.replace(anchor2, anchor2 + comp, 1)
        root.write_text(r)


def main(argv):
    dry = "--dry" in argv
    for s in [a for a in argv if not a.startswith("--")]:
        i = info(s)
        L = lines(i)
        print(f"== {s}: phrase={i['phrase']!r} n={i['n']} houses={i['houses']} countries={i['countries']} two={i['two']} notes={[n[1] for n in i['notes']]}")
        for k, v in L.items():
            print(f"   {k}.hook  {v['hook']}\n   {k}.super {v['super']}")
        if not dry:
            write(i, L)


if __name__ == "__main__":
    main(sys.argv[1:])
