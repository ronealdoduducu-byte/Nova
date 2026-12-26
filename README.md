# NOVA 1.0 – private iPhone-Web-App

## Was bereits funktioniert
- Futuristische Chat-Oberfläche mit leuchtender KI-Kugel
- Chat-Eingabe und Nachrichtenverlauf während der Sitzung
- Persönliche Regeln bearbeiten und lokal im Browser speichern
- Ohne PIN
- Als PWA zum Home-Bildschirm hinzufügbar
- Demo-Modus ohne API-Schlüssel
- Optionaler echter KI-Chat über einen serverseitig gespeicherten API-Schlüssel

## Wichtig
Die App ist privat gedacht, aber „ohne PIN“ bedeutet, dass jede Person mit Zugriff auf dein entsperrtes iPhone und den Browser die App öffnen kann. Die persönlichen Regeln liegen in `localStorage` dieses Browsers. Für sensible Inhalte bitte keine privaten Geheimnisse eintragen.

Der echte KI-Modus sendet deine Chatnachrichten und persönlichen Regeln an den konfigurierten KI-Anbieter. Lies dessen Datenschutzbedingungen. Der API-Schlüssel bleibt auf dem Server und wird nicht an den Browser ausgeliefert.

## Starten / Bereitstellen
1. ZIP entpacken und das Projekt in einen Node.js-fähigen Hosting-Dienst importieren (z. B. ein Replit-Projekt).
2. Startbefehl: `npm start`
3. In den geheimen Umgebungsvariablen des Hostings `OPENAI_API_KEY` setzen.
4. Optional `OPENAI_MODEL` setzen; Standard ist `gpt-4.1-mini`.
5. App über die bereitgestellte HTTPS-Adresse öffnen.

Ohne `OPENAI_API_KEY` funktioniert die Oberfläche im Demo-Modus. Echte KI-Antworten sind dann noch nicht verfügbar.

## Auf dem iPhone installieren
1. Die veröffentlichte HTTPS-Adresse in Safari öffnen.
2. Teilen → „Zum Home-Bildschirm“.
3. „Als Web-App öffnen“ aktivieren, falls angezeigt.
4. „Hinzufügen“ antippen.

## Dateien
- `server.js`: statischer Webserver und sicherer API-Proxy
- `public/index.html`: App-Oberfläche und Chatlogik
- `public/manifest.webmanifest`: PWA-Metadaten
- `public/sw.js`: einfacher Offline-App-Shell-Cache
- `public/nova.svg`: App-Symbol

## Noch nicht enthalten
Sprachsteuerung, Bildgenerierung, Websuche, dauerhafte serverseitige Chat-Synchronisierung und native App-Store-Veröffentlichung sind Erweiterungen für spätere Versionen.
