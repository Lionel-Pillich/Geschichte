# Geschichte Abitur – Vokabelkarten

Eine kleine Flashcard-Web-App mit den 36 Leitfragen des mündlichen Abiturs (Geschichte), jeweils mit **kurzer** und **präziser** Antwort. Enthält Themenauswahl, Mischfunktion und eine "Falsche wiederholen"-Funktion.

## Lokal testen

Einfach `index.html` im Browser öffnen (Doppelklick genügt, da keine Server-Abhängigkeiten nötig sind).

## Als GitHub Page veröffentlichen

1. Neues GitHub-Repository erstellen (z. B. `geschichte-karten`).
2. Diesen Ordner (`index.html`, `style.css`, `app.js`, `cards.js`, `README.md`) in das Repository pushen:

   ```bash
   git init
   git add index.html style.css app.js cards.js README.md
   git commit -m "Add Geschichte-Vokabelkarten"
   git branch -M main
   git remote add origin https://github.com/<dein-nutzername>/<repo-name>.git
   git push -u origin main
   ```

3. Auf GitHub: **Settings → Pages → Source** auf `main` / `/ (root)` stellen und speichern.
4. Nach kurzer Zeit ist die Seite unter `https://<dein-nutzername>.github.io/<repo-name>/` erreichbar.

## Dateien

- `index.html` – Struktur der App (Themenauswahl, Karteikarten-Ansicht, Zusammenfassung)
- `style.css` – Design und Flip-Animation der Karten
- `app.js` – Logik: Mischen, Umblättern, Bewerten, "Falsche wiederholen"
- `cards.js` – Die eigentlichen Fragen/Antworten-Daten (aus der PDF extrahiert)

## Inhalte aktualisieren

Neue oder geänderte Karten einfach in `cards.js` im `FLASHCARDS`-Array ergänzen (Objekt mit `id`, `chapter`, `question`, `short`, `precise`).
