#!/usr/bin/env python3
"""Prüft die gebaute Website, bevor sie ausgeliefert wird.

    python3 scripts/pruefen.py <ordner>

Drei Dinge, an denen die Seite schon einmal gescheitert ist:

1. Verweise und Anker, die ins Leere führen.
2. Bilder, Schriften, Stilvorlagen oder Skripte von fremden Servern. Die
   Datenschutzerklärung sagt zu, dass es keine gibt.
3. Weiterleitungen in der .htaccess ohne Ziel.

Rückgabewert 1, wenn etwas gefunden wird.
"""
import re
import sys
from html import unescape
from pathlib import Path
from urllib.parse import unquote, urlsplit

WURZEL = Path(sys.argv[1]).resolve()
DOMAIN = "ki-toolkit.de"
befunde = []


def datei(pfad: str, von: Path) -> Path:
    basis = WURZEL if pfad.startswith("/") else von.parent
    ziel = (basis / unquote(pfad).lstrip("/")).resolve() if pfad else von
    return ziel / "index.html" if ziel.is_dir() else ziel


def pruefe(ziel: str, von: Path, laden: bool) -> None:
    ort = von.relative_to(WURZEL)
    teil = urlsplit(unescape(ziel))
    if teil.scheme in ("mailto", "tel", "data", "javascript"):
        return
    if teil.scheme or teil.netloc:
        if laden:
            befunde.append(f"{ort}: lädt von fremdem Server: {ziel}")
        return
    d = datei(teil.path, von)
    if WURZEL not in d.parents or not d.exists():
        befunde.append(f"{ort}: führt ins Leere: {ziel}")
    elif teil.fragment and d.suffix == ".html":
        if not re.search(rf'\bid="{re.escape(teil.fragment)}"', d.read_text("utf-8")):
            befunde.append(f"{ort}: Anker fehlt: {ziel}")


def ohne_skripte(seite: Path) -> str:
    text = re.sub(r"<!--.*?-->", "", seite.read_text("utf-8"), flags=re.S)
    return re.sub(r"(<script\b[^>]*>).*?</script>", r"\1", text, flags=re.S)


seiten = sorted(WURZEL.rglob("*.html"))
for seite in seiten:
    markup = ohne_skripte(seite)
    for marke, attribute in re.findall(r"<([a-z0-9]+)\b([^>]*)>", markup):
        werte = dict(re.findall(r'([a-z-]+)="([^"]*)"', attribute))
        if marke == "a" and "href" in werte:
            pruefe(werte["href"], seite, laden=False)
        elif marke == "link" and "href" in werte and werte.get("rel") != "canonical":
            pruefe(werte["href"], seite, laden=True)
        elif "src" in werte:
            pruefe(werte["src"], seite, laden=True)
        elif werte.get("property") == "og:image":
            bild = urlsplit(werte["content"])
            if bild.netloc != DOMAIN or not datei(bild.path, seite).exists():
                befunde.append(f"{seite.relative_to(WURZEL)}: Vorschaubild fehlt: {werte['content']}")
        elif werte.get("http-equiv") == "refresh":
            pruefe(werte["content"].split("url=")[1], seite, laden=False)

for vorlage in [*seiten, *WURZEL.rglob("*.css")]:
    text = ohne_skripte(vorlage) if vorlage.suffix == ".html" else vorlage.read_text("utf-8")
    for ziel in re.findall(r"url\(\s*['\"]?([^'\")]+)", text):
        if not ziel.startswith("#"):
            pruefe(ziel, vorlage, laden=True)

regeln = re.findall(r"^\s*RedirectMatch 301 \S+ (\S+)", (WURZEL / ".htaccess").read_text("utf-8"), re.M)
for ziel in regeln:
    pruefe(ziel, WURZEL / ".htaccess", laden=False)

if befunde:
    print(f"{len(befunde)} Befund(e)")
    print("\n".join(f"  - {b}" for b in befunde))
    sys.exit(1)
print(f"{len(seiten)} Seiten und {len(regeln)} Weiterleitungen geprüft: alle Verweise haben ein Ziel, nichts kommt von fremden Servern")
