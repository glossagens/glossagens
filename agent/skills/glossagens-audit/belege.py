#!/usr/bin/env python3
"""Belegprotokoll und Prüfung vor dem Push (nur Standardbibliothek, ohne opencaselaw).

Wer einen Kommentar schreibt, hält beim Lesen jedes Entscheids fest, worauf sich
jede Aussage stützt. Daraus entstehen mechanische Prüfungen und der Auftrag für
einen unabhängigen Prüfer.

    belege.py holen URL [URL …]      Volltext laden; der Schreibende liest diese Datei
    belege.py pruefen BUNDLE         Protokoll gegen Artikel und Volltexte prüfen
    belege.py auftrag [--nur-offen] BUNDLE
                                     pruefauftrag.md für den unabhängigen Prüfer
                                     (--nur-offen: nur ungeprüfte / offene Einträge)
    belege.py freigabe BUNDLE        Exit 0 nur, wenn alles geprüft und nichts offen ist

BUNDLE = content/kommentar/{gesetz}/art-{nr}. Arbeitsdateien liegen unter
audit-jobs/{gesetz}-{art}/ (nicht versioniert): belege.jsonl, pruefauftrag.md,
pruefung.jsonl. Format: SKILL.md, Abschnitt «Belegprotokoll».
"""
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata
import urllib.request

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
CACHE = os.path.expanduser("~/.cache/glossagens-belege")
SPRECHER = ("gericht", "regeste", "vorinstanz", "partei", "lehre")
DATEIEN = ("_index.md", "rechtsprechung.md")
LINK = re.compile(
    r"https://(?:www\.)?(?:entscheidsuche\.ch/(?:docs|view)/|mcp\.opencaselaw\.ch/entscheid/)[^)\s\"<>]+"
    r"|https?://relevancy\.bger\.ch/(?:php/(?:clir|aza)/|cgi-bin/JumpCGI\?id=)[^)\s\"<>]+")
AUSGANG_WORTE = re.compile(
    r"abgewiesen|weist\b.{0,80}?\bab\b|gutgeheissen|heisst\b.{0,80}?\bgut\b|"
    r"aufgehoben|nicht eingetreten|tritt\b.{0,80}?\bnicht ein\b|bestätig(?:t|en)\b|"
    r"zurückgewiesen|freigesprochen|schuldig|Gutheissung|gutzuheissen|"
    r"rejeté|admis|irrecevable|annulé|réformé|débouté|"
    r"respinto|accolto|inammissibile", re.I)


def flat(s):
    s = unicodedata.normalize("NFKC", s or "")
    for a, b in (("«", '"'), ("»", '"'), ("„", '"'), ("“", '"'), ("”", '"'),
                 ("’", "'"), ("‘", "'"), ("–", "-"), ("—", "-"), ("\u00ad", "")):
        s = s.replace(a, b)
    return re.sub(r"\s+", "", s).casefold()


def ohne_markup(md):
    md = re.sub(r"\[((?:[^\[\]]|\[[^\]]*\])*)\]\([^)]*\)", r"\1", md)
    md = re.sub(r"[*`]|<[^>]+>", "", md)
    md = re.sub(r"(?<!\w)__([^_\n]+?)__(?!\w)", r"\1", md)
    return re.sub(r"(?<!\w)_([^_\n]+?)_(?!\w)", r"\1", md)


def klartext(roh):
    t = re.sub(r"(?s)<(script|style).*?</\1>", " ", roh)
    t = re.sub(r"(?i)</(p|div|h\d|li|tr)>|<br\s*/?>", "\n", t)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    # Seitenmarken der amtlichen Sammlung stehen mitten im Satz.
    return re.sub(r"(BGE|ATF|DTF) \d+ [IVX]+[ab]? \d+ (S\.|p\.) \d+", " ", t)


def basis(url):
    return re.sub(r"^https://www\.", "https://", url.split("#")[0].rstrip(".,;"))


def dekodieren(daten):
    """Bytes einer HTML-Seite als Text. relevancy.bger.ch liefert ISO-8859-1, entscheidsuche UTF-8."""
    try:
        return daten.decode("utf-8")
    except UnicodeDecodeError:
        m = re.search(rb"charset=[\"']?([\w-]+)", daten[:4000], re.I)
        name = m[1].decode("ascii").lower() if m else "cp1252"
        if name in ("iso-8859-1", "latin-1", "latin1"):
            name = "cp1252"  # wie Browser: enthält auch typografische Anführungszeichen
        try:
            return daten.decode(name, errors="replace")
        except LookupError:
            return daten.decode("cp1252", errors="replace")


