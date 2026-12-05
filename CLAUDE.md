# Mimi lernt Deutsch

Lern-App (PWA) von Besart für **Mimoza („Mimi“)**. Sie spricht Albanisch und lernt Deutsch mit dem Kursbuch **Schritte plus Neu** (A1.1 = Buch 1, Lektion 1–7; A1.2 = Buch 2, ab Lektion 8). Die Inhalte kommen meist als **Fotos oder PDFs** aus ihrem Buch, ihren Tests und Hausaufgaben (oft mit ihren handschriftlichen Lösungen und albanischen Notizen).

Kein Build, kein Server: reines HTML/CSS/JS. Der Fortschritt liegt in `localStorage` (`mimi-deutsch-v2`).

## Zuerst lesen: Pflicht und freiwillig

Diese Datei reicht, um die App zu verstehen. Kurzfassung, die Details stehen in den Abschnitten darunter.

**Pflicht (immer):**

- **Immer nach dem bestehenden Plan arbeiten.** Neues Material wird genau so gebaut wie die bisherigen Kapitel und Hausaufgaben (siehe „Vorlage“ unten): gleiche Folien, gleiche Aufgabenarten und Mischung, gleiche Sprache und Erklärweise. Nichts eigenmächtig „verbessern“, umformulieren oder neu erfinden, auch nicht im eigenen Entwurf (z. B. bleibt „ich → mag (pa -e!)“ so). **Etwas Neues nur, wenn der Benutzer es ausdrücklich verlangt.** Vorher immer die letzten Kapitel und das letzte Hausaufgaben-Set in `data.js` / `homework.js` als Vorlage anschauen.
- **Nichts Bestehendes ändern oder löschen**, Ids nie umbenennen. Nur ergänzen.
- **Albanisch zuerst**, Deutsch als zweite Zeile. Erklärfolien mit Übersetzung, Aufgaben ohne.
- **Jedes neue Kapitel** (`data.js`) hat: `id`, `lek`, `band` (ab Buch 2), `added` mit Uhrzeit, `sq`, `de`, `desc`, `tip`, `lesson` (Folien), `nouns`, `words`, `items`, dazu **3–4 `hear`-Sätze** und **mindestens 3 `order`-Sätze mit `sq`** (für die Höraufgaben).
- **Höraufgaben in jeder Runde**, auch bei Ton aus. Sie entstehen automatisch, wenn das Kapitel die Felder oben hat.
- **Jede Hausaufgabe** (`homework.js`): neues Set am Ende, eine Buchseite = ein Teil mit `book`, `seq:true`, „Bravo“ für Richtiges, „Kujdes 👀“ für Mimis sichere Fehler.
- **Jedes neue Wort** in `words.js` im passenden Thema, mit Datum und Uhrzeit als letztem Element.
- **Jede Aufgabe ohne Buch lösbar** und eindeutig (genau eine richtige Antwort).
- **Prüfen vor dem Abgeben:** `node --check` für geänderte Dateien, `node tools/validate.js` ohne Fehler und ohne offene Hinweise, neue Runden einmal durchspielen.
- **Pushen nur, wenn der Benutzer es sagt.** Commit-Nachricht kurz auf Deutsch, ohne Co-Author-Zeile.

**Vorlage: so sieht ein neues Kapitel aus** (Beispiele: `kleidung`, `gefallen`, `kaufhaus` in `data.js`)

- `lesson` (Folien), in dieser Reihenfolge:
  1. Wort- oder Grammatiktabelle mit Emoji-Spalte bzw. `tr`-Übersetzung und kurzem `tip`.
  2. Grammatiktabelle(n) (z. B. Nominativ, dann Akkusativ) mit `tr` und `tip`.
  3. Eine oder zwei `ex`-Folien mit den Sätzen aus dem Buch (Deutsch + Albanisch), Titel mit Übungsnummer („A2 Lara në dyqan 🛍️“).
  4. „Kujdes! 👀“ (`fix`) nur bei Mimis sicheren Fehlern, sonst nur „Bravo, Mimoza! 🌟“ mit dem, was sie richtig hatte (Übungsnummern fett, ✓, 👏).
