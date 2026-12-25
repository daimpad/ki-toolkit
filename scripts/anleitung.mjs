// Setzt die Anleitung zum Ausdrucken aus der gebauten Seite anleitung/.
// Aufruf: node scripts/anleitung.mjs <ordner mit der gebauten Website> <ausgabe.pdf> [en]
// Mit „en“ ist die englische Seite en/guide/ die Quelle.
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const [ordner, ausgabe, sprache] = process.argv.slice(2);
const en = sprache === 'en';
if (!ordner || !ausgabe) {
  console.error('Aufruf: node scripts/anleitung.mjs <gebaute Website> <ausgabe.pdf> [en]');
  process.exit(1);
}

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const browser = await chromium.launch();
try {
  const seite = await browser.newPage();
  await seite.goto(pathToFileURL(path.resolve(ordner, en ? 'en/guide/index.html' : 'anleitung/index.html')).href);
  // Bilder weiter unten lädt der Browser sonst erst beim Scrollen.
  const fehlt = await seite.evaluate(async () => {
    const bilder = [...document.images];
    bilder.forEach((b) => { b.loading = 'eager'; });
    await document.fonts.ready;
    await Promise.all(bilder.map((b) => b.decode().catch(() => {})));
    return bilder.filter((b) => !b.naturalWidth).map((b) => b.src);
  });
  if (fehlt.length) throw new Error(`Bilder fehlen: ${fehlt.join(', ')}`);
  const klein = 'font: 7pt Arial, sans-serif; color: #666; width: 100%; padding: 0 14mm; display: flex; justify-content: space-between;';
  await seite.pdf({
    path: ausgabe,
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="${klein}"><span>KI-Toolkit · ki-toolkit.de · CC BY 4.0, Damian Paderta</span><span>${en ? 'Page' : 'Seite'} <span class="pageNumber"></span> ${en ? 'of' : 'von'} <span class="totalPages"></span></span></div>`,
  });
} finally {
  await browser.close();
}
console.log(`Anleitung gesetzt: ${ausgabe}`);