def cache_defekt(ziel):
    """Vor der Zeichensatz-Korrektur gespeicherte HTML-Seiten enthalten Ersatzzeichen statt Umlauten."""
    if not os.path.exists(ziel + ".html"):
        return False
    with open(ziel + ".html", encoding="utf-8") as f:
        return "\ufffd" in f.read()


def kurzname(url):
    """Lesbarer Name für Meldungen: Dateiname bzw. Dokument-ID bei relevancy.bger.ch."""
    u = basis(url)
    m = re.search(r"highlight_docid=(?:atf|aza)%3A%2F%2F([^&]+)", u, re.I)
    if m:
        return m[1].replace("%3A", ":")
    return u.split("JumpCGI?id=", 1)[1] if "JumpCGI?id=" in u else u.rsplit("/", 1)[-1]


def holen(url):
    """Liefert (Klartext, HTML oder None) des Entscheids, mit Cache."""
    url = basis(url)
    os.makedirs(CACHE, exist_ok=True)
    ziel = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest()[:16])
    if not os.path.exists(ziel + ".txt") or ("relevancy.bger.ch" in url and cache_defekt(ziel)):
        req = urllib.request.Request(url, headers={"User-Agent": "glossagens-belege/1.0"})
        with urllib.request.urlopen(req, timeout=60) as r:
            daten = r.read()
        if daten[:5] == b"%PDF-":
            if not shutil.which("pdftotext"):
                raise RuntimeError("PDF, aber pdftotext fehlt")
            with open(ziel + ".pdf", "wb") as f:
                f.write(daten)
            subprocess.run(["pdftotext", "-layout", ziel + ".pdf", ziel + ".tmp"], check=True)
            with open(ziel + ".tmp", encoding="utf-8", errors="replace") as f:
                text = f.read()
            text = re.sub(r"(\w)-\n\s*(\w)", r"\1\2", text)
        else:
            roh = dekodieren(daten)
            with open(ziel + ".html", "w", encoding="utf-8") as f:
                f.write(roh)
            text = klartext(roh)
        with open(ziel + ".txt", "w", encoding="utf-8") as f:
            f.write(text)
    with open(ziel + ".txt", encoding="utf-8") as f:
        text = f.read()
    roh = None
    if os.path.exists(ziel + ".html"):
        with open(ziel + ".html", encoding="utf-8") as f:
            roh = f.read()
    return text, roh, ziel + ".txt"


def erwaegung_text(roh, nr):
    """Text der Erwägung samt Untererwägungen; None, wenn es den Anker nicht gibt."""
    marken = [(m.start(), m[1].rstrip(".")) for m in re.finditer(r'id="consideration_([^"]+)"', roh)]
    for i, (pos, name) in enumerate(marken):
        if name == nr:
            ende = next((p for p, n in marken[i + 1:] if not n.startswith(nr + ".")), len(roh))
            return klartext(roh[roh.rfind("<", 0, pos):ende])
    return None


def arbeitsordner(bundle):
    gesetz, art = os.path.normpath(bundle).split(os.sep)[-2:]
    d = os.path.join(REPO, "audit-jobs", f"{gesetz}-{art.replace('art-', '').lstrip('0')}")
    os.makedirs(d, exist_ok=True)
    return d, gesetz, art


def jsonl(pfad):
    if not os.path.exists(pfad):
        return []
    with open(pfad, encoding="utf-8") as f:
        return [json.loads(z) for z in f if z.strip()]


def schluessel(e):
    """Ändert sich Aussage, Träger, Erwägung, Sprecher, Ausgang oder Rechtskraft, verfällt das Prüfurteil."""
    erw = str(e.get("erwaegung") or "").rstrip(".")
    roh = "\x1f".join([basis(e.get("url", "")), flat(e.get("aussage")), flat(e.get("traeger")),
                       erw, e.get("sprecher", ""), flat(e.get("ausgang")),
                       e.get("rechtskraft", "")])
    return hashlib.sha1(roh.encode()).hexdigest()[:12]


def artikel(bundle):
    out = {}
    for name in DATEIEN:
        p = os.path.join(bundle, name)
        if os.path.exists(p):
            with open(p, encoding="utf-8") as f:
                t = f.read()
            out[name] = t[t.find("\n---", 3) + 4:] if t.startswith("---") else t
    return out


