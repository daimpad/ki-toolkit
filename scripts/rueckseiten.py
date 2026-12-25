#!/usr/bin/env python3
"""Beschriftet die Zeichnungen der Kartenrückseiten auf Englisch.

    python3 scripts/rueckseiten.py

Liest svg/Zeichenflaeche-<Nummer>.svg, nimmt die deutsche Beschriftung heraus
und setzt die englische in derselben Schrift (Albert Sans), Größe und Farbe an
dieselbe Stelle. Das Ergebnis liegt in svg/en/. Persona und Mission heißen in
beiden Sprachen gleich, ihre Zeichnungen kopiert scripts/uebersetzen.py.

Die Schrift steht als Pfad im Bild, weil eingebundene SVGs keine Schriften
nachladen. Braucht fonttools und brotli (pip install fonttools brotli). Läuft
nur bei Änderungen an den Zeichnungen, nicht beim Bauen der Website.
"""
import re
from pathlib import Path

from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

WURZEL = Path(__file__).resolve().parent.parent
TEXTE = {
    "Scenario": (11, 5),
    "Data Sources": (13, 3),
    "AI Capability": (17, 9),
    "Interaction": (14, 6),
    "Interaction II": (18, 1),
    "Reflection": (15, 8),
}
# So sind die deutschen Zeichnungen gesetzt.
GROESSE, STAERKE = 60, 900

schrift = instantiateVariableFont(TTFont(WURZEL / "site/fonts/Albert-Sans-normal.woff2"), {"wght": STAERKE})
glyphen, zeichen = schrift.getGlyphSet(), schrift.getBestCmap()
MASS = GROESSE / schrift["head"].unitsPerEm


def grenzen(pfad: str) -> tuple:
    stift = BoundsPen(None)
    parse_path(pfad, stift)
    return stift.bounds


def setze(text: str, mitte: float, grundlinie: float) -> str:
    breite = sum(glyphen[zeichen[ord(z)]].width * MASS for z in text)
    x, stift = mitte - breite / 2, SVGPathPen(glyphen, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    for z in text:
        g = glyphen[zeichen[ord(z)]]
        g.draw(TransformPen(stift, Transform(MASS, 0, 0, -MASS, x, grundlinie)))
        x += g.width * MASS
    return stift.getCommands()


if __name__ == "__main__":
    ausgabe = WURZEL / "svg" / "en"
    ausgabe.mkdir(exist_ok=True)
    for text, nummern in TEXTE.items():
        for nr in nummern:
            svg = (WURZEL / f"svg/Zeichenflaeche-{nr}.svg").read_text("utf-8")
            hoehe = float(re.search(r'viewBox="0 0 [\d.]+ ([\d.]+)"', svg)[1])
            pfade = [(t, grenzen(re.search(r'\bd="([^"]+)"', t)[1])) for t in re.findall(r"<path\b[^>]*/>", svg)]
            # Unter der Farbfläche liegen Reste einer älteren Beschriftung.
            schilder = [(t, b) for t, b in pfade if b and b[1] > hoehe * .68 and b[3] < hoehe * .88]
            farbe = re.search(r"fill:\s*([^;\"]+)", schilder[-1][0])[1]
            alt = [b for t, b in schilder if farbe in t]
            links, rechts = min(b[0] for b in alt), max(b[2] for b in alt)
            # Der erste Buchstabe ist ein Großbuchstabe und steht auf der Grundlinie.
            erster = min(alt, key=lambda b: b[0])
            for t, _ in schilder:
                svg = svg.replace(t, "", 1)
            neu = f'<path d="{setze(text, (links + rechts) / 2, erster[3])}" style="fill:{farbe}"/>'
            (ausgabe / f"Zeichenflaeche-{nr}.svg").write_text(svg.replace("</svg>", neu + "</svg>"), "utf-8")
            print(f"svg/en/Zeichenflaeche-{nr}.svg: {text}")
