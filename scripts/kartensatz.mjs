#!/usr/bin/env node
// Setzt den druckfertigen Kartensatz aus kartengenerator/karten-data.js.
//
//     node scripts/kartensatz.mjs <ausgabe.pdf> [vollfarbe|farbschonend] [motive] [set=<id>] [en]
//
// Ohne weitere Angabe entstehen nur die Vorderseiten. Mit „vollfarbe“ oder
// „farbschonend“ folgt auf jedes Blatt die passende Rückseite, zum beidseitigen
// Druck über die lange Kante. Mit „motive“ enthält das PDF nur die acht
// Rückseiten, je eine Seite in Kartengröße. Mit „set=schule“ entsteht das
// Kartenset aus kartensets-data.js: zuerst die Karten für den Bereich, danach
// KI-Lernziel und Interaktion aus dem Grundset. „en“ setzt alles auf Englisch,
// mit den Texten aus uebersetzung/en/.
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
const [ausgabe, ...angaben] = process.argv.slice(2);
if (!ausgabe) {
  console.error('Aufruf: node scripts/kartensatz.mjs <ausgabe.pdf> [vollfarbe|farbschonend] [motive] [set=<id>] [en]');
  process.exit(1);
}
const en = angaben.includes('en');
const motive = angaben.includes('motive');
const bereich = angaben.find((a) => a.startsWith('set='))?.slice(4);

const lies = (p) => fs.readFileSync(path.join(WURZEL, p), 'utf8');

// Farben und Rückseiten stehen im Kartengenerator, damit es sie nur einmal gibt.
const generator = lies('kartengenerator/index.html');
const ausGenerator = (name) =>
  vm.runInNewContext(`(${generator.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\});`))[1]})`);
const farben = ausGenerator('SET_COLORS');
const RUECKSEITEN = ausGenerator('RUECKSEITEN');

const art = angaben.find((a) => !['en', 'motive'].includes(a) && !a.startsWith('set='));
if ((art && !RUECKSEITEN[art]) || (motive && !art)) {
  console.error(`Unbekannte Rückseite: ${art}`);
  process.exit(1);
}

// Auf Deutsch bleibt jeder Text, wie er ist. Fehlt eine englische Karte, bricht
// das Skript ab.
const englisch = en ? Object.assign({}, ...['karten', 'kartensets', 'kartentypen'].map((n) => JSON.parse(lies(`uebersetzung/en/${n}.json`)))) : null;
const uebersetzt = (s) => {
  if (!en) return s;
  if (!englisch[s]) throw new Error(`Englischer Text fehlt: ${s}`);
  return englisch[s];
};
const TEXTE = en ? {
  sprache: 'en',
  titel: 'KI-Toolkit Card Set',
  blatt: (b, n) => `Sheet ${b} of ${n}`,
  ueberschrift: 'KI-Toolkit · Card Set',
  anzahl: (k, z) => `${k} cards in ${z} categories: `,
  lizenz: 'Licence',
  lizenztext: 'Creative Commons Attribution 4.0 International (CC BY 4.0). You may use, adapt and share the cards, even commercially, as long as you credit the author: Damian Paderta | ki-toolkit.de',
  herkunft: 'Origin',
  herkunftstext: 'The KI-Toolkit builds on the Tiles cards, which were created at NTNU in Trondheim: Mora, S.; Gianni, F.; Divitini, M. (2017): Tiles: A Card-based Ideation Toolkit for the Internet of Things. DIS ’17, pp. 587–598, DOI 10.1145/3064663.3064699. Tiles is available under the following licence:',
} : {
  sprache: 'de',
  titel: 'KI-Toolkit Kartensatz',
  blatt: (b, n) => `Blatt ${b} von ${n}`,
  ueberschrift: 'KI-Toolkit · Kartensatz',
  anzahl: (k, z) => `${k} Karten in ${z} Kategorien: `,
  lizenz: 'Lizenz',
  lizenztext: 'Creative Commons Namensnennung 4.0 International (CC BY 4.0). Sie dürfen die Karten nutzen, anpassen und weitergeben, auch kommerziell, solange Sie die Urheberschaft nennen: Damian Paderta | ki-toolkit.de',
  herkunft: 'Herkunft',
  herkunftstext: 'Das KI-Toolkit baut auf den Tiles-Karten auf, die an der NTNU in Trondheim entstanden sind: Mora, S.; Gianni, F.; Divitini, M. (2017): Tiles: A Card-based Ideation Toolkit for the Internet of Things. DIS ’17, S. 587–598, DOI 10.1145/3064663.3064699. Tiles steht unter der folgenden Lizenz:',
};
// Persona und Mission heißen in beiden Sprachen gleich und haben kein eigenes Bild.
const zeichnung = (nr) => {
  const eigene = `svg/en/Zeichenflaeche-${nr}.svg`;
  return `../${en && fs.existsSync(path.join(WURZEL, eigene)) ? eigene : `svg/Zeichenflaeche-${nr}.svg`}`;
};

let karten = vm.runInNewContext(`${lies('kartengenerator/karten-data.js')}\n;kartenData`);
let reihenfolge = Object.keys(farben);
let bereichsname = '';
let eigene = [];
if (bereich) {
  const sets = vm.runInNewContext(`${lies('kartengenerator/kartensets-data.js')}\n;kartenSets`);
  const gewaehlt = sets.find((s) => s.id === bereich);
  if (!gewaehlt) {
    console.error(`Unbekanntes Kartenset: ${bereich}. Es gibt: ${sets.map((s) => s.id).join(', ')}`);
    process.exit(1);
  }
  // Wer das Grundset schon hat, druckt nur den Anfang.
  eigene = reihenfolge.filter((typ) => gewaehlt.karten.some((k) => k.set === typ));
  karten = [...gewaehlt.karten, ...karten.filter((k) => !eigene.includes(k.set))];
  reihenfolge = [...eigene, ...reihenfolge.filter((typ) => !eigene.includes(typ))];
  bereichsname = uebersetzt(gewaehlt.name);
}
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
    <header style="background:${f};color:${lesbar(f) ? '#fff' : '#111'}">${esc(uebersetzt(k.titel))}</header>
    <h2 style="color:${lesbar(f) ? f : '#111'}">${esc(uebersetzt(k.set))}</h2>
    <p>${esc(uebersetzt(k.beschreibung)).replace(/ (-\p{L}+)/gu, ' <span class="fest">$1</span>')}</p>
  </article>`;
};

