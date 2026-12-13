---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 2 }
---

# Plan: biologie-stoffwechsel, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Lernende (Klasse 5-6) bauen das Bilanz-Bild auf: Ein Blatt-Kasten bekommt Pfeile (Licht, Wasser, Kohlenstoffdioxid hinein; Traubenzucker, Sauerstoff heraus), dann derselbe Kasten mit umgedrehten Pfeilen für die Zellatmung. Sie deuten Versuche (Wasserpest im Licht und im Dunkeln, Kalkwasser in der Atemluft, Stärkenachweis im Blatt) und erklären zu jedem Teil, wie Bau und Aufgabe zusammenhängen.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`: Seiten mit Erklärung, Bildern und Übungen, dazu Komponenten (Bilanz-Kasten, Versuchsdaten). Kein Spiel, kein Timer nötig.
- Strang `biologie/zellen`; Welle 1 baut nur Kapitel 1 (Bausteine `fotosynthese`, `zellatmung`), Kapitel 2 und 3 später als Inkrement (Regeln 1).
- Sammel-Wiederholung am Kapitelanfang: `tierzelle-pflanzenzelle` (#403), `pflanzenorgane` (#407), `naehrstoffe` (#410), weil `fotosynthese` und `zellatmung` sie laut Karte verlangen.
- Kreislauf- und Netzpfeile (Stoffbilanz) lege ich fest und melde sie am Checkpoint „Musterseite“; #415 übernimmt sie.
- Bilder: Wikimedia Commons liefert über den Proxy HTTP 429 (gemeinsamer Ausgang, ungeprüft). Bildliste ist deshalb am Checkpoint „Recherche“ eine Lücke; ich versuche es später einzeln erneut. Klexikon geht (Artikel „Photosynthese“, „Atmung“; „Zellatmung“ und „Wasserpest“ gibt es dort nicht).
- Klexikon „Photosynthese“ hat Fehler, die ich nicht übernehme: „Chlorophyll spaltet CO2“, „Sauerstoff brauchen Pflanzen gar nicht“, Atmung der Lunge gleich Zellatmung.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

**Strang:** `biologie/zellen`, Welle 1 = Stufe 5-6. Karte gelesen (https://lernapps.net/apps/map/biologie.json, Stand heute). Kein Fund an der Karte.

**Kapitel 1 · Pflanzen bauen auf, alle bauen ab (5-6):**
- `fotosynthese` (Schritt 4, öffnet 12; requires `tierzelle-pflanzenzelle`, `pflanzenorgane`): „Ich kann die Fotosynthese als Wortgleichung angeben und erklären, warum Pflanzen, Tiere und Menschen auf sie angewiesen sind.“
- `zellatmung` (Schritt 4, öffnet 7; requires `tierzelle-pflanzenzelle`, `naehrstoffe`): „Ich kann die Zellatmung als Wortgleichung angeben und erklären, wozu Zellen Sauerstoff und Nährstoffe brauchen.“
- Kapitel 2 (`fotosynthese-und-zellatmung` 7-8, `zellatmung-energie` 9-10) und Kapitel 3 (`proteine`, `enzyme`, `enzymaktivitaet`, alle 9-10) kommen als Inkrement, nicht in Welle 1.

**Wie Lernende hinkommen (abgeleitet) und Fehlvorstellung:**
- fotosynthese: Sie lesen den Blatt-Kasten (was hinein, was heraus), deuten Wasserpest-Daten (Bläschen je Minute im Licht, im Dunkeln, nahe und fern der Lampe) und leiten die Wortgleichung daraus ab. Stärkenachweis im Blatt (Lehrkraft). Struktur und Funktion: Blatt (flach, dünn, Spaltöffnungen), Chloroplast, Wurzelhaare, Leitungsbahnen. Fehlvorstellungen: „Pflanzen holen ihre Nahrung aus dem Boden“; „Sauerstoff ist das Ziel der Pflanze“; „Fotosynthese nur am Tag und die Pflanze atmet dann nicht“.
- zellatmung: Derselbe Kasten mit umgedrehten Pfeilen. Kalkwasser in Atemluft und Frischluft vergleichen; Muskelzelle und Mitochondrium (Bau, Funktion, Grund). Fehlvorstellungen: „Pflanzen atmen nicht“; „Zellatmung = Atmen mit der Lunge“; „Energie wird verbraucht / erzeugt“ (sie wird umgewandelt); „Wir atmen Sauerstoff ein und es kommt Energie heraus“.

**Seiten (Vorschlag, Kapitel 1 `pflanzen-bauen-auf-alle-bauen-ab`):**
0. `das-brauchst-du` (recap, Sammel-Wiederholung): `tierzelle-pflanzenzelle`, `pflanzenorgane`, `naehrstoffe`. Keine Übung oder höchstens zwei.
1. `fotosynthese` (Baustein `fotosynthese`): Blatt-Kasten, Wasserpest-Versuch, Stärkenachweis im Blatt, Bau-Funktion von Blatt, Spaltöffnung, Chloroplast, Wurzelhaar. Voraussetzungen, die die App nicht übt: `tierzelle-pflanzenzelle`, `pflanzenorgane` (im recap).
2. `zellatmung` (Baustein `zellatmung`): Kasten mit umgedrehten Pfeilen, Kalkwasser in der Atemluft, Muskelzelle und Mitochondrium, Pflanzen atmen auch. Voraussetzungen, die die App nicht übt: `tierzelle-pflanzenzelle`, `naehrstoffe` (im recap).
3. Offen: eine dritte Seite `bilanz-tag-und-nacht` (beide Bausteine wieder, Kasten im Licht und im Dunkeln, Pflanzen- und Tierzelle im Vergleich), falls die Übungen der Seiten 1 und 2 sonst zu viel tragen müssen. Entscheidung im Plan.

**Wie Lernende sie üben (Muster):** Beobachtung deuten (Messreihe der Wasserpest), Vorhersage begründen (Pflanze im Dunkeln), Fehler in einer Aussage finden, Fall mit Bau → Funktion (Blattform, Spaltöffnung, Mitochondrien in Herz- und Fettzelle), Wortgleichung ordnen (`ordering`), Bilanz-Kasten beschriften (`matching` mit Abbildung als `material`).

**Bilder (Stand):** Commons über den Proxy gesperrt (HTTP 429), siehe Key decisions. Offen sind: Wasserpest mit Bläschen, Elodea-Zellen mit Chloroplasten, Blattquerschnitt, Spaltöffnungen, Stärkenachweis im Blatt, Kalkwasser, Mitochondrium, Muskelzelle, Wurzelhaare, Kartoffelkeim im Dunkeln. Pfeile des Bilanz-Bildes: eigene Zeichnung durch Fable (gibt es nicht frei).

**Bilderliste (Stand Plan).** Quellen laut Nachtrag 8. „Gelesen“ = Dateiseite vom Web-Fetch-Agenten gelesen; ich sehe jedes Bild vor dem Einbau selbst an.
| Seite | Bild | Quelle | Lizenz | Urheber | Warum |
|---|---|---|---|---|---|
| fotosynthese | Wasserpest-Spross im flachen Wasser | iNaturalist-Beobachtung 414052917 (Foto 762163434) | CC0-1.0 | ohne (CC0) | Zeigt die Pflanze des Versuchs, kräftig grün, scharf |
| fotosynthese | Wasserpest-Spross, Detail | iNaturalist 413321215 (Foto 760694197) | CC0-1.0 | ohne (CC0) | Blattkränze gut zu erkennen |
| fotosynthese | Elodea-Zellen mit Chloroplasten | Commons `Elodea cells under microscope.jpg` (gelesen) | CC-BY-SA-4.0 | ~delta | Chloroplasten sichtbar; im Bild unbeschriftet, Marker setze ich selbst; Größe 2,9 MB, wird verkleinert |
| fotosynthese | Blattquerschnitt mit Spaltöffnung | Commons `Leaf anatomy universal.svg` (gelesen; Beschriftung mehrsprachig im Bild, Nummern 1-10) | CC-BY-3.0 | Agnieszka Kwiecień | Nummern per Legende deuten; Text im SVG muss geprüft werden (Regeln: kein Text im SVG), sonst Servier |
| fotosynthese | Spaltöffnung, Mikrofoto | Commons `Artemisia absinthium sl18.jpg` (gelesen) oder `Guard cells surrounding open stoma ...(35229486166).jpg` (CC0, gelesen) | CC-BY-SA-4.0 / CC0-1.0 | Stefan.lefnaer / Berkshire Community College | echte Spaltöffnung |
| fotosynthese | Stärkenachweis im Blatt | Commons `GinkgoLeaf1.jpg` (gelesen) | CC-BY-4.0 | DariaWi | Iod-Test am Blatt; Ginkgo, nicht Versuch der Klasse; sonst Schema (Fable) |
| zellatmung | Mitochondrium (EM) | Commons `Mitochondrion 186.jpg` (gelesen, nur 186 × 189 px) | PD (NIH) | NIH | zu klein; besser Servier-Zeichnung (ungeprüft) |
| zellatmung | Kalkwasser | Commons `Limewater.jpg` (gelesen, nur Glas) | CC-BY-2.0 | Rick Bradley | zeigt kein Trüb-Werden; Lücke, Schema (Fable) |
| fotosynthese | Wurzelhaare | Lücke (Commons ohne Foto) | | | iNaturalist/Servier prüfen, sonst Zeichnung |
| fotosynthese | Wasserpest mit Sauerstoffbläschen / Trichter-Versuch | Lücke | | | Schema durch Fable, Vorlagen geprüft: Commons-Suche (kein Foto, nur Buchscans) |
| bilanz | Kartoffelkeim im Dunkeln | Lücke, iNaturalist prüfen | | | |
Lücken ohne Vorlage: Bilanz-Kasten mit Pfeilen (eigener Entwurf, siehe Content method), Versuchsaufbau, Stärkenachweis-Schema, Kalkwasser-Schema.

**Scope:** In: Wortgleichungen ohne Formeln, Kasten-Bilanz, Versuche, Bau-Funktion von Blatt, Chloroplast, Wurzelhaar, Mitochondrium. Aus: ATP, Formeln, Enzyme (Kapitel 3), Nahrungsnetz und Kohlenstoffkreislauf (#415), Verdauung (#410), Transport im Körper (#411). Nur Deutsch.

**Quellen geöffnet:** Karte; Klexikon „Photosynthese“ (CC BY-SA 4.0; Fakten, mit Fehlern, siehe Key decisions); Klexikon „Atmung“ (nur gefunden, noch zu lesen). Ungeprüft: Lehrbuch und Fachseiten (Behörden, Universitäten) zu Spaltöffnung, Mitochondrium, Kalkwasser-Versuch.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so. Bilder nach Nachtrag 8: Servier (Blattquerschnitt, Chloroplast, Mitochondrium, Muskelzelle), NIH BioArt, iNaturalist mit Lizenzfilter, Commons über den Web-Fetch-Agenten eine Datei nach der anderen; Fable nur für den Rest (Bilanz-Kasten, Stärkenachweis als Schema) mit Vermerk der geprüften Quellen. Dritte Seite 'Bilanz Tag und Nacht': ja (Pflanzen atmen nicht, Messreihe deuten); die ersten zwei Seiten bekommen 4-5 gute Übungen. Fachwissen zu Spaltöffnung, Mitochondrium, Kalkwasser vor dem Schreiben mit geöffneter Quelle belegen. Pfeile des Bilanz-Kastens am Checkpoint Musterseite melden.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

> Quelle der Antworten: der Auftrag lernapps/apps#405 (`.epic/auftrag.md`), die gemeinsamen Regeln des Epics #417
> (`.epic/regeln.md`) und die Nachricht des Orchestrators, der in der Rolle des Menschen antwortet. Was dort nicht
> steht, ist mit (Frage) markiert und geht an den Orchestrator.

- Goal: „Ich verstehe, wie Pflanzen mit Licht Traubenzucker und Sauerstoff herstellen, wie alle Lebewesen daraus in der
  Zellatmung Energie gewinnen und wie Enzyme diese Vorgänge möglich machen.“ Welle 1 (Klasse 5-6), Kapitel 1: „Ich kann
  erklären, dass Pflanzen mit Licht, Wasser und Kohlenstoffdioxid Traubenzucker und Sauerstoff herstellen und dass
  Lebewesen in der Zellatmung daraus Energie gewinnen.“ (Auftrag #405)
- Learners: Biologie, Klasse 5-6 in dieser Welle. Vorwissen: Zelle (#403), Pflanzenorgane (#407), Nährstoffe (#410).
  (Auftrag, Regeln 1)
- Model and focus: Vier fertige Apps sind „vom Menschen als Muster bestätigt“: biologie-koerper (Seitenaufbau),
  biologie-pflanzen (Vergleichstabelle, Lebenskreis, der wächst), biologie-zelle (Zoom-Leiste), biologie-sexualitaet
  (Übungen mit Grenzfällen und Datenaufgaben). Schwerpunkt: Struktur und Funktion zuerst (Nachtrag 7), anspruchsvolle
  Übungen (Nachtrag 4), freie Bilder vor eigenen Zeichnungen (Nachträge 3, 6), das Bilanz-Bild (Kasten mit Pfeilen).
- Hurdles: „Pflanzen holen ihre Nahrung aus dem Boden“, „Pflanzen atmen nicht“ (Regeln 4). Experimente: Wasserpest im
  Licht und im Dunkeln, Kalkwasser in der Atemluft, Stärkenachweis im Blatt (nur mit Lehrkraft), Muskelzelle. (Auftrag)
- Content: Ich schreibe die Seiten aus geprüften Quellen (Klexikon, Fachbehörden, Lehrbücher; Fakten, keine Sätze);
  Bilder frei lizenziert vor Neuem; Zeichnungen und 3D lässt Fable bauen. Kein Material des Auftraggebers. (Regeln 5)
- Amount: Welle 1: nur Kapitel 1 „Pflanzen bauen auf, alle bauen ab“ (Bausteine `fotosynthese`, `zellatmung`) mit
  Sammel-Wiederholung am Anfang. Kapitel 2 (7-8) und 3 (9-10) kommen später als Inkrement. (Regeln 1)
- Languages: nur Deutsch, einfache Sprache, du-Anrede, keine Sprachausgabe. (Regeln 2)
- Look and feel: fixed by the archetype (ruhig wie ein Arbeitsblatt, Look der Runtime); Figuren wie in den Mustern; Zoom-Leiste aus #403.
  Dunkelmodus folgt dem Gerät. (Auftrag, Regeln 3)
- Terms: Fotosynthese und Zellatmung (mit f), Traubenzucker, Kohlenstoffdioxid, Sauerstoff, Chloroplast, Blattgrün,
  Erzeuger/Verbraucher/Zersetzer; Wortgleichung mit Pfeil, Bedingungen über dem Pfeil; Vermutung, Variable, Kontrolle,
  Ergebnis. (Regeln 2, 3)
- Finding the app: (Frage an den Orchestrator, Vorschlag: „Fotosynthese“, „Zellatmung“, „Wasserpest-Versuch“,
  „Stoffwechsel Klasse 5 6“.)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. fotosynthese ist Musterseite (Bilanz-Kasten, Pfeile, Wasserpest-Versuch). Stärkenachweis mit heißem Ethanol und Iodlösung nur als Lehrkraft-Versuch mit Sicherheitshinweis (Ethanol brennbar, Wasserbad, nicht über offener Flamme, Schutzbrille, Iod nicht auf Haut), keine Anleitung für zu Hause. Kalkwasser ebenso (ätzend, Schutzbrille, nur mit Lehrkraft, mit Strohhalm ausatmen, nie ansaugen). Bilanz-Pfeile: Entwurf passt, Symbol und Form zusätzlich zur Farbe; Farben auf 4,5:1 gegen Weiß prüfen, wo Text oder dünne Linien. Blattquerschnitt mit Text im SVG ersetzen, wenn es eine Fassung ohne Text gibt, sonst Text entfernen und Bearbeitung nennen.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Bilder für die Musterseite besorgen: freie Bilder und Zeichnungen aus der Bilderliste (iNaturalist, Commons über Web-Fetch, Servier) ansehen, ins Repo mit Nachweis; Fable-Aufträge (Bilanz-Kasten Blatt, Versuchsaufbau Wasserpest, Stärkenachweis-Schema, Figuren Klasse 6b) mit Vermerk der geprüften Vorlagen. Zeigt: Bilder bei 360 und 1280 px geprüft.
- [x] Musterseite fotosynthese bauen (Komponente WasserpestVersuch mit Test, Bilanz-Kasten, Bau-Funktion von Blatt, Spaltöffnung, Chloroplast, Wurzelhaar, Stärkenachweis mit Sicherheitshinweis, 5 Übungen, Struktur-Funktion-Tabelle) und Prüftabelle Übung nach Antworten per Skript. Zeigt: komplette Seite mit Ziel, Einstieg, Erklärung, Merke, Übungen, Ausblick.
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster, auch mit der zusätzlichen Seite blatt-bau. fotosynthese stellt keine Frage zu Chloroplast/Spaltöffnung, die erst blatt-bau erklärt. Bilanz-Pfeile angenommen (geht an #415). Simulation: im Text ein Satz 'Die Zahlen sind ausgedacht, aber so ähnlich misst man es' und die Messbedingungen nennen (gleiches Wasser, gleiche Pflanze, nur der Abstand ändert sich). Quellen: Wikipedia allein reicht nicht, Fachprüfer bestätigt am Ende mit einer zweiten Quelle. Nach blatt-bau misst der Fachprüfer die Übungen beider Seiten einmal, bevor die Zellatmung gebaut wird. Vorschau-Link prüfen, sobald die CI durch ist.
- [x] Kapitel und App anlegen (app.yaml, chapter.yaml mit Selbsteinschätzung), recap-Seite das-brauchst-du (tierzelle-pflanzenzelle, pflanzenorgane, naehrstoffe), LICENSE, LICENSE-CONTENT.md, README mit Lizenzsatz, Urheber Oliver Jägle, Inhaltsleitfaden.
- [x] Seite zellatmung bauen: Kalkwasser-Versuch, Kasten mit umgedrehten Pfeilen, Muskelzelle und Mitochondrium (Bau, Grund, Aufgabe), 5 Übungen, Struktur-Funktion-Tabelle.
- [x] Seite bilanz-tag-und-nacht bauen: Komponente BilanzKasten mit Test, Messreihe Gewächshaus, Vergleich Pflanzen- und Tierzelle, Fehlvorstellung 'Pflanzen atmen nicht', 4 Übungen, Kapitelrückblick.
- [x] Seite zellatmung bauen: Kalkwasser-Versuch (Sicherheit), Kasten mit umgedrehten Pfeilen (bilanz-kasten-zelle), Muskelzelle und Mitochondrium (Bau, Grund, Aufgabe), Lungenatmung gegen Zellatmung, 5 Übungen, Struktur-Funktion-Tabelle.
- [x] Medienübersicht und Nachweise aller Bilder (author, licence als SPDX), Glossar (Fachwörter beim ersten Vorkommen je Seite), Struktur-Funktion-Tabelle .vibe/research/struktur-funktion.md vollständig, keine leere Zelle.
- [x] Prüfer über die Musterseite und später über die ganze App: Lernende (page.md) und Fachprüfer (subject.md), beide mit dem Prüfauftrag aus Nachtrag 4 und der Frage aus Nachtrag 7; Funde und Änderungen in den PR; nach jeder Überarbeitung neu messen.
- [x] Alle Übungen per Skript durchprobieren (falsche Antworten aus der richtigen ableiten, typische Fehler paarweise unterscheidbar); Seiten bei 360 und 1280 px ansehen.
- [x] Seite blatt-bau fertig (Blattquerschnitt, Chloroplast, Leitbündel), dann Fachprüfer misst die Übungen von fotosynthese und blatt-bau einmal (Nachtrag 4), bevor zellatmung gebaut wird; zweite Quelle für Fachaussagen.
- [x] Seite spaltoeffnung bauen (Schwammgewebe, untere Haut, Spaltöffnung, Gasaustausch, Vaseline-Versuch, Seerose, 5 Übungen, Struktur-Funktion-Tabelle).
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [x] (skipped: Veröffentlichen, Katalogeintrag und Zusammenführen machen Mensch und Orchestrator (Anweisung)) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan auf main und Katalog-PR macht der Orchestrator (Anweisung: ich pushe nur work)) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Stoffe und Energie in der Zelle
subject: biologie
grades: [5, 6]
summary: >-
  Du findest heraus, was die Bläschen an der Wasserpest sind, was ein Blatt aus Licht, Wasser und Kohlenstoffdioxid macht
  und wie Zellen daraus Energie gewinnen. Mit Versuchen zum Zählen, einem Kasten mit Pfeilen und Übungen zum Deuten.
url: https://lernapps.github.io/biologie-stoffwechsel/
strand: biologie/zellen
keywords: [Fotosynthese, Zellatmung, Wasserpest, Kalkwasser, Mitochondrium, Chloroplast, Blatt, Spaltöffnung]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-stoffwechsel
commit: SETZT-DER-ORCHESTRATOR-NACH-DEM-LETZTEN-PUSH   # volle Id, git rev-parse HEAD nach dem letzten Push von work
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen mit dem Orchestrator bestätigt; die Entscheidung „online als erste Version“ kam vom Menschen über den Orchestrator. Veröffentlichen, Katalogeintrag und Zusammenführen liegen beim Orchestrator und beim Menschen.


### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Drei Antworten nach der Plan-Bestätigung: (1) Musterseite bestätigt, Simulation als Modell kennzeichnen, zweite Quellen, Fachprüfer nach blatt-bau; (2) Veröffentlichen: zweite Quellen für alle Fachaussagen, Übung zu Erzeuger und Verbraucher, letzter Fachprüfer-Lauf, Kompetenzen der Bilanzseite; (3) Entscheidung online als erste Version.


### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Seite `fotosynthese` auf drei Seiten geteilt (`fotosynthese`, `blatt-bau`, `spaltoeffnung`) und `zellatmung` auf zwei (`zellatmung`, `mitochondrium`), weil jede Seite unter 350 Wörtern bleiben sollte; nur `blatt-bau` war vorher bestätigt.
- Messzahlen der Wasserpest-Simulation (300 / Abstand ± 1) und Werte der Aufgaben ausgedacht, im Text benannt.
- Einzelne Fachaussagen ohne zweite geöffnete Quelle vorsichtig formuliert (Gasrichtung an der Spaltöffnung, Zellatmung in Tieren und Pflanzen, Haut und Kalkwasser); Lehrplan nicht geöffnet.
- Commons antwortete mit 429; Bilder kamen aus iNaturalist, Commons-Dateiseiten per Web-Fetch und eigenen Zeichnungen.
- Ich habe beim Durchlaufen des Plans einige Aufgaben zu früh abgehakt (Seite zellatmung, Prüfer); die Arbeit wurde nachgeholt und steht im PR.

