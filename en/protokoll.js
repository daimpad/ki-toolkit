// Workshop-Protokoll (ki-toolkit-online/index.html)
//
// Alle Eingaben liegen im lokalen Speicher des Browsers. Karten, Storyboard,
// Redesign und Pitch lassen sich vom Karten-Board übernehmen (spielbrett.js).
(function () {
  'use strict';

  const SPEICHER = 'ki-protokoll-en-v1';
  const felder = Array.from(document.querySelectorAll('[data-proto]'));
  if (!felder.length) return;

  const $ = function (id) { return document.getElementById(id); };
  const gespeichert = $('proto-saved');
  const meldung = $('proto-meldung');
  // Was zuletzt vom Board kam. Daran ist zu erkennen, ob jemand den Text
  // seitdem geändert hat. Eigener Text wird nie überschrieben.
  let vomBoard = {};
  let uhr;

  // Das Feld ist so hoch wie sein Text, am Bildschirm und im Druck (.waechst im
  // CSS). Ist es leer, zählt der Hinweistext. Den lässt das CSS im Druck weg.
  function passeAn(feld) {
    const huelle = feld.closest('.waechst');
    feld.classList.toggle('leer', !feld.value);
    if (!huelle) return;
    huelle.classList.toggle('leer', !feld.value);
    huelle.dataset.wert = feld.value || feld.placeholder;
  }

  function speichere() {
    const daten = { vomBoard: vomBoard };
    felder.forEach(function (f) { daten[f.dataset.proto] = f.value; });
    try { localStorage.setItem(SPEICHER, JSON.stringify(daten)); } catch (e) { return; }
    gespeichert.classList.add('visible');
    clearTimeout(uhr);
    uhr = setTimeout(function () { gespeichert.classList.remove('visible'); }, 2500);
  }

  function lade() {
    let daten = null;
    try { daten = JSON.parse(localStorage.getItem(SPEICHER)); } catch (e) { /* beschädigt: leer beginnen */ }
    if (!daten || typeof daten !== 'object') daten = {};
    if (daten.vomBoard && typeof daten.vomBoard === 'object') vomBoard = daten.vomBoard;
    felder.forEach(function (f) {
      if (typeof daten[f.dataset.proto] === 'string') f.value = daten[f.dataset.proto];
      passeAn(f);
    });
  }

  // Schritte zusammenfassen: „Storyboard (Schritt 1, 2, 3)“
  function namen(liste) {
    const istSchritt = function (f) { return /^sb\d$/.test(f.dataset.proto); };
    const schritte = liste.filter(istSchritt).map(function (f) { return f.dataset.proto.slice(2); });
    const alle = liste.filter(function (f) { return !istSchritt(f); }).map(function (f) { return f.dataset.name; });
    if (schritte.length) alle.push('Storyboard (' + (schritte.length > 1 ? 'steps ' : 'step ') + schritte.join(', ') + ')');
    return alle.join(', ');
  }

  function uebernimm() {
    const board = window.kiBrett.inhalt();
    if (!Object.keys(board).some(function (n) { return board[n]; })) {
      meldung.textContent = 'There is nothing on the board yet.';
      return;
    }
    const neu = [];
    const eigene = [];
    const weg = [];
    felder.forEach(function (f) {
      const name = f.dataset.proto;
      if (!(name in board)) return;
      const text = board[name];
      const unberuehrt = !f.value.trim() || f.value === vomBoard[name];
      if (f.value === text) { vomBoard[name] = text; return; }
      if (!unberuehrt) { if (text) eigene.push(f); return; }
      f.value = text;
      vomBoard[name] = text;
      passeAn(f);
      (text ? neu : weg).push(f);
    });
    speichere();
    const saetze = [];
    if (neu.length) saetze.push('Copied: ' + namen(neu) + '.');
    if (weg.length) saetze.push('Removed because no longer on the board: ' + namen(weg) + '.');
    if (eigene.length) saetze.push('Not changed because you have written your own text there: ' + namen(eigene) + '.');
    meldung.textContent = saetze.join(' ') || 'The notes already match the board.';
  }

  felder.forEach(function (f) {
    f.addEventListener('input', function () { passeAn(f); speichere(); });
  });
  $('proto-holen').addEventListener('click', uebernimm);
  $('proto-export-btn').addEventListener('click', function () { window.print(); });
  $('proto-reset-btn').addEventListener('click', function () {
    if (!confirm('Really reset the notes? All entries will be deleted.')) return;
    try { localStorage.removeItem(SPEICHER); } catch (e) { /* nichts gespeichert */ }
    vomBoard = {};
    felder.forEach(function (f) { f.value = ''; passeAn(f); });
    meldung.textContent = '';
  });
  lade();
})();