- `items`, ungefähr diese Mischung:
  - 2 × `match` (Wörter ↔ Albanisch, je 4–5 Paare)
  - 6–10 × `gap` mit `row:true`, `topic` und `psq`/`pde` als Frage („Der, Das apo Die?“ / „Der, Das oder Die?“), `h` mit Artikel oder Person, `e` kurz mit `→`
  - bei Lesetext 4–5 × `mc` mit `read:[n]` (nur der Abschnitt, um den es geht) bzw. `read:true` (Frage braucht den ganzen Text), `topic:'lesen'`, Überschrift „Lexo dhe përgjigju“ / „Lies und antworte“
  - 1 × `mc` „Si thuhet gjermanisht?“ (albanischer Satz → der richtige deutsche Satz, die falschen mit typischen Fehlern)
  - 2–3 × `mc` als Dialog (`topic:'dialog', speakQ:true, h`), Überschrift „Çfarë përgjigjesh?“ / „Was antwortest du?“
  - wo es passt: `sort`, `table` oder `cloze`
  - 4 × `order` mit `sq`
- dazu 4 `hear`-Sätze, `nouns`/`words` und `added` mit Uhrzeit.

**Vorlage: so sieht ein Hausaufgaben-Teil aus** (Beispiel: Set `l18` / `l19` in `homework.js`)

- Pro Buchseite ein Teil: `id:'hwNN-sSEITE'`, `seq:true`, `book:['faqe 156 · A1–A2','S. 156 · A1–A2']`, `nouns:[], words:[]`.
- `lesson`: eine Folie „Faqe 156 …“ mit dem Wichtigsten der Seite, dann „Bravo“ bzw. „Kujdes! 👀“.
- `items` in Buch-Reihenfolge, Überschrift mit Übungsnummer („A2 Lara në dyqan (1)“ / „A2 Lara beim Einkaufen (1)“). Buchtexte als `read`, Lücken als `cloze` (mit `bank` nur, wenn das Buch einen Wortkasten hat).

**Freiwillig (nur wenn es passt):**

- `read` (Lesetext), `unit` (nur am ersten Kapitel einer neuen Lektion), `clocks`, `writeWords`, `mix`, `n`, `noGen`.
- Spickzettel-Zeile: nur bei neuer Grammatik, schlank.
- Neues Thema in `TOPICS` (`app.js`): nur bei neuem Grammatikthema.
- Neues Wortthema: nur wenn kein bestehendes passt.
- Feste `listen`-Aufgabe von Hand: nur für einen bestimmten Hörtext.

**Nicht machen:**

- Hörübungen aus dem Buch ohne Audio erfinden, unsichere Handschrift als Mimis Fehler darstellen.
- Design ändern, ohne es erst lokal mit Screenshots zu zeigen.
- Test-Dateien (`_s.html`, `_inj.js`) committen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | lädt der Reihe nach `data.js`, `homework.js`, `words.js`, `spick.js`, `app.js` |
| `data.js` | `BOOKS` (Bücher) und `CHAPTERS`: die **Reise**, alle Kapitel in Buch-Reihenfolge |
| `homework.js` | `HOMEWORK`: Hausaufgaben-Sets und der Block „Fletorja e ushtrimeve“ (Arbeitsbuch-Seiten) |
| `words.js` | `WORDS`: **🔤 Fjalët** (Wörter-Training), Wörter nach Thema |
| `spick.js` | `SPICK`: **📒 Fletë ndihme** (Spickzettel), schlank, nur das Wichtigste |
| `app.js` | die ganze Logik (Bildschirme, Fragen, Sprachausgabe, Fortschritt) |
| `style.css` | Design, hell (Standard) und dunkel |
| `tools/validate.js` | Datenprüfung: `node tools/validate.js` (wird von der App nicht geladen) |

## Sprache und Ton (wichtig)

- **Albanisch zuerst, Deutsch als zweite Zeile**: `sq`/`de`, `psq`/`pde`, Knöpfe „Vazhdo / Weiter“.
- Mimi wird mit „ti“ und mit Namen angesprochen, weibliche Formen (e mrekullueshme, Fillestare).
- Warm, ermutigend, Emojis. Fehler freundlich: „Shumicën e ke bërë mirë! Vetëm …“.
- Erklärungen `e` und Hinweise `h` kurz, auf Albanisch, mit `→` und `=`.
- **Erklärfolien bekommen Übersetzungen** (`tr` in Tabellen, `<i class="tr">(…)</i>` in Tipps). **Aufgaben bekommen keine** Übersetzung, Mimi soll selbst denken.
- Vorgelesen (Sprachausgabe de-DE) wird nur Deutsch. Text in Klammern, `…` und `___` werden nicht gesprochen.

## Die Reise (`data.js`)

