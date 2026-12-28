// Kartensets für einzelne Bereiche. Jedes ersetzt fünf Kategorien des Grundsets
// aus karten-data.js. KI-Lernziel und Interaktion gelten für alle Bereiche und
// kommen immer von dort.
//
// Kartengenerator, Online-Board und scripts/kartensatz.mjs lesen diese Datei.
// Die englischen Texte stehen in uebersetzung/en/kartensets.json.
const kartenSets = [
  {
    "id": "verwaltung",
    "name": "Öffentliche Verwaltung",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Bürgerbüro",
        "beschreibung": "Ausweise, Ummeldung, Führerschein: viele Anliegen auf engem Raum. Es geht um Termine, Wartezeiten und Auskünfte, die auf Anhieb verständlich sind."
      },
      {
        "set": "Szenario",
        "titel": "Bauen & Planen",
        "beschreibung": "Bauanträge, Bebauungspläne und Beteiligung. Es geht um vollständige Unterlagen, kurze Verfahren und Pläne, die auch Laien verstehen."
      },
      {
        "set": "Szenario",
        "titel": "Soziales & Jugend",
        "beschreibung": "Grundsicherung, Wohngeld, Jugendhilfe. Es geht um Ansprüche, Fristen und Menschen in schwierigen Lagen."
      },
      {
        "set": "Szenario",
        "titel": "Ordnungsamt",
        "beschreibung": "Falschparken, Lärm, Gewerbe, Veranstaltungen. Es geht um Hinweise aus der Bevölkerung, Kontrollen und angemessene Reaktionen."
      },
      {
        "set": "Szenario",
        "titel": "Straßen, Grün & Abfall",
        "beschreibung": "Schlaglöcher, Stadtbäume, Müllabfuhr. Es geht um Schäden, die früh auffallen, und um Touren, die zum Bedarf passen."
      },
      {
        "set": "Szenario",
        "titel": "Einwanderung & Integration",
        "beschreibung": "Aufenthaltstitel, Einbürgerung, Sprachkurse. Es geht um viele Sprachen, lange Verfahren und verlässliche Auskunft."
      },
      {
        "set": "Szenario",
        "titel": "Rat & Beteiligung",
        "beschreibung": "Sitzungen, Vorlagen, Bürgerdialoge. Es geht um nachvollziehbare Entscheidungen und darum, dass viele Stimmen gehört werden."
      },
      {
        "set": "Szenario",
        "titel": "Katastrophenschutz",
        "beschreibung": "Hochwasser, Hitze, Stromausfall. Es geht um Lagebilder, klare Warnungen und Hilfe für alle, die sie zuerst brauchen."
      },
      {
        "set": "Szenario",
        "titel": "Innere Verwaltung",
        "beschreibung": "Personal, Beschaffung, Akten und Post. Es geht um Abläufe, die von außen niemand sieht und von denen innen alles abhängt."
      },
      {
        "set": "Persona",
        "titel": "Die Sachbearbeiterin im Sozialamt",
        "beschreibung": "Entscheidet über Anträge, von denen viel abhängt. Braucht vollständige Unterlagen und Zeit für die schwierigen Fälle."
      },
      {
        "set": "Persona",
        "titel": "Der Mitarbeiter am Empfang",
        "beschreibung": "Beantwortet jeden Tag dieselben Fragen und lotst Menschen durchs Haus. Muss wissen, wer wofür zuständig ist."
      },
      {
        "set": "Persona",
        "titel": "Die Amtsleiterin",
        "beschreibung": "Verantwortet Fristen, Budget und Team. Sucht Entlastung, die rechtssicher ist und die der Personalrat mitträgt."
      },
      {
        "set": "Persona",
        "titel": "Die alleinerziehende Mutter",
        "beschreibung": "Erledigt Behördensachen spätabends auf dem Handy. Möchte wenig tippen und nichts zweimal angeben."
      },
      {
        "set": "Persona",
        "titel": "Der neu Zugewanderte",
        "beschreibung": "Kennt weder die Ämter noch ihre Sprache. Braucht Auskunft, die er versteht, und jemanden zum Nachfragen."
      },
      {
        "set": "Persona",
        "titel": "Der Rentner ohne Smartphone",
        "beschreibung": "Möchte am Schalter oder am Telefon sprechen. Soll nicht schlechter dran sein als Menschen, die alles online erledigen."
      },
      {
        "set": "Persona",
        "titel": "Die Inhaberin eines kleinen Betriebs",
        "beschreibung": "Braucht Genehmigungen, um arbeiten zu können. Jede Woche Wartezeit kostet sie Geld."
      },
      {
        "set": "Persona",
        "titel": "Das Ratsmitglied im Ehrenamt",
        "beschreibung": "Liest abends Hunderte Seiten Vorlagen. Möchte wissen, worum es im Kern geht und was noch offen ist."
      },
      {
        "set": "Persona",
        "titel": "Der IT-Leiter der Kommune",
        "beschreibung": "Hält viele Fachprogramme mit wenig Personal am Laufen. Achtet auf Datenschutz und Schnittstellen und will von Anbietern unabhängig bleiben."
      },
      {
        "set": "Mission",
        "titel": "Schneller entscheiden",
        "beschreibung": "Vollständige Anträge bleiben nicht mehr wochenlang liegen. Erreicht, wenn die Bearbeitungszeit sinkt und die Bescheide trotzdem stimmen."
      },
      {
        "set": "Mission",
        "titel": "Unterlagen auf Anhieb vollständig",
        "beschreibung": "Fehlendes fällt schon beim Ausfüllen auf. Erreicht, wenn kaum noch jemand etwas nachreichen muss."
      },
      {
        "set": "Mission",
        "titel": "Leistungen von sich aus anbieten",
        "beschreibung": "Menschen erfahren, was ihnen zusteht, ohne danach zu suchen. Erreicht, wenn mehr Berechtigte ihre Leistung bekommen."
      },
      {
        "set": "Mission",
        "titel": "Verständlich schreiben",
        "beschreibung": "Briefe und Bescheide bleiben rechtssicher und werden trotzdem verstanden. Erreicht, wenn weniger Menschen nachfragen müssen."
      },
      {
        "set": "Mission",
        "titel": "Schäden früh beheben",
        "beschreibung": "Schlaglöcher, kranke Bäume und defekte Lampen fallen auf, bevor etwas passiert. Erreicht, wenn aus Meldungen Reparaturen werden."
      },
      {
        "set": "Mission",
        "titel": "Alle Stellungnahmen lesen",
        "beschreibung": "Bei Beteiligungen zählt jeder Beitrag, auch der leise. Erreicht, wenn jede Person sehen kann, was aus ihrem Hinweis wurde."
      },
      {
        "set": "Mission",
        "titel": "Neue schnell einarbeiten",
        "beschreibung": "Vorschriften und Kniffe sind auffindbar, auch wenn Erfahrene in Rente gehen. Erreicht, wenn Neue nach wenigen Wochen sicher entscheiden."
      },
      {
        "set": "Mission",
        "titel": "Im Ernstfall alle warnen",
        "beschreibung": "Warnungen kommen rechtzeitig an, auch bei Menschen ohne Smartphone. Erreicht, wenn alle Betroffenen wissen, was zu tun ist."
      },
      {
        "set": "Mission",
        "titel": "Post an den richtigen Schreibtisch",
        "beschreibung": "Eingänge landen ohne Umweg bei der zuständigen Stelle. Erreicht, wenn nichts liegen bleibt und niemand Akten suchen muss."
      },
      {
        "set": "Datenquelle",
        "titel": "Anträge & Formulare",
        "beschreibung": "Angaben und Nachweise, die Menschen auf Papier oder online einreichen. (z. B. Bauantrag, Wohngeldantrag, Gehaltsnachweis)."
      },
      {
        "set": "Datenquelle",
        "titel": "Register & Fachverfahren",
        "beschreibung": "Strukturierte Daten aus den Programmen der Ämter. (z. B. Melderegister, Gewerberegister, Kfz-Zulassung)."
      },
      {
        "set": "Datenquelle",
        "titel": "Vorschriften & Satzungen",
        "beschreibung": "Regeln, nach denen entschieden wird. (z. B. Gesetze, Dienstanweisungen, Gebührensatzungen, Bebauungspläne)."
      },
      {
        "set": "Datenquelle",
        "titel": "Bescheide & Akten",
        "beschreibung": "Frühere Entscheidungen mit ihrer Begründung. (z. B. E-Akte, Widersprüche, Gerichtsurteile)."
      },
      {
        "set": "Datenquelle",
        "titel": "Anfragen & Meldungen",
        "beschreibung": "Was Menschen dem Amt schreiben oder sagen. (z. B. Anrufe, E-Mails, Mängelmelder mit Foto)."
      },
      {
        "set": "Datenquelle",
        "titel": "Karten & Luftbilder",
        "beschreibung": "Daten mit Ortsbezug. (z. B. Liegenschaftskataster, Leitungspläne, Baumkataster, Drohnenbilder)."
      },
      {
        "set": "Datenquelle",
        "titel": "Sitzungsunterlagen",
        "beschreibung": "Dokumente aus Rat und Ausschüssen, meist öffentlich. (z. B. Vorlagen, Protokolle, Beschlüsse, Haushaltspläne)."
      },
      {
        "set": "Datenquelle",
        "titel": "Messwerte aus der Stadt",
        "beschreibung": "Daten von Sensoren und Zählern. (z. B. Pegelstände, Verkehrszählung, Luftqualität, Füllstand von Containern)."
      },
      {
        "set": "Datenquelle",
        "titel": "Offene Daten",
        "beschreibung": "Frei verfügbare Daten, die alle nutzen dürfen. (z. B. amtliche Statistik, Open-Data-Portale, Wetterdaten)."
      },
      {
        "set": "Reflexion",
        "titel": "Wer entscheidet wirklich?",
        "beschreibung": "Diskussion: Bereitet die KI nur vor, oder folgen ihr am Ende alle? Wo ist Ermessen nötig, das nur ein Mensch ausüben darf?"
      },
      {
        "set": "Reflexion",
        "titel": "Entscheidungen begründen",
        "beschreibung": "Diskussion: Können wir einer betroffenen Person erklären, wie es zu der Entscheidung kam? Würde die Begründung vor Gericht bestehen?"
      },
      {
        "set": "Reflexion",
        "titel": "Zugang ohne Internet",
        "beschreibung": "Diskussion: Wer kommt mit unserer Lösung nicht zurecht? Gibt es weiterhin einen Weg über Schalter, Telefon oder Brief?"
      },
      {
        "set": "Reflexion",
        "titel": "Gleiche Behandlung",
        "beschreibung": "Diskussion: Werden Menschen je nach Name, Stadtteil oder Sprache anders behandelt? Wie würden wir das überhaupt bemerken?"
      },
      {
        "set": "Reflexion",
        "titel": "Daten nur für ihren Zweck",
        "beschreibung": "Diskussion: Wofür wurden diese Daten ursprünglich erhoben? Dürfen wir sie hier nutzen, und auf welcher Rechtsgrundlage?"
      },
      {
        "set": "Reflexion",
        "titel": "Abhängig vom Anbieter",
        "beschreibung": "Diskussion: Wo werden die Daten verarbeitet, und wer kontrolliert das System? Kommen wir in fünf Jahren noch davon los?"
      },
      {
        "set": "Reflexion",
        "titel": "Personalrat & Team",
        "beschreibung": "Diskussion: Was ändert sich für die Beschäftigten? Sind Personalrat und Datenschutzbeauftragte von Anfang an dabei?"
      },
      {
        "set": "Reflexion",
        "titel": "Falsche Auskunft vom Amt",
        "beschreibung": "Diskussion: Was passiert, wenn die KI etwas Falsches sagt und jemand sich darauf verlässt? Wer bringt das in Ordnung?"
      },
      {
        "set": "Reflexion",
        "titel": "Öffentlich nachvollziehbar",
        "beschreibung": "Diskussion: Wissen Bürger:innen, wo wir KI einsetzen? Können alle finden und verstehen, was wir dazu veröffentlichen?"
      }
    ]
  },
  {
    "id": "zivilgesellschaft",
    "name": "Zivilgesellschaft",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Beratung & Hilfe",
        "beschreibung": "Beratung bei Schulden, Sucht, Flucht oder Gewalt. Es geht um Vertrauen, Schweigepflicht und schnelle Hilfe."
      },
      {
        "set": "Szenario",
        "titel": "Tafeln & Nachbarschaftshilfe",
        "beschreibung": "Lebensmittel, Kleidung, kleine Hilfen im Alltag. Es geht um Spenden, Ausgabe und Touren, die Freiwillige stemmen."
      },
      {
        "set": "Szenario",
        "titel": "Vereinsleben",
        "beschreibung": "Sport, Musik, Brauchtum. Es geht um Mitglieder, Termine und Vorstandsarbeit nach Feierabend."
      },
      {
        "set": "Szenario",
        "titel": "Kampagnen & Protest",
        "beschreibung": "Petitionen, Demonstrationen, Pressearbeit. Es geht um Aufmerksamkeit, belastbare Fakten und Menschen, die mitmachen."
      },
      {
        "set": "Szenario",
        "titel": "Umwelt- & Naturschutz",
        "beschreibung": "Arten zählen, Flächen pflegen, Planungen prüfen. Es geht um Daten, die viele Freiwillige sammeln."
      },
      {
        "set": "Szenario",
        "titel": "Ankommen nach der Flucht",
        "beschreibung": "Die ersten Monate in einem neuen Land. Es geht um Sprache, Wohnung, Behördengänge und Patenschaften."
      },
      {
        "set": "Szenario",
        "titel": "Spenden & Fördermittel",
        "beschreibung": "Anträge, Nachweise, Dankesbriefe. Es geht um Geld, das rechtzeitig kommt, und um Berichte, die ehrlich sind."
      },
      {
        "set": "Szenario",
        "titel": "Inklusion & Selbsthilfe",
        "beschreibung": "Menschen vertreten ihre Interessen selbst. Es geht um Austausch, Zugang und Hilfsmittel, die sich im Alltag bewähren."
      },
      {
        "set": "Szenario",
        "titel": "Kultur im Stadtteil",
        "beschreibung": "Stadtteilzentren, Chöre, Feste. Es geht um ein Programm für alle, kleine Budgets und ein Publikum, das mitgestaltet."
      },
      {
        "set": "Persona",
        "titel": "Die Freiwillige mit wenig Zeit",
        "beschreibung": "Hilft gern, hat aber nur zwei Stunden in der Woche. Möchte sofort loslegen und keine langen Formulare ausfüllen."
      },
      {
        "set": "Persona",
        "titel": "Der Vorstand im Ehrenamt",
        "beschreibung": "Führt nach Feierabend Kasse, Listen und Protokoll. Sucht seit Jahren eine Nachfolge."
      },
      {
        "set": "Persona",
        "titel": "Die Koordinatorin für Freiwillige",
        "beschreibung": "Bringt Freiwillige und Aufgaben zusammen. Jongliert mit Listen, Absagen und Wünschen."
      },
      {
        "set": "Persona",
        "titel": "Der Ratsuchende",
        "beschreibung": "Kommt oft erst, wenn es brennt. Muss sich überwinden und möchte seine Geschichte nicht fünfmal erzählen."
      },
      {
        "set": "Persona",
        "titel": "Die Beraterin",
        "beschreibung": "Hört zu, klärt und schreibt danach alles auf. Hätte gern mehr Zeit für Gespräche und weniger Dokumentation."
      },
      {
        "set": "Persona",
        "titel": "Der ehrenamtliche Dolmetscher",
        "beschreibung": "Dolmetscht beim Arzt und auf dem Amt. Hört viel Schweres und bräuchte selbst manchmal Entlastung."
      },
      {
        "set": "Persona",
        "titel": "Die Förderreferentin einer Stiftung",
        "beschreibung": "Liest viele Anträge und will Wirkung sehen. Braucht vergleichbare Angaben, ohne kleine Vereine zu überfordern."
      },
      {
        "set": "Persona",
        "titel": "Der Aktivist",
        "beschreibung": "Plant Aktionen und muss schnell reagieren. Braucht geprüfte Fakten und Schutz vor Angriffen im Netz."
      },
      {
        "set": "Persona",
        "titel": "Die Geschäftsführerin eines kleinen Trägers",
        "beschreibung": "Leitet ein kleines Team mit vielen befristeten Projekten. Sucht Werkzeuge, die bezahlbar sind und den Datenschutz einhalten."
      },
      {
        "set": "Mission",
        "titel": "Weniger Papier, mehr Zeit",
        "beschreibung": "Berichte und Dokumentation gehen schneller von der Hand. Erreicht, wenn die gewonnene Zeit bei den Menschen ankommt."
      },
      {
        "set": "Mission",
        "titel": "Neue Freiwillige gewinnen",
        "beschreibung": "Menschen finden ein Engagement, das zu ihnen passt. Erreicht, wenn sie nach drei Monaten noch dabei sind."
      },
      {
        "set": "Mission",
        "titel": "Förderanträge schaffen",
        "beschreibung": "Auch kleine Vereine kommen an Fördermittel. Erreicht, wenn ein guter Antrag keinen ganzen Monat mehr kostet."
      },
      {
        "set": "Mission",
        "titel": "Spenden gerecht verteilen",
        "beschreibung": "Lebensmittel und Sachspenden kommen dorthin, wo sie fehlen. Erreicht, wenn weniger verdirbt und niemand leer ausgeht."
      },
      {
        "set": "Mission",
        "titel": "Falschmeldungen entkräften",
        "beschreibung": "Gerüchte werden erkannt und sachlich beantwortet. Erreicht, wenn die richtige Information rechtzeitig ankommt."
      },
      {
        "set": "Mission",
        "titel": "Alle reden mit",
        "beschreibung": "Treffen sind mehrsprachig und barrierefrei. Erreicht, wenn sich Menschen beteiligen, die bisher geschwiegen haben."
      },
      {
        "set": "Mission",
        "titel": "Wirkung zeigen",
        "beschreibung": "Der Verein weiß, was seine Arbeit verändert. Erreicht, wenn Zahlen und Geschichten zusammenpassen und ehrlich sind."
      },
      {
        "set": "Mission",
        "titel": "Bedarf früh erkennen",
        "beschreibung": "Beratungsstellen merken, wenn ein Thema plötzlich viele trifft. Erreicht, wenn Hilfe steht, bevor die Warteliste voll ist."
      },
      {
        "set": "Mission",
        "titel": "Natur gemeinsam beobachten",
        "beschreibung": "Viele Augen sehen mehr als ein einzelnes Gutachten. Erreicht, wenn die Beobachtungen so gut sind, dass auch die Behörde sie nutzt."
      },
      {
        "set": "Datenquelle",
        "titel": "Mitgliederdaten",
        "beschreibung": "Namen, Kontakte, Beiträge und Funktionen. (z. B. Vereinssoftware, Tabellen, Anmeldebögen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Beratungsnotizen",
        "beschreibung": "Vertrauliche Aufzeichnungen aus Gesprächen. (z. B. Fallakten, Verlaufsnotizen, anonymisierte Statistik)."
      },
      {
        "set": "Datenquelle",
        "titel": "Kasse & Nachweise",
        "beschreibung": "Zahlen und Texte rund ums Geld. (z. B. Spendenlisten, Förderrichtlinien, Verwendungsnachweise)."
      },
      {
        "set": "Datenquelle",
        "titel": "Einsatzpläne",
        "beschreibung": "Wer hilft wann und wo? (z. B. Schichtpläne, Fähigkeiten der Freiwilligen, Absagen, Fahrstrecken)."
      },
      {
        "set": "Datenquelle",
        "titel": "Beobachtungen vor Ort",
        "beschreibung": "Von Freiwilligen gesammelte Daten. (z. B. Vogelfotos, Müllfunde, Barrieren auf Gehwegen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Presse & soziale Medien",
        "beschreibung": "Was öffentlich gesagt wird. (z. B. Artikel, Kommentare, Pressemitteilungen, Hashtags)."
      },
      {
        "set": "Datenquelle",
        "titel": "Protokolle & Jahresberichte",
        "beschreibung": "Das Gedächtnis des Vereins. (z. B. Beschlüsse, Einladungen, Satzung, alte Projektanträge)."
      },
      {
        "set": "Datenquelle",
        "titel": "Lager & Sachspenden",
        "beschreibung": "Was da ist und was fehlt. (z. B. Bestandslisten, Haltbarkeitsdaten, Fotos von Möbeln)."
      },
      {
        "set": "Datenquelle",
        "titel": "Stimmen der Betroffenen",
        "beschreibung": "Rückmeldungen der Menschen, um die es geht. (z. B. Interviews, Fragebögen, Sprachnachrichten)."
      },
      {
        "set": "Reflexion",
        "titel": "Wenn Daten gefährlich werden",
        "beschreibung": "Diskussion: Wen bringen unsere Daten in Gefahr, wenn sie in falsche Hände geraten? Was speichern wir besser gar nicht?"
      },
      {
        "set": "Reflexion",
        "titel": "Nicht ohne die Betroffenen",
        "beschreibung": "Diskussion: Haben die Menschen mitentwickelt, für die das gedacht ist? Was sagen sie dazu, und wer hört zu?"
      },
      {
        "set": "Reflexion",
        "titel": "Vertrauliche Gespräche",
        "beschreibung": "Diskussion: Darf eine KI mithören oder auswerten? Wissen Ratsuchende davon, und können sie Nein sagen, ohne Hilfe zu verlieren?"
      },
      {
        "set": "Reflexion",
        "titel": "Wo es Menschen braucht",
        "beschreibung": "Diskussion: Wo hilft eine Maschine, und wo braucht es einen Menschen? Was geht verloren, wenn das Gespräch wegfällt?"
      },
      {
        "set": "Reflexion",
        "titel": "Wenn die Förderung endet",
        "beschreibung": "Diskussion: Wer bezahlt und pflegt die Lösung nach dem Projekt? Was passiert dann mit den Daten?"
      },
      {
        "set": "Reflexion",
        "titel": "Passt das zu unseren Werten?",
        "beschreibung": "Diskussion: Von welchem Anbieter kommt die KI, und womit verdient er Geld? Können wir das vor unseren Mitgliedern vertreten?"
      },
      {
        "set": "Reflexion",
        "titel": "Bilder von Not",
        "beschreibung": "Diskussion: Zeigen wir echte Menschen, erfundene Bilder oder gar keine? Wahren wir die Würde der Menschen?"
      },
      {
        "set": "Reflexion",
        "titel": "Last auf dem Ehrenamt",
        "beschreibung": "Diskussion: Nimmt die Lösung Freiwilligen Arbeit ab, oder macht sie neue? Wer kümmert sich, wenn etwas nicht funktioniert?"
      },
      {
        "set": "Reflexion",
        "titel": "Wer wird übersehen?",
        "beschreibung": "Diskussion: Wen erreicht unser Angebot bisher nicht? Macht die KI diese Lücke kleiner oder größer?"
      }
    ]
  },
  {
    "id": "unternehmen",
    "name": "Unternehmen",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Kundenservice",
        "beschreibung": "Fragen, Beschwerden, Rückgaben per Telefon, E-Mail und Chat. Es geht um schnelle Antworten, die stimmen und freundlich sind."
      },
      {
        "set": "Szenario",
        "titel": "Fertigung & Qualität",
        "beschreibung": "Maschinen, Schichten, Prüfungen. Es geht um gleichbleibende Qualität, wenig Ausschuss und Anlagen, die laufen."
      },
      {
        "set": "Szenario",
        "titel": "Einkauf & Lager",
        "beschreibung": "Bestellungen, Lieferanten, Bestände. Es geht um Material, das da ist, wenn es gebraucht wird, ohne dass das Lager überläuft."
      },
      {
        "set": "Szenario",
        "titel": "Vertrieb & Angebote",
        "beschreibung": "Anfragen, Kalkulationen, Verhandlungen. Es geht um passende Angebote und um Beziehungen, die über Jahre halten."
      },
      {
        "set": "Szenario",
        "titel": "Personal & Einarbeitung",
        "beschreibung": "Bewerbungen, erste Arbeitstage, Weiterbildung. Es geht um faire Auswahl und darum, dass Menschen gut ankommen und bleiben."
      },
      {
        "set": "Szenario",
        "titel": "Buchhaltung & Controlling",
        "beschreibung": "Rechnungen, Belege, Monatsabschluss. Es geht um richtige Zahlen, feste Fristen und Auffälligkeiten, die jemand prüft."
      },
      {
        "set": "Szenario",
        "titel": "Handwerk & Baustelle",
        "beschreibung": "Aufmaß, Material, Termine, Wetter. Es geht um Planung, die auch draußen funktioniert, und um Dokumentation ohne Zettelwirtschaft."
      },
      {
        "set": "Szenario",
        "titel": "Produktentwicklung",
        "beschreibung": "Ideen, Entwürfe, Tests. Es geht um das Wissen über Kundschaft und Technik, das in neue Produkte einfließt."
      },
      {
        "set": "Szenario",
        "titel": "Arbeitsschutz & Gesundheit",
        "beschreibung": "Unfälle, Lärm, schwere Lasten, Stress. Es geht um Gefahren, die früh auffallen, und um Regeln, die gelebt werden."
      },
      {
        "set": "Persona",
        "titel": "Die Kollegin an der Hotline",
        "beschreibung": "Führt sechzig Gespräche am Tag. Braucht die richtige Antwort sofort und Rückhalt, wenn jemand laut wird."
      },
      {
        "set": "Persona",
        "titel": "Der Meister in der Fertigung",
        "beschreibung": "Hört am Klang, ob eine Maschine rund läuft. Möchte früh gewarnt werden und trotzdem selbst entscheiden."
      },
      {
        "set": "Persona",
        "titel": "Die Geschäftsführerin im Mittelstand",
        "beschreibung": "Verantwortet hundert Arbeitsplätze. Will wissen, was sich rechnet und welche Risiken sie eingeht."
      },
      {
        "set": "Persona",
        "titel": "Der Auszubildende",
        "beschreibung": "Ist neu und traut sich nicht, alles zweimal zu fragen. Lernt am besten am echten Werkstück."
      },
      {
        "set": "Persona",
        "titel": "Der Vertriebler im Außendienst",
        "beschreibung": "Sitzt viel im Auto und schreibt Berichte am Abend. Möchte vor jedem Termin wissen, was zuletzt war."
      },
      {
        "set": "Persona",
        "titel": "Die Betriebsrätin",
        "beschreibung": "Achtet darauf, dass neue Technik niemanden überwacht oder verdrängt. Möchte früh gefragt werden."
      },
      {
        "set": "Persona",
        "titel": "Der Stammkunde",
        "beschreibung": "Bestellt seit Jahren und erwartet, dass man ihn kennt. Ärgert sich, wenn er in einer Warteschleife landet."
      },
      {
        "set": "Persona",
        "titel": "Die Monteurin auf der Baustelle",
        "beschreibung": "Hat Handschuhe an und schlechtes Netz. Braucht Pläne und Antworten, ohne lange zu tippen."
      },
      {
        "set": "Persona",
        "titel": "Der Kollege kurz vor der Rente",
        "beschreibung": "Kennt jede Ausnahme und hat das meiste nie aufgeschrieben. Gibt sein Wissen gern weiter, wenn jemand fragt."
      },
      {
        "set": "Mission",
        "titel": "Angebote schneller schreiben",
        "beschreibung": "Aus einer Anfrage wird noch am selben Tag ein passendes Angebot. Erreicht, wenn mehr Zusagen kommen und die Kalkulation stimmt."
      },
      {
        "set": "Mission",
        "titel": "Ausfälle vermeiden",
        "beschreibung": "Verschleiß fällt auf, bevor die Maschine steht. Erreicht, wenn Wartung planbar wird und Notfälle selten sind."
      },
      {
        "set": "Mission",
        "titel": "Weniger Ausschuss",
        "beschreibung": "Fehler werden dort erkannt, wo sie entstehen. Erreicht, wenn weniger Material im Abfall landet und die Ursache bekannt ist."
      },
      {
        "set": "Mission",
        "titel": "Erfahrung weitergeben",
        "beschreibung": "Wissen bleibt im Betrieb, auch wenn jemand geht. Erreicht, wenn neue Kolleg:innen Antworten finden, ohne jemanden anzurufen."
      },
      {
        "set": "Mission",
        "titel": "Rechnungen ohne Abtippen",
        "beschreibung": "Belege werden gelesen, zugeordnet und geprüft. Erreicht, wenn nur noch Sonderfälle auf dem Schreibtisch landen."
      },
      {
        "set": "Mission",
        "titel": "Aus Beschwerden lernen",
        "beschreibung": "Reklamationen zeigen, was am Produkt nicht stimmt. Erreicht, wenn dieselbe Beschwerde nicht wiederkommt."
      },
      {
        "set": "Mission",
        "titel": "Sicherer arbeiten",
        "beschreibung": "Beinahe-Unfälle werden gemeldet und ausgewertet. Erreicht, wenn Gefahren verschwinden, bevor sich jemand verletzt."
      },
      {
        "set": "Mission",
        "titel": "Energie & Material sparen",
        "beschreibung": "Der Betrieb weiß, wo er zu viel verbraucht. Erreicht, wenn der Verbrauch je Stück sinkt und die Qualität bleibt."
      },
      {
        "set": "Mission",
        "titel": "Bedarf besser planen",
        "beschreibung": "Personal und Material passen zur Auftragslage. Erreicht, wenn keine Arbeit liegen bleibt und weniger Überstunden anfallen."
      },
      {
        "set": "Datenquelle",
        "titel": "Bestellungen & Verkäufe",
        "beschreibung": "Wer kauft was, wann und wie oft? (z. B. Warenwirtschaft, Kassendaten, Onlineshop, Rückgaben)."
      },
      {
        "set": "Datenquelle",
        "titel": "Maschinendaten",
        "beschreibung": "Messwerte aus der laufenden Anlage. (z. B. Temperatur, Vibration, Stromaufnahme, Laufzeiten, Störmeldungen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Kundenanfragen",
        "beschreibung": "Was Kund:innen fragen und beklagen. (z. B. E-Mails, Chatverläufe, Gesprächsnotizen, Bewertungen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Angebote & Verträge",
        "beschreibung": "Texte mit Preisen, Fristen und Bedingungen. (z. B. Ausschreibungen, Kalkulationen, Rahmenverträge)."
      },
      {
        "set": "Datenquelle",
        "titel": "Technische Unterlagen",
        "beschreibung": "Zeigen, wie etwas gebaut ist und repariert wird. (z. B. Handbücher, Zeichnungen, Stücklisten, Wartungsberichte)."
      },
      {
        "set": "Datenquelle",
        "titel": "Rechnungen & Belege",
        "beschreibung": "Dokumente aus der Buchhaltung. (z. B. Eingangsrechnungen, Lieferscheine, Kontoauszüge, Reisekosten)."
      },
      {
        "set": "Datenquelle",
        "titel": "Fotos vom Werkstück",
        "beschreibung": "Bilder, die Zustand und Fehler zeigen. (z. B. Prüfkamera, Handyfoto vom Schaden, Fotos vor und nach der Montage)."
      },
      {
        "set": "Datenquelle",
        "titel": "Schicht- & Personalpläne",
        "beschreibung": "Wer arbeitet wann, und wer kann was? (z. B. Dienstpläne, Qualifikationen, Urlaub, Krankenstand)."
      },
      {
        "set": "Datenquelle",
        "titel": "Lager- & Lieferdaten",
        "beschreibung": "Was ist da, und was ist unterwegs? (z. B. Bestände, Lieferzeiten, Sendungsverfolgung, Lieferantenbewertung)."
      },
      {
        "set": "Reflexion",
        "titel": "Überwachung am Arbeitsplatz",
        "beschreibung": "Diskussion: Lässt sich aus den Daten ablesen, wer wie schnell arbeitet? Wer darf das sehen, und wie verhindern wir Missbrauch?"
      },
      {
        "set": "Reflexion",
        "titel": "Betriebsrat & Mitbestimmung",
        "beschreibung": "Diskussion: Wann beziehen wir Betriebsrat und Belegschaft ein? Was würden sie als Erstes fragen?"
      },
      {
        "set": "Reflexion",
        "titel": "Geschäftsgeheimnisse",
        "beschreibung": "Diskussion: Welche Daten geben wir einem KI-Anbieter? Dürfen Kundendaten und Rezepturen das Haus verlassen?"
      },
      {
        "set": "Reflexion",
        "titel": "Rechnet sich das?",
        "beschreibung": "Diskussion: Was kostet die Lösung in drei Jahren, mit Pflege, Schulung und Kontrolle? Ginge es auch einfacher?"
      },
      {
        "set": "Reflexion",
        "titel": "Was wird aus den Aufgaben?",
        "beschreibung": "Diskussion: Wessen Arbeit verändert sich? Was tun diese Menschen danach, und wer hat mit ihnen gesprochen?"
      },
      {
        "set": "Reflexion",
        "titel": "Wenn das Ergebnis falsch ist",
        "beschreibung": "Diskussion: Wer prüft, bevor etwas rausgeht? Wer steht gegenüber der Kundschaft für den Fehler gerade?"
      },
      {
        "set": "Reflexion",
        "titel": "Faire Auswahl",
        "beschreibung": "Diskussion: Beeinflusst die KI, wer eingestellt oder befördert wird? Wen sortiert sie aus, und würden wir es merken?"
      },
      {
        "set": "Reflexion",
        "titel": "Können wir es noch selbst?",
        "beschreibung": "Diskussion: Welches Können geht verloren, wenn die KI es übernimmt? Wie arbeiten wir weiter, wenn sie ausfällt?"
      },
      {
        "set": "Reflexion",
        "titel": "Ehrlich zur Kundschaft",
        "beschreibung": "Diskussion: Sagen wir offen, wo KI im Spiel ist? Erreicht man bei uns weiterhin einen Menschen?"
      }
    ]
  },
  {
    "id": "aeltere",
    "name": "Ältere Menschen",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Zu Hause alt werden",
        "beschreibung": "Die eigene Wohnung, vertraute Wege, kleine Hürden. Es geht um Sicherheit, Haushalt und so viel Selbstständigkeit wie möglich."
      },
      {
        "set": "Szenario",
        "titel": "Arztbesuch & Medikamente",
        "beschreibung": "Mehrere Praxen, viele Tabletten, wenig Zeit. Es geht um Verstehen, Erinnern und darum, dass nichts verloren geht."
      },
      {
        "set": "Szenario",
        "titel": "Leben im Pflegeheim",
        "beschreibung": "Alltag, Pflege und Gemeinschaft unter einem Dach. Es geht um Würde, Beschäftigung und Zeit für Zuwendung."
      },
      {
        "set": "Szenario",
        "titel": "Treffpunkt & Freizeit",
        "beschreibung": "Seniorencafé, Chor, Sportgruppe. Es geht um Kontakte, Angebote in der Nähe und darum, gern wiederzukommen."
      },
      {
        "set": "Szenario",
        "titel": "Unterwegs sein",
        "beschreibung": "Einkaufen, Bus fahren, spazieren gehen. Es geht um Bänke, Toiletten, Stufen und sichere Wege nach Hause."
      },
      {
        "set": "Szenario",
        "titel": "Geld & Behördenpost",
        "beschreibung": "Rente, Pflegegrad, Überweisungen, Verträge. Es geht um schwierige Briefe und Entscheidungen, die man nicht allein treffen muss."
      },
      {
        "set": "Szenario",
        "titel": "Familie & Nachbarschaft",
        "beschreibung": "Kinder in der Ferne, Hilfe von nebenan. Es geht um Absprachen, Nähe und Grenzen, die alle respektieren."
      },
      {
        "set": "Szenario",
        "titel": "Digital dabei sein",
        "beschreibung": "Videoanruf, Onlinebanking, Terminbuchung. Es geht um verständliche Technik und um Hilfe, die niemanden beschämt."
      },
      {
        "set": "Szenario",
        "titel": "Leben mit Demenz",
        "beschreibung": "Vertrautes bleibt länger als Neues. Es geht um Orientierung, Sicherheit und schöne Momente, auch für die Angehörigen."
      },
      {
        "set": "Persona",
        "titel": "Die 82-Jährige, die allein lebt",
        "beschreibung": "Kommt gut zurecht, und so soll es bleiben. Möchte Hilfe, wenn sie darum bittet, und sonst ihre Ruhe."
      },
      {
        "set": "Persona",
        "titel": "Der pflegende Ehemann",
        "beschreibung": "Kümmert sich Tag und Nacht um seine Frau. Braucht Pausen, verlässliche Auskunft und jemanden, der ihn fragt, wie es ihm geht."
      },
      {
        "set": "Persona",
        "titel": "Die Tochter in einer anderen Stadt",
        "beschreibung": "Organisiert vieles am Telefon und macht sich Sorgen. Möchte Bescheid wissen, ohne zu kontrollieren."
      },
      {
        "set": "Persona",
        "titel": "Der Mann mit beginnender Demenz",
        "beschreibung": "Vergisst Namen und Termine und merkt es selbst. Will so lange wie möglich mitentscheiden."
      },
      {
        "set": "Persona",
        "titel": "Die Pflegekraft im Nachtdienst",
        "beschreibung": "Ist für dreißig Menschen zuständig. Muss wissen, wer sie gerade wirklich braucht."
      },
      {
        "set": "Persona",
        "titel": "Die Rentnerin mit neuem Smartphone",
        "beschreibung": "Ist neugierig und hat Angst, etwas kaputt zu machen. Lernt gern, aber in ihrem Tempo."
      },
      {
        "set": "Persona",
        "titel": "Der Mann, der kaum noch sieht",
        "beschreibung": "Kennt seine Wohnung auswendig, draußen wird es schwierig. Verlässt sich auf Gehör, Tastsinn und Gewohnheit."
      },
      {
        "set": "Persona",
        "titel": "Die Rentnerin mit zwei Heimaten",
        "beschreibung": "Kam in jungen Jahren zum Arbeiten und ist geblieben. Spricht im Alter lieber wieder ihre Muttersprache."
      },
      {
        "set": "Persona",
        "titel": "Der Freiwillige im Besuchsdienst",
        "beschreibung": "Kommt jeden Donnerstag auf einen Kaffee vorbei. Merkt oft als Erster, wenn etwas nicht stimmt."
      },
      {
        "set": "Mission",
        "titel": "Stürze verhindern",
        "beschreibung": "Gefahren in der Wohnung und Unsicherheit beim Gehen fallen früh auf. Erreicht, wenn weniger Menschen stürzen und trotzdem in Bewegung bleiben."
      },
      {
        "set": "Mission",
        "titel": "Medikamente richtig nehmen",
        "beschreibung": "Die richtige Tablette zur richtigen Zeit. Erreicht, wenn Wechselwirkungen auffallen und niemand den Überblick verliert."
      },
      {
        "set": "Mission",
        "titel": "Verbunden bleiben",
        "beschreibung": "Alte Freundschaften halten, neue entstehen. Erreicht, wenn Menschen sich wirklich treffen oder sprechen."
      },
      {
        "set": "Mission",
        "titel": "Angehörige entlasten",
        "beschreibung": "Pflege verteilt sich auf mehr Schultern. Erreicht, wenn Pflegende wieder schlafen, arbeiten und Freunde treffen können."
      },
      {
        "set": "Mission",
        "titel": "Erinnerungen bewahren",
        "beschreibung": "Lebensgeschichten, Fotos und Lieder bleiben lebendig. Erreicht, wenn daraus Gespräche zwischen den Generationen werden."
      },
      {
        "set": "Mission",
        "titel": "Vor Betrug schützen",
        "beschreibung": "Falsche Enkel und gefälschte Nachrichten werden erkannt. Erreicht, wenn Menschen rechtzeitig stutzig werden und sich niemand schämt."
      },
      {
        "set": "Mission",
        "titel": "Mobil bleiben",
        "beschreibung": "Wege sind planbar, auch mit Rollator und vielen Pausen. Erreicht, wenn jemand wieder allein aus dem Haus geht."
      },
      {
        "set": "Mission",
        "titel": "Mehr Zeit in der Pflege",
        "beschreibung": "Schreibarbeit und Wege werden weniger. Erreicht, wenn die gewonnene Zeit bei den Bewohner:innen ankommt."
      },
      {
        "set": "Mission",
        "titel": "Technik ohne Hürden",
        "beschreibung": "Geräte lassen sich ohne Anleitung bedienen, auch mit zittrigen Händen. Erreicht, wenn es ohne fremde Hilfe klappt."
      },
      {
        "set": "Datenquelle",
        "titel": "Gesundheitswerte",
        "beschreibung": "Messwerte des Körpers über die Zeit. (z. B. Blutdruck, Blutzucker, Gewicht, Puls, Schlaf)."
      },
      {
        "set": "Datenquelle",
        "titel": "Medikationsplan & Befunde",
        "beschreibung": "Unterlagen aus Praxis und Klinik. (z. B. Medikationsplan, Arztbriefe, Laborwerte, Impfpass)."
      },
      {
        "set": "Datenquelle",
        "titel": "Bewegung in der Wohnung",
        "beschreibung": "Zeigt, ob der Alltag wie gewohnt läuft. (z. B. Bewegungsmelder, Türkontakt, Stromverbrauch, Sturzsensor)."
      },
      {
        "set": "Datenquelle",
        "titel": "Pflegedokumentation",
        "beschreibung": "Was Pflegekräfte festhalten. (z. B. Pflegeplan, Trinkprotokoll, Übergabe zwischen den Schichten)."
      },
      {
        "set": "Datenquelle",
        "titel": "Stimme & Sprache",
        "beschreibung": "Aufnahmen von Gesprächen und Anrufen. (z. B. Sprachbefehle, Hausnotruf, Nachrichten im Dialekt)."
      },
      {
        "set": "Datenquelle",
        "titel": "Fotos & Lebensgeschichten",
        "beschreibung": "Persönliche Erinnerungen. (z. B. Fotoalben, Briefe, Lieblingslieder, erzählte Geschichten)."
      },
      {
        "set": "Datenquelle",
        "titel": "Termine & Kontakte",
        "beschreibung": "Wer kommt wann, und wen ruft man an? (z. B. Kalender, Adressbuch, Pflegedienst, Notfallnummern)."
      },
      {
        "set": "Datenquelle",
        "titel": "Briefe & Verträge",
        "beschreibung": "Post, die niemand gern öffnet. (z. B. Rentenbescheid, Brief der Pflegekasse, Nebenkostenabrechnung)."
      },
      {
        "set": "Datenquelle",
        "titel": "Wege & Orte",
        "beschreibung": "Informationen über die Umgebung. (z. B. Bänke, öffentliche Toiletten, Aufzüge, Haltestellen, Steigungen)."
      },
      {
        "set": "Reflexion",
        "titel": "Hilfe oder Überwachung?",
        "beschreibung": "Diskussion: Wer sieht, wann jemand aufsteht, isst oder das Haus verlässt? Kann die Person es jederzeit abschalten?"
      },
      {
        "set": "Reflexion",
        "titel": "Einwilligung bei Demenz",
        "beschreibung": "Diskussion: Wer entscheidet, wenn jemand die Technik nicht mehr versteht? Woran merken wir, dass die Person sie ablehnt?"
      },
      {
        "set": "Reflexion",
        "titel": "Recht auf Unvernunft",
        "beschreibung": "Diskussion: Darf jemand Kuchen essen, obwohl die App warnt? Wo endet Fürsorge, und wo beginnt Bevormundung?"
      },
      {
        "set": "Reflexion",
        "titel": "Ersetzt Technik den Besuch?",
        "beschreibung": "Diskussion: Kommt die Familie seltener, weil ja ein Gerät aufpasst? Was fehlt, wenn niemand mehr klingelt?"
      },
      {
        "set": "Reflexion",
        "titel": "Bilder vom Alter",
        "beschreibung": "Diskussion: Wie stellen wir uns ältere Menschen vor? Haben wir mit ihnen gesprochen oder nur über sie?"
      },
      {
        "set": "Reflexion",
        "titel": "Fehlalarm & Stille",
        "beschreibung": "Diskussion: Was passiert bei einem falschen Alarm? Und was, wenn die KI einen echten Notfall übersieht?"
      },
      {
        "set": "Reflexion",
        "titel": "Täuschend menschlich",
        "beschreibung": "Diskussion: Weiß die Person, dass sie mit einer Maschine spricht? Ist es in Ordnung, die KI für einen Freund zu halten?"
      },
      {
        "set": "Reflexion",
        "titel": "Wer kann sich das leisten?",
        "beschreibung": "Diskussion: Was kostet die Lösung im Monat? Hilft sie auch Menschen mit kleiner Rente oder ohne Internet?"
      },
      {
        "set": "Reflexion",
        "titel": "Wer darf Gesundheitsdaten sehen?",
        "beschreibung": "Diskussion: Welche Werte gehen Familie, Pflegedienst oder Krankenkasse etwas an? Wer legt das fest, und lässt es sich ändern?"
      }
    ]
  },
  {
    "id": "schule",
    "name": "Schule",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Unterricht",
        "beschreibung": "Eine Klasse, dreißig Köpfe, 45 Minuten. Es geht um Aufmerksamkeit, verständliche Erklärungen und Aufgaben für verschiedene Lernstände."
      },
      {
        "set": "Szenario",
        "titel": "Hausaufgaben & Üben",
        "beschreibung": "Lernen am Nachmittag, zu Hause oder in der Betreuung. Es geht um Hilfe zur rechten Zeit, ohne die Lösung zu verraten."
      },
      {
        "set": "Szenario",
        "titel": "Prüfungen & Noten",
        "beschreibung": "Klassenarbeiten, Referate, Zeugnisse. Es geht um faire Bewertung und Rückmeldungen, mit denen man weiterkommt."
      },
      {
        "set": "Szenario",
        "titel": "Inklusion & Förderung",
        "beschreibung": "Kinder mit und ohne Behinderung lernen zusammen. Es geht um Hilfsmittel, passendes Material und gemeinsame Erlebnisse."
      },
      {
        "set": "Szenario",
        "titel": "Ankommen in der Klasse",
        "beschreibung": "Neu im Land, neu in der Schule. Es geht um Deutsch, um Freundschaften und um Können, das noch niemand gesehen hat."
      },
      {
        "set": "Szenario",
        "titel": "Schulbüro & Organisation",
        "beschreibung": "Vertretung, Räume, Krankmeldungen, Ausflüge. Es geht um Pläne, die sich ständig ändern, und Infos, die alle erreichen."
      },
      {
        "set": "Szenario",
        "titel": "Schule & Elternhaus",
        "beschreibung": "Elternabende, Gespräche, Nachrichten. Es geht um Vertrauen, viele Sprachen und wenig Zeit auf beiden Seiten."
      },
      {
        "set": "Szenario",
        "titel": "Berufsorientierung",
        "beschreibung": "Praktikum, Bewerbung, erste Pläne. Es geht um Stärken, Möglichkeiten in der Region und um Umwege, die erlaubt sind."
      },
      {
        "set": "Szenario",
        "titel": "Pausenhof & Klassenchat",
        "beschreibung": "Freundschaft, Streit, Ausgrenzung, online wie offline. Es geht um ein gutes Miteinander und um Hilfe, bevor es eskaliert."
      },
      {
        "set": "Persona",
        "titel": "Die Klassenlehrerin",
        "beschreibung": "Unterrichtet, tröstet, telefoniert und korrigiert abends. Möchte jedem Kind gerecht werden und selbst gesund bleiben."
      },
      {
        "set": "Persona",
        "titel": "Die Schülerin, die immer zuerst fertig ist",
        "beschreibung": "Langweilt sich und stört dann. Braucht Aufgaben, die sie wirklich fordern."
      },
      {
        "set": "Persona",
        "titel": "Der Schüler, der sich nie meldet",
        "beschreibung": "Weiß oft die Antwort und sagt nichts. Traut sich eher, wenn er erst allein nachdenken darf."
      },
      {
        "set": "Persona",
        "titel": "Der Junge mit Leseschwäche",
        "beschreibung": "Ist gut in Mathe und scheitert an der Textaufgabe. Möchte zeigen, was er kann, ohne aufzufallen."
      },
      {
        "set": "Persona",
        "titel": "Die Schülerin, die gerade Deutsch lernt",
        "beschreibung": "War früher Klassenbeste. Versteht den Stoff, aber noch nicht die Sprache."
      },
      {
        "set": "Persona",
        "titel": "Der Schulleiter",
        "beschreibung": "Verwaltet den Mangel an Zeit, Räumen und Personal. Muss neue Technik verantworten und alle mitnehmen."
      },
      {
        "set": "Persona",
        "titel": "Die Schulsekretärin",
        "beschreibung": "Kennt jedes Kind und jedes Formular. Wird alle zwei Minuten unterbrochen."
      },
      {
        "set": "Persona",
        "titel": "Der Vater im Schichtdienst",
        "beschreibung": "Möchte helfen, ist aber beim Elternabend auf der Arbeit. Liest Nachrichten der Schule auf dem Handy in der Pause."
      },
      {
        "set": "Persona",
        "titel": "Die Schulsozialarbeiterin",
        "beschreibung": "Kennt die Sorgen hinter den schlechten Noten. Braucht Vertrauen und Zeit, keine Akten über Kinder."
      },
      {
        "set": "Mission",
        "titel": "Im eigenen Tempo lernen",
        "beschreibung": "Jedes Kind arbeitet an dem, was als Nächstes dran ist. Erreicht, wenn sich niemand langweilt und niemand abgehängt wird."
      },
      {
        "set": "Mission",
        "titel": "Rückmeldung, die weiterhilft",
        "beschreibung": "Schüler:innen erfahren schnell, was gut ist und was noch fehlt. Erreicht, wenn die nächste Fassung besser wird."
      },
      {
        "set": "Mission",
        "titel": "Vertretung ohne Chaos",
        "beschreibung": "Der Plan steht, bevor die erste Stunde beginnt. Erreicht, wenn weniger Unterricht ausfällt und alle Bescheid wissen."
      },
      {
        "set": "Mission",
        "titel": "Besser lesen",
        "beschreibung": "Kinder lesen gern und verstehen, was sie lesen. Erreicht, wenn sie freiwillig weiterlesen."
      },
      {
        "set": "Mission",
        "titel": "Falsches erkennen",
        "beschreibung": "Jugendliche prüfen Bilder, Quellen und Behauptungen. Erreicht, wenn sie nachfragen, bevor sie etwas teilen."
      },
      {
        "set": "Mission",
        "titel": "Alle Eltern erreichen",
        "beschreibung": "Wichtiges kommt an, in jeder Sprache und ohne Fachwörter. Erreicht, wenn auch die kommen, die sonst fehlen."
      },
      {
        "set": "Mission",
        "titel": "Weniger Schreibtisch",
        "beschreibung": "Vorbereitung und Korrektur kosten nicht mehr jeden Abend. Erreicht, wenn Lehrkräfte mehr Zeit für Kinder und für sich haben."
      },
      {
        "set": "Mission",
        "titel": "KI durchschauen",
        "beschreibung": "Schüler:innen wissen, wie KI arbeitet und wo sie irrt. Erreicht, wenn sie begründen können, wann sie KI nutzen und wann nicht."
      },
      {
        "set": "Mission",
        "titel": "Früh merken, wenn etwas nicht stimmt",
        "beschreibung": "Rückzug, Fehlzeiten und Streit bleiben nicht unbemerkt. Erreicht, wenn ein Mensch das Gespräch sucht, bevor es zu spät ist."
      },
      {
        "set": "Datenquelle",
        "titel": "Texte & Lösungen von Lernenden",
        "beschreibung": "Was Schüler:innen schreiben, rechnen und zeichnen. (z. B. Aufsätze, Rechenwege, Heftseiten, Präsentationen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Lernstände & Noten",
        "beschreibung": "Ergebnisse im Lauf des Schuljahrs. (z. B. Tests, Vergleichsarbeiten, Förderpläne, Zeugnisse)."
      },
      {
        "set": "Datenquelle",
        "titel": "Lehrpläne & Schulbücher",
        "beschreibung": "Was gelernt werden soll und womit. (z. B. Bildungsplan, Lehrwerke, Arbeitsblätter, freie Lernmaterialien)."
      },
      {
        "set": "Datenquelle",
        "titel": "Stunden- & Raumpläne",
        "beschreibung": "Wer ist wann wo? (z. B. Stundenplan, Vertretungen, Raumbelegung, Aufsichten)."
      },
      {
        "set": "Datenquelle",
        "titel": "Spuren aus Lern-Apps",
        "beschreibung": "Zeigen, wie jemand beim Lernen vorgeht. (z. B. Bearbeitungszeit, Fehlversuche, übersprungene Aufgaben)."
      },
      {
        "set": "Datenquelle",
        "titel": "Vorgelesenes & Gesprochenes",
        "beschreibung": "Aufnahmen von Stimmen. (z. B. lautes Lesen, Aussprache in der Fremdsprache, Referate)."
      },
      {
        "set": "Datenquelle",
        "titel": "Nachrichten & Elternbriefe",
        "beschreibung": "Was zwischen Schule und Zuhause hin- und hergeht. (z. B. E-Mails, Entschuldigungen, Einladungen, Formulare)."
      },
      {
        "set": "Datenquelle",
        "titel": "Messwerte aus dem Fachunterricht",
        "beschreibung": "Selbst erhobene Daten. (z. B. Temperatur, Pflanzenwachstum, Schallpegel, Zeiten beim Sport)."
      },
      {
        "set": "Datenquelle",
        "titel": "Umfragen in der Schule",
        "beschreibung": "Was Lernende, Eltern und Kollegium denken. (z. B. Schulklima, Mensa, Wünsche für den Ganztag)."
      },
      {
        "set": "Reflexion",
        "titel": "Kinder brauchen mehr Schutz",
        "beschreibung": "Diskussion: Welche Daten von Minderjährigen brauchen wir wirklich? Wer willigt ein, und wann löschen wir sie?"
      },
      {
        "set": "Reflexion",
        "titel": "Selbst gedacht?",
        "beschreibung": "Diskussion: Was lernt man noch, wenn die KI die Aufgabe löst? Welche Mühe ist wichtig, und welche sparen wir uns?"
      },
      {
        "set": "Reflexion",
        "titel": "Faire Noten",
        "beschreibung": "Diskussion: Darf eine KI Noten vorschlagen? Wen benachteiligt sie, und wie können Schüler:innen widersprechen?"
      },
      {
        "set": "Reflexion",
        "titel": "Gleiche Chancen",
        "beschreibung": "Diskussion: Haben alle ein Gerät, Internet und Hilfe zu Hause? Wird der Abstand zwischen den Kindern kleiner oder größer?"
      },
      {
        "set": "Reflexion",
        "titel": "Wer entscheidet mit?",
        "beschreibung": "Diskussion: Haben Schüler:innen, Eltern und Kollegium mitgeredet? Was passiert, wenn eine Familie nicht mitmachen will?"
      },
      {
        "set": "Reflexion",
        "titel": "Gefühle bleiben privat",
        "beschreibung": "Diskussion: Soll eine KI Stimmung oder Aufmerksamkeit messen? In der EU ist Gefühlserkennung durch KI an Schulen bis auf wenige Ausnahmen verboten."
      },
      {
        "set": "Reflexion",
        "titel": "Stempel fürs Leben",
        "beschreibung": "Diskussion: Was bleibt gespeichert, wenn ein Kind ein schlechtes Jahr hat? Kann es neu anfangen?"
      },
      {
        "set": "Reflexion",
        "titel": "Falsch, aber überzeugend",
        "beschreibung": "Diskussion: Woran merken Kinder, dass eine Antwort nicht stimmt? Wer prüft Inhalte, bevor sie in den Unterricht kommen?"
      },
      {
        "set": "Reflexion",
        "titel": "Was nur Lehrkräfte können",
        "beschreibung": "Diskussion: Welche Teile des Unterrichts leben von der Beziehung? Was darf die KI auf keinen Fall übernehmen?"
      }
    ]
  },
  {
    "id": "erwachsenenbildung",
    "name": "Erwachsenenbildung",
    "karten": [
      {
        "set": "Szenario",
        "titel": "Volkshochschule",
        "beschreibung": "Vom Töpfern bis zur Steuererklärung. Es geht um ein breites Programm, volle und leere Kurse und Menschen jeden Alters."
      },
      {
        "set": "Szenario",
        "titel": "Sprach- & Integrationskurse",
        "beschreibung": "Deutsch lernen, um hier zu leben und zu arbeiten. Es geht um gemischte Gruppen, Prüfungen und Alltag, der dazwischenkommt."
      },
      {
        "set": "Szenario",
        "titel": "Lesen & Schreiben lernen",
        "beschreibung": "Grundbildung für Erwachsene. Es geht um kleine Schritte, Geduld und einen Ort, an dem sich niemand schämen muss."
      },
      {
        "set": "Szenario",
        "titel": "Lernen im Betrieb",
        "beschreibung": "Schulungen, Unterweisungen, neue Maschinen. Es geht um Wissen, das am Arbeitsplatz ankommt, und um Zeit dafür."
      },
      {
        "set": "Szenario",
        "titel": "Onlinekurs",
        "beschreibung": "Lernen am Küchentisch, wann es passt. Es geht um Motivation, Fragen ohne Gegenüber und Technik, die nicht im Weg steht."
      },
      {
        "set": "Szenario",
        "titel": "Politische Bildung",
        "beschreibung": "Demokratie, Geschichte, Medien. Es geht um Streit mit Respekt, verlässliche Quellen und eigene Urteile."
      },
      {
        "set": "Szenario",
        "titel": "Abschluss nachholen",
        "beschreibung": "Abendschule neben Arbeit und Familie. Es geht um Durchhalten, Lücken im Stoff und die Prüfung am Ende."
      },
      {
        "set": "Szenario",
        "titel": "Bildungsberatung",
        "beschreibung": "Welcher Kurs passt, und wer bezahlt ihn? Es geht um Orientierung im Angebot, Förderung und realistische Ziele."
      },
      {
        "set": "Szenario",
        "titel": "Lernen im Ruhestand",
        "beschreibung": "Endlich Zeit für Kunst, Sprachen oder Technik. Es geht um Neugier, Gesellschaft und Lernen ohne Prüfung."
      },
      {
        "set": "Persona",
        "titel": "Die Kursleiterin auf Honorar",
        "beschreibung": "Unterrichtet an drei Orten und bereitet unbezahlt vor. Braucht gutes Material und Verlässlichkeit."
      },
      {
        "set": "Persona",
        "titel": "Die Wiedereinsteigerin",
        "beschreibung": "War zehn Jahre für die Kinder zu Hause. Kann mehr, als sie sich zutraut, und sucht den richtigen Einstieg."
      },
      {
        "set": "Persona",
        "titel": "Der Teilnehmer nach der Frühschicht",
        "beschreibung": "Kommt müde in den Abendkurs. Braucht Pausen, klare Ziele und Übungen für die Busfahrt."
      },
      {
        "set": "Persona",
        "titel": "Der Mann, der kaum lesen kann",
        "beschreibung": "Hat jahrzehntelang Ausreden gefunden. Möchte seiner Enkelin vorlesen und hat Angst vor dem ersten Schritt."
      },
      {
        "set": "Persona",
        "titel": "Die Programmplanerin",
        "beschreibung": "Plant Kurse ein halbes Jahr im Voraus. Möchte wissen, was Menschen brauchen, bevor sie danach fragen."
      },
      {
        "set": "Persona",
        "titel": "Der Umschüler",
        "beschreibung": "Muss mit fünfzig den Beruf wechseln. Hat viel Erfahrung und wenig Übung im Lernen."
      },
      {
        "set": "Persona",
        "titel": "Die Ingenieurin aus dem Ausland",
        "beschreibung": "Arbeitet unter ihrem Können, bis ihr Abschluss anerkannt ist. Lernt neben der Arbeit Fachdeutsch."
      },
      {
        "set": "Persona",
        "titel": "Der Neugierige im Ruhestand",
        "beschreibung": "Besucht jedes Semester etwas anderes. Stellt Fragen, auf die niemand vorbereitet ist."
      },
      {
        "set": "Persona",
        "titel": "Die Personalentwicklerin",
        "beschreibung": "Soll einen ganzen Betrieb fit für KI machen. Sucht Angebote, die auch in der Werkstatt ankommen."
      },
      {
        "set": "Mission",
        "titel": "Den passenden Kurs finden",
        "beschreibung": "Menschen finden, was zu Ziel, Niveau und Zeit passt. Erreicht, wenn kaum noch jemand den Kurs wechseln muss."
      },
      {
        "set": "Mission",
        "titel": "Dranbleiben",
        "beschreibung": "Wer eine Stunde verpasst, findet wieder hinein. Erreicht, wenn mehr Menschen den Kurs beenden, den sie begonnen haben."
      },
      {
        "set": "Mission",
        "titel": "Können sichtbar machen",
        "beschreibung": "Erfahrung aus Beruf und Leben zählt, auch ohne Zeugnis. Erreicht, wenn niemand lernen muss, was er längst kann."
      },
      {
        "set": "Mission",
        "titel": "Kurse gut vorbereiten",
        "beschreibung": "Kursleitungen finden schnell Material, das zur Gruppe passt. Erreicht, wenn Vorbereitung weniger Abende kostet."
      },
      {
        "set": "Mission",
        "titel": "Mut zum Lernen machen",
        "beschreibung": "Wer schlechte Erinnerungen an die Schule hat, traut sich wieder. Erreicht, wenn Menschen kommen, die sich bisher nicht angemeldet haben."
      },
      {
        "set": "Mission",
        "titel": "Üben zwischen den Terminen",
        "beschreibung": "Kurze Übungen halten das Gelernte frisch. Erreicht, wenn die Gruppe beim nächsten Mal nicht von vorn beginnt."
      },
      {
        "set": "Mission",
        "titel": "Prüfungen bestehen",
        "beschreibung": "Lücken fallen früh auf, nicht erst in der Prüfung. Erreicht, wenn die Teilnehmenden wissen, was sie können und was noch fehlt."
      },
      {
        "set": "Mission",
        "titel": "Anbieten, was gebraucht wird",
        "beschreibung": "Das Programm folgt dem Bedarf vor Ort. Erreicht, wenn weniger Kurse ausfallen und neue Gruppen kommen."
      },
      {
        "set": "Mission",
        "titel": "KI selbstbewusst nutzen",
        "beschreibung": "Erwachsene probieren KI aus und wissen, was sie nicht kann. Erreicht, wenn sie Ergebnisse prüfen und auch mal verwerfen."
      },
      {
        "set": "Datenquelle",
        "titel": "Kursprogramm",
        "beschreibung": "Alle Angebote mit Inhalt, Ort und Preis. (z. B. Kursbeschreibungen, Termine, Räume, Kursleitungen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Anmeldungen & Teilnahme",
        "beschreibung": "Wer sich anmeldet, wer kommt, wer abbricht. (z. B. Teilnahmelisten, Wartelisten, Abmeldungen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Einstufungstests",
        "beschreibung": "Zeigen, wo jemand anfangen sollte. (z. B. Sprachtest, Rechentest, Selbsteinschätzung)."
      },
      {
        "set": "Datenquelle",
        "titel": "Kursmaterial",
        "beschreibung": "Womit gelernt wird. (z. B. Skripte, Folien, Videos, Übungsblätter, freie Lernmaterialien)."
      },
      {
        "set": "Datenquelle",
        "titel": "Rückmeldungen",
        "beschreibung": "Was Teilnehmende über den Kurs sagen. (z. B. Feedbackbögen, Bewertungen, Gespräche in der Pause)."
      },
      {
        "set": "Datenquelle",
        "titel": "Lebensläufe & Zeugnisse",
        "beschreibung": "Nachweise über Ausbildung und Erfahrung. (z. B. Abschlüsse aus dem Ausland, Arbeitszeugnisse, Zertifikate)."
      },
      {
        "set": "Datenquelle",
        "titel": "Beiträge auf der Lernplattform",
        "beschreibung": "Was online geschrieben und geklickt wird. (z. B. Forum, Quizergebnisse, eingereichte Aufgaben)."
      },
      {
        "set": "Datenquelle",
        "titel": "Sprachaufnahmen",
        "beschreibung": "Gesprochenes von Lernenden. (z. B. Ausspracheübungen, Rollenspiele, mündliche Prüfungen)."
      },
      {
        "set": "Datenquelle",
        "titel": "Zahlen zum Arbeitsmarkt",
        "beschreibung": "Zeigen, welche Fähigkeiten gefragt sind. (z. B. Stellenanzeigen, Berufsprognosen, regionale Statistik)."
      },
      {
        "set": "Reflexion",
        "titel": "Lernen bleibt freiwillig",
        "beschreibung": "Diskussion: Schubst die KI Menschen in eine Richtung? Können sie Empfehlungen ablehnen und eigene Umwege gehen?"
      },
      {
        "set": "Reflexion",
        "titel": "Erfahrung zählt",
        "beschreibung": "Diskussion: Erkennt die KI Lebenserfahrung, oder zählt nur, was in Zeugnissen steht? Wer fällt durch das Raster?"
      },
      {
        "set": "Reflexion",
        "titel": "Folgen für Kursleitungen",
        "beschreibung": "Diskussion: Nutzt die KI Material der Kursleitungen, und wer zahlt dafür? Sinken Honorare, oder wird die Arbeit besser?"
      },
      {
        "set": "Reflexion",
        "titel": "Wem gehört das Material?",
        "beschreibung": "Diskussion: Womit wurde die KI trainiert? Dürfen wir ihre Texte und Bilder im Kurs verwenden und weitergeben?"
      },
      {
        "set": "Reflexion",
        "titel": "Akzent & Dialekt",
        "beschreibung": "Diskussion: Versteht die Spracherkennung alle gleich gut? Wer bekommt schlechtere Ergebnisse, obwohl die Aussprache stimmt?"
      },
      {
        "set": "Reflexion",
        "titel": "Auf Augenhöhe",
        "beschreibung": "Diskussion: Spricht die KI mit Erwachsenen wie mit Kindern? Darf man Fehler machen, ohne bewertet zu werden?"
      },
      {
        "set": "Reflexion",
        "titel": "Wer bleibt draußen?",
        "beschreibung": "Diskussion: Wer hat kein Gerät, kein Internet oder keine Übung damit? Was bieten wir diesen Menschen an?"
      },
      {
        "set": "Reflexion",
        "titel": "Lernprofil in fremden Händen",
        "beschreibung": "Diskussion: Dürfen Arbeitgeber oder Jobcenter sehen, wie jemand lernt? Was könnten sie daraus schließen?"
      },
      {
        "set": "Reflexion",
        "titel": "Gemeinsam lernen",
        "beschreibung": "Diskussion: Was entsteht nur in der Gruppe? Geht es verloren, wenn alle mit ihrer eigenen KI lernen?"
      }
    ]
  }
];