// Von hinten gesehen sind die Spalten vertauscht. Die Vollfarbe läuft 1,5 mm
// über die Schnittkante hinaus, damit ein leicht versetzter Druck keinen weißen
// Rand hinterlässt. Eine eigene Schnittlinie hat die Rückseite nicht.
const RAND = 1.5;
const rueckseite = (set, x, y) => {
  const farbe = art === 'vollfarbe' ? farben[set] : '#fff';
  return `<div class="rueck" style="left:${x - RAND}mm;top:${y - RAND}mm;--r:${farbe}"><img src="${zeichnung(RUECKSEITEN[art][set])}" alt="${motive ? esc(uebersetzt(set)) : ''}"></div>`;
};
const rueckseiteAufBlatt = (set, i) => {
  const x = 4.8 + (2 - (i % 3)) * 68.6;
  const y = 4.2 + Math.floor(i / 3) * 92.3;
  return rueckseite(set, x, y);
};

// Chromium rundet Seitengrößen, dann bliebe bei „motive“ am Rand eine helle Kante.
// Darum liegt das Motiv auf einem größeren Blatt, 9 Punkt von der Ecke unten
// links, und das fertige PDF wird auf 63 x 88 mm beschnitten.
const ECKE = 9 / 72 * 25.4;
const beschneiden = (pdf) => {
  let seiten = 0;
  const neu = pdf.toString('latin1').replace(/\/MediaBox \[[^\]]*\]/g, (alt) => {
    seiten += 1;
    // gleich lang, damit die Verweise im PDF weiter stimmen
    const box = `/MediaBox [9 9 ${(9 + 63 / 25.4 * 72).toFixed(2)} ${(9 + 88 / 25.4 * 72).toFixed(2)}]`;
    if (box.length > alt.length) throw new Error(`Seitengröße passt nicht: ${alt}`);
    return box.padEnd(alt.length);
  });
  if (seiten !== blaetter.length) throw new Error(`${seiten} statt ${blaetter.length} Seiten beschnitten`);
  return Buffer.from(neu, 'latin1');
};

const zahlen = [];
const blaetter = [];
let vorn = 0;
for (const set of reihenfolge) {
  if (motive) {
    zahlen.push([set, karten.filter((k) => k.set === set).length]);
    blaetter.push(`<section>${rueckseite(set, ECKE, 100 - ECKE - 88)}</section>`);
    continue;
  }
  const satz = karten.filter((k) => k.set === set);
  zahlen.push([set, satz.length]);
  const n = Math.ceil(satz.length / 9);
  for (let b = 0; b < n; b++) {
    blaetter.push(`<section>${satz.slice(b * 9, b * 9 + 9).map(karte).join('')}
      <footer>KI-Toolkit${eigene.includes(set) ? ` · ${esc(bereichsname)}` : ''} · ${esc(uebersetzt(set))} · ${TEXTE.blatt(b + 1, n)} · ki-toolkit.de · CC BY 4.0, Damian Paderta</footer></section>`);
    vorn += 1;
    if (art) blaetter.push(`<section>${satz.slice(b * 9, b * 9 + 9).map((_, i) => rueckseiteAufBlatt(set, i)).join('')}</section>`);
  }
}
if (zahlen.reduce((s, [, n]) => s + n, 0) !== karten.length) {
  console.error('Karten ohne bekannte Kategorie gefunden');
  process.exit(1);
}