- Jedes Kapitel hat `lek` (Lektion) und optional `band` (Buch; ohne `band` = Buch 1).
- Das **erste Kapitel einer Lektion** hat `unit:['Mësimi 8: …','Lektion 8: …']`, das erzeugt den Lektionsbalken.
- Ein neues `band` erzeugt auf Reise und in „Kapitujt“ einen großen Buch-Balken (Texte in `BOOKS`).
- Die Reise ist **linear**: genau ein aktiver Schritt (das erste nicht bestandene Kapitel). Gesperrte Kapitel kann man trotzdem antippen und üben.
- Nach jeder **bestandenen** Runde zeigt das Ergebnis „Kapitulli tjetër ▶ / Weiter“ zum nächsten Kapitel (auch beim Wiederholen schon bestandener Kapitel), dazu „Nochmal“. Nach dem letzten Kapitel führt der Knopf zum ersten noch nicht bestandenen.
- **Zusatz-Kapitel außerhalb des Buches** (Alltag, Mimis Schwächen): `lek:'🏠'` statt einer Zahl, das erste mit `unit:['Jeta e përditshme 🏠','Alltag: Deutsch für jeden Tag']`. Auf der Lektionsleiste steht dann 🏠 statt „L14“. Sie stehen am Ende der Reise; spätere Buch-Lektionen (L14 …) kommen einfach dahinter. Sonst genau wie Buchkapitel gebaut (Vorlage oben, mit `hear`, `order`, Wörtern), nur ohne „Bravo“/„Kujdes“ aus dem Buch.
- **Mimis bekannte Schwächen** (in neuen Kapiteln, Höraufgaben und Ablenkern immer wieder einbauen): Wie geht es dir/Ihnen? (Dativ mir/dir/Ihnen), doch nach nicht/kein, nicht oder kein, noch/schon/noch nicht/nicht mehr, die Zahlen 6 und 7 (sechzehn/sechzig ohne s, siebzehn/siebzig ohne en, 67 ↔ 76, halb sieben = 6:30). Eigene Kapitel dazu: `wiegehts`, `nichtkein`, `janeindoch`, `nochschon`, `zahlen67`.
- **Alltag-Kapitel bisher** (🏠, 21 Stück): wiegehts, nichtkein, janeindoch, nochschon, zahlen67, imcafe, verabredung, apotheke, busbahn, anrufen, habensein (Perfekt mit **sein**, neu gegenüber dem Buch), wochenende, wuensche, formular, wohnungssuche, nachbarn, haushalt, kochen, supermarkt, gefuehle, verwechslung. Neue Alltag-Themen vorher damit abgleichen, damit nichts doppelt entsteht.
- **`verwechslung`** ist ein großes Wiederholungs-Kapitel (`n:15`, über 50 Aufgaben) mit Wörtern, die Mimi verwechselt: Montag / morgen / der Morgen, noch / nicht / nichts / nie, doch ↔ noch, am / um / im, schon / schön, Kuchen / Küche / kochen, kennen / können / wissen, sie / Sie / ihr / Ihr, Uhr / Stunde. Neue Verwechslungen, die Besart meldet, dort als Folie + Aufgaben ergänzen (Wiederholung von Stoff aus anderen Kapiteln ist dort ausdrücklich erwünscht). Bei Lücken, wo zwei Optionen grammatisch gingen, entscheidet ein `h` mit dem Sinn (z. B. „⏳ ende“).
- Jedes Buch hat ein `final:true`-Kapitel am Ende (testet nur sein eigenes Buch). Kapitel eines neuen Buches kommen **hinter** das Finale des alten.
- Die Karte rendert immer die ganze Reise, sichtbar sind aber nur die letzten 2 und nächsten 3 Schritte um den aktiven Schritt (hervorgehoben mit „📍 Je këtu“). Davor und danach liegen Faltbereiche (`#fold-up`, `#fold-down`), die an Ort und Stelle aufgehen, ohne dass der aktive Schritt verrutscht (`mapFold`). Die Lektions-Leiste (L1, L2 …) gleitet zu einer Lektion (`mapJump`). Kein Karten-/Karussell-Design: Es soll eine Reise bleiben.

### Kapitel-Felder

```
id (nie ändern!), band?, lek (Zahl = Buch-Lektion, '🏠' = Alltag), unit?, emoji, color, added?, sq, de, desc, tip,
lesson:[Folien], nouns:[[Artikel, Wort, Albanisch]], words:[[Deutsch, Albanisch]], items:[Aufgaben]
hear:[[Satz, richtige Bedeutung, falsch, …]] (🎧 Pflicht, siehe „Hören“)
optional: read (Lesetext), clocks:true, writeWords:true, mix:{vocab, write, order}, n (Fragen pro Runde), noGen, final
```

Aus `nouns`/`words` erzeugt die App automatisch Wortfragen (der/die/das, Schreiben, Bedeutung, Hören).

### Folien (`lesson`)

