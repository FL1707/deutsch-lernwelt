# Deutsch-Lernwelt – Märchen und Grammatik

Lernplattform für Deutsch (Klasse 5), aufgebaut wie die NaWi-Lernwelt.

**Märchen:** Märchenmerkmale · Die Bienenkönigin · Die Sterntaler (mit Vergleich) · Die Brüder Grimm
**Grammatik:** Nomen und Artikel · Pronomen · Präpositionen · Adjektive und Komparation · Verben konjugieren · Die Tempora

Jedes Kapitel hat Lernteil, Übungen, Lernkarten und Kapiteltest. Dazu kommt ein großer Abschlusstest (50 Aufgaben, 35 Minuten, mit Note). Die Trainer (♾️) erzeugen jedes Mal neue Aufgaben.

Die Seite besteht aus einer Datei (`index.html`). Der Fortschritt wird nur im Browser des Geräts gespeichert.

**Ändern:** Inhalte in `quellcode/content.js`, Wortlisten in `quellcode/drills.js`, Zeichnungen in `quellcode/diagrams.js`. Danach im Ordner `quellcode/` den Befehl `python3 build.py` ausführen.

Die Märchentexte (`quellcode/maerchen.js`) stammen von Jacob und Wilhelm Grimm (gemeinfrei) und stehen in heutiger Rechtschreibung. Alle Merksätze und Übungen sind selbst formuliert.
