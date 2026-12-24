// Digitales Spielbrett (ki-toolkit-online/index.html)
//
// Karten erzeugen, frei auf dem Brett verschieben und das Brett als PDF
// ausgeben. Es wird nichts gespeichert und nichts übertragen.
(function () {
  'use strict';

  const brett = document.getElementById('brett');
  if (!brett) return;

  const typ = document.getElementById('brett-typ');
  const titel = document.getElementById('brett-titel');
  const text = document.getElementById('brett-text');
  const meldung = document.getElementById('brett-meldung');
  const ziele = brett.querySelectorAll('[data-ziel]');

  const SCHRITT = 10;
  let anzahl = 0;
  let ebene = 5;

  function grenze(karte, x, y) {
    karte.style.left = Math.max(0, Math.min(x, brett.clientWidth - karte.offsetWidth)) + 'px';
    karte.style.top = Math.max(0, Math.min(y, brett.clientHeight - karte.offsetHeight)) + 'px';
  }

  // Hervorgehoben wird nur das Feld unter der Mitte der Karte.
  function markiere(karte) {
    let treffer = null;
    if (karte) {
      const k = karte.getBoundingClientRect();
      const x = k.left + k.width / 2;
      const y = k.top + k.height / 2;
      ziele.forEach(function (z) {
        const r = z.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) treffer = z;
      });
    }
    ziele.forEach(function (z) { z.classList.toggle('ziel', z === treffer); });
  }

  function beweglich(karte) {
    let start = null;

    karte.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('.brett-karte-weg')) return;
      start = { x: e.clientX, y: e.clientY, links: karte.offsetLeft, oben: karte.offsetTop };
      karte.setPointerCapture(e.pointerId);
      karte.classList.add('gezogen');
      // Zuletzt bewegte Karte liegt oben. Über z-index, nicht durch Umhängen im
      // Dokument: Dabei ginge der Griff verloren und die Karte bliebe liegen.
      karte.style.zIndex = ++ebene;
    });
    karte.addEventListener('pointermove', function (e) {
      if (!start) return;
      grenze(karte, start.links + e.clientX - start.x, start.oben + e.clientY - start.y);
      markiere(karte);
    });
    function ende() {
      start = null;
      karte.classList.remove('gezogen');
      markiere(null);
    }
    karte.addEventListener('pointerup', ende);
    karte.addEventListener('pointercancel', ende);
    karte.addEventListener('lostpointercapture', ende);

    karte.addEventListener('keydown', function (e) {
      const wege = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (wege[e.key]) {
        e.preventDefault();
        grenze(karte, karte.offsetLeft + wege[e.key][0] * SCHRITT, karte.offsetTop + wege[e.key][1] * SCHRITT);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        entferne(karte);
      }
    });
  }

  function entferne(karte) {
    karte.remove();
    meldung.textContent = 'Karte entfernt.';
    titel.focus({ preventScroll: true });
  }

  // Lange Texte werden kleiner gesetzt statt abgeschnitten.
  function passeAn(feld) {
    for (let px = 10; px >= 7; px -= 0.5) {
      feld.style.fontSize = px + 'px';
      if (feld.scrollHeight <= feld.clientHeight) return;
    }
  }

  function element(name, klasse, inhalt) {
    const el = document.createElement(name);
    el.className = klasse;
    if (inhalt) el.textContent = inhalt;
    return el;
  }

  function erzeuge() {
    const t = titel.value.trim();
    if (!t) {
      meldung.textContent = 'Bitte einen Titel eingeben.';
      titel.focus();
      return;
    }
    const name = typ.options[typ.selectedIndex].text;
    const karte = element('div', 'brett-karte ' + typ.value);
    karte.tabIndex = 0;
    karte.setAttribute('role', 'group');
    karte.setAttribute('aria-label', name + ': ' + t + '. Pfeiltasten verschieben, Entfernen löscht.');
    karte.append(
      element('div', 'brett-karte-titel', t),
      element('div', 'brett-karte-typ', name),
      element('div', 'brett-karte-text', text.value.trim())
    );
    const weg = element('button', 'brett-karte-weg', '×');
    weg.type = 'button';
    weg.setAttribute('aria-label', 'Karte „' + t + '“ entfernen');
    weg.addEventListener('click', function () { entferne(karte); });
    karte.append(weg);

    brett.appendChild(karte);
    passeAn(karte.querySelector('.brett-karte-text'));
    // Neue Karten landen leicht versetzt rechts neben den Kontext-Plätzen.
    const n = anzahl++ % 8;
    grenze(karte, 432 + n * 16, 104 + n * 12);
    beweglich(karte);

    meldung.textContent = 'Karte „' + t + '“ liegt im Feld Kontext.';
    titel.value = '';
    text.value = '';
    titel.focus({ preventScroll: true });
  }

  document.getElementById('brett-form').addEventListener('submit', function (e) {
    e.preventDefault();
    erzeuge();
  });
  text.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); erzeuge(); }
  });

  // Das Seitenformat gilt nur für diesen Druck. Das Protokoll weiter unten
  // druckt auf dem Standardformat.
  document.getElementById('brett-pdf').addEventListener('click', function () {
    const format = document.createElement('style');
    format.textContent = '@page { size: 841mm 1189mm; margin: 0; }';
    document.head.appendChild(format);
    document.body.classList.add('druck-brett');
    window.addEventListener('afterprint', function () {
      document.body.classList.remove('druck-brett');
      format.remove();
    }, { once: true });
    window.print();
  });
})();