def letzte_revision_norm(gesetz, art):
    p = os.path.join(REPO, "data", "wortlaut", gesetz, art + ".json")
    if not os.path.exists(p):
        return None
    with open(p, encoding="utf-8") as f:
        h = re.sub(r"<[^>]+>", " ", json.load(f).get("html", ""))
    jahre = [int(j) for j in re.findall(r"in Kraft seit\s+\d+\.\s*\w+\.?\s+(\d{4})", h)]
    return max(jahre) if jahre else None


def urteilsjahr(url):
    u = basis(url)
    m = re.search(r"_(\d{4})(?:-\d\d-\d\d)?\.(?:html|pdf)$", u)
    if m:
        return int(m[1])
    m = re.search(r"aza%3A%2F%2F\d\d-\d\d-(\d{4})-", u, re.I)
    if m:
        return int(m[1])
    m = re.search(r"JumpCGI\?id=\d\d\.\d\d\.(\d{4})_", u)
    if m:
        return int(m[1])
    m = re.search(r"atf%3A%2F%2F(\d+)-", u, re.I)
    return 1874 + int(m[1]) if m else None  # BGE-Band 150 = 2024


def pruefen(bundle):
    ordner, gesetz, art = arbeitsordner(bundle)
    texte = artikel(bundle)
    eintraege = jsonl(os.path.join(ordner, "belege.jsonl"))
    fehler, warnungen = [], []
    warn_kat = {"ausgang": 0, "sprecher": 0, "rechtskraft": 0, "ohne_ausgang": 0, "alter": 0}
    gesamt = flat(ohne_markup("\n".join(texte.values())))
    links = {basis(m) for t in texte.values() for m in LINK.findall(t)}
    belegt = {basis(e.get("url", "")) for e in eintraege}
    for u in sorted(links - belegt):
        fehler.append(f"ohne Protokolleintrag: {u}")

    geladen = {}
    for u in sorted(links | belegt):
        try:
            geladen[u] = holen(u)
        except Exception as ex:  # Netz, PDF: nie als geprüft zählen
            fehler.append(f"nicht ladbar: {u} ({ex})")

    for name, t in texte.items():
        for m in LINK.finditer(t):
            u, _, anker = m[0].rstrip(".,;").partition("#") if "#" in m[0] else (basis(m[0]), "", "")
            anker = m[0].split("#", 1)[1] if "#" in m[0] else ""
            roh = geladen.get(basis(m[0]), (None, None, None))[1]
            if anker and not anker.startswith(":~:") and roh and f'id="{anker}"' not in roh:
                fehler.append(f"{name}: Anker fehlt im Entscheid: {m[0]}")

    ausgang_je_url = {}
    for i, e in enumerate(eintraege, 1):
        wo = f"Eintrag {i}"
        u = basis(e.get("url", ""))
        for feld in ("url", "aussage", "traeger", "sprecher"):
            if not e.get(feld):
                fehler.append(f"{wo}: Feld `{feld}` fehlt")
        if e.get("sprecher") and e["sprecher"] not in SPRECHER:
            fehler.append(f"{wo}: sprecher muss eines von {', '.join(SPRECHER)} sein")
        if e.get("aussage") and flat(ohne_markup(e["aussage"])) not in gesamt:
            fehler.append(f"{wo}: Aussage steht (so) nicht mehr im Artikel: «{e['aussage'][:80]}»")
        if u not in geladen:
            continue
        text, roh, _ = geladen[u]
        for feld in ("traeger", "ausgang"):
            if e.get(feld) and flat(e[feld]) not in flat(text):
                fehler.append(f"{wo}: `{feld}` steht nicht wörtlich im Entscheid: «{e[feld][:80]}»")
        if e.get("ausgang"):
            if not AUSGANG_WORTE.search(e["ausgang"]):
                warnungen.append(f"{wo}: `ausgang` nennt kein Ergebnis: «{e['ausgang'][:80]}»")
                warn_kat["ausgang"] += 1
            ausgang_je_url[u] = e["ausgang"]
        nr = str(e.get("erwaegung") or "").rstrip(".")
        if nr and roh and "consideration_" in roh:
            block = erwaegung_text(roh, nr)
            if block is None:
                fehler.append(f"{wo}: E. {nr} gibt es im Entscheid nicht")
            elif e.get("traeger") and flat(e["traeger"]) not in flat(block):
                fehler.append(f"{wo}: Trägersatz steht nicht in E. {nr}")
        if e.get("sprecher") in ("vorinstanz", "partei", "lehre"):
            warnungen.append(f"{wo}: Träger spricht als {e['sprecher']}; der Artikel muss das so ausweisen")
            warn_kat["sprecher"] += 1
        if re.search(r"/docs/(?!CH_)", u) and e.get("rechtskraft") != "rechtskraeftig":
            warnungen.append(f"{wo}: Rechtskraft nicht festgestellt ({kurzname(u)})")
            warn_kat["rechtskraft"] += 1

    for u in sorted(belegt - set(ausgang_je_url)):
        warnungen.append(f"kein Verfahrensausgang protokolliert: {kurzname(u)}")
        warn_kat["ohne_ausgang"] += 1

    rev = letzte_revision_norm(gesetz, art)
    if rev:
        alt = [f"{kurzname(u)} ({urteilsjahr(u)})" for u in sorted(links)
               if (urteilsjahr(u) or rev) < rev]
        if alt:
            warnungen.append(f"{len(alt)} Entscheide sind älter als die letzte Änderung der Norm ({rev}); "
                             f"prüfen, ob die Aussage noch gilt: {', '.join(alt)}")
            warn_kat["alter"] = len(alt)

    # Wörtliche Zitate im Artikel gegen die geladenen Entscheide und den Wortlaut.
    quellen = flat(" ".join(g[0] for g in geladen.values()))
    wl = os.path.join(REPO, "data", "wortlaut", gesetz, art + ".json")
    if os.path.exists(wl):
        with open(wl, encoding="utf-8") as f:
            quellen += flat(re.sub(r"<[^>]+>", " ", json.load(f).get("html", "")))
    for name, t in texte.items():
        for z in re.findall(r"«([^«»]{30,})»", ohne_markup(t)):
            teile = [p for p in re.split(r"\[[^\]]*\]|…|\.\.\.", z) if len(flat(p)) > 8]
            if any(flat(p).rstrip(".,;:") not in quellen for p in teile):
                fehler.append(f"{name}: Zitat in keiner Quelle gefunden: «{z[:80]}»")

    print(f"Entscheide verlinkt: {len(links)} · protokolliert: {len(links & belegt)} · "
          f"Einträge: {len(eintraege)}")
    for f_ in fehler:
        print("FEHLER   " + f_)
    for w in warnungen:
        print("WARNUNG  " + w)
    print(f"{len(fehler)} Fehler, {len(warnungen)} Warnungen")
    if warnungen:
        teile = [f"{k}={v}" for k, v in warn_kat.items() if v]
        print("Warnungskategorien: " + ", ".join(teile))
    return fehler, warnungen, eintraege, geladen, ordner


