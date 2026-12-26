#!/usr/bin/env python3
"""Baut aus den deutschen Seiten die englische Fassung unter en/.

    python3 scripts/uebersetzen.py <gebaute Website>
    python3 scripts/uebersetzen.py --vorlage <quelle.html> <ausgabe.html>

Aufbau, Gestaltung und Skripte gibt es nur einmal, auf Deutsch. Die englischen
Texte stehen in uebersetzung/en/, je Seite eine Datei: links der deutsche Text,
rechts der englische. Ändert sich ein deutscher Text, fehlt seine Übersetzung,
und der Lauf bricht mit einer Liste der offenen Stellen ab. So steht nie
Deutsch auf einer englischen Seite.

Tags ohne Attribute stehen in den Texten, wie sie sind. Tags mit Attributen
sind nummeriert: <a1>…</a1> ist der erste Verweis des Abschnitts.

Abschnitte zwischen <!-- nur-de --> und <!-- /nur-de --> fallen weg. Was in
<!-- nur-en … --> steht, erscheint nur auf Englisch.

Die zweite Form übersetzt eine einzelne Vorlage, etwa die des Karten-Boards.
"""
import json
import posixpath
import re
import shutil
import sys
import zipfile
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
TEXTE = WURZEL / "uebersetzung" / "en"
ADRESSE = "https://ki-toolkit.de/"

INLINE = set("a abbr b br cite code em i mark q small span strong sub sup u".split())
LEER = {"br", "img", "input", "meta", "link", "hr"}
# Attribute mit sichtbarem oder vorgelesenem Text
TEXTATTRIBUTE = ("alt", "aria-label", "placeholder", "title", "data-name")
METATEXTE = {"description", "og:title", "og:description", "twitter:title", "twitter:description"}

ZERLEGT = re.compile(
    r"<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>|<[^>]+>|[^<]+", re.S)
ATTRIBUT = re.compile(r'([a-zA-Z:-]+)="([^"]*)"')


def lies(name: str) -> dict:
    return json.loads((TEXTE / name).read_text("utf-8"))


