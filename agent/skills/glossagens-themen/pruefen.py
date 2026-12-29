#!/usr/bin/env python3
"""Prüft ein Glossagens-Thema (oder einen Kommentar) gegen die zitierten Entscheide.

    python3 agent/skills/glossagens-themen/pruefen.py content/themen/{slug}
    python3 agent/skills/glossagens-themen/pruefen.py content/themen/{slug}/_index.md

Prüft:
  1. Jeder Link auf relevancy.bger.ch oder entscheidsuche.ch ist erreichbar (HTTP 200),
     und ein angehängter Anker (#consideration_7.1) bzw. ein Text-Fragment
     (#:~:text=1.1.2.%20…) kommt im Dokument tatsächlich vor.
     PDF-Dokumente (BVGE, viele kantonale Entscheide) werden mit pdftotext
     gelesen; sie haben keine Anker.
  2. Jedes «…»-Zitat steht wörtlich in einem der verlinkten Entscheide.
     Auslassungen […] teilen das Zitat in Stücke, die einzeln gesucht werden.
     Verglichen wird nach Vereinheitlichung von Leerraum und Strichen (– — -);
     Seitenmarken im Volltext («BGE 121 III 219 S. 226») werden entfernt.
  3. Jeder Link auf einen Kommentar (/kommentar/…) führt auf eine bestehende Seite,
     und ein Anker (#überschrift-id) kommt dort vor. Geprüft wird gegen den
     gebauten Stand in public/ — vorher `hugo` bauen.
  4. Jede ##/###-Überschrift trägt einen festen Anker {#id}.

Die Volltexte werden einmal geladen und im temporären Verzeichnis zwischengespeichert
(glossagens-entscheide/). Exit 1, sobald etwas fehlt. Nur Standardbibliothek.

«…» ist ausschliesslich wörtlichen Zitaten vorbehalten. Begriffe und Bezeichnungen
gehören kursiv gesetzt, sonst meldet das Skript sie als fehlendes Zitat.
"""

import hashlib
import html
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

CACHE = Path(tempfile.gettempdir()) / "glossagens-entscheide"
LINK = re.compile(
    r"\(((?:https?://relevancy\.bger\.ch/(?:php|cgi-bin)/|https://(?:www\.)?entscheidsuche\.ch/docs/)[^)\s#]+)(?:#([^)\s]+))?\)"
)
INTERN = re.compile(r"\]\((/kommentar/[^)\s#]+?)/?(?:#([^)\s]+))?\)")
PUBLIC = Path(__file__).resolve().parents[3] / "public"
SEITE = re.compile(r"BGE \d+ [IVab]+ \d+ S\. \d+")


def kurzlabel(url):
    if "relevancy.bger.ch/" in url:
        q = urllib.parse.parse_qs(urllib.parse.urlsplit(url).query)
        docid = (q.get("highlight_docid") or q.get("id") or [url])[0]
        return f"bger.ch:{docid}"
    return url.rsplit("/", 1)[-1]


def norm(t):
    t = t.replace(" ", " ").replace("–", "-").replace("—", "-")
    return re.sub(r"\s+", " ", t).strip()


def laden(url):
    CACHE.mkdir(exist_ok=True)
    f = CACHE / (hashlib.sha1(url.encode()).hexdigest() + ".html")
    if f.exists():
        return 200, f.read_text(encoding="utf-8", errors="replace")
    try:
        with urllib.request.urlopen(url, timeout=40) as r:
            daten = r.read()
            status = r.status
            charset = (r.headers.get_content_charset() or "utf-8").lower()
    except Exception as e:  # noqa: BLE001 — jeder Fehler ist ein Befund
        return str(e), ""
    if charset in ("iso-8859-1", "latin-1", "latin1"):
        charset = "cp1252"
    roh = pdf_text(daten) if url.endswith(".pdf") else daten.decode(charset, "replace")
    if status == 200 and roh:
        f.write_text(roh, encoding="utf-8")
    return status, roh


