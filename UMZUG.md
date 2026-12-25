# Umzug von WordPress auf den Zweig `live`

Die neue Website kommt in einen **eigenen Ordner neben** WordPress. Umgeschaltet wird nur, welchen Ordner die Domain zeigt. WordPress bleibt dabei vollständig liegen, der Weg zurück ist dieselbe Einstellung noch einmal.

Bei netcup gibt es zwei Oberflächen, beide werden gebraucht:

- **CCP**, das Kundenkonto: Hier steht das Dokumentenstammverzeichnis der eigenen Domain. Produkte → Lupe neben dem Webhosting → Domain auswählen → „Einstellungen bearbeiten“ ([Anleitung von netcup](https://www.netcup.com/de/helpcenter/dokumentation/webhosting/hosting-einstellungen-verwalten)).
- **WCP**, also Plesk: Hier liegen Git, Sicherung, Dateien, Zertifikat und Zwischenspeicher. Ändert man das Stammverzeichnis hier, gilt das nur für die Standarddomain des Hostings, nicht für `ki-toolkit.de`.

Je nach Version heißen Menüpunkte etwas anders.

**Nicht anfassen:** die Domain selbst, das Hosting-Paket, DNS-Einträge und Postfächer. Daran hängt die E-Mail.

## 1. Vorbereiten (die Website bleibt, wie sie ist)

- [ ] **Bestand notieren:** Im CCP das Dokumentenstammverzeichnis von `ki-toolkit.de` nachsehen, oft ist es `httpdocs`. Diesen Wert aufschreiben, er ist der Rückweg.
- [ ] **Ordner ansehen:** Liegen dort neben WordPress noch andere Dinge, etwa Unterordner für weitere Websites oder Subdomains?
- [ ] **Sichern:** Vollständige Sicherung mit Dateien **und** Datenbank anlegen, dann auf den eigenen Rechner herunterladen. Erst weitermachen, wenn die Datei dort liegt und nicht leer ist.
- [ ] **Git einrichten:** Im WCP unter „Git“ ein entferntes Repository hinzufügen.

  | Feld | Wert |
  |------|------|
  | Adresse | `https://github.com/daimpad/ki-toolkit.git` |
  | Zweig | `live` (nicht `main`) |
  | Zielordner | `ki-toolkit-live`, neben `httpdocs`, nicht darin |

  > **Vorsicht:** Plesk schlägt als Ziel `httpdocs` vor. Dort würde es WordPress überschreiben. Den Zielordner ändern, **bevor** zum ersten Mal veröffentlicht wird.

- [ ] **Prüfen:** Im neuen Ordner liegen `index.html`, `.htaccess` und die Ordner `methode`, `download`, `kartengenerator`. Liegen dort `site` und `scripts`, ist der falsche Zweig gewählt.

Fehlt der Menüpunkt „Git“, hier aufhören. Dann braucht es einen anderen Weg, zum Beispiel die Übertragung per SFTP aus GitHub.

## 2. Umschalten

- [ ] **Ordner wechseln:** Im **CCP** das Dokumentenstammverzeichnis von `ki-toolkit.de` auf den neuen Ordner stellen, in derselben Schreibweise wie der alte Wert.
- [ ] **Zwischenspeicher leeren:** Im WCP unter „Apache & nginx“ den nginx-Cache leeren und abschalten. Sonst erscheint noch eine Weile die alte Seite.
- [ ] **Zertifikat:** `www.ki-toolkit.de` hat bisher kein gültiges Zertifikat, Browser zeigen dort eine Warnung. Das Zertifikat von Let's Encrypt neu ausstellen und `www` einschließen. Bevorzugte Domain ist `ki-toolkit.de` ohne `www`.

## 3. Prüfen

- [ ] https://ki-toolkit.de/shared.css zeigt eine Textdatei. Kommt stattdessen eine Fehlerseite, ist noch WordPress aktiv.
- [ ] https://ki-toolkit.de/ zeigt die neue Startseite, auch in einem privaten Fenster und auf dem Handy.
- [ ] Alte Adressen leiten weiter: `/karten-board/`, `/karten/`, `/motivation/`, `/termin-anfragen/`
- [ ] `/gibtesnicht/` zeigt die Fehlerseite des KI-Toolkits.
- [ ] Downloads öffnen sich, auch das ZIP.
- [ ] https://www.ki-toolkit.de/ führt ohne Warnung auf die Adresse ohne `www`.
- [ ] Eine Test-E-Mail an die Domain kommt an.

**Zurück, falls etwas nicht stimmt:** Im CCP das Dokumentenstammverzeichnis wieder auf den notierten Wert stellen und den Zwischenspeicher leeren. Die alte Seite ist sofort wieder da.

## 4. Aktualisierungen automatisch holen

- [ ] In den Einstellungen des Repositorys in Plesk die Webhook-Adresse kopieren.
- [ ] Auf GitHub unter Settings → Secrets and variables → Actions als `DEPLOY_WEBHOOK` hinterlegen. Die Adresse nirgends sonst eintragen, wer sie kennt, kann eine Aktualisierung auslösen.

Danach holt der Server jeden geprüften Stand von selbst. Ohne Webhook genügt in Plesk ein Klick auf „Jetzt abrufen“.

## 5. WordPress entfernen (frühestens nach vier Wochen)

Bis dahin ist WordPress von außen nicht mehr erreichbar, stört also nicht.

- [ ] Die Sicherung vom eigenen Rechner lässt sich öffnen und enthält Dateien und Datenbank.
- [ ] Der alte Ordner enthält nichts, was noch gebraucht wird (siehe Schritt 1).
- [ ] WordPress über das WordPress-Toolkit entfernen, dann übrige Dateien, Datenbank und Datenbankbenutzer.
- [ ] Geplante Aufgaben löschen, die `wp-cron.php` aufrufen.
- [ ] PHP für die Domain abschalten. Die neue Website braucht es nicht.

## Außerdem

- [ ] In der Google Search Console, falls eingerichtet, `https://ki-toolkit.de/sitemap.xml` einreichen.
- [ ] In Safari und Firefox testen, vor allem Kartengenerator und Online-Board.
- [ ] Karten einmal beidseitig auf Papier drucken.
- [ ] Ein PDF auf einem echten Handy herunterladen.

Drei alte Seiten haben keinen Nachfolger und zeigen künftig die Fehlerseite: `/anmelden/` war die Anmeldung, `/anwendungsbereiche/` und `/design/` enthielten nur Platzhaltertext.