class Fassung:
    """Übersetzt eine Seite und merkt sich, was fehlt oder übrig ist."""

    def __init__(self, name: str, texte: dict, gemeinsam: dict, skript: dict | None = None):
        self.name, self.texte, self.gemeinsam, self.ersatz = name, texte, gemeinsam, skript or {}
        self.benutzt: set[str] = set()
        self.fehlt: list[str] = []

    def text(self, deutsch: str) -> str:
        schluessel = re.sub(r"[ \t\r\n]+", " ", deutsch).strip()
        # „…“, „63 × 88 mm“ und Adressen brauchen keine Übersetzung.
        if not re.search(r"[A-Za-zÄÖÜäöüß]{2}", re.sub(r"<[^>]*>|&\w+;", "", schluessel)):
            return deutsch
        for quelle in (self.texte, self.gemeinsam):
            if schluessel in quelle:
                self.benutzt.add(schluessel)
                return quelle[schluessel]
        if schluessel not in self.fehlt:
            self.fehlt.append(schluessel)
        return deutsch

    # --- Abschnitte ---

    def lauf(self, teile: list[str]) -> str:
        """Ein Verweis um ein Bild oder einen Kasten endet nicht im selben Lauf.
        Solche Tags trennen Abschnitte wie jeder andere Kasten."""
        paarig = {n for paar in self.elemente(teile) for n in paar}
        aus, stueck = [], []
        for i, t in enumerate(teile):
            if t.startswith("<") and i not in paarig and re.match(r"</?(\w+)", t).group(1) not in LEER:
                aus += [self.abschnitt(stueck), self.tag(t)]
                stueck = []
            else:
                stueck.append(t)
        return "".join(aus) + self.abschnitt(stueck)

    def abschnitt(self, teile: list[str]) -> str:
        """Fließtext samt der Tags darin. Umschließende Tags bleiben außen vor."""
        if not self.hat_text(teile):
            return "".join(self.tag(t) if t.startswith("<") else t for t in teile)
        # Vorn und hinten wegnehmen, was nicht zum Text gehört
        for i, j in self.elemente(teile):
            if i == 0 and j < len(teile) and not self.hat_text(teile[: j + 1]):
                return self.abschnitt(teile[: j + 1]) + self.abschnitt(teile[j + 1:])
        if not teile[0].strip():
            return teile[0] + self.abschnitt(teile[1:])
        if not teile[-1].strip():
            return self.abschnitt(teile[:-1]) + teile[-1]
        paare = dict(self.elemente(teile))
        if paare.get(0) == len(teile) - 1:
            return self.tag(teile[0]) + self.abschnitt(teile[1:-1]) + teile[-1]
        # Reihe von Verweisen oder Kästchen ohne eigenen Text dazwischen: einzeln
        oben, i, einzeln = [], 0, True
        while i < len(teile):
            ende = paare.get(i, i)
            oben.append(teile[i: ende + 1])
            if ende == i and (not teile[i].startswith("<") and teile[i].strip() or teile[i].startswith("<br")):
                einzeln = False
            i = ende + 1
        if einzeln and len(oben) > 1:
            return "".join(self.abschnitt(o) for o in oben)
        # Unvollständige Tags am Rand kommen nicht vor, dafür Leerraum um den Text.
        roh = "".join(teile)
        vorn, hinten = re.match(r"\s*", roh).group(0), re.search(r"\s*$", roh).group(0)
        nummern, offen, muster = [], [], []
        for t in teile:
            if not t.startswith("<"):
                muster.append(t)
            elif t.startswith("</"):
                muster.append(offen.pop())
            else:
                marke = re.match(r"<(\w+)", t).group(1)
                if ATTRIBUT.search(t):
                    nummern.append(self.tag(t))
                    kurz = f"{marke}{len(nummern)}"
                else:
                    kurz = marke
                muster.append(f"<{kurz}>")
                if marke not in LEER:
                    offen.append(f"</{kurz}>")
        ergebnis = self.text("".join(muster).strip())
        for n, tag in enumerate(nummern, 1):
            marke = re.match(r"<(\w+)", tag).group(1)
            if f"<{marke}{n}>" not in ergebnis:
                self.fehlt.append(f"Tag <{marke}{n}> fehlt in: {ergebnis[:80]}")
            ergebnis = ergebnis.replace(f"<{marke}{n}>", tag).replace(f"</{marke}{n}>", f"</{marke}>")
        return vorn + ergebnis.strip() + hinten

    @staticmethod
    def hat_text(teile: list[str]) -> bool:
        return any(t.strip() for t in teile if not t.startswith("<"))

    @staticmethod
    def elemente(teile: list[str]) -> list[tuple[int, int]]:
        offen, paare = [], []
        for i, t in enumerate(teile):
            if t.startswith("</"):
                marke = t[2:-1].strip()
                if any(teile[o].startswith("<" + marke) for o in offen):
                    while not teile[offen[-1]].startswith("<" + marke):
                        offen.pop()
                    paare.append((offen.pop(), i))
            elif t.startswith("<") and re.match(r"<(\w+)", t).group(1) not in LEER:
                offen.append(i)
        return sorted(paare)

    # --- Tags ---

    def tag(self, tag: str) -> str:
        werte = dict(ATTRIBUT.findall(tag))
        marke = re.match(r"</?(\w+)", tag).group(1)

        def ersetze(treffer):
            name, wert = treffer.groups()
            if name in TEXTATTRIBUTE and werte.get("lang") != "en":
                wert = self.text(wert)
            elif name == "content" and (werte.get("name") or werte.get("property")) in METATEXTE:
                wert = self.text(wert)
            return f'{name}="{wert}"'

        if marke == "html":
            return tag.replace('lang="de"', 'lang="en"')
        return ATTRIBUT.sub(ersetze, tag)

    def seite(self, html: str) -> str:
        html = re.sub(r"[ \t]*<!-- nur-de -->.*?<!-- /nur-de -->\n?", "", html, flags=re.S)
        html = re.sub(r"<!-- nur-en (.*?) -->", r"\1", html, flags=re.S)
        aus, lauf, fremd = [], [], 0

        def leere():
            if lauf:
                aus.append(self.lauf(lauf[:]))
                lauf.clear()

        for teil in ZERLEGT.findall(html):
            marke = re.match(r"</?(\w+)", teil)
            if teil.startswith(("<!--", "<style", "<svg", "<!")):
                leere()
                aus.append(teil)
            elif teil.startswith("<script"):
                leere()
                aus.append(self.skript(teil))
            elif marke and marke.group(1).lower() not in INLINE:
                leere()
                # Abschnitte, die schon auf Englisch dastehen, bleiben unberührt.
                if fremd:
                    fremd += 0 if marke.group(1) in LEER else (-1 if teil.startswith("</") else 1)
                    aus.append(teil)
                elif 'lang="en"' in teil and marke.group(1) != "html":
                    fremd = 1
                    aus.append(teil.replace(' lang="en"', ""))
                else:
                    aus.append(self.tag(teil))
            elif fremd:
                aus.append(teil)
            else:
                lauf.append(teil)
        leere()
        return "".join(aus)

    def skript(self, teil: str) -> str:
        kopf, rumpf = re.match(r"(<script\b[^>]*>)(.*)</script>$", teil, re.S).groups()
        if "ld+json" in kopf:
            def gehe(wert, name=""):
                if isinstance(wert, dict):
                    return {k: gehe(v, k) for k, v in wert.items()}
                if isinstance(wert, list):
                    return [gehe(v, name) for v in wert]
                if name in ("name", "text", "headline", "description"):
                    return self.text(wert)
                return "en" if name == "inLanguage" else wert
            daten = json.dumps(gehe(json.loads(rumpf)), ensure_ascii=False, indent=2)
            return f"{kopf}\n{daten}\n</script>"
        return f"{kopf}{self.code(rumpf)}</script>"

    def code(self, rumpf: str) -> str:
        """In Skripten steht der deutsche Text zwischen Befehlen. Ersetzt werden
        ganze Stücke, längere zuerst."""
        for alt in sorted(self.ersatz, key=len, reverse=True):
            if alt in rumpf:
                self.benutzt.add("Skript: " + alt)
                rumpf = rumpf.replace(alt, self.ersatz[alt])
        ohne_kommentare = re.sub(r"^\s*//.*$|/\*.*?\*/", "", rumpf, flags=re.M | re.S)
        for zeile in ohne_kommentare.splitlines():
            if re.search(r"[äöüÄÖÜß„]", zeile):
                self.fehlt.append("Skript: " + zeile.strip())
        return rumpf

    def offen(self) -> list[str]:
        """Was in der Übersetzung fehlt und was dort niemand mehr braucht."""
        alle = [*self.texte, *("Skript: " + k for k in self.ersatz)]
        return ([f"{self.name}: fehlt: {json.dumps(k, ensure_ascii=False)}" for k in self.fehlt]
                + [f"{self.name}: übrig: {json.dumps(k, ensure_ascii=False)}" for k in alle if k not in self.benutzt])