```
{ t, d, p, th, table, say, tr, ex:[[de, sq]], clocks:[[h, m, text]], fix:[[falsch, richtig, Erklärung]], tip }
```
- `say`: welche Tabellenspalte beim Antippen gesprochen wird (Zahl, `-1` = nichts, `'join'` = ganze Zeile).
- `tr`: albanische Übersetzung pro Tabellenzelle, gleiche Form wie `table` (leere Zellen `''`).
- `fix`: „Kujdes! 👀“-Folie mit **Mimis echten Fehlern** aus Buch/Test.

### Aufgaben (`items`)

| type | Felder |
|---|---|
| `gap` | `s:'… ___ …', o:[], a, h?, e, full?, row?` |
| `mc` | `q, o:[], a, e, say?, speakQ?, row?, h?, read?` |
| `order` | `de, sq` (Wörter) oder `parts:[…], cue:'a – b – c'` (Bausteine wie im Buch) |
| `match` | `pairs:[[links, rechts]]` (beide Seiten eindeutig) |
| `cloze` | `text:'Ich [[bin|b]] …'`, `bank?:[]`; Varianten mit `;`, Hinweis nach `|` |
| `table` | `th, rows:[[Person, Form, gegeben?]]` |
| `letters` | `s:'… ___', a, mix` (Buchstabensalat, `mix` = gleiche Buchstaben) |
| `sort` | `cats:[], items:[[Wort, Kategorie]]` |

Gemeinsam: `psq`/`pde` (Überschrift), `topic` (für „Pikat e dobëta“: z. B. `satz`, `artikel`, `ein`, `modal`, `perfekt`, `zeit`, `wfragen`, `subjekt`, `trennbar`, `zahlen`, `lesen`, `hoeren`, siehe `TOPICS` in `app.js`), `read:true` (zeigt den `read`-Text des Kapitels über der Frage), `read:[1]` bzw. `read:[2,3]` (zeigt nur diese Abschnitte des `read`-Texts; Abschnitte sind durch eine Leerzeile `<br><br>` getrennt, gezählt ab 0), `row:true` (Optionen nebeneinander, nicht gemischt).

## 🎧 Hören: Höraufgaben gehören immer dazu

Mimi soll Deutsch nicht nur lesen, sondern **verstehen, was sie hört, und darauf antworten**. Darum hat **jede Runde Höraufgaben**: Sie hört nur Deutsch (der Text ist nicht sichtbar) und tippt an, was gesagt wurde, **mal auf Deutsch, mal auf Albanisch**.

- **So sieht es aus:** farbige Karte „🎧 Dëgjim · Höraufgabe“ mit großem ▶-Knopf, Schallwellen, solange gesprochen wird, und den Knöpfen „🔁 Nochmal“ und „🐢 Langsam“. Die Aufgabe spielt beim Öffnen automatisch ab. Nach der Antwort zeigt die App immer, was gesagt wurde und was es heißt. 💡 rät: noch einmal langsam hören.
- **Die Arten** (`lk` an der `listen`-Aufgabe):

| `lk` | Mimi hört | sie tippt an | entsteht automatisch aus |
|---|---|---|---|
| `wde` | ein Wort | das deutsche Wort | `nouns`/`words` |
| `wsq` | ein Wort | die albanische Bedeutung | `nouns`/`words` |
| `sde` | einen Satz | den deutschen Satz | `order`-Aufgaben (`de`) und Beispielen `ex` der Folien |
| `ssq` | einen Satz | die albanische Bedeutung | `order`-Aufgaben mit `sq` |
| `ans` | eine Frage | die passende Antwort | `mc` mit `speakQ:true, topic:'dialog'` |
| `sinn` | einen Satz | **was er bedeutet**, in anderen Worten (Deutsch oder Albanisch) | `hear` am Kapitel (von Hand geschrieben) |

- **`sinn` ist die wichtigste Art**: Mimi muss verstehen, nicht nur wiedererkennen. Beispiel: 🎧 „Anna hat gegessen.“ → ● „Anna ist schon satt.“ ○ „Anna will essen.“ ○ „Anna hat geduscht.“ ○ „Anna kocht gerade.“
  Format am Kapitel: `hear:[['Gehörter Satz.', 'richtige Bedeutung', 'falsch', 'falsch', 'falsch'], …]`
  - Die richtige Antwort ist **eine Umschreibung oder Erklärung**, keine Wort-für-Wort-Übersetzung (dafür gibt es `ssq`). Etwa die Hälfte auf Deutsch, die andere Hälfte auf Albanisch.
  - Die falschen Antworten sind **nah dran**: gleiche Wörter, aber eine andere Zeit (will essen ↔ hat gegessen), Person (ich ↔ er), Richtung (Wo ↔ Wohin), Zahl (halb acht ↔ 8:30), Rolle (den Mann ↔ der Mann) oder ein ähnliches Verb. Genau eine Antwort darf passen.
  - Nur Wörter und Grammatik, die Mimi bis zu diesem Kapitel kennt. Im Satz kein `…`, keine Klammern. Albanisch mit „Personi …“ oder ohne Pronomen, wenn das Geschlecht offen ist.