def auftrag(bundle, nur_offen=False):
    fehler, warnungen, eintraege, geladen, ordner = pruefen(bundle)
    urteile = {v.get("id"): v for v in jsonl(os.path.join(ordner, "pruefung.jsonl"))} if nur_offen else {}
    auswahl = [(i, e) for i, e in enumerate(eintraege, 1)
               if not nur_offen or urteile.get(schluessel(e), {}).get("urteil") != "haelt"]
    offene_frei = [v for k, v in urteile.items()
                   if str(k).startswith("frei") and v.get("urteil") != "haelt"] if nur_offen else []
    titel = f"# Prüfauftrag {os.path.normpath(bundle)}" + (" (nur offen)" if nur_offen else "")
    z = [titel, "",
         "Du hast den Artikel NICHT geschrieben. Versuche jede Aussage zu **widerlegen**.",
         "Prüfe je Eintrag: Trägt der Träger die Aussage in ihrer ganzen Reichweite (Qualifikatoren)?",
         "Stimmt der angegebene Sprecher, oder referiert das Gericht Vorinstanz/Partei? Stimmt der Ausgang",
         "mit dem Schluss des Entscheids? Gilt das Recht noch, auch bei anderen Normen als der kommentierten? Reicht der Ausschnitt nicht, lies die Volltextdatei.",
         "Lies danach beide Dateien des Artikels ganz und prüfe auch Sätze, Tabellenzeilen und Leitsätze",
         "OHNE eigenen Protokolleintrag (Verallgemeinerungen, Zusammenfassungen, Gesetzeswiedergaben).",
         "Typische Fehlerquellen: Geschlecht, Empfänger von Parteientschädigungen, Zahlen/Daten in Tabellen, Widersprüche zwischen `_index.md` und `rechtsprechung.md`.",
         "", "Urteile nach `pruefung.jsonl` im selben Ordner, eine Zeile je Eintrag:",
         '`{"id":"…","urteil":"haelt|haelt_nicht|unklar","grund":"…","vorschlag":"alt → neu"}`',
         'Befunde ausserhalb des Protokolls: `{"id":"frei-1","urteil":"haelt_nicht",…}`.', ""]
    if offene_frei:
        z += ["## Offene freie Befunde", ""] + [
            f"- `{v.get('id')}` ({v.get('urteil')}): {v.get('grund', '')}" for v in offene_frei
        ] + [""]
    if fehler or warnungen:
        z += ["## Mechanische Befunde", ""] + [f"- FEHLER {f}" for f in fehler] + \
             [f"- WARNUNG {w}" for w in warnungen] + [""]
    gezeigt = set()
    for i, e in auswahl:
        u = basis(e.get("url", ""))
        z += [f"## Eintrag {i} · id `{schluessel(e)}`", f"- Aussage: {e.get('aussage')}",
              f"- Entscheid: {u} E. {e.get('erwaegung') or '—'}",
              f"- Sprecher laut Autor: **{e.get('sprecher')}** · Ausgang: {e.get('ausgang') or '—'}"
              f" · Rechtskraft: {e.get('rechtskraft') or 'unbekannt'}",
              f"- Träger: «{e.get('traeger')}»"]
        if u in geladen:
            text, _, datei = geladen[u]
            glatt = re.sub(r"\s+", " ", text)
            kern = re.sub(r"\s+", " ", e.get("traeger") or "")[:40]
            p = glatt.find(kern)
            z.append(f"- Volltext: {datei}")
            if p >= 0:
                z += ["", "Umfeld:", "> " + glatt[max(0, p - 900):p + 900]]
            if u not in gezeigt:
                gezeigt.add(u)
                z += ["", "Kopf:", "> " + glatt[:500], "", "Schluss:", "> " + glatt[-900:]]
        z.append("")
    ziel = os.path.join(ordner, "pruefauftrag.md")
    with open(ziel, "w", encoding="utf-8") as f:
        f.write("\n".join(z))
    print("→", ziel)


