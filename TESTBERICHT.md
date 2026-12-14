# Prüfbericht – 29.11.2026

Geprüft wurde der lokale Entwurfsstand, der diesem Repository-Paket beiliegt. Die ergänzenden Korrekturen wurden nicht erneut auf der bisherigen Entwurfsdomain veröffentlicht.

## Automatische Prüfungen – bestanden

- Erzeugung von fünf Detailseiten, Stellenübersicht und Initiativbewerbung.
- Neun HTML-Seiten: jeweils eine H1, eindeutige IDs, Bild-Alternativattribute.
- 174 interne Datei- und Ankerverweise einschließlich Styles und Modulimport.
- JavaScript-Syntax aller ausgelieferten JS-/MJS-Dateien.
- Musteranzeigen mit noindex und ohne JobPosting-Markup.
- Separater Testdatensatz: gültige echte Stellen mit Gehalts-Strukturdaten; Remote-Stelle mit TELECOMMUTE/Deutschland; abgelaufene und archivierte Anzeigen ohne JobPosting und ohne Eintrag in der Übersicht.
- Drei Branchenbilder vorhanden.
- Acht Dateianhang-Fälle: unterstützte Formate, nicht unterstütztes Format, leere Datei, exakt 10 MB, mehr als 10 MB, Duplikat, vierte Datei, Überschreitung der Gesamtgröße.

Ausführbar mit `npm test`. Ein bestandener Testlauf ist keine Garantie für beliebige künftig importierte Inhalte.

## Browserprüfung

- Stellenübersicht: fünf Musterstellen sichtbar.
- Standort Obernburg: zwei Treffer; kombiniert mit Teilzeit: ein Treffer; Zurücksetzen: wieder fünf Treffer.
- Öffnen der Lagerlogistik-Anzeige und Bildausschnitt auf Desktop geprüft.
- Bewerbungsformular mit ausschließlich erfundenen Testdaten ausgefüllt: Vorschau zeigt Name, Kontakt und Berufswunsch, ausdrücklich noch nicht versendet.
- Generierter Mail-Link enthält Empfänger info@cms-personalservice.de und korrekt kodierten Bewerbungstext. Er wurde nicht versendet.
- Mobile Ansicht mit 390 × 844 Pixeln: Stellenheader, Branchenfoto und Bewerbungsbereich visuell kontrolliert.
- In den vorangegangenen Arbeitsprüfungen desselben Entwurfs außerdem geprüft: Nulltreffer, Remote-Filter, mobiles Menü, Dateiauswahl/Entfernen sowie Branchenbildwahl im Stelleneditor.

## Korrekturen für dieses Paket

- Die Stellenpflege warnt beim Verlassen auch dann vor Datenverlust, wenn Änderungen bereits übernommen, aber noch nicht exportiert wurden.
- Abgelehnte Dateianhänge blockieren nicht mehr dauerhaft die Bewerbungsvorschau. Nur akzeptierte Dateien erscheinen in der Vorschau.
- Der Generator prüft nun auch den oberen Gehaltswert auf eine endliche Zahl.
- Die Ziel-Domain der Stellen-URLs ist über SITE_URL konfigurierbar.
- Start-, Build- und Testbefehle sowie portable Dokumentation ergänzt.

## Grenzen und offene Funktionen

Kein echter Mail-/Upload-Endpunkt, keine Datenbank, kein automatisches Speichern, kein produktives WhatsApp-Ziel, keine Umkreissuche. Zustellung, Malware-Scanning und Backend-Sicherheit konnten deshalb nicht getestet werden. Die Slideshow bleibt deaktiviert. Kein vollständiges Audit mit Screenreader, keine Browsermatrix auf echten iOS-/Android-Geräten und kein Lasttest.

Die externen Seiten [Über CMS](https://www.cms-personalservice.de/Ueber-CMS/), [Impressum](https://www.cms-personalservice.de/Impressum/) und [Datenschutz](https://www.cms-personalservice.de/Datenschutzerklaerung/) waren über die Web-Abfrage als Seiteninhalte verfügbar. Das war keine rechtliche Inhaltsprüfung und kein garantiert aktueller HTTP-Erreichbarkeitstest; die direkte Netzabfrage aus der lokalen Testumgebung war beschränkt.

Die derzeitigen Musterstellen laufen am 28.02.2027 ab. Danach werden sie beim nächsten Build nicht mehr in der Liste gezeigt. Mustergehälter, Anforderungen und Benefits sind keine bestätigten Angebote.

## Paketprüfung

Build und beide Tests wurden zusätzlich direkt im Desktop-Paket unter Node.js v24.22.3 erfolgreich ausgeführt. npm war in dieser Umgebung nicht im PATH; geprüft wurden die identischen Node-Befehle aus package.json. Das Paket enthält 44 Dateien ohne Git-Historie, kontogebundene Hosting-Metadaten oder Treffer auf gängige Secret-Signaturen. Dies ersetzt keinen spezialisierten Security-Audit.

GitHub-Pages-Ergänzung vom 30.11.2026
===================================
279 lokale Referenzen einschließlich Editor-Daten und Bildkonfiguration erfolgreich unter /cms/ sowie unter / geprüft. Canonical-URLs jeweils passend. Browserprüfung: Startseitenbilder laden, Job-Link bleibt unter /cms/, Detailseite samt Logo/Branchenbild lädt, Stellenpflege lädt JSON und Bildvorschau. Der ausgelieferte docs-Ordner ist final wieder für /cms/ gebaut.
Neue Veröffentlichung: Repository Settings > Pages > Deploy from a branch > main > /docs. Die bisherigen Hinweise in diesem älteren Prüfbericht zur direkten Veröffentlichung von dist gelten für dieses GitHub-Paket nicht; maßgeblich ist README.md.
Update 13.12.2026 – Umkreissuche integriert. Alle vier Prüfskripte bestanden. Ab 63785 ohne Remote ergeben die Musterstellen zwei Treffer bei 10 km und vier bei 25 km. Mit Remote ergeben sich drei bzw. fünf Treffer. Bei 10 km und Teilzeit bleibt eine Stelle.
