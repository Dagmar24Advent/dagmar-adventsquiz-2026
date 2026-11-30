# Dagmar – Adventsquiz 2026

Vollständiges Adventsquiz für den Zeitraum **1. bis 24. Dezember 2026**. Die Anwendung benötigt Node.js ab Version 18 und keine zusätzlichen npm-Pakete.

## Inhalt

- 24 Tagesfragen aus der von dir übermittelten Datei vom 20.11.2026.
- Sechs Kategorien mit je vier aufeinanderfolgenden Tagen; jede Kategorie hat eine eigene Hintergrundfarbe.
- 7 Fragen mit einer richtigen Antwort und 17 Fragen mit mehreren richtigen Antworten. Die richtigen Antworten wurden anhand der hellgrünen Schriftfarbe (`#A6D396`) in der Vorlage übernommen.
- Lösungstexte sind überall zunächst Blindtext.
- Nach Klick auf **„Lösung anzeigen“** wird der Lösungstext eingeblendet und die richtigen Antwortfelder werden hellgrün markiert. Es erscheint keine persönliche Richtig-/Falsch-Bewertung.
- Lokaler Vorschau-Modus: alle 24 Tage lassen sich vorab durchklicken. Vorschauantworten werden nicht gespeichert.
- Antworten des echten Quiz werden in `private-data/answers.json` gespeichert. Der Ordner wird nicht öffentlich ausgeliefert; die Statistik unter `/admin` ist passwortgeschützt.
- Hintergrundbild ist bereits eingebunden. Für ein eigenes Bild muss nur `public/hintergrund.jpg` ausgetauscht werden.

## Start auf dem Mac

1. Node.js ab Version 18 installieren: https://nodejs.org/
2. Im Finder den Ordner `Dagmar` öffnen.
3. Im Terminal in diesen Ordner wechseln. Tipp: `cd ` (mit Leerzeichen) eingeben, den Ordner `Dagmar` auf das Terminal ziehen und Enter drücken.
4. Falls noch keine `.env` vorhanden ist, die Datei `.env.example` kopieren und die Kopie `.env` nennen.
5. In `.env` ein eigenes Admin-Passwort und einen geheimen Sitzungsschlüssel eintragen.
6. Den Sitzungsschlüssel im Terminal erzeugen mit:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
   ```

7. Server starten:

   ```bash
   node server.js
   ```

8. Quiz öffnen: http://localhost:3000
9. Statistik öffnen: http://localhost:3000/admin

Das Terminalfenster muss geöffnet bleiben, solange das Quiz laufen soll. Zum Stoppen `Ctrl + C` drücken.

## Vorschau-Modus

Bei `NODE_ENV=development` ist oberhalb des Quiz die Vorschau-Steuerung sichtbar. **„Vorschau starten“** öffnet Tag 1. Mit Auswahlfeld sowie Zurück/Weiter lassen sich alle 24 Tage testen. **„Vorschau beenden“** kehrt zur echten tagesabhängigen Ansicht zurück.

Vorschauantworten werden weder in die Statistik geschrieben noch verändern sie das Freischaltdatum. Bei `NODE_ENV=production` ist der Vorschau-Modus deaktiviert.

## Eigenes Hintergrundbild verwenden

1. Ein Foto als JPEG/JPG speichern.
2. Die Datei exakt `hintergrund.jpg` nennen.
3. Sie in `Dagmar/public/` ablegen und die vorhandene `hintergrund.jpg` ersetzen.
4. Die Webseite mit `Cmd + Shift + R` neu laden.

Es ist keine Änderung in `server.js` oder `styles.css` erforderlich. Die Bilddatei muss den Namen und die Endung `hintergrund.jpg` behalten.

## Titel und sichtbare Texte ändern

Datei: `public/index.html`

- Browser-Tab-Titel: Text zwischen `<title>` und `</title>`.
- Große sichtbare Überschrift: Text zwischen `<h1>` und `</h1>`.
- Kleiner Datums-/Hinweistext: Absatz mit `class="eyebrow"` im Kopfbereich.
- Untertitel: Absatz mit `class="intro"`.

Die HTML-Elemente mit den IDs `category-label`, `day-title` und `quiz-content` bitte nicht entfernen; das Quiz füllt diese automatisch.

## Farben und Gestaltung ändern

Datei: `public/styles.css`

Ganz oben stehen die gut auffindbaren Variablen:

- `--category-1-bg` bis `--category-6-bg`: die sechs Tages-/Kategorie-Farben.
- `--photo-wash`: Stärke der hellen Farbschicht über dem Hintergrundfoto. Ein kleinerer Transparenzwert zeigt mehr vom Foto.
- `--card-bg`, `--text`, `--muted`, `--accent`, `--radius`, `--font`: Kartenfarbe, Text, dezente Schriftfarbe, Akzentfarbe, Rundung und Schriftart.

Im Abschnitt **RICHTIGE ANTWORTEN** lässt sich die Markierungsfarbe nach Klick auf den Lösungsbutton ändern.

## Fragen, Antwortmöglichkeiten und Lösungen ändern

Datei: `quiz-data.js`

Jede Frage hat diese Felder:

- `text`: Fragetext
- `type`: `single` für genau eine Auswahl oder `multiple` für Mehrfachauswahl
- `options`: sichtbare Antwortmöglichkeiten
- `correctOptions`: intern gespeicherte richtige Antworttexte
- `solution`: Lösungstext (aktuell Blindtext)
- `date` und `categoryId`: Datum und Kategorie

Die Frage-/Antworttexte und richtigen Antworten entsprechen den grünen Markierungen in deiner Datei vom 20.11.2026. Kategorie 1 umfasst den 1.–4.12., Kategorie 2 den 5.–8.12., Kategorie 3 den 9.–12.12., Kategorie 4 den 13.–16.12., Kategorie 5 den 17.–20.12. und Kategorie 6 den 21.–24.12.

## Statistik und Datenschutz

- Echte Antworten werden im privaten Ordner `private-data/answers.json` gespeichert.
- `private-data` wird nicht vom Webserver ausgeliefert.
- Die Statistikseite `/admin` und die Statistik-API erfordern dein Admin-Passwort.
- Es wird eine zufällige Browserkennung zur Zusammenfassung der Antworten verwendet; keine Namen oder E-Mail-Adressen werden abgefragt.
- Pro Browserkennung und Frage wird eine spätere Antwort als Aktualisierung gespeichert.
- Vorschauantworten werden nicht gespeichert.

**Wichtig bei Gerätewechsel oder Updates:** `.env` enthält dein Admin-Passwort und deinen Sitzungsschlüssel. `private-data/answers.json` enthält die Antworten. Diese beiden Dinge sind persönliche Daten und werden deshalb nicht in diesem ZIP mitgeliefert. Sichere und übertrage sie separat. Bei einem Wechsel auf einen anderen Rechner musst du `.env` und `private-data/answers.json` aus deinem bisherigen Projekt in den neuen Ordner kopieren.

## Dateien, die du nicht versehentlich löschen solltest

- `.env` – dein Admin-Passwort und geheimer Sitzungsschlüssel
- `private-data/answers.json` – gespeicherte Antworten/Statistik
- `quiz-data.js` – Fragen und richtige Antworten
- `public/hintergrund.jpg` – dein Hintergrundfoto
