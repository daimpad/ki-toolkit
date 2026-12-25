#!/usr/bin/env node
// Erzeugt die englischen Fassungen der Bilder mit deutscher Schrift in pics/en/.
//
//     node scripts/bilder-en.mjs
//
// Maße und Aufbau entsprechen den deutschen Bildern in pics/. Vorher müssen die
// englischen PDFs in pdf/en/ stehen, zwei Bilder zeigen ihre Seiten.
// pics/en/karten-board.png kommt aus scripts/karten-board.mjs.
//
// Braucht Playwright mit Chromium und pdftoppm (poppler-utils).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ZIEL = path.join(WURZEL, 'pics/en');
fs.mkdirSync(ZIEL, { recursive: true });

const NR = { persona: 10, szenario: 11, mission: 12, daten: 13, digital: 14, reflexion: 15, lernziel: 17, physisch: 18 };
const bild = (art) => {
  const eigene = `svg/en/Zeichenflaeche-${NR[art]}.svg`;
  return `../${fs.existsSync(path.join(WURZEL, eigene)) ? eigene : `svg/Zeichenflaeche-${NR[art]}.svg`}`;
};
// Karte mit Rahmen und Schatten, b = Breite in Pixeln
const karte = (art, x, y, b) => `<div class="k" style="left:${x}px;top:${y}px;width:${b}px;height:${b * 1.328}px;--b:${b}px"><img src="${bild(art)}"></div>`;
const reihe = (arten, x, y, b, schritt) => arten.map((a, i) => karte(a, x + i * schritt, y, b)).join('');
const FAECHER = ['reflexion', 'lernziel', 'mission', 'szenario', 'daten', 'digital', 'physisch', 'persona'];
const faecher = (x, y, m) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:scale(${m}) rotate(-2deg);transform-origin:0 0">${
  FAECHER.map((a, i) => `<div class="f" style="transform:translate(${i * 91.43}px,${[0, -5.1, -10.3, -15.4, -15.4, -10.3, -5.1, 0][i]}px) rotate(${i * 5.143 - 18}deg)"><img src="${bild(a)}"></div>`).join('')}</div>`;

const BILDER = {
  'Kontextkarten.png': [1555, 631, reihe(['persona', 'szenario', 'mission'], 24, 30, 416, 527)],
  'karten_2.png': [1012, 612, reihe(['daten', 'physisch'], 14, 20, 412, 527)],
  'karten_3.png': [1048, 637, reihe(['digital', 'physisch'], 42, 32, 414, 527)],
  'karten.jpg': [921, 564, reihe(['persona', 'szenario', 'mission', 'daten'], 6, 8, 190, 238)
    + reihe(['digital', 'physisch', 'lernziel', 'reflexion'], 6, 299, 190, 238)],
  'kartendeck.png': [1519, 517, faecher(116, 84, 1.52)],
  'og-image.png': [1200, 630, `<img src="../pics/KI-Toolkit-Logo-1.png" style="position:absolute;left:418px;top:64px;width:364px">
    <div style="position:absolute;left:150px;top:187px;width:900px;height:307px;background:#fff"></div>${faecher(221, 238, 0.9)}
    <p style="position:absolute;left:0;right:0;top:526px;text-align:center;font:600 32px 'Albert Sans';color:#111">Develop an AI idea together in seven steps</p>`, '#FEF9EE'],
  'kartengenerator-beispiel.png': [1000, 700, `
    <div class="b" style="left:32px;top:42px;transform:rotate(-3deg)"><header>Midwife in a Rural District</header><h2>Persona</h2><p>Looks after families before and after birth and travels long distances to do so. Often has no signal on the road.</p></div>
    <div class="b" style="left:510px;top:52px;transform:rotate(5deg);background:#FCC145"><img src="${bild('persona')}"></div>`, 'transparent'],
};

const css = `
  @font-face { font-family: 'Albert Sans'; font-weight: 100 900; src: url('../site/fonts/Albert-Sans-normal.woff2'); }
  @font-face { font-family: 'Aleo'; font-weight: 100 900; src: url('../site/fonts/Aleo-normal.woff2'); }
  * { box-sizing: border-box; margin: 0; }
  .k { position: absolute; border: calc(var(--b) * .0145) solid #262626; border-radius: calc(var(--b) * .16); overflow: visible; box-shadow: calc(var(--b) * .04) calc(var(--b) * .04) 0 #262626; background: #262626; }
  .k img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: calc(var(--b) * .145); }
  .f { position: absolute; width: 180px; height: 241px; transform-origin: 36px 217px; }
  .f img { width: 180px; height: 241px; border-radius: 16px; box-shadow: 3px 3px 0 #262626; }
  .b { position: absolute; width: 425px; height: 594px; border: 4px solid #262626; border-radius: 28px; box-shadow: 12px 12px 0 #262626; background: #fff; overflow: hidden; }
  .b > img { position: absolute; left: 50%; top: 50%; height: 590px; transform: translate(-50%, -50%); clip-path: inset(3%); }
  .b header { height: 244px; padding: 36px; background: #FCC145; color: #111; font: 700 34px/1.25 'Aleo'; }
  .b h2 { margin: 46px 36px 14px; font: 700 18px/1 'Albert Sans'; text-transform: uppercase; color: #111; }
  .b p { margin: 0 32px 0 36px; font: 400 23.5px/1.28 'Albert Sans'; color: #333; }`;

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const browser = await chromium.launch();
const vorlage = path.join(WURZEL, 'scripts', `.bilder-${process.pid}.html`);
try {
  for (const [name, [breite, hoehe, inhalt, grund = '#fff']] of Object.entries(BILDER)) {
    fs.writeFileSync(vorlage, `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><style>${css} body { background: ${grund}; }</style><body>${inhalt}</body></html>`);
    const seite = await browser.newPage({ viewport: { width: breite, height: hoehe } });
    await seite.goto(pathToFileURL(vorlage).href);
    await seite.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((b) => b.decode()));
    });
    await seite.screenshot({ path: path.join(ZIEL, name), omitBackground: grund === 'transparent', ...(name.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : {}) });
    await seite.close();
  }
  // Erste Seite der Anleitung sowie Vorder- und Rückseite des ersten Kartenbogens
  const seiten = (pdf, von, bis, ...rest) => execFileSync('pdftoppm', ['-f', von, '-l', bis, ...rest, path.join(WURZEL, 'pdf/en', pdf), path.join(ZIEL, '.seite')].map(String));
  seiten('KI-Toolkit.de_Guide.pdf', 1, 1, '-scale-to-x', 1240, '-scale-to-y', 1754, '-jpeg', '-jpegopt', 'quality=85', '-singlefile');
  fs.renameSync(path.join(ZIEL, '.seite.jpg'), path.join(ZIEL, 'Anleitung-KI-Toolkit_1.jpg'));
  seiten('KI-Toolkit.de_Cards-double-sided.pdf', 1, 2, '-scale-to-x', 600, '-scale-to-y', 849, '-png');
  const blaetter = fs.readdirSync(ZIEL).filter((d) => d.startsWith('.seite')).sort();
  const seite = await browser.newPage({ viewport: { width: 1200, height: 849 } });
  await seite.setContent(`<body style="margin:0;display:flex">${blaetter.map((d) => `<img width="600" height="849" src="data:image/png;base64,${fs.readFileSync(path.join(ZIEL, d)).toString('base64')}">`).join('')}</body>`);
  await seite.screenshot({ path: path.join(ZIEL, 'karten-beidseitig.png') });
  blaetter.forEach((d) => fs.rmSync(path.join(ZIEL, d)));
} finally {
  await browser.close();
  fs.rmSync(vorlage, { force: true });
}
console.log(`Bilder in pics/en/: ${fs.readdirSync(ZIEL).join(', ')}`);
