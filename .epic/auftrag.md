# Auftrag: lernapps/apps#405

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Stoffe und Energie in der Zelle

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie Pflanzen mit Licht Traubenzucker und Sauerstoff herstellen, wie alle Lebewesen daraus in der Zellatmung Energie gewinnen und wie Enzyme diese Vorgänge möglich machen.

| | |
|---|---|
| Explainer | Strang-App `biologie/zellen` (Strang „Lebewesen bestehen aus Zellen“) |
| Stufen | 5-6, 7-8, 9-10 |
| Kapitel · Bausteine | 3 · 7 |

## Didaktik
Ein **Bilanz-Bild**: Die Zelle (oder das Blatt) ist ein Kasten mit Pfeilen hinein und heraus (Stoffe und Energie). Mit jedem Kapitel wird der Kasten genauer: erst Wort-Gleichung, dann Fotosynthese und Zellatmung als zwei Hälften eines Kreises, dann die Energieform ATP, dann die Enzyme als Werkzeuge im Kasten. Jedes Kapitel hat ein Experiment, das die Pfeile prüft (Sauerstoffbläschen bei der Wasserpest, Kalkwasser, Stärkenachweis im Blatt, Enzymversuch).

## Abgrenzung
Hier geht es um Stoff- und Energieumwandlung in der Zelle. Nicht hier: der Bau der Zelle (#403), die Verdauung (#410), der Transport im Körper (#411), der Weg von Stoffen und Energie durch ein Ökosystem (#415, Kapitel „Energiefluss und Kohlenstoffkreislauf“), das Treibhausgas im Klimawandel (#415). Proteine stehen hier als Baustoff der Enzyme; wie Proteine nach dem Bauplan der DNA entstehen, steht in #409.

## Kapitel

### 1 · Pflanzen bauen auf, alle bauen ab (5-6)
Ich kann erklären, dass Pflanzen mit Licht, Wasser und Kohlenstoffdioxid Traubenzucker und Sauerstoff herstellen und dass Lebewesen in der Zellatmung daraus Energie gewinnen.

*Führt das Bilanz-Bild ein: Ein Blatt-Kasten bekommt Pfeile (Licht, Wasser, CO₂ hinein; Zucker, Sauerstoff heraus). Experiment mit der Wasserpest im Licht und im Dunkeln. Die Zellatmung ist derselbe Kasten mit umgedrehten Pfeilen, gezeigt an Muskelzelle und Kalkwasser in der Atemluft.*

Bausteine: [Fotosynthese](https://lernapps.net/apps/map/biologie/c/fotosynthese/) · [Zellatmung](https://lernapps.net/apps/map/biologie/c/zellatmung/)

### 2 · Zwei Hälften eines Kreises (7-8)
Ich kann Fotosynthese und Zellatmung als zusammenhängende Vorgänge mit Wort- und Formelgleichung beschreiben und erklären, woher die Energie für das Leben kommt.

*Erweitert das Bilanz-Bild: Die beiden Kästen aus 5-6 werden zu einem Kreis zusammengeschoben, die Pfeile des einen sind die des anderen. Die Gleichungen entstehen aus den Pfeilen. Im zweiten Schritt wird der Energiepfeil genauer: Die Zellatmung lädt einen „Akku“ (ATP), der die Arbeit in der Zelle antreibt.*

Bausteine: [Fotosynthese und Zellatmung](https://lernapps.net/apps/map/biologie/c/fotosynthese-und-zellatmung/) · [Energie aus der Zellatmung](https://lernapps.net/apps/map/biologie/c/zellatmung-energie/)

Ausnahme: `zellatmung-energie` (9-10) steht allein in seiner Stufe und seinem Strang und baut direkt auf `fotosynthese-und-zellatmung` auf. Ein eigenes Kapitel mit einem Baustein wäre zu klein; die Seite zum ATP ist als Vertiefung für 9-10 gedacht.

### 3 · Enzyme: die Werkzeuge der Zelle (9-10)
Ich kann erklären, dass Enzyme Proteine sind, die nach dem Schlüssel-Schloss-Prinzip wirken, und wie Temperatur und pH-Wert ihre Aktivität beeinflussen.

*Bringt bewusst ein neues Modell: das **Schlüssel-Schloss-Modell**, weil die Bilanz nur sagt, was hinein- und herauskommt, nicht wie. Es gehört trotzdem hierher, weil jede Umwandlung im Kasten ein Enzym braucht. Proteine werden als gefaltete Ketten eingeführt, die Form entscheidet. Die Kinder planen virtuelle Versuche (Amylase und Stärke bei verschiedenen Temperaturen und pH-Werten) und lesen die Optimumkurve.*

Bausteine: [Proteine](https://lernapps.net/apps/map/biologie/c/proteine/) · [Enzyme: Schlüssel-Schloss-Modell](https://lernapps.net/apps/map/biologie/c/enzyme/) · [Enzymaktivität](https://lernapps.net/apps/map/biologie/c/enzymaktivitaet/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/zellen`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 7 Bausteine.
- `lernapps check` meldet keine Fehler.
