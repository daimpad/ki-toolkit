// Digitales Karten-Board (ki-toolkit-online/index.html)
//
// Fertige Karten kommen aus karten-data.js und kartensets-data.js im Ordner
// kartengenerator/, eigene schreibt man im Dialog. Der Stand liegt im lokalen Speicher des Browsers, übertragen wird
// nichts. Auf breiten Bildschirmen liegen die Karten frei auf dem Board, auf
// schmalen stehen sie in ihren Feldern untereinander.
(function () {
  'use strict';

  const brett = document.getElementById('brett');
  if (!brett) return;

  const SPEICHER = 'ki-brett-en-v1';
  const SCHRITT = 10;
  // Maße einer Karte und Abstand zur nächsten, wie in spielbrett.css
  const B = 112;
  const H = 157;
  const LUECKE = 10;

  const TYPEN = {
    'k-szenario':  { name: 'Scenario', set: 'Scenario', frage: 'Where does your idea take place?' },
    'k-persona':   { name: 'Persona', set: 'Persona', frage: 'Who are you designing for?' },
    'k-mission':   { name: 'Mission', set: 'Mission', frage: 'What is the main goal?' },
    'k-daten':     { name: 'Data Source', set: 'Data Source', frage: 'Which data does the AI work with?' },
    'k-physisch':  { name: 'Interaction II (physical)', set: 'Interaction (Physical)', frage: 'How does the AI take something in, and how does it respond in the real world?' },
    'k-lernziel':  { name: 'AI Capability', set: 'AI Capability', frage: 'What should the AI be able to do?' },
    'k-digital':   { name: 'Interaction (digital)', set: 'Interaction (Digital)', frage: 'What does the digital result look like?' },
    'k-reflexion': { name: 'Reflection', set: 'Reflection', frage: 'Choose three cards that fit your idea, one after the other.' },
    'k-story':     { name: 'Storyboard', frage: 'What happens in this picture?' },
  };
  const FRAGE_AM_PLATZ = {
    'physisch-input': 'How is something captured in the real world?',
    'physisch-output': 'How does the AI respond in the real world?',
  };

  // Hat ein Kartenset für eine Kategorie keine Karten, gelten die aus dem Grundset.
  const SETS = [{ id: '', name: 'Base set', karten: typeof kartenData === 'undefined' ? [] : kartenData }]
    .concat(typeof kartenSets === 'undefined' ? [] : kartenSets);

  const $ = function (id) { return document.getElementById(id); };
  const rahmen = brett.parentElement;
  const plaetze = Array.from(brett.querySelectorAll('[data-platz]'));
  const ziele = Array.from(brett.querySelectorAll('[data-ziel]'));
  const notizen = { redesign: $('brett-redesign'), pitch: $('brett-pitchtext') };
  const schmalerSchirm = window.matchMedia('(max-width: 799px)');

  let schmal = schmalerSchirm.matches;
  let karten = [];
  let naechste = 1;
  let ebene = 5;
  let kartenset = SETS[0];

  const platzMit = function (name) { return plaetze.find(function (p) { return p.dataset.platz === name; }); };
  const feldVon = function (platz) { return platzMit(platz).closest('[data-ziel]'); };
  const feldname = function (platz) { return feldVon(platz).querySelector('h3').textContent; };

  /* === Stand === */

  function stand() {
    return { karten: karten.map(function (k) { return Object.assign({}, k); }), set: kartenset.id, redesign: notizen.redesign.value, pitch: notizen.pitch.value };
  }

  // Der Speicher kann alt oder beschädigt sein. Übernommen wird nur, was passt.
  function uebernimm(daten) {
    const liste = daten && Array.isArray(daten.karten) ? daten.karten : [];
    karten = liste.filter(function (k) {
      return k && TYPEN[k.typ] && typeof k.titel === 'string' && k.titel && platzMit(k.platz);
    }).map(function (k) {
      const liegt = Number.isFinite(k.x) && Number.isFinite(k.y);
      return {
        id: naechste++, typ: k.typ, titel: k.titel, text: typeof k.text === 'string' ? k.text : '',
        platz: k.platz, x: liegt ? k.x : null, y: liegt ? k.y : null,
      };
    });
    if (daten) kartenset = SETS.find(function (s) { return s.id === daten.set; }) || SETS[0];
    zeigeSet();
    Object.keys(notizen).forEach(function (n) {
      notizen[n].value = daten && typeof daten[n] === 'string' ? daten[n] : '';
    });
  }

  let gewarnt = false;
  function speichere() {
    const s = stand();
    try {
      if (s.karten.length || s.redesign || s.pitch) localStorage.setItem(SPEICHER, JSON.stringify(s));
      else localStorage.removeItem(SPEICHER);
    } catch (e) {
      if (!gewarnt) melde('This browser does not save the board. Download it as a PDF when you have finished.');
      gewarnt = true;
    }
  }

  function lade() {
    try { uebernimm(JSON.parse(localStorage.getItem(SPEICHER))); } catch (e) { uebernimm(null); }
  }

  /* === Meldung mit Rückgängig === */

  const meldung = $('brett-meldung');
  const zurueck = $('brett-zurueck');
  let vorher = null;
  let uhr;

  function melde(text, alterStand) {
    vorher = alterStand || null;
    meldung.textContent = text;
    zurueck.hidden = !vorher;
    meldung.parentElement.classList.add('sichtbar');
    warte();
  }
  // Nach dem Verschieben oder Schreiben würde „Rückgängig“ auch das verwerfen.
  function vergiss() {
    vorher = null;
    zurueck.hidden = true;
  }
  function warte() {
    clearTimeout(uhr);
    uhr = setTimeout(function () {
      const leiste = meldung.parentElement;
      if (leiste.matches(':hover') || leiste.contains(document.activeElement)) { warte(); return; }
      leiste.classList.remove('sichtbar');
    }, 10000);
  }
  zurueck.addEventListener('click', function () {
    uebernimm(vorher);
    zeichne();
    speichere();
    rahmen.focus({ preventScroll: true });
    melde('Undone.');
  });

  /* === Lage auf dem Board === */

  function lage(el) {
    const b = brett.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - b.left, y: r.top - b.top, b: r.width, h: r.height };
  }
  function mitteAuf(platz) {
    const p = lage(platzMit(platz));
    return { x: p.x + (p.b - B) / 2, y: p.y + (p.h - H) / 2 };
  }
  function deckt(a, b) {
    return Math.abs(a.x - b.x) < B && Math.abs(a.y - b.y) < H;
  }

  // Zuerst der Platz selbst, dann eine freie Stelle im selben Feld. Ist keine
  // mehr da, liegt die Karte versetzt auf der vorigen, deren Titel sichtbar bleibt.
  function findeStelle(karte) {
    const start = mitteAuf(karte.platz);
    const feld = lage(feldVon(karte.platz));
    const liegend = karten.filter(function (k) { return k !== karte && k.x !== null; });
    const andere = plaetze.filter(function (p) { return p.dataset.platz !== karte.platz; })
      .map(function (p) { return mitteAuf(p.dataset.platz); });
    const rand = 6;
    const passt = function (s) {
      return s.x >= feld.x + rand && s.y >= feld.y + rand
        && s.x + B <= feld.x + feld.b - rand && s.y + H <= feld.y + feld.h - rand;
    };
    for (let zeile = 0; zeile < 3; zeile++) {
      for (let spalte = 0; spalte < 5; spalte++) {
        const s = { x: start.x + spalte * (B + LUECKE), y: start.y + zeile * (H + LUECKE) };
        // Der Platz selbst gilt auch dann als frei, wenn eine Karte aus der
        // Reihe darüber ein Stück hineinragt.
        if (!spalte && !zeile) {
          if (!liegend.some(function (k) { return Math.abs(k.x - s.x) < 40 && Math.abs(k.y - s.y) < 40; })) return s;
        } else if (passt(s) && !liegend.concat(andere).some(function (k) { return deckt(k, s); })) {
          return s;
        }
      }
    }
    const unten = liegend.filter(function (k) { return k.platz === karte.platz; })
      .reduce(function (a, b) { return b.y > a.y ? b : a; }, start);
    return {
      x: Math.min(unten.x + 14, feld.x + feld.b - rand - B),
      y: Math.min(unten.y + 36, feld.y + feld.h - rand - H),
    };
  }

  function setze(el, karte, x, y) {
    // Nicht runden: Die Plätze liegen selbst auf halben Pixeln.
    karte.x = Math.max(0, Math.min(x, brett.clientWidth - el.offsetWidth));
    karte.y = Math.max(0, Math.min(y, brett.clientHeight - el.offsetHeight));
    el.style.left = karte.x + 'px';
    el.style.top = karte.y + 'px';
  }

  // Das Feld unter der Mitte der Karte
  function feldUnter(el) {
    const k = el.getBoundingClientRect();
    const x = k.left + k.width / 2;
    const y = k.top + k.height / 2;
    return ziele.find(function (z) {
      const r = z.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
  }
  function markiere(feld) {
    ziele.forEach(function (z) { z.classList.toggle('ziel', z === feld); });
  }

  // Nach dem Verschieben gehört die Karte zum nächsten Platz im neuen Feld,
  // möglichst zu einem ihrer Kategorie. Danach ordnet sie die schmale Ansicht ein.
  function ordneZu(el, karte) {
    const feld = feldUnter(el);
    let hier = plaetze.filter(function (p) { return feld && feld.contains(p); });
    if (!hier.length) return;
    const gleiche = hier.filter(function (p) { return p.dataset.typ === karte.typ; });
    if (gleiche.length) hier = gleiche;
    const weg = function (p) { const m = mitteAuf(p.dataset.platz); return Math.hypot(m.x - karte.x, m.y - karte.y); };
    karte.platz = hier.sort(function (a, b) { return weg(a) - weg(b); })[0].dataset.platz;
  }

  /* === Karten zeichnen === */

  function element(name, klasse, inhalt) {
    const el = document.createElement(name);
    if (klasse) el.className = klasse;
    if (inhalt) el.textContent = inhalt;
    if (name === 'button') el.type = 'button';
    return el;
  }

  // „Bürger:innenservice“ trennt der Browser wegen des Doppelpunkts nicht selbst.
  function trennbar(titel) { return titel.replace(/(:innen)(?=\p{Ll})/gu, '$1\u00AD'); }

  // Lange Texte werden kleiner gesetzt statt abgeschnitten.
  function passeAn(feld) {
    for (let px = 10; px >= 7; px -= 0.5) {
      feld.style.fontSize = px + 'px';
      if (feld.scrollHeight <= feld.clientHeight) return;
    }
  }

  function baue(karte) {
    const el = element('div', 'brett-karte ' + karte.typ);
    el.dataset.id = karte.id;
    const titel = element('button', 'brett-karte-titel', trennbar(karte.titel));
    titel.setAttribute('aria-label', TYPEN[karte.typ].name + ': ' + karte.titel + ', open card');
    if (!schmal) titel.setAttribute('aria-describedby', 'brett-tasten');
    const weg = element('button', 'brett-karte-weg', '×');
    weg.setAttribute('aria-label', 'Remove card “' + karte.titel + '”');
    weg.addEventListener('click', function (e) { e.stopPropagation(); entferne(karte); });
    el.append(titel, element('div', 'brett-karte-typ', TYPEN[karte.typ].name), element('div', 'brett-karte-text', karte.text), weg);

    let gezogen = false;
    el.addEventListener('click', function () { if (!gezogen) zeigeKarte(karte); });
    if (!schmal) {
      let start = null;
      el.addEventListener('pointerdown', function (e) {
        gezogen = false;
        if (e.button !== 0 || e.target === weg) return;
        start = { x: e.clientX, y: e.clientY, links: karte.x, oben: karte.y };
        el.setPointerCapture(e.pointerId);
        // Zuletzt bewegte Karte liegt oben. Über z-index, nicht durch Umhängen im
        // Dokument: Dabei ginge der Griff verloren und die Karte bliebe liegen.
        el.style.zIndex = ++ebene;
        karten.push(karten.splice(karten.indexOf(karte), 1)[0]);
      });
      el.addEventListener('pointermove', function (e) {
        if (!start) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        // Ein leichtes Zittern beim Klicken ist noch kein Ziehen.
        if (!gezogen && Math.hypot(dx, dy) < 5) return;
        gezogen = true;
        el.classList.add('gezogen');
        setze(el, karte, start.links + dx, start.oben + dy);
        markiere(feldUnter(el));
      });
      const ende = function () {
        if (!start) return;
        start = null;
        el.classList.remove('gezogen');
        markiere(null);
        if (!gezogen) return;
        ordneZu(el, karte);
        vergiss();
        speichere();
      };
      el.addEventListener('pointerup', ende);
      el.addEventListener('pointercancel', ende);
      el.addEventListener('lostpointercapture', ende);
    }
    el.addEventListener('keydown', function (e) {
      const wege = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (wege[e.key] && !schmal) {
        e.preventDefault();
        setze(el, karte, karte.x + wege[e.key][0] * SCHRITT, karte.y + wege[e.key][1] * SCHRITT);
        ordneZu(el, karte);
        vergiss();
        speichere();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        entferne(karte);
      }
    });
    return el;
  }

  function zeichne() {
    brett.querySelectorAll('.brett-karte').forEach(function (el) { el.remove(); });
    brett.classList.toggle('schmal', schmal);
    if (schmal) rahmen.setAttribute('tabindex', '-1'); else rahmen.setAttribute('tabindex', '0');
    ebene = 5;
    karten.forEach(function (karte) {
      const el = baue(karte);
      if (schmal) {
        // Hinter den Platz und die Karten, die dort schon stehen
        let nach = platzMit(karte.platz);
        while (nach.nextElementSibling && nach.nextElementSibling.classList.contains('brett-karte')) nach = nach.nextElementSibling;
        nach.after(el);
        return;
      }
      brett.appendChild(el);
      el.style.zIndex = ++ebene;
      if (karte.x === null) Object.assign(karte, findeStelle(karte));
      setze(el, karte, karte.x, karte.y);
      passeAn(el.querySelector('.brett-karte-text'));
    });
  }

  function fokussiere(karte) {
    const el = brett.querySelector('[data-id="' + karte.id + '"] .brett-karte-titel');
    if (el) el.focus({ preventScroll: !schmal });
  }

  /* === Ändern === */

  function belegt(platz) { return karten.some(function (k) { return k.platz === platz; }); }

  // Ohne angeklickten Platz: der erste freie der Kategorie, sonst der erste.
  function platzFuer(typ, titel) {
    if (typ === 'k-physisch' && titel) return /Output/.test(titel) ? 'physisch-output' : 'physisch-input';
    const passend = plaetze.filter(function (p) { return p.dataset.typ === typ; });
    return (passend.find(function (p) { return !belegt(p.dataset.platz); }) || passend[0]).dataset.platz;
  }

  function lege(daten, platz) {
    const alt = stand();
    const ziel = platz && platzMit(platz).dataset.typ === daten.typ ? platz : platzFuer(daten.typ, daten.titel);
    const karte = { id: naechste++, typ: daten.typ, titel: daten.titel, text: daten.text, platz: ziel, x: null, y: null };
    karten.push(karte);
    zeichne();
    speichere();
    melde('“' + karte.titel + '” is now in the ' + feldname(ziel) + ' field.', alt);
    return karte;
  }

  function tausche(karte, daten) {
    const alt = stand();
    if (daten.typ !== karte.typ) Object.assign(karte, { platz: platzFuer(daten.typ, daten.titel), x: null, y: null });
    Object.assign(karte, { typ: daten.typ, titel: daten.titel, text: daten.text });
    zeichne();
    speichere();
    melde('Card changed: “' + karte.titel + '”.', alt);
  }

  function entferne(karte) {
    const alt = stand();
    karten = karten.filter(function (k) { return k.id !== karte.id; });
    zeichne();
    speichere();
    melde('“' + karte.titel + '” removed.', alt);
    platzMit(karte.platz).focus({ preventScroll: true });
  }

  $('brett-leeren').addEventListener('click', function () {
    const alt = stand();
    if (!alt.karten.length && !alt.redesign && !alt.pitch) { melde('The board is already empty.'); return; }
    uebernimm(null);
    zeichne();
    speichere();
    melde('Board cleared.', alt);
  });

  /* === Dialog: Karte wählen, schreiben, lesen === */

  const dialog = $('brett-dialog');
  const teile = { wahl: $('brett-wahl'), eigene: $('brett-form'), lesen: $('brett-lesen') };
  const form = { typ: $('brett-typ'), titel: $('brett-titel'), text: $('brett-text') };
  // Worauf sich der Dialog bezieht: angeklickter Platz und Karte, die ersetzt wird
  let amPlatz = null;
  let ersetzt = null;

  function zeige(teil, ueberschrift, frage) {
    Object.keys(teile).forEach(function (t) { teile[t].hidden = t !== teil; });
    $('brett-dialog-titel').textContent = ueberschrift;
    $('brett-dialog-frage').textContent = frage || '';
    dialog.classList.toggle('klein', teil !== 'wahl');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function ausSet(set, typ) {
    return set.karten.filter(function (k) { return k.set === TYPEN[typ].set; });
  }
  function fertige(typ, platz) {
    const eigene = ausSet(kartenset, typ);
    return (eigene.length ? eigene : ausSet(SETS[0], typ)).filter(function (k) {
      return !FRAGE_AM_PLATZ[platz] || /Output/.test(k.titel) === (platz === 'physisch-output');
    });
  }

  // Das Kartenset lässt sich über dem Board und im Dialog wählen.
  const setWahl = [$('brett-set-oben'), $('brett-set')];
  function zeigeSet() { setWahl.forEach(function (w) { w.value = kartenset.id; }); }
  setWahl.forEach(function (w) {
    SETS.forEach(function (s) { w.append(new Option(s.name, s.id)); });
    w.addEventListener('change', function () {
      kartenset = SETS[w.selectedIndex];
      zeigeSet();
      speichere();
    });
  });

  function zeigeWahl(typ, platz, karte) {
    amPlatz = platz || null;
    ersetzt = karte || null;
    if (!fertige(typ, platz).length) { zeigeForm(typ, platz, karte); return; }
    $('brett-set-zeile').hidden = !SETS.slice(1).some(function (s) { return ausSet(s, typ).length; });
    $('brett-set').onchange = function () { zeigeKarten(typ, platz, karte); };
    zeigeKarten(typ, platz, karte);
    zeige('wahl', 'Choose: ' + TYPEN[typ].name, FRAGE_AM_PLATZ[platz] || TYPEN[typ].frage);
  }

  function zeigeKarten(typ, platz, karte) {
    const liste = $('brett-karten');
    liste.textContent = '';
    fertige(typ, platz).forEach(function (k) {
      const liegt = karten.some(function (v) { return v.typ === typ && v.titel === k.titel; });
      const knopf = element('button', 'wahl-karte ' + typ);
      knopf.disabled = liegt;
      knopf.append(element('span', 'wahl-titel', k.titel), element('span', 'wahl-text', k.beschreibung));
      if (liegt) knopf.append(element('span', 'wahl-liegt', 'Already on the board'));
      knopf.addEventListener('click', function () { fertig({ typ: typ, titel: k.titel, text: k.beschreibung }); });
      liste.append(knopf);
    });
    const eigene = element('button', 'wahl-karte wahl-eigene');
    eigene.append(element('span', 'wahl-titel', 'Write your own card'), element('span', 'wahl-text', 'If none of the cards fits.'));
    eigene.addEventListener('click', function () { zeigeForm(typ, platz, karte); });
    liste.append(eigene);
  }

  function zeigeForm(typ, platz, karte, mitText) {
    amPlatz = platz || null;
    ersetzt = karte || null;
    form.typ.value = typ;
    form.titel.value = mitText ? karte.titel : '';
    form.text.value = mitText ? karte.text : '';
    $('brett-fertig').textContent = karte ? 'Change card' : 'Add card';
    zeige('eigene', mitText ? 'Edit text' : 'Write your own card', typ === 'k-story' ? TYPEN[typ].frage : '');
    form.titel.focus();
  }

  function zeigeKarte(karte) {
    const gross = $('brett-gross');
    gross.className = 'wahl-karte ' + karte.typ;
    gross.textContent = '';
    gross.append(element('span', 'wahl-titel', karte.titel), element('span', 'wahl-text', karte.text));
    $('brett-andere').hidden = karte.typ === 'k-story';
    ersetzt = karte;
    zeige('lesen', TYPEN[karte.typ].name);
  }

  function fertig(daten) {
    const alte = ersetzt;
    const platz = amPlatz;
    dialog.close();
    if (alte) { tausche(alte, daten); fokussiere(alte); return; }
    const karte = lege(daten, platz);
    if (platz) fokussiere(karte);
  }

  teile.eigene.addEventListener('submit', function (e) {
    e.preventDefault();
    const titel = form.titel.value.trim();
    if (!titel) { form.titel.value = ''; form.titel.reportValidity(); return; }
    fertig({ typ: form.typ.value, titel: titel, text: form.text.value.trim() });
  });
  form.text.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); teile.eigene.requestSubmit(); }
  });

  $('brett-andere').addEventListener('click', function () { zeigeWahl(ersetzt.typ, ersetzt.platz, ersetzt); });
  $('brett-anpassen').addEventListener('click', function () { zeigeForm(ersetzt.typ, ersetzt.platz, ersetzt, true); });
  $('brett-weitere').addEventListener('click', function () { zeigeWahl(ersetzt.typ, ersetzt.typ === 'k-story' ? null : ersetzt.platz); });
  $('brett-entfernen').addEventListener('click', function () { const k = ersetzt; dialog.close(); entferne(k); });
  $('brett-dialog-zu').addEventListener('click', function () { dialog.close(); });
  // Ein Klick neben den Dialog schließt ihn. Wer im Text markiert und außerhalb
  // loslässt, soll dabei nichts verlieren.
  let aussen = false;
  dialog.addEventListener('pointerdown', function (e) { aussen = e.target === dialog; });
  dialog.addEventListener('click', function (e) { if (aussen && e.target === dialog) dialog.close(); });

  plaetze.forEach(function (p) {
    p.addEventListener('click', function () { zeigeWahl(p.dataset.typ, p.dataset.platz); });
  });
  brett.querySelectorAll('[data-kategorie]').forEach(function (k) {
    k.addEventListener('click', function () { zeigeWahl(k.dataset.kategorie); });
  });
  $('brett-eigene').addEventListener('click', function () { zeigeForm('k-szenario'); });

  /* === Inhalt für das Protokoll === */

  // Text je Protokollfeld. Von fertigen Karten steht nur der Titel da, von
  // eigenen und angepassten auch die Beschreibung.
  function inhalt() {
    const zeile = function (k) {
      const fertig = SETS.some(function (s) {
        return ausSet(s, k.typ).some(function (v) { return v.titel === k.titel && v.beschreibung === k.text; });
      });
      return k.text && !fertig ? k.titel + ': ' + k.text : k.titel;
    };
    const liste = function (typ) {
      return karten.filter(function (k) { return k.typ === typ; }).map(zeile).join('\n');
    };
    const istOutput = function (k) {
      return k.platz === 'physisch-output' || (k.platz !== 'physisch-input' && /Output/.test(k.titel));
    };
    const physisch = karten.filter(function (k) { return k.typ === 'k-physisch'; });
    const digital = karten.filter(function (k) { return k.typ === 'k-digital'; });
    const text = {
      szenario: liste('k-szenario'),
      persona: liste('k-persona'),
      mission: liste('k-mission'),
      daten: liste('k-daten'),
      lernziel: liste('k-lernziel'),
      interaktion: physisch.filter(function (k) { return !istOutput(k); }).map(function (k) { return 'Input: ' + zeile(k); })
        .concat(digital.concat(physisch.filter(istOutput)).map(function (k) { return 'Output: ' + zeile(k); })).join('\n'),
      ethik: liste('k-reflexion'),
      redesign: notizen.redesign.value.trim(),
      pitch: notizen.pitch.value.trim(),
    };
    const bilder = [[], [], [], [], [], [], [], [], []];
    const lose = [];
    karten.filter(function (k) { return k.typ === 'k-story'; }).forEach(function (k) {
      const nr = /^story-(\d)$/.exec(k.platz);
      if (nr) bilder[nr[1] - 1].push(zeile(k)); else lose.push(zeile(k));
    });
    // Bilder, die in einem anderen Feld liegen, kommen in den nächsten leeren Schritt.
    lose.forEach(function (z) { (bilder.find(function (b) { return !b.length; }) || bilder[8]).push(z); });
    bilder.forEach(function (b, i) { text['sb' + (i + 1)] = b.join('\n'); });
    return text;
  }
  window.kiBrett = { inhalt: inhalt };

  /* === Druck === */

  // Das Seitenformat gilt nur für diesen Druck. Das Protokoll weiter unten
  // druckt auf dem Standardformat. Gedruckt wird immer die breite Ansicht.
  $('brett-pdf').addEventListener('click', function () {
    schmal = false;
    zeichne();
    const format = document.createElement('style');
    format.textContent = '@page { size: 841mm 1189mm; margin: 0; }';
    document.head.appendChild(format);
    document.body.classList.add('druck-brett');
    window.addEventListener('afterprint', function () {
      document.body.classList.remove('druck-brett');
      format.remove();
      schmal = schmalerSchirm.matches;
      zeichne();
      speichere();
    }, { once: true });
    window.print();
  });

  schmalerSchirm.addEventListener('change', function () {
    if (document.body.classList.contains('druck-brett')) return;
    schmal = schmalerSchirm.matches;
    zeichne();
  });

  Object.keys(notizen).forEach(function (n) { notizen[n].addEventListener('input', function () { vergiss(); speichere(); }); });
  lade();
  // Die Download-Seite verweist mit ?set=… auf ein Kartenset.
  const gewuenscht = new URLSearchParams(location.search).get('set');
  kartenset = SETS.find(function (s) { return s.id === gewuenscht; }) || kartenset;
  zeigeSet();
  // Vor dem ersten Zeichnen müssen die Schriften da sein, sonst verschätzt sich
  // die Schriftgröße der Kartentexte.
  zeichne();
  if (karten.length && document.fonts) document.fonts.ready.then(zeichne);
})();
