---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Biologie, Klasse 5-6 (Welle 1 des Epics lernapps/apps#417). Orientierung: KMK-Bildungsstandards Biologie 2024 und die
Lernlandkarte (https://lernapps.net/apps/map/biologie/); kein Landeslehrplan. Kapitel für 7-8 und 9-10 kommen als
Inkrement (`increment/7-8`, `increment/9-10`). Deutsch, einfache Sprache, "du".

## Competencies

Strang `biologie/zellen`. Kapitel `pflanzen-bauen-auf-alle-bauen-ab`:
- `fotosynthese` (Seite `fotosynthese`): Ich kann die Fotosynthese als Wortgleichung angeben und erklären, warum Pflanzen, Tiere und Menschen auf sie angewiesen sind.
- `zellatmung` (Seite `zellatmung`): Ich kann die Zellatmung als Wortgleichung angeben und erklären, wozu Zellen Sauerstoff und Nährstoffe brauchen.
- Seite `bilanz-tag-und-nacht` übt beide Bausteine in Verbindung (Pflanzen atmen auch).
- Recap `das-brauchst-du`: `biologie/tierzelle-pflanzenzelle`, `biologie/pflanzenorgane`, `biologie/naehrstoffe`.
Übungs-ids stehen in den Seitendateien; Liste je Seite siehe `.vibe/research/struktur-funktion.md`.

## Content structure

Eine Seite: `ziel` (Ich-kann mit Frage), `einstieg` (etwas Sehen, Zählen, Messen, noch ohne Erklärung), `erklaerung`
(Bau, Aufgabe, Grund "weil …, darum …" je Teil; Bild mit Legende; Definition beim ersten Vorkommen), `merke`
(Wortgleichung), `uebung`, `ausblick`. Struktur und Funktion zuerst (Nachtrag 7): erst die ganze Erklärung, dann die
Übungen. Höchstens 350 Wörter Lesetext je Seite. Geschichte: Klasse 6b mit Frau Berg, Jona, Selin, Mia hält Wasserpest
im Aquarium. Wortgleichungen ohne Formeln mit Pfeil, Bedingungen über dem Pfeil.

## Terminology

Fotosynthese, Zellatmung (mit f), Kohlenstoffdioxid, Sauerstoff, Traubenzucker, Chloroplast, Blattgrün, Spaltöffnung,
Mitochondrium (Mehrzahl Mitochondrien), Erzeuger/Verbraucher/Zersetzer. Vermutung, Variable, Kontrolle, Ergebnis.
Einheiten mit Leerzeichen, Dezimalkomma. Nicht: "Anpassung" für ein Merkmal (Angepasstheit), "Photosynthese", Formeln
und ATP (kommen in 7-10). Fachwörter beim ersten Vorkommen auf jeder Seite als `definition`.

## Exercise patterns

- Messreihe deuten: `single-choice` oder `number` mit Tabelle als `material`; Daten in `src/data/`. Typische Fehlwerte als `mistakes`.
- Vorhersage begründen: `single-choice`, falsche Optionen sind Fehlvorstellungen.
- Bau → Funktion am neuen Fall: `single-choice`.
- Fehler finden: `multiple-choice`.
- Kasten beschriften: `matching` mit der Abbildung als `material`, `legend: false`, `pairsFrom: material`.
- Regeln: richtige Option nicht die längste, nicht meist an Platz 1, kein Wort der Frage in der richtigen Option, keine Regel im Aufgabentext, "immer/nie" nicht nur in falschen Optionen; jede falsche Antwort mit eigenem Hinweis; mindestens die Hälfte je Seite Anwenden, Erklären, Deuten.

## Figures

Bilanz-Bild: Kasten (abgerundetes Rechteck) mit Pfeilen hinein (links) und heraus (rechts). Stoffe durchgezogen mit
Spitze, Energie als Wellenpfeil; je Stoff Symbol und Zahl: Licht Sonne #9A6200, Wasser Tropfen #0A6E8A, Kohlenstoffdioxid
Kreis #555B66, Sauerstoff Kreis #B3261E, Traubenzucker Sechseck #A03C78. Beschriftung per `labelled-figure` (Marker +
Legende), kein Text im SVG. Fotos zuerst aus freien Quellen (iNaturalist mit Lizenzfilter, Commons, Servier, NIH BioArt),
Zeichnungen von Fable nur, wo es nichts gibt. Jedes Bild mit `source`, `author`, `licence` (SPDX) und Alternativtext.

## Sources

Lernlandkarte, KMK 2024, Klexikon "Photosynthese" und "Atmung" (CC BY-SA 4.0; Fehler dort nicht übernommen: "Chlorophyll
spaltet CO2", "Pflanzen brauchen Sauerstoff gar nicht"). Weitere Fachquellen werden vor dem Schreiben geöffnet und hier
ergänzt.

## Adding a chapter or round

1. Neuer Branch `increment/<stufe>`, `npx --no -- lernapps update`, Plan mit `lernapps plan new`.
2. Kapitel-Ordner `src/<kapitel>/` mit `chapter.yaml`, Seiten mit `competencies`, `recap` für Fremdes.
3. Struktur-Funktion-Tabelle ergänzen, Übungen nach den Mustern, Bilanz-Kasten wächst (Kapitel 2: Kreis, Gleichungen mit Formeln; ATP).
4. `npx --no -- lernapps check`, Prüfer (Lernende, Fach), Commit.

## Rules learned from mistakes

None yet. (Aus #403/#407/#410/#413: richtige Option nicht die längste; keine Figur behauptet etwas offensichtlich Falsches; Wörter der Frage nicht in der richtigen Option.)
