# Deutsch-Lernwelt – Märchen und Grammatik

> **Umgezogen:** Die Seite gehört jetzt zur [Schul-Lernwelt](https://fl1707.github.io/schul-lernwelt/) (Repository [schul-lernwelt](https://github.com/FL1707/schul-lernwelt)). `index.html` leitet nur noch dorthin um. Bitte hier nichts mehr neu bauen, sonst überschreibt `build.py` die Umleitung.

Lernplattform für Deutsch (Klasse 5), aufgebaut wie die NaWi-Lernwelt.

**Märchen:** Märchenmerkmale · Die Bienenkönigin · Die Sterntaler (mit Vergleich) · Die Brüder Grimm
**Grammatik:** Nomen und Artikel · Pronomen · Präpositionen · Adjektive und Komparation · Verben konjugieren · Die Tempora

Jedes Kapitel hat Lernteil, Übungen und Kapiteltest. Die Lernkarten sind als zwei Karten-Runden Stationen auf dem Lernweg. Dazu kommt ein großer Abschlusstest (53 Aufgaben, 40 Minuten, mit Note). Die Trainer (♾️) erzeugen jedes Mal neue Aufgaben.

Die Seite besteht aus einer Datei (`index.html`). Der Fortschritt wird nur im Browser des Geräts gespeichert.

**Klassenarbeit:** Termin, Reihenfolge der Kapitel und der Plan auf der Startseite stehen in `quellcode/klassenarbeit.js`, die Pflichtstationen in `PFLICHT` in `quellcode/heft.js`.

**Pong:** Jede neu geschaffte Station bringt einen Viertel-Credit, jeder Kapiteltest einmalig 3 Credits ab 8 richtigen Antworten (`quellcode/pong.js`). Ein Spiel kostet 1 Credit.

**Puzzle:** 40 Teile, 29 aus Überraschungen auf den Lernwegen und 11 aus den Kapiteltests (`quellcode/puzzle.js`). Das Bild steht in `quellcode/heldenbild.js` (Querformat, 8 × 5 Teile).

**Lernweg:** Die Pflichtübungen eines Kapitels sind Stationen auf einem Weg (`quellcode/lernweg.js`), die sich nacheinander öffnen. Der Kapiteltest öffnet sich am Ziel. In der Elternansicht lässt sich für jedes Kind alles freischalten.

**Ändern:** Inhalte in `quellcode/content.js`, Übungen zum Arbeitsheft in `quellcode/heft.js`, Wortlisten in `quellcode/drills.js`, Zeichnungen in `quellcode/diagrams.js`. Danach im Ordner `quellcode/` den Befehl `python3 build.py` ausführen.

Die Märchentexte (`quellcode/maerchen.js`) stammen von Jacob und Wilhelm Grimm (gemeinfrei) und stehen in heutiger Rechtschreibung. Alle Merksätze und Übungen sind selbst formuliert.