def freigabe(bundle):
    fehler, _, eintraege, _, ordner = pruefen(bundle)
    urteile = {v.get("id"): v for v in jsonl(os.path.join(ordner, "pruefung.jsonl"))}
    offen = [i for i, e in enumerate(eintraege, 1) if schluessel(e) not in urteile]
    ids = {schluessel(e) for e in eintraege}
    # Befunde ausserhalb des Protokolls bleiben offen, bis der Prüfer sie auf «haelt» setzt.
    nein = [v for k, v in urteile.items()
            if v.get("urteil") != "haelt" and (k in ids or str(k).startswith("frei"))]
    if not eintraege:
        fehler.append("leeres Protokoll")
    if offen:
        print(f"OFFEN    ohne Prüfurteil: Einträge {', '.join(map(str, offen))}")
    for v in nein:
        print(f"OFFEN    {v.get('id')}: {v.get('urteil')} — {v.get('grund', '')[:160]}")
    ok = not (fehler or offen or nein)
    print("FREIGABE erteilt" if ok else "FREIGABE verweigert")
    return 0 if ok else 1


def main(argv):
    if len(argv) >= 2 and argv[0] == "holen":
        for u in argv[1:]:
            text, roh, datei = holen(u)
            anker = re.findall(r'id="consideration_([^"]+)"', roh or "")
            print(f"{datei}  ({len(text)} Zeichen; Erwägungen: {', '.join(anker) or '—'})")
        return 0
    if len(argv) >= 2 and argv[0] == "auftrag":
        rest = argv[1:]
        nur_offen = False
        if "--nur-offen" in rest:
            nur_offen = True
            rest = [a for a in rest if a != "--nur-offen"]
        if len(rest) == 1:
            if not os.path.isfile(os.path.join(rest[0], "_index.md")):
                print("Kein Artikel-Bundle:", rest[0])
                return 2
            auftrag(rest[0], nur_offen=nur_offen)
            return 0
    if len(argv) == 2 and argv[0] in ("pruefen", "freigabe"):
        if not os.path.isfile(os.path.join(argv[1], "_index.md")):
            print("Kein Artikel-Bundle:", argv[1])
            return 2
        if argv[0] == "freigabe":
            return freigabe(argv[1])
        return 1 if pruefen(argv[1])[0] else 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