- **Automatisch überall** (`withListening` in `app.js`): Jede Kapitel-, Übungs-, Finale- und Hausaufgabenrunde bekommt **mindestens 2 Höraufgaben: eine `sinn`, einen ganzen Satz (`sde`/`ssq`/`ans`) und Wörter, falls es noch zu wenige sind**. Sie kommen **zusätzlich** dazu und ersetzen nichts (die Runde wird 2–3 Fragen länger): in gemischten Runden an zufälliger Stelle, bei Buch-Reihenfolge (`seq`) am Ende. Hat ein Kapitel oder Hausaufgaben-Teil zu wenig Material, nimmt die App die Kapitel derselben Lektion, bei Teilen ohne `lek` die letzten Kapitel, die Mimi auf der Reise erreicht hat. Im Wörter-Training sind `listen` (Deutsch) und `lsq` (Albanisch) feste Fragearten.
- **Höraufgaben sind Pflicht, auch bei Ton aus (🔇).** Der Schalter stoppt nur das automatische Vorlesen; in der Hörkarte steht dann „🔇 Shtyp ▶ … · Tippe auf ▶“ und Mimi startet den Ton selbst. Nur ein Browser ganz ohne Sprachausgabe bekommt keine Höraufgaben. Fehler bei Wort-Höraufgaben zählen beim Wort, bei Satz-Höraufgaben unter dem Thema `hoeren` („Dëgjimi“).

**Pflicht für neue Inhalte**, damit Hören und Antworten immer im Aufgabenset ist:

- Jedes **neue Kapitel** bekommt **3–4 `hear`-Sätze** zum Stoff des Kapitels (siehe `sinn` oben).
- Jedes **neue Kapitel** hat `nouns`/`words` und **mindestens 3 `order`-Sätze mit `sq`**, kurz und alltagsnah (höchstens 64 Zeichen, ohne `/`, `…`, ` – ` und lange Zahlen; sonst nimmt die App sie nicht zum Hören). Daraus entstehen die Satz-Höraufgaben. `node tools/validate.js` meldet neue Kapitel mit weniger als 2 solchen Sätzen oder weniger als 3 `hear`.
- **Dialoge** aus dem Buch („Was antwortest du?“) als `mc` mit `speakQ:true, topic:'dialog'` anlegen, dann werden sie auch zu „Hör die Frage und antworte“. Nur eine Antwort darf passen, sonst ein `h` (es erscheint in der Hörkarte).
- **Beispielsätze** in Folien (`ex`) liefern zusätzliche deutsche Hörsätze.
- **Hausaufgaben-Teile** bleiben wie im Buch; ihre Höraufgaben kommen automatisch am Ende dazu (aus dem Set oder der Lektion).
- **Neue Wörter** brauchen nichts extra: Wort-Höraufgaben entstehen aus ihnen von selbst.
- Eine **feste** Höraufgabe nur, wenn etwas Bestimmtes gehört werden soll (z. B. ein Hörtext, der im Buch abgedruckt ist): `{type:'listen', lk:'ssq', psq, pde, say:'deutscher Satz', o:[…], a, e}`. `say` wird nur vorgelesen, nie angezeigt; `o`/`a` auf Deutsch (`wde`/`sde`/`ans`) oder Albanisch (`wsq`/`ssq`).
- Prüfen: In der Testrunde muss jede neue Runde mindestens 2 Höraufgaben haben, davon eine `sinn` und mindestens 1 Satz; alle mit Antwort in den Optionen und ohne doppelte Optionen.

## Sprüche: Lob, Liebe, Mut (`app.js`, ganz oben)

Die Sprüche stehen als Listen ganz oben in `app.js`. **Besart schreibt sie selbst**, in seinem Albanisch (Gheg, z. B. „Te due zemrush“, „mundesh ma mir“): nie korrigieren oder umformulieren, nur übernehmen.

| Liste | Wann Mimi sie sieht |
|---|---|
| `PRAISE` | bei jeder richtigen Antwort ein zufälliger Lobspruch `[Albanisch, Deutsch]` oder nur `[Text]` |
| `LOVE` | 1–2 Liebessprüche pro Sitzung (neue Sitzung nach 30 Min. Pause): kleines Herz-Schild nach 3–8 Antworten, manchmal groß bei einer langen Glückssträhne oder am Rundenende |
| `LOVE_RARE` | wie `LOVE`, aber selten (15 % der Liebessprüche) |
| `CHEER` | Mut-Spruch mit 💪 nach 2 falsch beantworteten Fragen in Folge (dann alle 3 weiteren), höchstens einmal in 10 Antworten |
| `LEVELS` | Level-Namen `[Albanisch, Deutsch]` |

