# Lernlog

Lern-App fürs Studium: Module, Lernzeiten mit Stoppuhr, Verständnis und Entspanntheit (1–5), Statistik.
Die App enthält keine Daten. Alle Einträge liegen nur auf dem Gerät, auf dem sie installiert ist.

## Online stellen (GitHub Pages)
1. Neues Repository anlegen, z. B. `lernlog`, **Public**.
2. Den Inhalt dieses Ordners hochladen: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md`, Ordner `icons`.
3. **Settings → Pages**: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**.
4. Nach 1–2 Minuten steht dort die Adresse, z. B. `https://DEINNAME.github.io/lernlog/`.

## Auf dem iPhone installieren
Adresse in Safari öffnen → Teilen → **Zum Home-Bildschirm**.

## Alte Liste übernehmen
CSV-Datei aufs iPhone bringen (AirDrop, iCloud Drive, Mail → In Dateien sichern).
Die **installierte** App öffnen → Einstellungen → Daten → Bestehende Liste importieren → Datei auswählen → Importieren.

## Sichern
Einstellungen → Datensicherung → **Sicherung erstellen** → In Dateien sichern (am besten iCloud Drive, Ordner „Lernlog-Sicherungen“).
Ist eine Sicherung fällig (Standard: alle 4 Wochen, einstellbar), erscheint auf „Lernen“ oben ein Hinweis.
Wiederherstellen über **Aus Sicherung wiederherstellen**.

## Updates
Neue `index.html` hochladen und in `sw.js` die `VERSION` hochzählen (aktuell `lernlog-v6`). Die Daten auf dem iPhone bleiben erhalten.
