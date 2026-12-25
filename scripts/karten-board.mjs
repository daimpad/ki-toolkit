#!/usr/bin/env node
// Setzt das Karten-Board zum Ausdrucken (A1) aus scripts/karten-board.html.
//
//     node scripts/karten-board.mjs <ausgabe.pdf> [vorschau.png]
//
// Farben und Zeichnungen kommen aus dem Kartengenerator, damit Board und
// Karten zusammenpassen. Braucht Playwright mit Chromium.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const [ausgabe, vorschau] = process.argv.slice(2);
if (!ausgabe) {
  console.error('Aufruf: node scripts/karten-board.mjs <ausgabe.pdf> [vorschau.png]');
  process.exit(1);
}

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generator = fs.readFileSync(path.join(WURZEL, 'kartengenerator/index.html'), 'utf8');
const ausGenerator = (name) =>
  vm.runInNewContext(`(${generator.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\});`))[1]})`);
const farben = ausGenerator('SET_COLORS');
const zeichnungen = ausGenerator('RUECKSEITEN').farbschonend;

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
  await seite.goto(pathToFileURL(path.join(WURZEL, 'scripts/karten-board.html')).href);
  const fehler = await seite.evaluate(async ({ farben, zeichnungen, MM }) => {
    for (const platz of document.querySelectorAll('.platz')) {
      const { set } = platz.dataset;
      platz.style.setProperty('--f', farben[set]);
      const bild = new Image();
      bild.alt = '';
      bild.src = `../svg/Zeichenflaeche-${zeichnungen[set]}.svg`;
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
  await seite.pdf({ path: ausgabe, preferCSSPageSize: true, printBackground: true, tagged: true });
} finally {
  await browser.close();
}
console.log(`Karten-Board gesetzt: ${ausgabe}${vorschau ? `, Vorschau ${vorschau}` : ''}`);
