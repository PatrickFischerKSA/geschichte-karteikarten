# Geschichte verstehen

76 deutschsprachige Karteikarten für die Geschichtsprüfung (2). Ausgerichtet auf die **19 fachlichen Lernziele** der zwei vorgegebenen Lernzielblätter; dazu drei Karten zur übergreifenden Quellenmethode. Kein Account, keine Installation und keine externen Schriften, Bibliotheken oder Tracker.

## Sofort lernen

`index.html` im Browser öffnen. Die Seite funktioniert auch direkt als lokale Datei ohne Server und ohne Internetverbindung. Für die gehostete Version ist eine Internetverbindung nötig; es gibt keinen Offline-Cache.

- Nach Thema, Lernziel und Lernstand filtern oder nach Begriffen suchen.
- Erst selbst antworten, dann die Musterantwort aufdecken.
- **Noch einmal**, **Fast gewusst** oder **Sicher gewusst** wählen. Die Ansicht wechselt danach zur nächsten Karte; am Ende beginnt sie wieder vorne.
- **Weiter üben** zeigt die beiden ersten Bewertungen. **Sicher** ist eine Selbsteinschätzung und kein Prüfungsnachweis.
- In **Alle Karten** lassen sich die Antworten einzeln öffnen. **Karten drucken** druckt die aktuelle Auswahl mit allen Antworten.
- **Lernziele** zeigt die Abdeckung und den Lernstand je Ziel. Die Übersicht berücksichtigt die aktiven Filter.

Tastatur: Leertaste deckt auf (auf fokussierten Buttons gilt deren normale Funktion), 1 / 2 / 3 bewerten eine offene Antwort, Links / Rechts wechseln die Karte. Auf Touch-Geräten stehen alle Funktionen als Bedienelemente bereit.

Der Lernstand liegt ausschliesslich im `localStorage` dieses Browsers. Kein automatischer Wiederholungsplan, kein Cloud-Sync. Lokale Datei und GitHub Pages können unterschiedliche Speicherstände haben. Ist Speichern gesperrt, arbeitet die Seite für die laufende Sitzung weiter und zeigt einen Hinweis.

## Themen und Umfang

| Thema | Lernziele | Karten |
|---|---|---:|
| Welt um 1500 | W1–W2 | 7 |
| Europäische Entdeckungsfahrten | E1–E4 | 13 |
| Buchdruck | B1–B3 | 8 |
| Spanische Expansion nach Amerika | A1–A6 | 24 |
| Hexenverfolgung | H1–H4 | 21 |
| Quellenmethode | Q1, übergreifende Prüfungspraxis | 3 |
| **Gesamt** | **19 fachliche Ziele + Quellenmethode** | **76** |

Die Lernziele sind sinngemäss übertragen und in `data/karten.json` vollständig zugeordnet. Beispiele und Jahreszahlen werden dort verwendet, wo sie eines dieser Ziele unterstützen. Zusätzliche Themen aus dem Dossier, etwa Anna Göldi, das Ende der Verfolgung oder der spezielle Vergleich Luther/Trithemius, sind keine eigenen Lernblöcke.

## Auf GitHub bereitstellen

1. Den Inhalt dieses Ordners in die oberste Ebene eines neuen GitHub-Repositories laden. Auch den versteckten Ordner `.github` übernehmen. Bei Bedarf den entpackten Ordner mit Git übertragen, damit versteckte Dateien mitkommen.
2. Als Standardbranch `main` verwenden. Bei einem anderen Namen `branches: [main]` in `.github/workflows/pages.yml` anpassen.
3. Im Repository unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** auswählen.
4. Den Workflow **Lernkarten auf GitHub Pages** über **Actions → Run workflow** starten oder einen Commit auf `main` pushen.
5. Nach erfolgreicher Bereitstellung steht die URL in der Workflow-Ausgabe beziehungsweise unter **Settings → Pages**.

Es ist kein Node-Build und kein API-Schlüssel erforderlich. Der Workflow regeneriert die Exporte und prüft die Lernzielabdeckung vor der Veröffentlichung.

Repository: [PatrickFischerKSA/geschichte-karteikarten](https://github.com/PatrickFischerKSA/geschichte-karteikarten).

Lernansicht: [Geschichte verstehen](https://patrickfischerksa.github.io/geschichte-karteikarten/).

## In Anki importieren

Datei: `data/anki.tsv` (UTF-8, Tabulator-getrennt).

1. In Anki einen Stapel auswählen oder anlegen und **Datei importieren** öffnen.
2. `anki.tsv` auswählen. Den einfachen Notiztyp mit Vorderseite und Rückseite verwenden; falls `Basic` in deiner Anki-Sprache nicht vorhanden ist, beispielsweise **Einfach** auswählen.
3. Feld 1 der Vorderseite, Feld 2 der Rückseite und Feld 3 den Tags zuordnen; Trennzeichen **Tabulator**, HTML zulassen. Die Datei enthält passende Importhinweise, die je nach Version auch automatisch erkannt werden.
4. Vor dem Import die Vorschau kontrollieren: **76 Notizen**, jeweils eine Frage und eine Antwort.

Die Datei enthält Quellenhinweise und Tags pro Thema und Lernziel. Karten-IDs sind auf der Vorderseite enthalten. Browser-Lernstände werden nicht nach Anki übertragen. Die Datei wurde strukturell geprüft; ein Import in eine laufende Anki-Installation wurde nicht durchgeführt.

## Inhalte bearbeiten

`data/karten.json` ist die zentrale Inhaltsdatei. Jede Karte hat ID, Thema, Lernziel, Frage, Antwortabsätze, Quellenverweis, Aufgabenart und optional einen Quellenhinweis.

Nach einer Änderung mit Python 3 im Projektordner ausführen:

```sh
python3 scripts/export.py
python3 scripts/check.py
```

`export.py` erstellt `karten.js` für die Lernansicht und `data/anki.tsv` neu. Keine zusätzlichen Python-Pakete nötig. `check.py` prüft eindeutige IDs, vollständige Zielabdeckung, Quellenverweise und übereinstimmende Exportdaten. Bei einer bewusst geänderten Kartenanzahl die Prüfvorgaben und die Mengenangaben in der Oberfläche aktualisieren.

Für eine lokale HTTP-Vorschau optional:

```sh
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Quellen und Grenzen

Siehe [QUELLEN.md](QUELLEN.md). Die Ressource verarbeitet die bereitgestellten Unterlagen und ersetzt weder Originalquellen noch Unterricht. Aussagen aus historischen Quellen sind als Behauptungen oder Perspektiven gekennzeichnet. Es wurden keine Originalabbildungen, Quellenseiten oder das Dossier in das Repository kopiert.

