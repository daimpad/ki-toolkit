#!/usr/bin/env node
// Setzt das Karten-Board zum Ausdrucken (A1) aus scripts/karten-board.html.
//
//     node scripts/karten-board.mjs <ausgabe.pdf> [vorschau.png] [a4] [en]
//
// Mit „a4“ verteilt sich dasselbe Board in Originalgröße auf neun A4-Blätter zum
// Zusammenkleben. Mit „en“ entsteht das englische Board, Texte aus
// uebersetzung/en/.
//
// Farben und Zeichnungen kommen aus dem Kartengenerator, damit Board und
// Karten zusammenpassen. Braucht Playwright mit Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const alle = process.argv.slice(2);
const [en, a4] = [alle.includes('en'), alle.includes('a4')];
const [ausgabe, vorschau] = alle.filter((a) => !['en', 'a4'].includes(a));
if (!ausgabe) {
  console.error('Aufruf: node scripts/karten-board.mjs <ausgabe.pdf> [vorschau.png] [a4] [en]');
  process.exit(1);
}

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generator = fs.readFileSync(path.join(WURZEL, 'kartengenerator/index.html'), 'utf8');
const ausGenerator = (name) =>
  vm.runInNewContext(`(${generator.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\});`))[1]})`);
const farben = ausGenerator('SET_COLORS');
// Persona und Mission heißen in beiden Sprachen gleich und haben kein eigenes Bild.
const zeichnungen = Object.fromEntries(Object.entries(ausGenerator('RUECKSEITEN').farbschonend).map(([set, nr]) => {
  const eigene = `svg/en/Zeichenflaeche-${nr}.svg`;
  return [set, `../${en && fs.existsSync(path.join(WURZEL, eigene)) ? eigene : `svg/Zeichenflaeche-${nr}.svg`}`];
}));
let vorlage = path.join(WURZEL, 'scripts/karten-board.html');
if (en) {
  const englisch = path.join(WURZEL, 'scripts/.karten-board.en.html');
  execFileSync('python3', [path.join(WURZEL, 'scripts/uebersetzen.py'), '--vorlage', vorlage, englisch], { stdio: 'inherit' });
  vorlage = englisch;
}

// Neun Ausschnitte von je 198 x 280,3 mm. Die Ränder ringsum reichen für jeden
// Drucker. Schnittmarken und Beschriftung stehen dort und fallen weg.
const aufA4 = (englisch) => {
  const [B, H] = [198, 841 / 3];
  const [links, oben] = [(210 - B) / 2, (297 - H) / 2];
  const regel = [...document.styleSheets].flatMap((s) => [...s.cssRules]).find((r) => r.selectorText === 'body').style.cssText;
  const board = document.createElement('div');
  board.className = 'a4-board';
  board.append(...document.body.childNodes);
  const stil = document.createElement('style');
  stil.textContent = `@page { size: 210mm 297mm; margin: 0; }
    body { all: unset; display: block; }
    .a4-board { ${regel} position: absolute; }
    .a4-blatt { position: relative; width: 210mm; height: 296.8mm; overflow: hidden; break-after: page; }
    .a4-blatt:last-child { break-after: auto; }
    .a4-fenster { position: absolute; left: ${links}mm; top: ${oben}mm; width: ${B}mm; height: ${H}mm; overflow: hidden; contain: strict; }
    .a4-marke { position: absolute; background: #111; }
    .a4-text { position: absolute; left: ${links + 8}mm; bottom: 3.2mm; font: 8pt/1 'Albert Sans', sans-serif; color: #444; }`;
  document.head.append(stil);
  const marken = [links, links + B].flatMap((x) => [oben, oben + H].map((y) => {
    const [quer, hoch] = [x === links ? x - 4 : x + 1, y === oben ? y - 5 : y + 1];
    return `<i class="a4-marke" style="left:${quer}mm;top:${y - 0.05}mm;width:3mm;height:.1mm"></i>
      <i class="a4-marke" style="left:${x - 0.05}mm;top:${hoch}mm;width:.1mm;height:4mm"></i>`;
  })).join('');
  for (let i = 0; i < 9; i++) {
    const [reihe, spalte] = [Math.floor(i / 3), i % 3];
    const blatt = document.createElement('section');
    blatt.className = 'a4-blatt';
    blatt.innerHTML = `<div class="a4-fenster"></div>${marken}<p class="a4-text">${englisch
      ? `KI-Toolkit Workshop Board · Sheet ${i + 1} of 9 (row ${reihe + 1}, column ${spalte + 1}) · Print at 100 per cent, cut off the margins at the marks, tape together`
      : `KI-Toolkit Karten-Board · Blatt ${i + 1} von 9 (Reihe ${reihe + 1}, Spalte ${spalte + 1}) · Mit 100 Prozent drucken, Ränder an den Marken abschneiden, zusammenkleben`}</p>`;
    const teil = board.cloneNode(true);
    teil.style.left = `${-spalte * B}mm`;
    teil.style.top = `${-reihe * H}mm`;
    blatt.querySelector('.a4-fenster').append(teil);
    document.body.append(blatt);
  }
};

const MM = 96 / 25.4;
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const browser = await chromium.launch();
try {
  // Das Fenster ist so groß wie das Blatt, damit die Vorschau 910 Pixel breit wird.
  const breite = Math.round(594 * MM);
  const seite = await browser.newPage({
    viewport: { width: breite, height: Math.round(841 * MM) },
    deviceScaleFactor: 910 / breite,
  });
  await seite.goto(pathToFileURL(vorlage).href);
  const fehler = await seite.evaluate(async ({ farben, zeichnungen, MM }) => {
    for (const platz of document.querySelectorAll('.platz')) {
      const { set } = platz.dataset;
      platz.style.setProperty('--f', farben[set]);
      const bild = new Image();
      bild.alt = '';
      bild.src = zeichnungen[set];
      platz.querySelector('i').append(bild);
      await bild.decode();
    }
    await document.fonts.ready;
    // Lieber abbrechen als abgeschnittenen Text oder zu kleine Plätze drucken.
    const meldungen = [];
    for (const kasten of document.querySelectorAll('body, .feld, .platz, .zone, .phase')) {
      const rand = kasten.getBoundingClientRect();
      const luft = kasten.matches('.feld') ? 7 * MM : kasten.matches('.platz') ? 2 * MM : 0;
      for (const kind of kasten.querySelectorAll('p, li, strong, em, span, h2, .zone, .platz, footer')) {
        const k = kind.getBoundingClientRect();
        if (k.bottom > rand.bottom - luft + 0.5 || k.right > rand.right - luft + 0.5) {
          meldungen.push(`ragt aus ${kasten.className || 'dem Blatt'}: ${kind.textContent.trim().slice(0, 50)}`);
        }
      }
    }
    for (const platz of document.querySelectorAll('.platz')) {
      const p = platz.getBoundingClientRect();
      if (p.width < 65 * MM || p.height < 90 * MM) meldungen.push(`Platz zu klein für eine Karte: ${platz.dataset.set}`);
    }
    return [...new Set(meldungen)];
  }, { farben, zeichnungen, MM });
  if (fehler.length) throw new Error(fehler.join('\n'));
  if (vorschau) await seite.screenshot({ path: vorschau });
  if (a4) await seite.evaluate(aufA4, en);
  await seite.pdf({ path: ausgabe, preferCSSPageSize: true, printBackground: true, tagged: true });
} finally {
  await browser.close();
  if (en) fs.rmSync(vorlage);
}
console.log(`Karten-Board gesetzt: ${ausgabe}${vorschau ? `, Vorschau ${vorschau}` : ''}`);
