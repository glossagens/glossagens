#!/usr/bin/env python3
"""Letzte inhaltliche Änderung je Seite, für «Änderungen hervorheben».

Schreibt data/aenderungen.json (nicht versioniert, beim Build erzeugt):

    { "content/kommentar/or/art-336/_index.md": {
        "stand": "<Commit der veröffentlichten Fassung>",
        "basis": "<Commit der Fassung vor der letzten Revision>" | "",
        "datum": "2026-12-03", "von": "Claude Code",
        "basis_datum": "2026-11-20" } }

«Letzte Änderung» ist die letzte Revision im Frontmatter, nicht der letzte
Commit: Commits, die nur Links nachziehen oder Abstände bereinigen, tragen
keinen Revisionseintrag. Gesucht wird deshalb rückwärts durch die Commits der
Datei, solange der oberste Eintrag in `revisions` derselbe bleibt. Basis ist
die erste Fassung mit einem anderen obersten Eintrag; gibt es keine, wurde die
Seite mit dieser Revision angelegt (basis leer). Dateien ohne `revisions`
vergleichen den letzten mit dem vorletzten Commit.

Seiten (layouts/_partials/custom/head-end.html) und Skript
(assets/js/letzte-aenderung.js) laden beide Fassungen erst auf Klick von
raw.githubusercontent.com.

Aufruf: python3 scripts/aenderungen.py   (deploy.yml und build-check.sh vor hugo)
Nur Standardbibliothek. In einem flachen Klon schreibt das Skript eine leere
Datei; die Seiten zeigen dann keinen Schalter.
"""
import json
import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

WURZEL = Path(subprocess.check_output(["git", "rev-parse", "--show-toplevel"], text=True).strip())
ZIEL = WURZEL / "data" / "aenderungen.json"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=WURZEL, text=True)


def commits_je_datei():
    """Pfad → [(commit, datum), …], neuester zuerst."""
    aus = git("log", "--format=%x00%H %cs", "--name-only", "--no-renames", "--", "content/")
    je = defaultdict(list)
    commit = datum = None
    for zeile in aus.splitlines():
        if zeile.startswith("\x00"):
            commit, datum = zeile[1:].split()
        elif zeile.endswith(".md") and commit:
            je[zeile].append((commit, datum))
    return je


class Blobs:
    """Dateiinhalte über einen einzigen `git cat-file --batch`."""

    def __init__(self):
        self.p = subprocess.Popen(["git", "cat-file", "--batch"], cwd=WURZEL, stdin=subprocess.PIPE, stdout=subprocess.PIPE)

    def lesen(self, commit, pfad):
        self.p.stdin.write(f"{commit}:{pfad}\n".encode())
        self.p.stdin.flush()
        kopf = self.p.stdout.readline().decode().split()
        if len(kopf) < 3 or kopf[1] == "missing":
            return None
        inhalt = self.p.stdout.read(int(kopf[2]))
        self.p.stdout.read(1)
        return inhalt.decode("utf-8", "replace")


def oberste_revision(text):
    """Text des obersten Eintrags unter `revisions:` (None, wenn es keinen gibt)."""
    if text is None:
        return None
    m = re.match(r"---\r?\n(.*?)\r?\n---", text, re.S)
    if not m:
        return None
    zeilen = m.group(1).split("\n")
    try:
        i = next(k for k, z in enumerate(zeilen) if re.match(r"revisions:\s*$", z))
    except StopIteration:
        return None
    eintrag = []
    for z in zeilen[i + 1:]:
        if z.strip() == "":
            continue
        if not z.startswith((" ", "-")):
            break
        if re.match(r"\s*-\s", z) and eintrag:
            break
        eintrag.append(z.strip())
    return "\n".join(eintrag) or None


def feld(eintrag, name):
    m = re.search(rf"(?:^|\n)-?\s*{name}:\s*\"?(.*?)\"?\s*(?:\n|$)", eintrag or "")
    return m.group(1) if m else ""


def main():
    if git("rev-parse", "--is-shallow-repository").strip() == "true":
        print("aenderungen: flacher Klon — keine Historie, leere Datei.", file=sys.stderr)
        ZIEL.write_text("{}\n")
        return
    blobs = Blobs()
    daten = {}
    for pfad, liste in sorted(commits_je_datei().items()):
        if not (WURZEL / pfad).exists():
            continue
        stand, stand_datum = liste[0]
        jetzt = oberste_revision(blobs.lesen(stand, pfad))
        basis = basis_datum = ""
        if jetzt is None:
            if len(liste) > 1:
                basis, basis_datum = liste[1]
        else:
            for commit, datum in liste[1:]:
                rev = oberste_revision(blobs.lesen(commit, pfad))
                if rev != jetzt:
                    basis = commit
                    basis_datum = feld(rev, "date") or datum
                    break
        daten[pfad] = {
            "stand": stand,
            "basis": basis,
            "datum": feld(jetzt, "date") or stand_datum,
            "von": feld(jetzt, "by"),
            "basis_datum": basis_datum,
        }
    ZIEL.write_text(json.dumps(daten, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"aenderungen: {len(daten)} Seiten, {sum(1 for d in daten.values() if d['basis'])} mit Vorfassung.", file=sys.stderr)


if __name__ == "__main__":
    main()