Alle Listen sind Arrays; die App wählt mit `rnd(…)` zufällig einen Eintrag. Neue Sprüche einfach in die passende Liste schreiben.

⚠ **Komma nicht vergessen**, auch am Zeilenende zwischen zwei Einträgen. Ohne Komma ist es trotzdem gültiges JavaScript (`node --check` merkt nichts), aber `['a']\n['b','c']` wird als Zugriff gelesen: Einträge verschwinden und ein leerer kommt dazu, über den die App stolpert. `node tools/validate.js` prüft die Listen und meldet „Eintrag … ist leer oder kaputt (fehlt ein Komma?)“. Wenn Besart Sprüche selbst ergänzt hat: immer den Validator laufen lassen und Fehler wie diesen reparieren, ohne seinen Text zu ändern.

## Hausaufgaben (`homework.js`)

- Ein Set: `{ id, date, emoji, sq, de, badge?:[sq, de], parts:[…] }`. Die Teile haben das Kapitelformat plus `book:['faqe 75 · ushtrimi 1','S. 75 · Üb. 1']`.
- **Das neueste Set ohne `shelf` ist die aktuelle Hausaufgabe** (Karte „📝 Detyrat e shtëpisë“).
- Ältere Sets wandern automatisch nach „Kapitujt“: Teile mit `lek` + `pg` erscheinen als Arbeitsbuch-Seite bei ihrer Lektion, die anderen unter „Të tjera“.
- `shelf:true` = nie aktuelle Hausaufgabe (z. B. der Block „📖 Fletorja e ushtrimeve“).
- `seq:true` = Fragen in Buch-Reihenfolge. Test-Teil: `test:true, pass:80, n:20, from:'id'` (ein Versuch, kein 💡).

## Wörter (`words.js`) und Spickzettel (`spick.js`)

- `WORDS`: Themen `{ id, emoji, color, added?, sq, de, nouns, words }`. Neue Wörter ins **passende Thema**, sonst ein neues Thema.
- **Neue Wörter bekommen ihr Datum als letztes Element**: `['der','Bus','autobusi','2026-10-30']` bzw. `['mieten','marr me qira','2026-10-30']` (siehe „E RE“ unten).
- `SPICK`: Abschnitte im Folienformat plus `id` und `chip` (Sprungleiste). **Schlank halten**: nur das Wichtigste, lieber eine Zeile in einem bestehenden Abschnitt ergänzen als einen neuen anlegen.

## „E RE“: alles Neue wird 24 Stunden markiert

Mimi soll sofort sehen, was neu ist. Darum bekommt **alles Neue** eine Markierung, die nach 24 Stunden verschwindet:

| Was | Wie markieren | Wo Mimi „E RE“ sieht |
|---|---|---|
| Kapitel | `added:'JJJJ-MM-TTTHH:MM'` | Reise, „Kapitujt“, Kapitelblatt, Weiter-Knopf |
| Hausaufgaben-Set | `date` und `added` | Karte „Detyrat e shtëpisë“, Hausaufgabenliste |
| Wortthema (neu) | `added` am Thema | Themenliste |
| **einzelnes neues Wort** | Datum als letztes Element (`'2026-10-30'`) | am Wort in seiner normalen Liste (nur das Schild, keine eigene Liste, kein Farbblock), Anzahl beim Thema („E RE · 8“), Knopf „🔤 Fjalët“ |

Immer **Datum mit Uhrzeit von jetzt** setzen (z. B. `'2026-10-30T16:20'`, Wörter genauso). Ein reines Datum zählt ab Mitternacht, dann ist die Markierung womöglich schon weg, wenn Mimi die App öffnet.

## Ablauf: Mimi schickt neues Material

