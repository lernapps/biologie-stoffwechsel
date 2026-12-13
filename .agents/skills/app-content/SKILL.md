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

Strang `biologie/zellen`. Ein Kapitel `pflanzen-bauen-auf-alle-bauen-ab` mit acht Seiten (Reihenfolge in `chapter.yaml`):
- `das-brauchst-du` (recap): `biologie/tierzelle-pflanzenzelle`, `biologie/pflanzenorgane`, `biologie/naehrstoffe`; ein `self-test`.
- Baustein `fotosynthese` (Ich kann die Fotosynthese als Wortgleichung angeben und erklären, warum Pflanzen, Tiere und Menschen auf sie angewiesen sind.) auf drei Seiten: `fotosynthese` (Wasserpest-Versuch, Kasten Blatt, Wortgleichung), `blatt-bau` (obere Haut, Palisadengewebe, Chloroplast, Leitbündel), `spaltoeffnung` (Schwammgewebe, Spaltöffnung). Dazu `bilanz-tag-und-nacht` (Vertiefung, nennt `fotosynthese`; Erzeuger und Verbraucher, Tiere und Menschen).
- Baustein `zellatmung` (Ich kann die Zellatmung als Wortgleichung angeben und erklären, wozu Zellen Sauerstoff und Nährstoffe brauchen.) auf zwei Seiten: `zellatmung` (Kalkwasser, Kasten Zelle, Atmen und Zellatmung), `mitochondrium` (Bau, Muskelzelle).
Übungs-ids stehen in den Seitendateien; je Teil Bau, Aufgabe, Grund und Übung in `.vibe/research/struktur-funktion.md`. Kapitel 2 und 3 (7-8, 9-10) fehlen noch.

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

- Messreihe oder Zählung deuten: `single-choice` oder `number` mit Tabelle als `material` (ausgedachte Werte sagt der Text). Beispiel `fotosynthese.yaml`, id `messreihe-gruppe-2`; `number` mit Fehlwerten: `spaltoeffnung.yaml`, `spalt-messreihe`.
- Vorhersage mit Begründung und Fehler finden: `single-choice` (Beispiele `abgekocht`, `drei-tage-dunkel`) und `true-false` (`selins-satz`).
- Kasten oder Querschnitt beschriften: `matching` mit der Abbildung als `material`, `legend: false`, `pairsFrom: material` (`kasten-benennen`, `zell-kasten-benennen`, `blatt-benennen`, `mito-benennen`).
- Bau → Funktion am neuen Fall: `single-choice` (`folien`, `blattader`, `tinte`, `vaseline`, `seerose`, `wenige-falten`).
- Zuordnen mit Zeit: `matching` mit `pairs` (`tag-nacht-zuordnen`). Zahl: `number` mit `mistakes` (`chloroplasten-pro-zelle`, `mitos-pro-zelle`, `co2-faktor`).
- Regeln: richtige Option nicht die längste und nicht die kürzeste, Platz der richtigen Option wechselt, kein Wort der Frage in der richtigen Option, keine Regel im Aufgabentext; jede falsche Antwort mit eigenem Hinweis; mindestens die Hälfte je Seite Anwenden, Erklären, Deuten. Vor jeder Prüferrunde ein Skript über die YAML-Dateien (Länge und Platz der richtigen Option).
- Komponenten: `WasserpestVersuch` (Lampe wählen, Bläschen zählen; Zahlen sind ein Modell 300 / Abstand ± 1, deterministisch) und `BilanzKasten` (Schalter Licht an und aus, zeigt, welcher Vorgang läuft). Beide Anzeigen, keine Übungen; je mit `nojs`. Namen einer Komponente nie gleich einer importierten Funktion (Fehler "Hydration mismatch").
- Selbsteinschätzung: `selfAssessment` in `chapter.yaml`, 5 Schritte mit je 3 Übungen.

## Figures

