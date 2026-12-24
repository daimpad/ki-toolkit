#!/usr/bin/env node
// Setzt den druckfertigen Kartensatz aus kartengenerator/karten-data.js.
//
//     node scripts/kartensatz.mjs <ausgabe.pdf> [vollfarbe|farbschonend]
//
// Ohne zweite Angabe entstehen nur die Vorderseiten. Mit ihr folgt auf jedes
// Blatt die passende Rückseite, zum beidseitigen Druck über die lange Kante.
//
// Maße, Schriften und Aufbau folgen der ersten Auflage: neun Karten je
// A4-Blatt, jede 63 x 88 mm. Farben und Texte kommen aus dem Kartengenerator,
// damit gedruckte und selbst erzeugte Karten zusammenpassen.
//
// Jedes Blatt trägt nur eine Kategorie. So hat es eine einheitliche Rückseite,
// und der Stapel ist nach dem Schneiden sortiert.
//
// Braucht Playwright mit Chromium (npm i playwright).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ausgabe = process.argv[2];
if (!ausgabe) {
  console.error('Aufruf: node scripts/kartensatz.mjs <ausgabe.pdf> [vollfarbe|farbschonend]');
  process.exit(1);
}

// Zeichnungen der Rückseiten in svg/Zeichenflaeche-<Nummer>.svg
const RUECKSEITEN = {
  vollfarbe: {
    Szenario: 11, Persona: 10, Mission: 12, Datenquelle: 13, 'KI-Lernziel': 17,
    'Interaktion (Digital)': 14, 'Interaktion (Physisch)': 18, 'Ethik-Reflexion': 15,
  },
  farbschonend: {
    Szenario: 5, Persona: 2, Mission: 4, Datenquelle: 3, 'KI-Lernziel': 9,
    'Interaktion (Digital)': 6, 'Interaktion (Physisch)': 1, 'Ethik-Reflexion': 8,
  },
};
const art = process.argv[3];
if (art && !RUECKSEITEN[art]) {
  console.error(`Unbekannte Rückseite: ${art}`);
  process.exit(1);
}
const lies = (p) => fs.readFileSync(path.join(WURZEL, p), 'utf8');

const karten = vm.runInNewContext(`${lies('kartengenerator/karten-data.js')}\n;kartenData`);
const farben = vm.runInNewContext(
  `(${lies('kartengenerator/index.html').match(/const SET_COLORS = (\{[\s\S]*?\});/)[1]})`,
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const kontrast = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
};
// Dieselbe Regel wie im Kartengenerator: auf hellen Farben dunkle Schrift.
const lesbar = (f) => kontrast(f) >= 4.5;

const karte = (k, i) => {
  const f = farben[k.set];
  return `<article style="left:${4.8 + (i % 3) * 68.6}mm;top:${4.2 + Math.floor(i / 3) * 92.3}mm">
    <header style="background:${f};color:${lesbar(f) ? '#fff' : '#111'}">${esc(k.titel)}</header>
    <h2 style="color:${lesbar(f) ? f : '#111'}">${esc(k.set)}</h2>
    <p>${esc(k.beschreibung).replace(/ (-\p{L}+)/gu, ' <span class="fest">$1</span>')}</p>
  </article>`;
};

// Von hinten gesehen sind die Spalten vertauscht. Die Vollfarbe läuft 1,5 mm
// über die Schnittkante hinaus, damit ein leicht versetzter Druck keinen weißen
// Rand hinterlässt. Eine eigene Schnittlinie hat die Rückseite nicht.
const rueckseite = (set, i) => {
  const x = 4.8 + (2 - (i % 3)) * 68.6;
  const y = 4.2 + Math.floor(i / 3) * 92.3;
  const farbe = art === 'vollfarbe' ? farben[set] : '#fff';
  return `<div class="rueck" style="left:${x - 1.5}mm;top:${y - 1.5}mm;background:${farbe}"><img src="../svg/Zeichenflaeche-${RUECKSEITEN[art][set]}.svg" alt=""></div>`;
};

const zahlen = [];
const blaetter = [];
let vorn = 0;
for (const set of Object.keys(farben)) {
  const satz = karten.filter((k) => k.set === set);
  zahlen.push([set, satz.length]);
  const n = Math.ceil(satz.length / 9);
  for (let b = 0; b < n; b++) {
    blaetter.push(`<section>${satz.slice(b * 9, b * 9 + 9).map(karte).join('')}
      <footer>KI-Toolkit · ${esc(set)} · Blatt ${b + 1} von ${n} · ki-toolkit.de · CC BY 4.0, Damian Paderta</footer></section>`);
    vorn += 1;
    if (art) blaetter.push(`<section>${satz.slice(b * 9, b * 9 + 9).map((_, i) => rueckseite(set, i)).join('')}</section>`);
  }
}
if (zahlen.reduce((s, [, n]) => s + n, 0) !== karten.length) {
  console.error('Karten ohne bekannte Kategorie gefunden');
  process.exit(1);
}