1. **Neueste Version holen** (siehe Git unten).
2. Fotos/PDF genau lesen: Welche Seite, welche Lektion? Was war gefragt? Was hat Mimi geschrieben, was war falsch? (Lösungsfelder verschmelzen oft mit der Aufgabe; ihre albanischen Notizen am Rand zeigen, welche Wörter neu für sie waren.) Prüfen, was es schon gibt (z. B. `grep` nach Seite oder Thema), damit nichts doppelt entsteht.
3. Einordnen:
   - **Hausaufgabe / Test** → neues Set am Ende von `homework.js` (Buch-Stil, `seq:true`, „Kujdes! 👀“ mit ihren Fehlern, „Bravo“ für Richtiges).
   - **Neuer Stoff aus dem Kursbuch** → neue Kapitel in `data.js` bei ihrer Lektion (`lek`, `band`, `added`). Neue Lektion = `unit` am ersten Kapitel.
   - Meist beides: die **Hausaufgabe genau wie die Buchseiten** (eine Seite = ein Teil, `book` mit Seite/Übung), und auf der **Reise neue Kapitel**, die den Stoff erklären (Folien mit Übersetzung) und mit weiteren, eigenen Übungen festigen.
   - Lesetexte des Buches kommen als `read` ins Kapitel, Fragen dazu mit `read:[n]` oder `read:true`.
   - **Lange Lesetexte:** Der Lesekasten zeigt auf dem Handy nur etwa 400 Zeichen, der Rest muss gescrollt werden. Darum lange Texte (mehrere Personen, Anzeigen, Nachrichten, Abschnitte einer Geschichte) mit einer Leerzeile (`<br><br>`) in Abschnitte teilen. **Jede Frage zeigt mit `read:[n]` nur den Abschnitt, um den es geht** (Frage zu José → nur Josés Text; „Welche Anzeige passt zu Brenda?“ → `read:[2,3]`, Brenda und die Anzeigen). `read:true` nur, wenn die Frage wirklich den ganzen Text braucht (z. B. „Welches Hotel hat KEIN Restaurant?“). `node tools/validate.js` meldet neue lange Texte mit `read:true`.
   - **Jede Antwort muss im gezeigten Text stehen**, und jeder Name aus der Frage muss dort vorkommen (Frage „Was macht Anna?“ → im Text steht „Anna“). Keine Antwort, die man nur aus dem Buch oder der Hördatei kennt.
   - **Hörübungen aus dem Buch ohne Audio weglassen** (die Antworten lassen sich nicht sicher prüfen) und das dem Benutzer sagen. Eigene Höraufgaben entstehen trotzdem immer (siehe „🎧 Hören“): jedes neue Kapitel bekommt dafür genug kurze `order`-Sätze mit `sq`.
   - **Jede Aufgabe muss ohne Buch lösbar sein.** Was im Buch aus einem Bild, einer Karte, einem Text oder einer Hördatei kommt, braucht Kontext in der App: `read` (Text über der Aufgabe, funktioniert bei allen Aufgabentypen), `h` (z. B. die Karte als „Hamburg ☀️ 0° · …“), `bank` (Wortkasten) oder das Verb in Klammern. Ein Wortkasten (`bank`) nur, wenn ihn auch das Buch hat; sonst reicht der Text als Kontext, und freie Eingaben bekommen großzügige Varianten (`[[sehr gut;gut]]`), damit sinngemäß Richtiges zählt.
   - Was Mimi richtig hatte: Folie „Bravo, Mimoza! 🌟“. Ihre sicheren Fehler: Folie „Kujdes! 👀“ (`fix`).
4. **Neue Wörter** in `words.js` eintragen, jedes mit heutigem Datum (`node tools/validate.js` zeigt fehlende Wörter aus neuen Kapiteln; am Ende soll die Liste leer sein, bis auf Wörter, die in kein Thema passen).
5. **Spickzettel** nur ergänzen, wenn neue Grammatik dazukommt, und schlank halten.
6. Neue Grammatikthemen bei Bedarf in `TOPICS` (`app.js`) ergänzen.
7. Prüfen (siehe unten): bestehende Inhalte unverändert, alles lösbar, Screenshots der neuen Bildschirme.
8. Dem Benutzer zusammenfassen: eine Tabelle Seite → Inhalt → Mimis Einträge, was neu ist (Kapitel, Hausaufgabe, Wörter pro Thema, Spickzettel), was bewusst weggelassen wurde.

## Regeln

- **Bestehende Aufgaben nie verändern oder löschen**, außer der Benutzer verlangt es ausdrücklich. Inhalte nur ergänzen. Nach Änderungen gegen den letzten Commit vergleichen.
- **Ids nie umbenennen**: Fortschritt, Fehler und Sterne hängen an den Ids.
- **Eindeutig fragen**: Bei Dialog-Fragen („Was antwortet …?“) darf nur eine Antwort logisch passen; wenn die Lösung von der Reihenfolge in der Geschichte abhängt, gehört ein Hinweis `h` dazu (z. B. „Hera e dytë: vajza nervozohet 😤“). Gleiche albanische Übersetzung für zwei Wörter (tani = jetzt / nun) regelt die App selbst: kein solcher Ablenker, beim Schreiben zählen beide.
- Unsichere Lesarten (unleserliche Handschrift, fehlende Hördatei) nicht als Mimis Fehler darstellen, sondern als „Kujdes nga kurthet“ (typische Fallen) oder weglassen und es dem Benutzer sagen.
- Heller Modus ist Standard.
- **Erst pushen, wenn der Benutzer es sagt** (oft: „wenn du dir sicher bist, push“ → nach bestandener Prüfung pushen). Lokal ändern ist immer okay.
- Design-Wünsche erst lokal zeigen (Screenshots), pushen erst nach seinem Okay. Was ihm nicht gefällt, sauber zurücksetzen (`git checkout -- datei`) statt zu flicken.