# Zeichen vor dem Sprachumschalter
GLOBUS = ('<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" '
          'aria-hidden="true"><circle cx="10" cy="10" r="8.6"/><ellipse cx="10" cy="10" rx="3.9" ry="8.6"/>'
          '<path d="M1.4 10h17.2"/></svg>')


class Website:
    """Kennt beide Fassungen und rechnet Adressen um. Pfade gelten ab der Wurzel
    der gebauten Website, englische beginnen mit en/."""

    def __init__(self, ordner: Path):
        self.ordner = ordner
        plan = lies("seiten.json")
        self.seiten = {de: "en/" + en for de, en in plan["seiten"].items()}
        self.dateien = plan["dateien"]
        self.anker = plan["anker"]
        self.extern = plan["extern"]
        self.kartensets = plan["kartensets"]

    def pfad(self, pfad: str) -> str:
        """Das englische Gegenstück, sonst die gemeinsame Datei selbst."""
        if pfad in self.seiten:
            return self.seiten[pfad]
        if pfad in self.dateien:
            return self.dateien[pfad]
        ordner, name = posixpath.split(pfad)
        eigene = posixpath.join(ordner, "en", name)
        return eigene if (self.ordner / eigene).is_file() else pfad

    def verweis(self, adresse: str, von: str, nach: str, deutsch: bool = False) -> str:
        """Eine Adresse, die auf der Seite `von` stimmt, für die Seite `nach`."""
        if adresse.startswith(ADRESSE):
            pfad, _, anker = adresse[len(ADRESSE):].partition("#")
            return self.adresse(self.pfad(self.voll(pfad))) + (f"#{anker}" if anker else "")
        if re.match(r"[a-z]+:|//", adresse):
            return self.extern.get(adresse, adresse)
        pfad, _, anker = adresse.partition("#")
        anker = f"#{self.anker.get(anker, anker)}" if anker else ""
        pfad, _, id = pfad.partition("?set=")
        anker = (f"?set={self.kartensets[id]}" if id else "") + anker
        if not pfad:
            return anker
        ziel = self.voll(posixpath.normpath(posixpath.join(posixpath.dirname(von), pfad)) + ("/" if pfad.endswith("/") else ""))
        return self.relativ(ziel if deutsch else self.pfad(ziel), nach) + anker

    @staticmethod
    def voll(pfad: str) -> str:
        """„methode/“ ist methode/index.html."""
        pfad = pfad.removeprefix("./")
        return pfad + "index.html" if not pfad or pfad.endswith("/") else pfad

    @staticmethod
    def relativ(ziel: str, von: str) -> str:
        ordner, name = posixpath.split(ziel)
        weg = posixpath.relpath(ordner or ".", posixpath.dirname(von) or ".")
        weg = "" if weg == "." else weg + "/"
        return (weg or "./") if name == "index.html" else weg + name

    @staticmethod
    def adresse(pfad: str) -> str:
        return ADRESSE + pfad.removesuffix("index.html")

    def verweise(self, html: str, von: str, nach: str) -> str:
        """Schreibt alle Adressen einer Seite um, auch die in Stilangaben."""
        def tag(treffer):
            t = treffer.group(0)
            if t.startswith("<!"):
                return t
            deutsch = 'hreflang="de"' in t
            t = re.sub(r'\b(href|src)="([^"]*)"', lambda m: f'{m[1]}="{self.verweis(m[2], von, nach, deutsch)}"', t)
            t = re.sub(r'\bcontent="(https://[^"]*)"', lambda m: f'content="{self.verweis(m[1], von, nach)}"', t)
            return re.sub(r'\b(id|aria-labelledby)="([^"]*)"', lambda m: f'{m[1]}="{self.anker.get(m[2], m[2])}"', t)

        def json_ld(treffer):
            def gehe(wert):
                if isinstance(wert, list):
                    return [gehe(w) for w in wert]
                # Organisation und Person sind in beiden Fassungen dieselben.
                if not isinstance(wert, dict) or wert.get("@type") in ("Organization", "Person"):
                    return wert
                return {k: self.verweis(w, von, nach) if k in ("url", "image") else
                        f"{ADRESSE}en/#website" if w == f"{ADRESSE}#website" else gehe(w)
                        for k, w in wert.items()}
            daten = json.dumps(gehe(json.loads(treffer[2])), ensure_ascii=False, indent=2)
            return f"{treffer[1]}\n{daten}\n{treffer[3]}"

        html = re.sub(r"(<script[^>]*ld\+json[^>]*>)(.*?)(</script>)", json_ld, html, flags=re.S)
        teile = re.split(r"(<script\b.*?</script>)", html, flags=re.S)
        for i, teil in enumerate(teile):
            if teil.startswith("<script"):
                teile[i] = re.sub(r'^<script\b[^>]*src="[^>]*>', tag, teil)
                continue
            teil = re.sub(r"<!--.*?-->|<[a-zA-Z][^>]*>", tag, teil, flags=re.S)
            teile[i] = re.sub(r"url\((['\"]?)([^'\")#]+)\1\)",
                              lambda m: f"url({m[1]}{self.verweis(m[2], von, nach)}{m[1]})", teil)
        return "".join(teile)

    # --- Verbindung der beiden Fassungen ---

    def verbinde(self, html: str, hier: str, de: str, en: str) -> str:
        """Umschalter in der Navigation und Hinweis für Suchmaschinen."""
        if hier == de:
            sprache, name, ziel = "en", "English", en
        else:
            sprache, name, ziel = "de", "Deutsch", de
        if de == "404.html":  # Wer hier landet, sucht die Startseite.
            ziel = "en/index.html" if sprache == "en" else "index.html"
        eintrag = (f'<a class="nav-sprache" href="{self.relativ(ziel, hier)}" hreflang="{sprache}" '
                   f'lang="{sprache}">{GLOBUS}<span class="lang">{name}</span>'
                   f'<span class="kurz" aria-hidden="true">{sprache.upper()}</span></a>')
        html, n = re.subn(r'(<ul class="nav-links".*?(\n[ \t]*)</ul>)', rf"\1\2{eintrag}", html, count=1, flags=re.S)
        if not n:
            raise SystemExit(f"{hier}: Navigation nicht gefunden")
        canonical = re.search(r'\n[ \t]*<link rel="canonical"[^>]*>', html)
        if canonical:
            zeilen = "".join(f'\n  <link rel="alternate" hreflang="{s}" href="{self.adresse(p)}">'
                             for s, p in (("de", de), ("en", en), ("x-default", en)))
            html = html[: canonical.end()] + zeilen + html[canonical.end():]
        return html