def pdf_text(daten):
    """BVGE und viele kantonale Entscheide liegen nur als PDF vor (ohne Anker)."""
    if not shutil.which("pdftotext"):
        sys.exit("pdftotext (poppler) fehlt — für PDF-Entscheide erforderlich")
    with tempfile.NamedTemporaryFile(suffix=".pdf") as tmp:
        tmp.write(daten)
        tmp.flush()
        txt = subprocess.run(["pdftotext", "-enc", "UTF-8", tmp.name, "-"],
                             capture_output=True, text=True).stdout
    # Zweite Fassung mit zusammengefügten Trennungen am Zeilenende («Gegen-\nsatz»);
    # die erste bleibt für echte Bindestriche («Asyl- und Wegweisung»).
    return txt + "\n¦\n" + re.sub(r"(\w)-\n(\w)", r"\1\2", txt)


def klartext(roh):
    t = html.unescape(re.sub(r"<[^>]+>", " ", roh))
    return norm(SEITE.sub(" ", t))


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    pfad = Path(sys.argv[1])
    if pfad.is_dir():
        pfad = pfad / "_index.md"
    text = pfad.read_text(encoding="utf-8")
    body = text.split("\n---\n", 1)[1] if text.startswith("---") else text
    fehler = 0

    print(f"== Links ({pfad})")
    dokumente = {}
    for url, anker in sorted(set(LINK.findall(body))):
        status, roh = laden(url)
        if url not in dokumente and roh:
            dokumente[url] = klartext(roh)
        if not anker:
            a_ok = True
        elif anker.startswith(":~:text="):
            frag = norm(urllib.parse.unquote(anker[len(":~:text="):].split(",", 1)[0]))
            a_ok = bool(frag) and frag in dokumente.get(url, "")
        else:
            a_ok = f'id="{anker}"' in roh
        ok = status == 200 and a_ok
        fehler += not ok
        hinweis = "" if a_ok else f"  ANKER FEHLT: #{anker}"
        print(f"  {'ok ' if ok else 'XX '} {status} {kurzlabel(url)}{('#' + anker) if anker else ''}{hinweis}")

    print("\n== Zitate «…»")
    for z in re.findall(r"«([^»]+)»", body):
        teile = [norm(x) for x in z.split("[…]") if len(norm(x)) > 3]
        treffer = [u for u, t in dokumente.items() if all(p in t for p in teile)]
        if not treffer and teile and teile[-1].endswith("."):
            ohne = teile[:-1] + [teile[-1][:-1]]
            if any(all(p in t for p in ohne) for t in dokumente.values()):
                print(f"  XX  Satzpunkt gehört nicht ins Zitat (im Original folgt eine Klammer o. ä.): «{z[:70]}…»")
                fehler += 1
                continue
        if treffer:
            print(f"  ok  «{z[:80]}» → {kurzlabel(treffer[0])}")
        else:
            fehler += 1
            print(f"  XX  nicht wörtlich in den verlinkten Entscheiden: «{z[:100]}»")

    print("\n== Kommentarlinks")
    for pfad_url, anker in sorted(set(INTERN.findall(body))):
        ziel = PUBLIC / pfad_url.strip("/") / "index.html"
        anker = urllib.parse.unquote(anker)
        if not ziel.exists():
            fehler += 1
            print(f"  XX  Seite fehlt in public/ (gebaut?): {pfad_url}/")
        elif anker and f'id="{anker}"' not in ziel.read_text(encoding="utf-8"):
            fehler += 1
            print(f"  XX  ANKER FEHLT: {pfad_url}/#{anker}")
        else:
            print(f"  ok  {pfad_url}/{('#' + anker) if anker else ''}")

    print("\n== Überschriften")
    for h in re.findall(r"(?m)^#{2,3} [^\n]*$", body):
        if not re.search(r"\{#[a-z0-9-]+\}\s*$", h):
            fehler += 1
            print(f"  XX  ohne festen Anker: {h}")
    print("  (geprüft)")

    print(f"\n{'Keine Befunde.' if not fehler else f'{fehler} Befund(e).'}")
    sys.exit(1 if fehler else 0)


if __name__ == "__main__":
    main()