## Prüfen

- `node --check <datei>.js` für jede geänderte Datei.
- `node tools/validate.js`: Antworten in den Optionen, `parts` ergeben `de`, Buchstabensalat, `tr`-Größen, doppelte Ids, fehlende Wörter, neue Kapitel mit zu wenig Hör-Sätzen (🎧).
- Für Bildschirm und Spielbarkeit: headless Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe --headless=new --allow-file-access-from-files --dump-dom` bzw. `--screenshot`). Eine Test-HTML lädt die fünf Skripte, ruft z. B. `start('chapter', id)` und löst jede Frage über die App-Funktionen (`pick`, `wcheck`, `ocheck`, `ccheck`, `scheck`, `mtap`).

### Stolperfallen

- Die Dateien haben teils **Windows-Zeilenenden (CRLF)**. Skripte, die Text suchen/ersetzen, zuerst auf `
` normalisieren und beim Schreiben das Original-Format beibehalten. Sonst greifen Anker nicht oder Dateien werden doppelt geschrieben. Zeilenenden sind für die App egal.
- Ohne Chrome geht auch Edge (`C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`, gleiche Schalter). Kommt aus der Bash nichts zurück, den Browser über PowerShell starten (`Start-Process … -RedirectStandardOutput datei -Wait`) und mit eigenem `--user-data-dir`. Test-Dateien (`_s.html`, `_inj.js`) danach löschen, nie committen.
- Nach dem Ändern von `app.js` im Browser mit Strg + F5 neu laden, sonst läuft die alte Version.
- Headless Chrome hat eine Mindestbreite: Screenshots mit `--window-size=500,…`, sonst wirkt das Layout fälschlich abgeschnitten. Test-Seiten müssen `style.css` laden, sonst gibt es kein Layout zum Messen.
- In Test-Skripten keine Namen verwenden, die die App global belegt (z. B. `cur`, `G`, `S`).
- **Besart bearbeitet `app.js` manchmal selbst im Editor.** Hat sein Editor noch eine alte Fassung offen, überschreibt Speichern deine neueren Änderungen. Darum vor jedem Commit `git diff` lesen: Sind nur seine gewollten Zeilen neu, oder sind eigene Reparaturen verschwunden? Dann die geprüfte Fassung nehmen und nur seine Zeilen übernehmen.
- Der Test-Browser speichert den Fortschritt in seinem Profil (`--user-data-dir`). Ein Test, der `save()` auslöst, verändert den Stand für den nächsten Test. Für Screenshots eines bestimmten Stands ein frisches Profil nehmen und den Stand im Test-Skript selbst setzen.
- Größe: Stand Ende Oktober ~525 KB (~143 KB komprimiert). Erst ab etwa 2–3 MB lohnt es sich, die Inhalte pro Buch aufzuteilen.

## Git

- Repo: GitHub `besarti96/MimiLerntDeutsch`, Branch `main`, deployt über GitHub Pages (`besarti96.github.io/MimiLerntDeutsch`). Der lokale Ordner ist auf jedem Rechner anders (z. B. `C:\Users\bjashari\Project\MimiLerntDeutsch` oder `C:\Users\b-e-s\projekte\mimi-deutsch`).
- **Neuer Rechner:** `git clone https://besarti96@github.com/besarti96/MimiLerntDeutsch.git`, dann diese Datei lesen, `node tools/validate.js` laufen lassen und `index.html` im Browser öffnen. Mehr braucht es nicht (kein Build, keine Pakete, nur Node für die Prüfung).
- Auf diesem Rechner ist Git standardmäßig mit dem Arbeitskonto angemeldet, das **keine Rechte** auf das Repo hat. Deshalb immer mit der Adresse samt Benutzer:
  - holen: `git fetch https://besarti96@github.com/besarti96/MimiLerntDeutsch.git main` und dann `git merge --ff-only FETCH_HEAD`
  - pushen: `git push https://besarti96@github.com/besarti96/MimiLerntDeutsch.git main`
- Commit-Nachrichten auf Deutsch, kurz, was sich für Mimi ändert.