def kartendaten(deutsch: str, name: str, karten: Fassung, sets: dict, ids: dict) -> str:
    """karten-data.js und kartensets-data.js mit englischen Texten, in derselben
    Reihenfolge."""
    daten = json.loads(deutsch[deutsch.index("["): deutsch.rindex("]") + 1])
    for s in daten:
        if "karten" in s:
            s["id"], s["name"] = ids[s["id"]], karten.text(s["name"])
    for k in [k for eintrag in daten for k in eintrag.get("karten", [eintrag])]:
        k["set"] = sets[k["set"]]
        k["titel"], k["beschreibung"] = karten.text(k["titel"]), karten.text(k["beschreibung"])
        if len(k["titel"]) > 60 or len(k["beschreibung"]) > 200:
            karten.fehlt.append(f"zu lang für den Kartengenerator: {k['titel']}")
    return ("// Englische Fassung, erzeugt von scripts/uebersetzen.py\n"
            f"const {name} = {json.dumps(daten, ensure_ascii=False, indent=2)};\n")


def baue(ordner: Path) -> list[str]:
    web = Website(ordner)
    gemeinsam = lies("gemeinsam.json")
    skripte = lies("skripte.json")
    sets = lies("kartentypen.json")
    typen = {f"'{de}'": f"'{en}'" for de, en in sets.items()}
    fassungen, seiten_mit_gemeinsamem = [], set()

    # Rückseiten der Karten: Persona und Mission heißen in beiden Sprachen gleich.
    for bild in (ordner / "svg").glob("Zeichenflaeche-*.svg"):
        ziel = ordner / "svg" / "en" / bild.name
        if not ziel.exists():
            shutil.copy(bild, ziel)

    def schreibe(pfad: str, inhalt: str) -> None:
        (ordner / pfad).parent.mkdir(parents=True, exist_ok=True)
        (ordner / pfad).write_text(inhalt, "utf-8")

    for datei, texte, name in (("karten-data.js", "karten.json", "kartenData"),
                               ("kartensets-data.js", "kartensets.json", "kartenSets")):
        karten = Fassung(texte, lies(texte), {})
        schreibe(f"en/card-generator/{datei}", kartendaten(
            (ordner / "kartengenerator" / datei).read_text("utf-8"), name, karten, sets, web.kartensets))
        fassungen.append(karten)
        web.dateien |= {f"kartengenerator/{datei}": f"en/card-generator/{datei}"}
    for name in ("spielbrett.js", "protokoll.js"):
        f = Fassung(name, {}, {}, skripte[name])
        schreibe(f"en/{name}", f.code(f_typen((ordner / name).read_text("utf-8"), typen)))
        fassungen.append(f)
    web.seiten |= {n: f"en/{n}" for n in ("spielbrett.js", "protokoll.js")}

    for de, en in lies("seiten.json")["seiten"].items():
        en = "en/" + en
        html = (ordner / de).read_text("utf-8")
        f = Fassung(de, lies(dateiname(de)), gemeinsam, skripte.get(de))
        englisch = f.seite(f_typen(html, typen) if de == "kartengenerator/index.html" else html)
        benutzte_anker = [a for a in web.anker if re.search(rf"['\"#]{re.escape(a)}['\"\s{{.:]", "".join(
            re.findall(r"<(?:script|style)\b.*?</(?:script|style)>", html, re.S))) and f'id="{a}"' in html]
        f.fehlt += [f"Anker #{a} kommt auch in Skript oder Stil vor" for a in benutzte_anker]
        schreibe(en, web.verbinde(web.verweise(englisch, de, en), en, de, en))
        schreibe(de, web.verbinde(html, de, de, en))
        fassungen.append(f)
        seiten_mit_gemeinsamem |= f.benutzt

    packe(ordner, lies("seiten.json"))
    # Der eigene Server zeigt unter /en/ die englische Fehlerseite.
    schreibe("en/.htaccess", "ErrorDocument 404 /en/404.html\n")
    karte = (ordner / "sitemap.xml").read_text("utf-8")
    englische = "".join(
        f"  <url><loc>{web.adresse(web.pfad(web.voll(pfad)))}</loc><priority>{rang}</priority></url>\n"
        for pfad, rang in re.findall(rf"<loc>{re.escape(ADRESSE)}(.*?)</loc><priority>(.*?)</priority>", karte))
    schreibe("sitemap.xml", karte.replace("</urlset>", englische + "</urlset>"))

    offen = [zeile for f in fassungen for zeile in f.offen()]
    return offen + [f"gemeinsam.json: übrig: {json.dumps(k, ensure_ascii=False)}"
                    for k in gemeinsam if k not in seiten_mit_gemeinsamem]