const mit = lies('site/lizenz-tiles.txt').trim();
blaetter.push(`<section class="impressum">
  <h1>KI-Toolkit · Kartensatz</h1>
  <p>${karten.length} Karten in ${zahlen.length} Kategorien: ${zahlen.map(([s, n]) => `${esc(s)} ${n}`).join(', ')}.</p>
  <h3>Lizenz</h3>
  <p>Creative Commons Namensnennung 4.0 International (CC BY 4.0). Sie dürfen die Karten nutzen, anpassen und weitergeben, auch kommerziell, solange Sie die Urheberschaft nennen: Damian Paderta | ki-toolkit.de</p>
  <h3>Herkunft</h3>
  <p>Das KI-Toolkit baut auf den Tiles-Karten auf, die an der NTNU in Trondheim entstanden sind: Mora, S.; Gianni, F.; Divitini, M. (2017): Tiles: A Card-based Ideation Toolkit for the Internet of Things. DIS ’17, S. 587–598, DOI 10.1145/3064663.3064699. Tiles steht unter der folgenden Lizenz:</p>
  <pre>${esc(mit)}</pre>
</section>`);

const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>KI-Toolkit Kartensatz</title><style>
  @font-face { font-family: 'Albert Sans'; font-weight: 400 700; src: url('../site/fonts/Albert-Sans-normal.woff2'); }
  @font-face { font-family: 'Aleo'; font-weight: 400 700; src: url('../site/fonts/Aleo-normal.woff2'); }
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: 'Albert Sans', sans-serif; color: #333; }
  section { position: relative; width: 210mm; height: 297mm; overflow: hidden; break-after: page; }
  section:last-child { break-after: auto; }
  article { position: absolute; width: 63.2mm; height: 88.2mm; border: .18mm dashed #aaa; border-radius: 3mm; overflow: hidden; }
  header { height: 36mm; padding: 6mm 5mm 0; font: 700 14pt/1.2 'Aleo'; hyphens: manual; }
  h2 { margin: 7mm 5mm 0; font-size: 7.5pt; line-height: 1; font-weight: 700; text-transform: uppercase; }
  article p { margin: 2.8mm 5mm 0; font-size: 10pt; line-height: 4.6mm; }
  .rueck { position: absolute; width: 66.2mm; height: 91.2mm; }
  /* Die Zeichnungen haben teils einen Rahmen, teils farbige Ecken. Beides
     schneidet clip-path ab, die Fläche darunter trägt die Farbe. */
  .rueck img { position: absolute; left: 50%; top: 50%; height: 88.2mm; transform: translate(-50%, -50%); clip-path: inset(6%); }
  .fest { white-space: nowrap; }
  footer { position: absolute; left: 4.8mm; bottom: 9mm; font-size: 7pt; color: #767676; }
  .impressum { padding: 20mm; font-size: 10.5pt; line-height: 1.5; }
  .impressum h1 { font: 700 20pt 'Aleo'; margin-bottom: 5mm; }
  .impressum h3 { font: 700 13pt 'Aleo'; margin: 7mm 0 2mm; }
  .impressum pre { margin-top: 4mm; font: 8.5pt/1.45 'Albert Sans'; white-space: pre-wrap; }
</style></head><body>${blaetter.join('')}</body></html>`;

const vorlage = path.join(WURZEL, 'scripts', '.kartensatz.html');
fs.writeFileSync(vorlage, html);
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const browser = await chromium.launch();
try {
  const seite = await browser.newPage();
  await seite.goto(pathToFileURL(vorlage).href);
  await seite.evaluate(() => document.fonts.ready);
  // Lieber abbrechen als eine Karte mit abgeschnittenem Text drucken.
  const zuVoll = await seite.$$eval('article', (alle) =>
    alle
      .filter((a) => {
        const p = a.querySelector('p').getBoundingClientRect();
        const h = a.querySelector('header');
        return p.bottom > a.getBoundingClientRect().bottom - 8 || h.scrollHeight > h.clientHeight || h.scrollWidth > h.clientWidth;
      })
      .map((a) => a.querySelector('header').textContent),
  );
  if (zuVoll.length) throw new Error(`Text passt nicht auf die Karte: ${zuVoll.join(', ')}`);
  await seite.pdf({ path: ausgabe, preferCSSPageSize: true, printBackground: true });
} finally {
  await browser.close();
  fs.rmSync(vorlage);
}
console.log(`${karten.length} Karten auf ${vorn} Blättern${art ? ` mit Rückseiten (${art})` : ''}, dazu eine Seite mit Lizenz und Herkunft: ${ausgabe}`);