Bilanz-Bild: `bilanz-kasten-blatt.svg` und `bilanz-kasten-zelle.svg` (Kasten mit Pfeilen hinein links, heraus rechts; Stoffe gerade Pfeile, Energie Wellenpfeil; Symbole Licht Sonne #9A6200, Wasser Tropfen #0A6E8A, Kohlenstoffdioxid gefüllter Kreis #555B66, Sauerstoff Ring #B3261E, Traubenzucker Sechseck #A03C78, Energie Wellenpfeil mit Blitz). Beschriftung nur per `labelled-figure` (Zahlenmarker + Legende), kein Text im SVG. Eigene Zeichnungen (Fable) nur, wo nichts Freies zu bekommen war: Versuch Wasserpest und Kalkwasser, Blattquerschnitt, Mitochondrium, Muskelzelle, Klasse 6b am Aquarium (Figuren aus lernapps/biologie-koerper). Fotos: Wasserpest (iNaturalist CC0), Elodea-Zellen (Commons CC BY-SA 4.0). Zoom-Leiste `zoom-leiste-um.svg` aus lernapps/biologie-zelle. Jedes Bild mit `source`, `author`, `licence` (SPDX), Alternativtext. Licht-Abzeichen unten rechts: 35 bis 50 Einheiten frei (viewBox höher machen).

## Sources

Lernlandkarte, KMK 2024, Klexikon "Photosynthese" und "Atmung" (CC BY-SA 4.0; Fehler dort nicht übernommen: "Chlorophyll spaltet CO2", "Pflanzen brauchen Sauerstoff gar nicht"). Fachaussagen mit zwei geöffneten Quellen: Lernhelfer (Laubblätter, Atembewegungen, Pflanzenzelle und Tierzelle, Mitochondrien), Studyflix (Blattaufbau), Klett Natura (Spaltöffnungen, Chloroplasten, Experimentesammlung Wasserpest, Lehrerband), chemie.de (Kalkwasserprobe, Glimmspanprobe), Schulministerium NRW (Gefährdungsbeurteilung Kalkwasser: reizt Haut und Augen, H318, Schutzbrille), wissen.de (Blätter grün: rotes und blaues Licht aufgenommen). Wikipedia (Wasserpest, Chloroplast, Mitochondrium, Spaltöffnung, Atmung, Kalkwasser) nur als zweite Stimme. Atemluft: Lernhelfer nennt 0,03 % CO₂ in der Einatemluft, Wikipedia 0,04 %; die App sagt "etwa 0,04". Chloroplast: Klett 2 bis 8 µm, Wikipedia 4 bis 8 µm; die App sagt "etwa 5 µm". Nicht belegt, darum vorsichtig formuliert: Gasrichtung an der Spaltöffnung ("im Licht"), Zellatmung "in den Zellen von Tieren und Pflanzen". Lehrplan nicht geöffnet.

## Adding a chapter or round

1. Neuer Branch `increment/<stufe>`, `npx --no -- lernapps update`, `npx --no -- lernapps plan new <name>`.
2. Kapitel-Ordner `src/<kapitel>/` mit `chapter.yaml`, Seiten mit `competencies`, `recap` für Fremdes.
3. Struktur-Funktion-Tabelle ergänzen; Übungen nach den Mustern; der Bilanz-Kasten wächst (Kapitel 2: beide Kästen zum Kreis, Gleichungen mit Formeln, ATP; Kapitel 3: Enzyme).
4. 1 bis 3 Übungen je Seite in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. Prüfer (Lernende, Fach) mit Nachtrag 4 und 7, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Richtige Option war die längste oder kürzeste: vor jeder Runde Skript (`choice_check`, Länge und Platz).
- Prop und importierte Funktion mit demselben Namen (`laeuft`) zeigten den Funktionstext: Namen trennen.
- Eine Übung fragte Schwammgewebe, das erst eine spätere Seite erklärte: nur fragen, was die Seite vorher erklärt.
- Wurzelhaare bei der Wasserpest behauptet: ungeprüfte Behauptung, korrigiert (Wasserpest ist von Wasser umgeben).
- Lampe aus ist nicht dunkel, und eine Lampe wärmt: abdunkeln, LED nennen.
- Texte über 350 Wörter je Seite: Seite teilen statt kürzen, bis nichts mehr trägt.