def f_typen(code: str, typen: dict) -> str:
    """Kartentypen heißen auf den Karten, im Kartengenerator und auf dem
    Online-Board gleich."""
    for de, en in typen.items():
        code = code.replace(de, en)
    return code


def dateiname(seite: str) -> str:
    return seite.removesuffix("/index.html").removesuffix(".html").replace("/", "-") + (
        "-seite" if seite == "kartengenerator.html" else "") + ".json"


def packe(ordner: Path, plan: dict) -> None:
    """Alle englischen PDFs außer den Kartensets in einer Datei. Ein fester Zeitstempel sorgt dafür,
    dass sich das ZIP nur ändert, wenn sich ein PDF ändert."""
    ziel = ordner / plan["zip"]
    with zipfile.ZipFile(ziel, "w", zipfile.ZIP_DEFLATED) as z:
        for datei in sorted(p for p in plan["dateien"].values() if p.endswith(".pdf") and "/card-sets/" not in p):
            eintrag = zipfile.ZipInfo(f"KI-Toolkit/{posixpath.basename(datei)}", (2026, 1, 1, 0, 0, 0))
            eintrag.compress_type, eintrag.external_attr = zipfile.ZIP_DEFLATED, 0o644 << 16
            z.writestr(eintrag, (ordner / datei).read_bytes())


def main() -> None:
    if len(sys.argv) == 4 and sys.argv[1] == "--vorlage":
        quelle, ausgabe = Path(sys.argv[2]), Path(sys.argv[3])
        f = Fassung(quelle.name, lies(quelle.stem + ".json"), {})
        ausgabe.write_text(f.seite(quelle.read_text("utf-8")), "utf-8")
        offen = f.offen()
    elif len(sys.argv) == 2:
        offen = baue(Path(sys.argv[1]).resolve())
    else:
        raise SystemExit("Aufruf: python3 scripts/uebersetzen.py <gebaute Website> | --vorlage <quelle.html> <ausgabe.html>")
    if offen:
        print(f"Die englische Fassung passt nicht zur deutschen, {len(offen)} Stelle(n) in uebersetzung/en/:")
        print("\n".join("  - " + z for z in offen))
        sys.exit(1)
    print("Englische Fassung gebaut: alle Texte sind übersetzt")


if __name__ == "__main__":
    main()
