# CMS Personalservice – GitHub Pages und eigene Domain

Vorbereitet am 30.11.2026 für https://andreasteichert.github.io/cms/.

## Jetzt auf GitHub veröffentlichen

1. Dieses Paket entpacken.
2. Den Inhalt des Paketordners in das Repository andreasteichert/cms übernehmen. Die Ordner **docs**, **dist** und **scripts** vollständig einschließlich ihrer Unterordner hochladen. Nicht die einzelnen Dateien aus verschiedenen Ordnern zusammen in das Hauptverzeichnis ziehen.
3. Bei Upload im Browser unter „Add file → Upload files“ die vollständigen Ordner hineinziehen. Prüfen, dass danach `docs/assets/team-werkstatt.png` und `docs/jobs/lager-logistik.html` vorhanden sind. Alternativ mit GitHub Desktop den vollständigen Paketinhalt ins lokale Repository kopieren, committen und pushen.
4. Im Repository unter **Settings → Pages** einstellen:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/docs**
   - Save
5. Den Abschluss der Pages-Veröffentlichung unter Actions abwarten und https://andreasteichert.github.io/cms/ neu laden (ggf. Strg+F5).

Der fertig erzeugte Ordner `docs/` ist bereits enthalten. Zum ersten Upload muss nichts installiert oder gebaut werden. Die bisherigen flach hochgeladenen Dateien im Hauptverzeichnis können zunächst bleiben: Sobald Pages aus /docs veröffentlicht, werden sie nicht mehr ausgeliefert. Kein zusätzlicher eigener Actions-Workflow ist nötig.

Quelle für die Pages-Einstellung: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Struktur

- `docs/`: fertige GitHub-Pages-Website mit /cms/-Pfaden; **diesen Ordner veröffentlicht GitHub**.
- `dist/`: bearbeitbarer ursprünglicher Webstand und Daten. Nicht direkt für GitHub Pages veröffentlichen.
- `scripts/`: Seitengenerator, Export, Vorschau und Tests.
- `site.config.json`: Veröffentlichungsadresse und Basispfad.
- `Stellenpflege.txt`: ergänzende redaktionelle Anleitung.

Bilder liegen in `docs/assets/`, Stellenanzeigen in `docs/jobs/`. Diese Struktur unbedingt erhalten.

## Inhalte ändern und neu bauen

Node.js ab 20, keine externen npm-Abhängigkeiten:

```sh
node scripts/build-site.cjs
node scripts/check-jobs.cjs
node scripts/check-site.mjs
node scripts/check-pages.cjs
node scripts/preview-pages.cjs
```

Vorschau: http://127.0.0.1:4174/cms/ (Strg+C beendet den Server).
Mit npm sind auch `npm run build`, `npm test` und `npm run preview:pages` möglich.

Textänderungen an der Startseite in `dist/index.html` durchführen. Stellen in `dist/jobs-data.json` bearbeiten oder über die Stellenpflege exportieren. Formularvorlage: `scripts/initiative-body.html`; Vorlagen für die Stellenanzeigen: `scripts/build-jobs.cjs`. Danach neu bauen und auch den aktualisierten Ordner docs/ hochladen. Änderungen direkt in docs/ werden beim nächsten Build überschrieben.

`seed-jobs.cjs` ist nur zum Zurücksetzen der Musterdaten gedacht; nicht im normalen Ablauf ausführen. Die Job-Regressionstests setzen die fünf enthaltenen Musterstellen voraus und müssen bei einem völlig anderen Datensatz angepasst werden.

## Später auf eigener Domain

In `site.config.json` ändern:

```json
{
  "basePath": "/",
  "siteUrl": "https://www.cms-personalservice.de"
}
```

Anschließend `node scripts/build-site.cjs` und `node scripts/check-pages.cjs` ausführen.

- Bei einem anderen Webhoster den **Inhalt von docs/** in dessen Web-Stammverzeichnis übertragen.
- Bei GitHub Pages als Hoster weiterhin /docs verwenden, zusätzlich die eigene Domain in Pages konfigurieren und die DNS-Einträge passend setzen. Falls GitHub eine CNAME-Datei anlegt, diese bei späteren Uploads erhalten.

Die Bild- und Seitenpfade werden beim Build automatisch angepasst. Es müssen nicht alle Seiten von Hand geändert werden. Layout und responsive Darstellung bleiben gleich.

## Weiterhin Entwurf

Musterstellen, lokale Dateiauswahl und Bewerbungsvorschau sind enthalten. Es gibt keinen automatischen Mailversand, keinen Upload-Endpunkt, keine Datenbank und kein geschütztes Backend. Der Mail-Link verlangt manuelles Anhängen der Dateien im E-Mail-Programm. WhatsApp ist ein Dummy, die Slideshow bleibt deaktiviert, die Umkreissuche ist integriert. Der KI-First-Abschnitt beschreibt den Ansatz; ein Matching-Dienst ist nicht implementiert.

Das Logo stammt vom Auftraggeber; die Fotomotive sind KI-generierte Illustrationen. Keine pauschale Open-Source-Lizenz für Marken oder Bilder. Impressum, Datenschutz und Über-CMS verweisen auf die bestehende Website. Keine Zugangsdaten oder Git-Historie enthalten. GitHub Pages veröffentlicht diesen Entwurf öffentlich.

## Prüfung dieses Pakets

30.11.2026: Build und bestehende Tests bestanden. 279 URL-Verweise zusätzlich unter /cms/ und separat unter / geprüft; danach wieder die GitHub-Konfiguration gebaut. Browserprüfung der Startseitenbilder, Navigation, Stellenanzeige mit Logo/Branchenbild sowie JSON-Laden und Bildvorschau in der Stellenpflege bestanden. Vorherige responsive Prüfungen siehe TESTBERICHT.md. Keine Änderung am entfernten GitHub-Repository vorgenommen.

## Umkreissuche ab 13.12.2026

Auf jobs.html einen Ort oder eine deutsche PLZ eingeben und bei mehreren Treffern einen Vorschlag wählen. Es stehen 5, 10, 25, 50 und 100 km zur Wahl. Die Luftlinie ist ein Näherungswert. Deutschlandweite Remote-Angebote sind standardmäßig eingeschlossen und lassen sich abwählen. Der zusätzliche Standortfilter grenzt die Ergebnisse auf einen konkreten Arbeitsort ein.

In der Stellenpflege für örtliche und hybride Angebote Breiten- und Längengrad zusammen hinterlegen. Bei Änderung des Orts werden die Koordinaten geleert. Ohne Koordinaten erscheint die Stelle nur bei deaktivierter Umkreissuche. Nach dem Export die JSON-Datei übernehmen und neu bauen.

Die Berechnung läuft im Browser. Ortsdaten aus [GeoNames](https://download.geonames.org/export/zip/DE.zip) unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), auf PLZ, Ort, Bundesland und Koordinaten reduziert und für die Anzeige auf Deutsch angepasst. Der Filterzustand steht in der URL. Tests mit node scripts/check-radius.mjs ausführen.