const mit = lies('site/lizenz-tiles.txt').trim();
if (!motive) blaetter.push(`<section class="impressum">
  <h1>${TEXTE.ueberschrift}${bereich ? `: ${esc(bereichsname)}` : ''}</h1>
  <p>${TEXTE.anzahl(karten.length, zahlen.length)}${zahlen.map(([s, n]) => `${esc(uebersetzt(s))} ${n}`).join(', ')}.</p>
  <h3>${TEXTE.lizenz}</h3>
  <p>${TEXTE.lizenztext}</p>
  <h3>${TEXTE.herkunft}</h3>
  <p>${TEXTE.herkunftstext}</p>
  <pre>${esc(mit)}</pre>
</section>`);

const html = `<!DOCTYPE html><html lang="${TEXTE.sprache}"><head><meta charset="utf-8"><title>${TEXTE.titel}${bereich ? `: ${esc(bereichsname)}` : ''}</title><style>
  @font-face { font-family: 'Albert Sans'; font-weight: 400 700; src: url('../site/fonts/Albert-Sans-normal.woff2'); }
  @font-face { font-family: 'Aleo'; font-weight: 400 700; src: url('../site/fonts/Aleo-normal.woff2'); }
  @page { size: ${motive ? '80mm 100mm' : '210mm 297mm'}; margin: 0; }
  * { box-sizing: border-box; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: 'Albert Sans', sans-serif; color: #333; }
  section { position: relative; width: ${motive ? '80mm' : '210mm'}; height: ${motive ? '100mm' : '297mm'}; overflow: hidden; break-after: page; }
  section:last-child { break-after: auto; }
  article { position: absolute; width: 63.2mm; height: 88.2mm; border: .18mm dashed #aaa; border-radius: 3mm; overflow: hidden; }
  header { height: 36mm; padding: 6mm 5mm 0; font: 700 14pt/1.2 'Aleo'; hyphens: manual; }
  h2 { margin: 7mm 5mm 0; font-size: 7.5pt; line-height: 1; font-weight: 700; text-transform: uppercase; }
  article p { margin: 2.8mm 5mm 0; font-size: 10pt; line-height: 4.6mm; }
  .rueck { position: absolute; width: 66.2mm; height: 91.2mm; overflow: hidden; background: var(--r); }
  /* Die Zeichnungen haben teils einen Rahmen, teils farbige Ecken. ::after
     deckt beides ab. clip-path allein ließe an der Kante feine Linien stehen. */
  .rueck img { position: absolute; left: 50%; top: 50%; height: 88.2mm; transform: translate(-50%, -50%); clip-path: inset(3%); }
  .rueck::after { content: ''; position: absolute; inset: 0; border: solid var(--r); border-width: 6.8mm 4.2mm; }
  .fest { white-space: nowrap; }
  footer { position: absolute; left: 4.8mm; bottom: 9mm; font-size: 7pt; color: #767676; }
  .impressum { padding: 20mm; font-size: 10.5pt; line-height: 1.5; }
  .impressum h1 { font: 700 20pt 'Aleo'; margin-bottom: 5mm; }
  .impressum h3 { font: 700 13pt 'Aleo'; margin: 7mm 0 2mm; }
  .impressum pre { margin-top: 4mm; font: 8.5pt/1.45 'Albert Sans'; white-space: pre-wrap; }
</style></head><body>${blaetter.join('')}</body></html>`;

const vorlage = path.join(WURZEL, 'scripts', `.kartensatz-${process.pid}.html`);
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
  const pdf = await seite.pdf({ preferCSSPageSize: true, printBackground: true });
  fs.writeFileSync(ausgabe, motive ? beschneiden(pdf) : pdf);
} finally {
  await browser.close();
  fs.rmSync(vorlage);
}
console.log(motive ? `${blaetter.length} Rückseiten (${art}): ${ausgabe}` : `${karten.length} Karten auf ${vorn} Blättern${art ? ` mit Rückseiten (${art})` : ''}, dazu eine Seite mit Lizenz und Herkunft: ${ausgabe}`);
