# Nach dem Umzug von WordPress

`ki-toolkit.de` zeigt seit dem 25. Dezember 2026 den Zweig `live`. Die neue Website liegt in einem eigenen Ordner neben WordPress. WordPress ist von außen nicht mehr erreichbar, liegt aber noch auf dem Server.

Bei netcup gibt es zwei Oberflächen:

- **CCP**, das Kundenkonto: Hier steht das Dokumentenstammverzeichnis der Domain. Produkte → Lupe neben dem Webhosting → Domain auswählen → „Einstellungen bearbeiten“ ([Anleitung von netcup](https://www.netcup.com/de/helpcenter/dokumentation/webhosting/hosting-einstellungen-verwalten)).
- **WCP**, also Plesk: Hier liegen Git, Sicherung, Dateien, Zertifikat und Zwischenspeicher.

**Nicht anfassen:** die Domain selbst, das Hosting-Paket, DNS-Einträge und Postfächer. Daran hängt die E-Mail.

## Zurück zu WordPress

Geht, solange WordPress nicht gelöscht ist: Im CCP das Dokumentenstammverzeichnis wieder auf den alten Wert stellen, dann im WCP unter „Apache & nginx“ den Zwischenspeicher leeren.

## Wenn eine Änderung nicht ankommt

1. Auf GitHub unter Actions den letzten Lauf von „Website prüfen und live schreiben“ öffnen. Dort steht, ob der Server geantwortet hat.
2. Im WCP unter „Git“ den Zweig `live` von Hand abrufen.

## WordPress entfernen (frühestens Ende Januar 2027)

- [ ] Die Sicherung liegt auf dem eigenen Rechner, lässt sich öffnen und enthält Dateien und Datenbank.
- [ ] Der alte Ordner enthält nichts, was noch gebraucht wird, etwa Unterordner für andere Websites oder Subdomains.
- [ ] WordPress über das WordPress-Toolkit entfernen, dann übrige Dateien, Datenbank und Datenbankbenutzer.
- [ ] Geplante Aufgaben löschen, die `wp-cron.php` aufrufen.
- [ ] PHP für die Domain abschalten. Die neue Website braucht es nicht.

## Außerdem

- [ ] In der Google Search Console, falls eingerichtet, `https://ki-toolkit.de/sitemap.xml` einreichen.
- [ ] In Safari und Firefox testen, vor allem Kartengenerator und Online-Board.
- [ ] Karten einmal beidseitig auf Papier drucken.
- [ ] Ein PDF auf einem echten Handy herunterladen.
