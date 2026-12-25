// ================= INHALTE: Deutsch – Märchen und Grammatik =================
// Märchentexte: Brüder Grimm, Kinder- und Hausmärchen, Ausgabe 1857 (gemeinfrei), Rechtschreibung angepasst.
// Fragetypen:  mc = Auswahl (die erste Antwort ist richtig, sie wird gemischt), open = freie Antwort mit Schlüsselwörtern, inn = genaue Antwort
// Übungstypen: quiz, sort, order, label, pick {falsch|*richtig}, gap [Lösung|auch richtig], mark (*Wort antippen), write, drill (Trainer)
const mc = (q, ...opts) => ({ t:"mc", q, opts, a:0 });
const open = (q, keys, muster, min) => Object.assign({ t:"open", q, keys, muster }, min ? { min } : {});
const inn = (q, ...a) => ({ t:"in", q, a });
const P_ = (pts, task) => Object.assign({}, task, { pts });

const TOPIC = { title:"Märchen und Grammatik", emoji:"👑", key:"maerchen-grammatik" };

const CHAPTERS = [
// ================================================================ 1
{
  id:"maerchen", group:"Märchen", emoji:"🏰", color:"#7b2d5b", title:"Märchenmerkmale", short:"Woran erkennst du ein Märchen?",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Ort und Zeit</b> sind unbestimmt: „Es war einmal …“, „in einem Wald“.</li>
    <li>Die <b>Figuren</b> sind Typen: König, Prinzessin, Hexe, armes Kind. Oft haben sie keinen Namen.</li>
    <li>Es gibt <b>Gegensätze</b>: gut – böse, arm – reich, klug – dumm, fleißig – faul.</li>
    <li>Die Hauptfigur muss <b>Aufgaben oder Prüfungen</b> bestehen.</li>
    <li>Es passiert <b>Wunderbares</b>: Zauber, Verwandlungen, sprechende oder helfende Tiere.</li>
    <li><b>Magische Zahlen</b> kommen vor: 3, 7, 12, 13.</li>
    <li>Am Ende <b>siegt das Gute</b>. Das Gute wird belohnt, das Böse oft bestraft.</li>
    <li>Oft gibt es feste <b>Formeln und Verse</b>: „Spieglein, Spieglein an der Wand …“</li>
  </ul></div>
  <div class="box def">Ein <b>Märchen</b> ist eine erfundene Geschichte, in der wunderbare Dinge ganz selbstverständlich geschehen. <b>Volksmärchen</b> wurden lange mündlich weitererzählt, bevor jemand sie aufschrieb. Niemand weiß, wer sie erfunden hat.</div>
  <h3>Merkmale mit Beispielen</h3>
  <table class="tbl fintbl"><tr><th>Merkmal</th><th>Beispiel</th></tr>
    <tr><td>Anfangsformel</td><td>Es war einmal … / Vor langer Zeit …</td></tr>
    <tr><td>Schlussformel</td><td>Und wenn sie nicht gestorben sind, dann leben sie noch heute.</td></tr>
    <tr><td>Magische Zahl</td><td>drei Aufgaben, sieben Zwerge, zwölf Brüder</td></tr>
    <tr><td>Zauber</td><td>Der Prinz wird in einen Frosch verwandelt.</td></tr>
    <tr><td>Magischer Gegenstand</td><td>der sprechende Spiegel, das Tischlein deck dich</td></tr>
    <tr><td>Vers</td><td>Knusper, knusper, Knäuschen, wer knuspert an meinem Häuschen?</td></tr></table>
  <div class="box tip">💡 <b>Achtung:</b> Nicht jedes Märchen hat alle Merkmale! „Die Bienenkönigin“ beginnt zum Beispiel nicht mit „Es war einmal“. Prüfe, welche Merkmale du findest, und belege sie mit einer Textstelle.</div>`,
  practice:[
    { type:"sort", id:"m1", title:"Typisch Märchen?", prompt:"Passt das zu einem Märchen oder nicht?", cats:[["ja","👑 typisch Märchen"],["nein","📰 nicht typisch"]],
      items:[["Es war einmal …","ja"],["Am 12. Mai 2024 in Berlin …","nein"],["ein sprechender Wolf","ja"],["drei Wünsche","ja"],["ein genauer Wetterbericht","nein"],["Das Gute siegt.","ja"],["eine böse Stiefmutter","ja"],["Quellenangaben und Statistiken","nein"],["ein verzaubertes Schloss","ja"],["ein Interview mit einem Fußballer","nein"]] },
    { type:"sort", id:"m2", title:"Welches Merkmal ist das?", prompt:"Ordne jedes Beispiel dem passenden Merkmal zu.", cats:[["f","Formel oder Vers"],["z","magische Zahl"],["w","Zauber und Wunder"],["g","Gegensatz"]],
      items:[["Und wenn sie nicht gestorben sind …","f"],["Rapunzel, Rapunzel, lass dein Haar herunter!","f"],["sieben Geißlein","z"],["drei Aufgaben","z"],["zwölf Brüder","z"],["Ein Prinz wird zum Frosch.","w"],["Ein Spiegel kann sprechen.","w"],["die fleißige und die faule Tochter","g"],["der arme Müller und der reiche König","g"]] },
    { type:"quiz", id:"m3", title:"Fragen zu den Merkmalen", questions:[
      open("Wie lautet die bekannteste Anfangsformel?", [["es war einmal"]], "Es war einmal …"),
      mc("Welche Zeitangabe passt zu einem Märchen?","Vor langer, langer Zeit","Am Montag um 8 Uhr","Im Jahr 1998","Gestern nach der Schule"),
      open("Nenne zwei magische Zahlen im Märchen.", [["=3","=drei","=7","=sieben","=12","=zwoelf","=13","=dreizehn"]], "Zum Beispiel 3 und 7 (auch 12 und 13).", 2),
      mc("Wie sind die Figuren im Märchen?","Typen wie König, Hexe oder armes Kind","Genau beschriebene echte Personen","Immer nur Tiere","Berühmte Leute aus der Geschichte"),
      open("Wer siegt am Ende eines Märchens meistens?", [["gut"]], "Das Gute."),
      mc("Was muss die Hauptfigur oft tun?","Aufgaben oder Prüfungen bestehen","Einen Zeitungsartikel schreiben","Ihren genauen Wohnort nennen","Eine Rechnung bezahlen"),
      open("Wie wurden Volksmärchen lange Zeit weitergegeben?", [["muendlich","erzaehl","weitererzaehl"]], "Mündlich – man hat sie weitererzählt."),
      mc("Welcher Gegensatz ist typisch für Märchen?","gut und böse","laut und eckig","früh und nass","Montag und Freitag"),
      open("Nenne einen magischen Gegenstand oder einen Zauber aus einem Märchen.", [["spiegel","tisch","frosch","verwandel","verzauber","zauber","stein","schlaf","gold","esel","knueppel","kugel","taler","stern","apfel","spindel","schuh","lampe","ring","brunnen","haar","feder"]], "Zum Beispiel der sprechende Spiegel bei Schneewittchen."),
      mc("Was gilt für die Merkmale?","Nicht jedes Märchen hat alle Merkmale","Jedes Märchen hat genau drei Merkmale","Märchen haben keine Merkmale","Alle Märchen beginnen gleich") ]},
    { type:"pick", id:"m4", title:"Tippe das richtige Wort an", prompt:"Nur ein Ausdruck passt.", lines:[
      "Ort und Zeit sind im Märchen {genau angegeben|*unbestimmt}.","Oft kommen magische {*Zahlen|Rechnungen} wie 3 und 7 vor.","Die Hauptfigur muss {*Prüfungen|Interviews} bestehen.","Wunderbare Dinge geschehen {nie|*ganz selbstverständlich}.","Am Ende siegt {*das Gute|der Zufall}.","„Spieglein, Spieglein an der Wand“ ist ein {*Vers|Datum}."] },
    { type:"mark", id:"m5", title:"Merkmale im Text finden", prompt:"Tippe die sechs Wörter an, die besonders typisch für Märchen sind: zwei Figuren, eine Zahl, zwei Wörter für Zauber und ein magisches Tier.", lines:["Ein armer *König hatte *drei Töchter.","Die jüngste wurde von einer *Hexe *verwünscht.","Da half ihr ein *sprechender *Fuchs."] },
    { type:"quiz", id:"m6", extra:true, title:"Welches Märchen ist es?", questions:[
      mc("Zwei Geschwister finden im Wald ein Haus aus Brot und Kuchen.","Hänsel und Gretel","Rapunzel","Frau Holle","Dornröschen"),
      mc("Eine goldene Kugel fällt in den Brunnen.","Der Froschkönig","Aschenputtel","Die Bremer Stadtmusikanten","Rumpelstilzchen"),
      mc("Alle schlafen hundert Jahre.","Dornröschen","Rotkäppchen","Hans im Glück","Der Froschkönig"),
      mc("Vier alte Tiere vertreiben die Räuber aus einem Haus.","Die Bremer Stadtmusikanten","Der Wolf und die sieben Geißlein","Die Bienenkönigin","Frau Holle"),
      mc("Eine Königin fragt jeden Tag ihren Spiegel.","Schneewittchen","Sterntaler","Rapunzel","Hänsel und Gretel"),
      mc("Ein Männchen kann Stroh zu Gold spinnen.","Rumpelstilzchen","Das tapfere Schneiderlein","Die Bienenkönigin","Dornröschen") ]},
    { type:"write", id:"m7", extra:true, title:"Schreibe einen Märchenanfang", prompt:"Schreibe den Anfang eines eigenen Märchens (mindestens vier Sätze). Benutze eine Anfangsformel, eine typische Figur und eine magische Zahl. Schreibe im Präteritum.", keywords:["Anfangsformel","König","drei Aufgaben","Zauber","verwunschener Wald"],
      muster:"Es war einmal ein armer Müllerssohn, der lebte am Rande eines großen Waldes. Eines Tages begegnete ihm ein kleiner Zwerg. Der Zwerg sprach: „Ich gebe dir drei Aufgaben. Wenn du sie löst, wird der Zauber gebrochen und das Schloss ist erlöst.“ Da machte sich der Müllerssohn auf den Weg." } ],
  cards:[["Volksmärchen","Wurde lange mündlich weitererzählt und später aufgeschrieben. Der Verfasser ist unbekannt."],["Anfangsformel","Es war einmal …"],["Schlussformel","Und wenn sie nicht gestorben sind, dann leben sie noch heute."],["Magische Zahlen","3, 7, 12, 13"],["Figuren im Märchen","Typen, oft ohne Namen: König, Prinzessin, Hexe, armes Kind"],["Gegensätze","gut – böse, arm – reich, klug – dumm, fleißig – faul"],["Ort und Zeit","Sie sind unbestimmt."],["Das Wunderbare","Zauber, Verwandlungen, sprechende Tiere, magische Gegenstände"],["Ende des Märchens","Das Gute siegt und wird belohnt."]],
  test:[
    open("Mit welcher Formel beginnen viele Märchen?", [["es war einmal"]], "Es war einmal …"),
    open("Nenne drei Märchenmerkmale.", [["formel","es war einmal","zahl","zauber","wunder","sprechend","tier","gut","boese","gegensa","pruefung","aufgabe","unbestimmt","ort","zeit","vers","koenig","hexe","verwand","figur","ende"]], "Zum Beispiel: unbestimmter Ort und unbestimmte Zeit, magische Zahlen, Zauber und Wunder, Prüfungen, das Gute siegt.", 3),
    mc("Was ist ein Volksmärchen?","Eine lange mündlich weitererzählte Geschichte","Ein Bericht über ein wahres Ereignis","Ein Theaterstück über ein Volk","Ein Gedicht von Goethe"),
    mc("Welche Zahl ist KEINE typische Märchenzahl?","58","3","7","12"),
    mc("Welcher Satz passt am besten in ein Märchen?","Der Frosch sprach zur Königstochter.","Der Bus fährt um 7:45 Uhr ab.","Laut Umfrage essen viele gern Pizza.","Man nehme 200 g Mehl."),
    open("Was passiert am Ende mit dem Guten?", [["sieg","belohn","gewinn","gluecklich"]], "Es siegt und wird belohnt."),
    mc("Wo spielen Märchen?","An unbestimmten Orten wie Wald oder Schloss","Immer in Kassel","Nur in Großstädten","Auf einer Landkarte genau ablesbar"),
    mc("„Rapunzel, Rapunzel, lass dein Haar herunter!“ ist …","ein Vers","eine magische Zahl","eine Schlussformel","ein Ort"),
    open("Nenne einen typischen Gegensatz im Märchen.", [["gut","arm","klug","dumm","fleiss","schoen","jung","gross","faul"]], "Zum Beispiel gut und böse oder arm und reich."),
    mc("Warum haben viele Märchenfiguren keinen Namen?","Weil sie Typen sind, zum Beispiel der König","Weil der Text sonst zu lang wäre","Weil die Namen geheim sind","Weil sie immer Tiere sind") ]
},
// ================================================================ 2
{
  id:"bienenkoenigin", emoji:"🐝", color:"#b8730a", title:"Die Bienenkönigin", short:"Der Dummling, drei Tiere und drei Aufgaben",
  learn:`<div class="dg" data-d="schloss" data-mode="plain"></div>
  <h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Hauptfigur:</b> der jüngste Königssohn, genannt <b>Dummling</b>. Seine zwei älteren Brüder verspotten ihn.</li>
    <li>Er <b>schützt drei Tierarten</b> vor seinen Brüdern: Ameisen, Enten und Bienen.</li>
    <li>Im verzauberten Schloss gibt es <b>drei Aufgaben</b>. Wer scheitert, wird zu <b>Stein</b>.</li>
    <li>Die Tiere <b>helfen</b> ihm: Ameisen finden die 1000 Perlen, Enten holen den Schlüssel, die Bienenkönigin erkennt die jüngste Königstochter.</li>
    <li><b>Ende:</b> Der Zauber ist vorbei. Der Dummling heiratet die Jüngste und wird König.</li>
    <li><b>Das zeigt das Märchen:</b> Wer gut zu Schwächeren ist, bekommt selbst Hilfe.</li>
  </ul></div>
  <details class="story" open><summary>📖 Das Märchen lesen</summary>
  <p>Zwei Königssöhne gingen einmal auf Abenteuer und gerieten in ein wildes, wüstes Leben, sodass sie gar nicht wieder nach Haus kamen. Der jüngste, welcher der Dummling hieß, machte sich auf und suchte seine Brüder. Aber wie er sie endlich fand, verspotteten sie ihn, dass er mit seiner Einfalt sich durch die Welt schlagen wollte, und sie zwei könnten nicht durchkommen und wären doch viel klüger.</p>
  <p>Sie zogen alle drei miteinander fort und kamen an einen Ameisenhaufen. Die zwei ältesten wollten ihn aufwühlen und sehen, wie die kleinen Ameisen in der Angst herumkröchen und ihre Eier forttrügen, aber der Dummling sagte: „Lasst die Tiere in Frieden, ich leid’s nicht, dass ihr sie stört.“ Da gingen sie weiter und kamen an einen See, auf dem schwammen viele, viele Enten. Die zwei Brüder wollten ein paar fangen und braten, aber der Dummling ließ es nicht zu und sprach: „Lasst die Tiere in Frieden, ich leid’s nicht, dass ihr sie tötet.“ Endlich kamen sie an ein Bienennest, darin war so viel Honig, dass er am Stamm herunterlief. Die zwei wollten Feuer unter den Baum legen und die Bienen ersticken, damit sie den Honig wegnehmen könnten. Der Dummling hielt sie aber wieder ab und sprach: „Lasst die Tiere in Frieden, ich leid’s nicht, dass ihr sie verbrennt.“</p>
  <p>Endlich kamen die drei Brüder in ein Schloss, wo in den Ställen lauter steinerne Pferde standen, auch war kein Mensch zu sehen, und sie gingen durch alle Säle, bis sie vor eine Tür ganz am Ende kamen, davor hingen drei Schlösser; es war aber mitten in der Türe ein Lädlein, dadurch konnte man in die Stube sehen. Da sahen sie ein graues Männchen, das an einem Tisch saß. Sie riefen es an, einmal, zweimal, aber es hörte nicht; endlich riefen sie zum dritten Mal, da stand es auf, öffnete die Schlösser und kam heraus. Es sprach aber kein Wort, sondern führte sie zu einem reich besetzten Tisch; und als sie gegessen und getrunken hatten, brachte es einen jeden in sein eigenes Schlafgemach.</p>
  <p>Am andern Morgen kam das graue Männchen zu dem ältesten, winkte und leitete ihn zu einer steinernen Tafel, darauf standen drei Aufgaben geschrieben, wodurch das Schloss erlöst werden könnte. Die erste war: In dem Wald unter dem Moos lagen die Perlen der Königstochter, tausend an der Zahl, die mussten aufgesucht werden, und wenn vor Sonnenuntergang noch eine einzige fehlte, so ward der, welcher gesucht hatte, zu Stein. Der älteste ging hin und suchte den ganzen Tag, als aber der Tag zu Ende war, hatte er erst hundert gefunden; es geschah, wie auf der Tafel stand, er ward in Stein verwandelt. Am folgenden Tag unternahm der zweite Bruder das Abenteuer; es ging ihm aber nicht viel besser als dem ältesten, er fand nicht mehr als zweihundert Perlen und ward zu Stein.</p>
  <p>Endlich kam auch an den Dummling die Reihe, der suchte im Moos, es war aber so schwer, die Perlen zu finden, und ging so langsam. Da setzte er sich auf einen Stein und weinte. Und wie er so saß, kam der Ameisenkönig, dem er einmal das Leben erhalten hatte, mit fünftausend Ameisen, und es währte gar nicht lange, so hatten die kleinen Tiere die Perlen miteinander gefunden und auf einen Haufen getragen. Die zweite Aufgabe aber war, den Schlüssel zu der Schlafkammer der Königstochter aus der See zu holen. Wie der Dummling zur See kam, schwammen die Enten, die er einmal gerettet hatte, heran, tauchten unter und holten den Schlüssel aus der Tiefe.</p>
  <p>Die dritte Aufgabe aber war die schwerste: Aus den drei schlafenden Töchtern des Königs sollte die jüngste und die liebste herausgesucht werden. Sie glichen sich aber vollkommen und waren durch nichts verschieden, als dass sie, bevor sie eingeschlafen waren, verschiedene Süßigkeiten gegessen hatten, die älteste ein Stück Zucker, die zweite ein wenig Sirup, die jüngste einen Löffel voll Honig. Da kam die Bienenkönigin von den Bienen, die der Dummling vor dem Feuer geschützt hatte, und versuchte den Mund von allen dreien, zuletzt blieb sie auf dem Mund sitzen, der Honig gegessen hatte, und so erkannte der Königssohn die rechte.</p>
  <p>Da war der Zauber vorbei, alles war aus dem Schlaf erlöst, und wer von Stein war, erhielt seine menschliche Gestalt wieder. Und der Dummling vermählte sich mit der jüngsten und liebsten und ward König nach ihres Vaters Tod; seine zwei Brüder aber erhielten die beiden andern Schwestern.</p>
  <p class="small">Brüder Grimm, Kinder- und Hausmärchen Nr. 62. Rechtschreibung angepasst.</p></details>
  <h3>Schwierige Wörter</h3>
  <table class="tbl fintbl"><tr><td>Einfalt</td><td>Man hält jemanden für nicht besonders klug.</td></tr><tr><td>ich leid’s nicht</td><td>Ich erlaube es nicht.</td></tr><tr><td>Lädlein</td><td>kleiner Fensterladen</td></tr><tr><td>er ward</td><td>er wurde</td></tr><tr><td>es währte nicht lange</td><td>es dauerte nicht lange</td></tr><tr><td>sich vermählen</td><td>heiraten</td></tr></table>
  <h3>Gute Tat → Hilfe</h3>
  <table class="tbl fintbl"><tr><th>Tiere</th><th>Der Dummling verhindert …</th><th>Die Tiere helfen bei …</th></tr>
    <tr><td>🐜 Ameisen</td><td>dass der Haufen aufgewühlt wird.</td><td>Aufgabe 1: tausend Perlen finden</td></tr>
    <tr><td>🦆 Enten</td><td>dass sie gefangen und gebraten werden.</td><td>Aufgabe 2: den Schlüssel aus dem See holen</td></tr>
    <tr><td>🐝 Bienen</td><td>dass sie mit Feuer erstickt werden.</td><td>Aufgabe 3: die jüngste Königstochter erkennen</td></tr></table>`,
  practice:[
    { type:"order", id:"b1", title:"Was passiert nacheinander?", prompt:"Tippe die Ereignisse in der richtigen Reihenfolge an.", items:["Der Dummling sucht und findet seine Brüder.","Er schützt die Ameisen.","Er schützt die Enten.","Er schützt die Bienen.","Die Brüder kommen in ein stilles Schloss.","Die älteren Brüder werden zu Stein.","Die Ameisen finden die Perlen.","Die Enten holen den Schlüssel.","Die Bienenkönigin erkennt die Jüngste.","Der Zauber ist vorbei."] },
    { type:"sort", id:"b2", title:"Welches Tier gehört dazu?", prompt:"Ordne jede Aussage den richtigen Tieren zu.", cats:[["a","🐜 Ameisen"],["e","🦆 Enten"],["b","🐝 Bienen"]], items:[["Ihr Haufen soll aufgewühlt werden.","a"],["Sie sollen gebraten werden.","e"],["Unter ihrem Baum soll Feuer gelegt werden.","b"],["Sie finden tausend Perlen.","a"],["Sie holen den Schlüssel.","e"],["Ihre Königin erkennt den Honig.","b"],["Sie kommen zu fünftausend.","a"],["Sie leben auf dem See.","e"]] },
    { type:"quiz", id:"b3", title:"Fragen zum Märchen", questions:[
      open("Wie wird der jüngste Königssohn genannt?", [["dummling"]], "Dummling."),
      mc("Wie behandeln die älteren Brüder den jüngsten am Anfang?","Sie verspotten ihn","Sie beschenken ihn","Sie fürchten ihn","Sie erkennen ihn nicht"),
      open("Welche drei Tierarten schützt der Dummling?", [["ameise"],["ente"],["biene"]], "Ameisen, Enten und Bienen."),
      mc("Was steht in den Ställen des Schlosses?","Pferde aus Stein","Schlafende Kühe","Goldene Kutschen","Nichts"),
      open("Wen sehen die Brüder durch das Lädlein in der Tür?", [["maennchen","graue"]], "Ein graues Männchen."),
      open("Wie viele Perlen müssen gefunden werden?", [["tausend","1000","1.000"]], "Tausend Perlen."),
      mc("Was geschieht mit dem, der die Aufgabe nicht schafft?","Er wird zu Stein","Er schläft ein","Er wird zur Ameise","Er muss nach Hause gehen"),
      open("Wie viele Perlen findet der älteste Bruder?", [["=hundert","=100","=einhundert"]], "Nur hundert."),
      open("Woran erkennt die Bienenkönigin die jüngste Königstochter?", [["honig"]], "Am Honig, den sie vor dem Einschlafen gegessen hat."),
      mc("Was hat die älteste Königstochter gegessen?","Ein Stück Zucker","Sirup","Honig","Brot"),
      mc("Was wird am Ende aus dem Dummling?","Er heiratet die Jüngste und wird König","Er wird Imker","Er zieht allein weiter","Er wird zu Stein"),
      open("Warum helfen die Tiere dem Dummling?", [["gerettet","geholfen","geschuetz","rett","schuetz","gehol","half","dank","beschuetz","gut zu"]], "Weil er sie vorher vor seinen Brüdern geschützt hat.") ]},
    { type:"sort", id:"b4", title:"Märchenmerkmale belegen", prompt:"Welches Märchenmerkmal zeigt die Textstelle?", cats:[["z","magische Zahl"],["w","Zauber und Wunder"],["p","Prüfung"],["g","das Gute siegt"]], items:[["drei Brüder","z"],["drei Schlösser hängen vor der Tür","z"],["Menschen werden zu Stein.","w"],["Alle im Schloss schlafen verzaubert.","w"],["Die Perlen müssen vor Sonnenuntergang gefunden sein.","p"],["Er muss die jüngste Tochter erkennen.","p"],["Der freundliche Dummling wird König.","g"]] },
    { type:"gap", id:"b5", title:"Inhaltsangabe mit Lücken", prompt:"Ergänze die Lücken. Tipp: Alle Wörter stehen im Märchen.", lines:["Der jüngste Königssohn heißt [Dummling].","Er verbietet seinen Brüdern, die [Ameisen], die [Enten] und die [Bienen] zu quälen.","Im Schloss stehen auf einer steinernen Tafel drei [Aufgaben].","Zuerst müssen tausend [Perlen] im Moos gefunden werden.","Danach wird der [Schlüssel] aus dem See geholt.","Zuletzt erkennt die [Bienenkönigin] die jüngste Königstochter am [Honig]."] },
    { type:"write", id:"b6", extra:true, title:"Ist der Dummling wirklich dumm?", prompt:"Erkläre deine Meinung und belege sie mit Beispielen aus dem Märchen.", keywords:["Tiere","geschützt","Hilfe","Brüder","Aufgaben"], muster:"Der Dummling ist nicht dumm. Seine Brüder nennen ihn einfältig, aber er ist mitfühlend und schützt die Tiere. Weil er gut zu ihnen war, bekommt er bei allen drei Aufgaben Hilfe. Seine Brüder halten sich für klüger, werden aber zu Stein. Der Name passt also gar nicht zu ihm." },
    { type:"write", id:"b7", extra:true, title:"Erzähle aus der Sicht der Bienenkönigin", prompt:"Schreibe in der Ich-Form, wie du den Dummling kennengelernt und ihm geholfen hast. Schreibe im Präteritum.", keywords:["Feuer","Baum","Dummling","Königstochter","Honig"], muster:"Eines Tages kamen drei Brüder zu unserem Baum. Zwei wollten ein Feuer anzünden und uns den Honig stehlen. Doch der Dummling beschützte uns. Später hörte ich, dass er Hilfe brauchte. Ich flog ins Schloss und setzte mich auf den Mund der Königstochter, die Honig gegessen hatte." } ],
  cards:[["Dummling","Der jüngste Königssohn, die Hauptfigur"],["Drei Tierarten","Ameisen, Enten, Bienen"],["1. Aufgabe","Tausend Perlen im Moos finden – die Ameisen helfen."],["2. Aufgabe","Den Schlüssel aus dem See holen – die Enten helfen."],["3. Aufgabe","Die jüngste Königstochter erkennen – die Bienenkönigin hilft."],["Strafe","Wer scheitert, wird zu Stein."],["Zucker, Sirup, Honig","Das haben die älteste, die zweite und die jüngste Königstochter gegessen."],["Ende","Der Zauber ist vorbei. Der Dummling heiratet die Jüngste und wird König."],["Was zeigt das Märchen?","Wer gut zu Schwächeren ist, bekommt selbst Hilfe."]],
  test:[
    open("Wie heißt die Hauptfigur in „Die Bienenkönigin“?", [["dummling"]], "Der Dummling."),
    mc("Wie viele Königssöhne kommen vor?","Drei","Zwei","Sieben","Zwölf"),
    open("Welche Tiere finden die Perlen?", [["ameise"]], "Die Ameisen."),
    open("Was holen die Enten aus dem See?", [["schluessel"]], "Den Schlüssel zur Schlafkammer."),
    mc("Was wollten die Brüder mit den Bienen machen?","Sie mit Feuer ersticken und den Honig nehmen","Sie füttern","Sie in das Schloss bringen","Sie zählen"),
    mc("Wo stehen die drei Aufgaben?","Auf einer steinernen Tafel","In einem goldenen Buch","An der Stalltür","Auf einem Spiegel"),
    open("Was passiert mit den älteren Brüdern, als sie scheitern?", [["stein"]], "Sie werden zu Stein."),
    mc("Wer hat Honig gegessen?","Die jüngste Königstochter","Die älteste Königstochter","Der Dummling","Das graue Männchen"),
    mc("Welches Merkmal fehlt in „Die Bienenkönigin“?","Der Anfang „Es war einmal“","Magische Zahlen","Zauber","Prüfungen"),
    open("Was kann man aus dem Märchen lernen?", [["hilf","helf","gut","freundlich","belohn","tiere","schwach","schwaech","nett"]], "Wer gut zu anderen ist, dem wird auch geholfen.") ]
},
// ================================================================ 3
{
  id:"sterntaler", emoji:"✨", color:"#2f4a9e", title:"Die Sterntaler", short:"Das Märchen lesen und mit der Bienenkönigin vergleichen",
  learn:`<div class="dg" data-d="stern" data-mode="plain"></div>
  <h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Hauptfigur:</b> ein armes Mädchen ohne Eltern. Es ist gut und fromm und hat keinen Namen.</li>
    <li>Es <b>verschenkt alles</b>: Brot, Mütze, Leibchen, Röcklein und zuletzt das Hemdlein.</li>
    <li><b>Wunder:</b> Die Sterne fallen vom Himmel und sind blanke Taler. Das Mädchen hat ein neues, feines Hemdlein an.</li>
    <li><b>Ende:</b> Es ist reich für sein Leben lang.</li>
    <li><b>Das zeigt das Märchen:</b> Wer selbstlos teilt, wird belohnt.</li>
  </ul></div>
  <details class="story" open><summary>📖 Das Märchen lesen</summary>
  <p>Es war einmal ein kleines Mädchen, dem war Vater und Mutter gestorben, und es war so arm, dass es kein Kämmerchen mehr hatte, darin zu wohnen, und kein Bettchen mehr, darin zu schlafen, und endlich gar nichts mehr als die Kleider auf dem Leib und ein Stückchen Brot in der Hand, das ihm ein mitleidiges Herz geschenkt hatte. Es war aber gut und fromm. Und weil es so von aller Welt verlassen war, ging es im Vertrauen auf den lieben Gott hinaus ins Feld.</p>
  <p>Da begegnete ihm ein armer Mann, der sprach: „Ach, gib mir etwas zu essen, ich bin so hungrig.“ Es reichte ihm das ganze Stückchen Brot und sagte: „Gott segne dir’s“, und ging weiter. Da kam ein Kind, das jammerte und sprach: „Es friert mich so an meinem Kopfe, schenk mir etwas, womit ich ihn bedecken kann.“ Da tat es seine Mütze ab und gab sie ihm. Und als es noch eine Weile gegangen war, kam wieder ein Kind und hatte kein Leibchen an und fror; da gab es ihm seins. Und noch weiter, da bat eins um ein Röcklein, das gab es auch von sich hin.</p>
  <p>Endlich gelangte es in einen Wald, und es war schon dunkel geworden, da kam noch eins und bat um ein Hemdlein, und das fromme Mädchen dachte: „Es ist dunkle Nacht, da sieht dich niemand, du kannst wohl dein Hemd weggeben“, und zog das Hemd ab und gab es auch noch hin.</p>
  <p>Und wie es so stand und gar nichts mehr hatte, fielen auf einmal die Sterne vom Himmel und waren lauter harte, blanke Taler; und ob es gleich sein Hemdlein weggegeben, so hatte es ein neues an, und das war vom allerfeinsten Linnen. Da sammelte es sich die Taler hinein und war reich für sein Lebtag.</p>
  <p class="small">Brüder Grimm, Kinder- und Hausmärchen Nr. 153. Rechtschreibung angepasst.</p></details>
  <h3>Schwierige Wörter</h3>
  <table class="tbl fintbl"><tr><td>Leibchen</td><td>eine Art Weste oder Unterhemd</td></tr><tr><td>Taler</td><td>alte, große Silbermünze</td></tr><tr><td>blank</td><td>glänzend</td></tr><tr><td>Linnen</td><td>Leinen, ein feiner Stoff</td></tr><tr><td>für sein Lebtag</td><td>für sein ganzes Leben</td></tr></table>
  <h3>Die beiden Märchen im Vergleich</h3>
  <div class="scroll"><table class="tbl fintbl"><tr><th></th><th>🐝 Die Bienenkönigin</th><th>✨ Die Sterntaler</th></tr>
    <tr><td>Anfang</td><td>„Zwei Königssöhne gingen einmal auf Abenteuer“</td><td>„Es war einmal ein kleines Mädchen“</td></tr>
    <tr><td>Hauptfigur</td><td>Königssohn (Dummling)</td><td>armes Mädchen ohne Eltern</td></tr>
    <tr><td>Eigenschaft</td><td>mitfühlend, schützt Tiere</td><td>selbstlos, hilft Armen</td></tr>
    <tr><td>Gegenspieler</td><td>die spottenden Brüder</td><td>keine</td></tr>
    <tr><td>Prüfungen</td><td>drei Aufgaben auf der Tafel</td><td>keine genannten Aufgaben; fünf Begegnungen</td></tr>
    <tr><td>Wunder</td><td>Versteinerung, helfende Tiere</td><td>Sterne werden zu Talern</td></tr>
    <tr><td>Magische Zahl</td><td>3 (Brüder, Tierarten, Aufgaben, Töchter)</td><td>keine auffällige</td></tr>
    <tr><td>Belohnung</td><td>Hochzeit und Königreich</td><td>Reichtum und ein neues Hemdlein</td></tr></table></div>
  <div class="box tip">💡 <b>So vergleichst du:</b> Nenne zuerst Gemeinsamkeiten (<em>Beide Märchen …, Sowohl … als auch …</em>). Nenne dann Unterschiede (<em>Während …, Im Gegensatz dazu …, … dagegen …</em>).</div>`,
  practice:[
    { type:"order", id:"s1", title:"Was verschenkt das Mädchen?", prompt:"Tippe die Dinge in der Reihenfolge an, in der das Mädchen sie verschenkt.", items:["Brot","Mütze","Leibchen","Röcklein","Hemdlein"] },
    { type:"quiz", id:"s2", title:"Fragen zum Märchen", questions:[
      open("Warum ist das Mädchen allein?", [["gestorben","tot","eltern","vater","mutter"]], "Weil Vater und Mutter gestorben sind."),
      mc("Was hat das Mädchen am Anfang noch?","Seine Kleider und ein Stückchen Brot","Ein kleines Haus","Einen Beutel Taler","Ein Pferd"),
      open("Wem gibt das Mädchen sein Brot?", [["mann"]], "Einem armen, hungrigen Mann."),
      mc("Warum gibt das Mädchen auch sein Hemd weg?","Es ist dunkel und niemand sieht es","Es ist ihm zu klein","Es ist kaputt","Es findet ein neues im Wald"),
      open("Was fällt vom Himmel?", [["stern","taler"]], "Die Sterne – sie sind blanke Taler."),
      mc("Was sind Taler?","Alte Münzen","Kleine Teller","Warme Kleider","Funkelnde Steine"),
      open("Wo ist das Mädchen, als es sein Hemdlein verschenkt?", [["wald"]], "In einem Wald."),
      mc("Woraus ist das neue Hemdlein?","Aus allerfeinstem Linnen","Aus Gold","Aus Wolle","Aus Sternenstaub"),
      open("Wie ist das Mädchen? Nenne eine Eigenschaft.", [["gut","fromm","hilfsbereit","selbstlos","freundlich","nett","mitfuehl","grosszuegig","arm","lieb"]], "Zum Beispiel gut, fromm, hilfsbereit oder selbstlos."),
      mc("Welches Märchenmerkmal steht gleich im ersten Satz?","Die Formel „Es war einmal“","Eine magische Zahl","Ein sprechendes Tier","Ein Zauberspruch") ]},
    { type:"sort", id:"s3", title:"Die Märchen vergleichen", prompt:"Gilt das für „Die Bienenkönigin“, für „Die Sterntaler“ oder für beide?", cats:[["b","🐝 Bienenkönigin"],["s","✨ Sterntaler"],["x","🤝 beide"]], items:[["Die Hauptfigur ist gut zu anderen.","x"],["Das Gute wird belohnt.","x"],["Etwas Wunderbares geschieht.","x"],["Der genaue Ort wird nicht genannt.","x"],["Es gibt drei Aufgaben.","b"],["Tiere helfen.","b"],["Menschen werden zu Stein.","b"],["Das Märchen endet mit einer Hochzeit.","b"],["Die Hauptfigur ist sehr arm.","s"],["Es beginnt mit „Es war einmal“.","s"],["Sterne werden zu Münzen.","s"]] },
    { type:"gap", id:"s4", title:"Inhaltsangabe mit Lücken", prompt:"Ergänze die Lücken zum Märchen „Die Sterntaler“.", lines:["Ein armes [Mädchen] hat keine Eltern mehr.","Es schenkt einem hungrigen Mann sein [Brot].","Einem frierenden Kind gibt es seine [Mütze].","Am Ende verschenkt es im [Wald] sogar sein Hemdlein.","Da fallen die [Sterne] vom Himmel und werden zu [Talern|Taler]."] },
    { type:"pick", id:"s5", title:"Vergleichswörter", prompt:"Welches Wort passt in den Vergleich?", lines:["{*Beide|Keine} Märchen erzählen von einer hilfsbereiten Hauptfigur.","{*Während|Weil} der Dummling ein Königssohn ist, ist das Mädchen arm.","Der Dummling bekommt ein Königreich, das Mädchen {*dagegen|deshalb} bekommt Taler.","{*Sowohl|Weder} der Dummling als auch das Mädchen werden belohnt."] },
    { type:"write", id:"s6", title:"Schreibe einen Vergleich", prompt:"Vergleiche „Die Bienenkönigin“ und „Die Sterntaler“. Nenne mindestens zwei Gemeinsamkeiten und zwei Unterschiede.", keywords:["beide Märchen","Hauptfigur","belohnt","Aufgaben","Tiere","Taler","während"], muster:"Beide Märchen haben eine Hauptfigur, die gut zu anderen ist und dafür belohnt wird. In beiden geschieht etwas Wunderbares. Während der Dummling ein Königssohn ist und drei Aufgaben lösen muss, ist das Mädchen in „Die Sterntaler“ arm und muss keine Aufgaben lösen. Dem Dummling helfen Tiere, und er wird König. Das Mädchen dagegen bekommt Taler vom Himmel." },
    { type:"write", id:"s7", extra:true, title:"Das Märchen heute", prompt:"Stell dir vor, „Die Sterntaler“ spielt heute in deiner Stadt. Was verschenkt das Mädchen? Was fällt vom Himmel?", keywords:["Es war einmal","verschenken","Himmel","belohnt"], muster:"Es war einmal ein Mädchen, das nur noch ein Butterbrot und einen warmen Schal hatte. Am Bahnhof schenkte es das Brot einem hungrigen Mann. Den Schal gab es einem frierenden Kind. Da leuchtete der Himmel, und lauter glitzernde Münzen fielen herab. So wurde das Mädchen belohnt." } ],
  cards:[["Hauptfigur in „Die Sterntaler“","Ein armes Mädchen ohne Eltern, gut und fromm"],["Fünf Geschenke","Brot, Mütze, Leibchen, Röcklein, Hemdlein"],["Das Wunder","Sterne fallen vom Himmel und sind blanke Taler."],["Belohnung in „Die Sterntaler“","Ein neues Hemdlein und Reichtum"],["Taler","Alte, große Silbermünze"],["Gemeinsamkeiten beider Märchen","Gute Hauptfigur, Hilfe für andere, ein Wunder, Belohnung am Ende"],["Unterschied: Hauptfigur","Dummling: Königssohn. Sterntaler: armes Mädchen."],["Unterschied: Prüfungen","Bienenkönigin: drei Aufgaben. Sterntaler: keine genannten Aufgaben."]],
  test:[
    open("Was schenkt das Mädchen dem armen Mann?", [["brot"]], "Das ganze Stückchen Brot."),
    mc("Was verschenkt das Mädchen zuletzt?","Das Hemdlein","Die Mütze","Das Brot","Das Leibchen"),
    open("In was verwandeln sich die Sterne?", [["taler","muenz","geld"]], "In Taler."),
    mc("Wie beginnt „Die Sterntaler“?","Es war einmal ein kleines Mädchen","Zwei Königssöhne gingen einmal auf Abenteuer","Vor einem großen Walde wohnte ein armer Holzhacker","Es lebte ein König mit drei Töchtern"),
    open("Nenne eine Gemeinsamkeit von „Die Bienenkönigin“ und „Die Sterntaler“.", [["belohn","gut","hilf","helf","hilfsbereit","wunder","zauber","freundlich","ende","unbestimmt"]], "In beiden Märchen ist die Hauptfigur gut zu anderen und wird belohnt."),
    open("Nenne einen Unterschied zwischen den beiden Märchen.", [["arm","koenig","tier","aufgabe","taler","stern","hochzeit","heirat","stein","bruder","brueder","perle"]], "Zum Beispiel: In „Die Bienenkönigin“ gibt es drei Aufgaben, in „Die Sterntaler“ nicht."),
    mc("In welchem Märchen helfen Tiere?","Nur in „Die Bienenkönigin“","Nur in „Die Sterntaler“","In beiden","In keinem"),
    mc("Wofür wird das Mädchen belohnt?","Für seine Selbstlosigkeit","Für seine Kraft","Für ein gelöstes Rätsel","Für einen Zaubertrank"),
    mc("Welches Wort leitet einen Unterschied ein?","dagegen","beide","ebenso","genauso"),
    mc("Was hat das Mädchen nach dem Wunder an?","Ein neues Hemdlein aus feinem Linnen","Ein goldenes Kleid","Seine alte Mütze","Einen Königsmantel") ]
},
// ================================================================ 4
{
  id:"grimm", emoji:"🪶", color:"#3f6b52", title:"Die Brüder Grimm", short:"Jacob und Wilhelm – Leben und Werk",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Jacob Grimm</b> (1785–1863) und <b>Wilhelm Grimm</b> (1786–1859) waren Brüder, geboren in <b>Hanau</b> (Hessen).</li>
    <li>Sie waren <b>Sprachforscher</b> und <b>Märchensammler</b>.</li>
    <li>Sie haben die Märchen <b>nicht erfunden</b>. Sie haben sie gesammelt, aufgeschrieben und überarbeitet.</li>
    <li>Ihr berühmtestes Buch heißt <b>„Kinder- und Hausmärchen“</b>. Der erste Band erschien <b>1812</b>.</li>
    <li>Sie begannen auch das große <b>Deutsche Wörterbuch</b>.</li>
    <li>Beide starben in <b>Berlin</b>. Ihr Grab ist in Berlin-Schöneberg.</li>
  </ul></div>
  <h3>Ihr Leben in Stationen</h3>
  <ul class="time">
    <li><b>1785</b><span>Jacob wird in Hanau geboren, ein Jahr später (<b>1786</b>) Wilhelm.</span></li>
    <li><b>Kindheit</b><span>Die Familie lebt in Steinau. Der Vater stirbt früh. Die Mutter schickt beide 1798 zur Tante nach <b>Kassel</b>, damit sie dort zur Schule gehen.</span></li>
    <li><b>ab 1802</b><span>Sie studieren in <b>Marburg</b> Rechtswissenschaft.</span></li>
    <li><b>ab 1806</b><span>Sie beginnen, Märchen zu sammeln. Später arbeiten beide in der Bibliothek in Kassel.</span></li>
    <li><b>1812</b><span>Der erste Band der <b>„Kinder- und Hausmärchen“</b> erscheint. Der zweite Band folgt 1815.</span></li>
    <li><b>1837</b><span>Sie sind Professoren in <b>Göttingen</b>. Zusammen mit fünf anderen protestieren sie, weil der König die Verfassung aufhebt. Alle sieben werden entlassen: die <b>„Göttinger Sieben“</b>.</span></li>
    <li><b>1838</b><span>Sie beginnen mit dem <b>Deutschen Wörterbuch</b>.</span></li>
    <li><b>ab 1840</b><span>Der preußische König holt sie nach <b>Berlin</b>. Dort forschen sie bis zu ihrem Tod.</span></li>
    <li><b>1859</b><span>Wilhelm stirbt, <b>1863</b> stirbt Jacob.</span></li></ul>
  <h3>Woher hatten sie die Märchen?</h3>
  <p>Freunde und Bekannte erzählten ihnen Geschichten. Andere fanden sie in alten Büchern. Eine wichtige Erzählerin war <b>Dorothea Viehmann</b> aus der Nähe von Kassel. Die Brüder wollten, dass die alten Geschichten nicht verloren gehen. Vor allem <b>Wilhelm</b> überarbeitete die Texte später immer wieder. So entstand der typische Märchenton.</p>
  <div class="box def"><b>Berühmte Märchen aus ihrer Sammlung:</b> Die Bienenkönigin, Die Sterntaler, Schneewittchen, Hänsel und Gretel, Dornröschen, Rapunzel, Der Froschkönig, Rumpelstilzchen, Die Bremer Stadtmusikanten, Frau Holle.</div>
  <h3>Schon gewusst?</h3>
  <ul><li>Die Märchen wurden in über <b>160 Sprachen</b> übersetzt. Seit 2005 gehören sie zum Weltdokumentenerbe der UNESCO.</li>
    <li>Der Bruder <b>Ludwig Emil Grimm</b> zeichnete Bilder zu den Märchen.</li>
    <li>Das Deutsche Wörterbuch wurde erst rund <b>100 Jahre nach ihrem Tod</b> fertig. Der letzte Band erschien um 1960.</li>
    <li>Sie selbst nannten sich <b>„Brüder Grimm“</b>. „Gebrüder Grimm“ sagt man auch, aber „Brüder Grimm“ ist genauer.</li></ul>`,
  practice:[
    { type:"sort", id:"g1", title:"Jacob, Wilhelm oder beide?", prompt:"Zu wem passt die Aussage?", cats:[["j","Jacob"],["w","Wilhelm"],["b","beide"]], items:[["geboren 1785","j"],["geboren 1786","w"],["der ältere Bruder","j"],["der jüngere Bruder","w"],["gestorben 1859","w"],["gestorben 1863","j"],["geboren in Hanau","b"],["Sprachforscher","b"],["sammelte Märchen","b"],["überarbeitete die Märchen später fast allein","w"]] },
    { type:"order", id:"g2", title:"Das Leben der Brüder Grimm", prompt:"Bringe die Stationen in die richtige Reihenfolge.", items:["Geburt in Hanau","Schule in Kassel","Studium in Marburg","Erster Band der Kinder- und Hausmärchen","Entlassung in Göttingen","Umzug nach Berlin","Tod in Berlin"] },
    { type:"quiz", id:"g3", title:"Fragen zu den Brüdern Grimm", questions:[
      open("Wie heißen die Brüder Grimm mit Vornamen?", [["jacob","jakob"],["wilhelm"]], "Jacob und Wilhelm."),
      mc("In welcher Stadt wurden sie geboren?","Hanau","Berlin","Göttingen","Hamburg"),
      inn("In welchem Jahr erschien der erste Band ihrer Märchen?","1812","im jahr 1812"),
      open("Wie heißt ihre berühmte Märchensammlung?", [["kinder"],["hausmaerchen","maerchen"]], "Kinder- und Hausmärchen."),
      mc("Haben die Brüder Grimm die Märchen erfunden?","Nein, sie haben sie gesammelt und bearbeitet","Ja, alle","Ja, aber nur die mit Königen","Nein, sie haben sie nur gemalt"),
      open("Welches große Nachschlagewerk haben sie begonnen?", [["woerterbuch"]], "Das Deutsche Wörterbuch."),
      mc("Wer waren die „Göttinger Sieben“?","Sieben Professoren, die protestierten und entlassen wurden","Sieben Märchenfiguren","Die sieben Kinder der Familie Grimm","Sieben Dichter aus Kassel"),
      open("In welcher Stadt starben die Brüder Grimm?", [["berlin"]], "In Berlin."),
      mc("Was haben sie in Marburg studiert?","Rechtswissenschaft","Medizin","Musik","Biologie"),
      mc("Wer war Dorothea Viehmann?","Eine wichtige Märchenerzählerin","Die Mutter der Brüder","Eine Königin","Eine Malerin"),
      open("Warum haben die Brüder Grimm Märchen aufgeschrieben?", [["verloren","vergess","erhalt","bewahr","aufheb","nicht verschwind"]], "Damit die alten Geschichten nicht verloren gehen."),
      mc("Wer war Ludwig Emil Grimm?","Ihr Bruder, der Bilder zu den Märchen zeichnete","Ihr Vater","Ihr Verleger","Ein König") ]},
    { type:"gap", id:"g4", title:"Steckbrief ausfüllen", prompt:"Ergänze den Steckbrief der Brüder Grimm.", lines:["Vornamen: [Jacob|Jakob] (der Ältere) und [Wilhelm] (der Jüngere)","Geburtsort: [Hanau]","Jacobs Geburtsjahr: [1785]","Wilhelms Geburtsjahr: [1786]","Erster Band der Märchen: [1812]","Zweites großes Werk: das Deutsche [Wörterbuch]","Letzter Wohnort: [Berlin]"] },
    { type:"pick", id:"g5", title:"Stimmt das?", prompt:"Tippe das richtige Wort an.", lines:["Die Brüder Grimm haben die Märchen {erfunden|*gesammelt}.","Vorher wurden viele Märchen {*mündlich|im Fernsehen} erzählt.","Jacob war der {*ältere|jüngere} Bruder.","1837 verloren sie ihre Stelle in {*Göttingen|Hanau}.","Ihre Märchen wurden in über {16|*160} Sprachen übersetzt.","Das Wörterbuch wurde {zu ihren Lebzeiten|*erst lange nach ihrem Tod} fertig."] },
    { type:"mark", id:"g6", extra:true, title:"Märchen der Brüder Grimm", prompt:"Tippe die sechs Figuren an, die aus der Sammlung der Brüder Grimm stammen. Vier gehören nicht dazu.", lines:["*Schneewittchen Pinocchio *Rumpelstilzchen *Rapunzel Aladdin","*Dornröschen Pippi *Aschenputtel Momo *Dummling"] },
    { type:"write", id:"g7", extra:true, title:"Kurzvortrag", prompt:"Schreibe einen kleinen Vortrag über die Brüder Grimm (mindestens fünf Sätze).", keywords:["Jacob und Wilhelm","Hanau","gesammelt","Kinder- und Hausmärchen","1812","Wörterbuch","Berlin"], muster:"Jacob und Wilhelm Grimm wurden 1785 und 1786 in Hanau geboren. Sie waren Sprachforscher und haben Märchen gesammelt. 1812 erschien der erste Band ihrer „Kinder- und Hausmärchen“. Die Märchen haben sie nicht erfunden, sondern aufgeschrieben und überarbeitet. Außerdem begannen sie das Deutsche Wörterbuch. Beide starben in Berlin." } ],
  cards:[["Jacob Grimm","1785–1863, der ältere Bruder"],["Wilhelm Grimm","1786–1859, der jüngere Bruder"],["Geburtsort","Hanau in Hessen"],["Kinder- und Hausmärchen","Ihre Märchensammlung. Der erste Band erschien 1812."],["Erfunden oder gesammelt?","Gesammelt, aufgeschrieben und überarbeitet"],["Deutsches Wörterbuch","1838 begonnen, erst rund 100 Jahre nach ihrem Tod fertig"],["Göttinger Sieben","Sieben Professoren, die 1837 protestierten und entlassen wurden"],["Dorothea Viehmann","Eine wichtige Märchenerzählerin aus der Nähe von Kassel"],["Letzte Station","Berlin – dort liegt auch ihr Grab."]],
  test:[
    open("Nenne die Vornamen der beiden Brüder Grimm.", [["jacob","jakob"],["wilhelm"]], "Jacob und Wilhelm."),
    inn("Wann erschien der erste Band der „Kinder- und Hausmärchen“?","1812","im jahr 1812"),
    mc("Welcher Bruder war älter?","Jacob","Wilhelm","Sie waren Zwillinge","Ludwig Emil"),
    open("Wo wurden die Brüder Grimm geboren?", [["hanau"]], "In Hanau."),
    mc("Was waren die Brüder Grimm von Beruf?","Sprachforscher","Könige","Ärzte","Schauspieler"),
    open("Was haben sie außer den Märchen noch geschaffen?", [["woerterbuch","grammatik","sagen"]], "Das Deutsche Wörterbuch."),
    mc("Woher kamen die Märchen?","Aus Erzählungen und alten Büchern","Aus Träumen der Brüder","Aus der Zeitung","Aus dem Radio"),
    mc("Warum wurden sie 1837 entlassen?","Weil sie gegen den König protestierten","Weil sie zu alt waren","Weil sie Märchen erzählten","Weil sie umziehen wollten"),
    mc("Welches Märchen gehört zu ihrer Sammlung?","Die Bienenkönigin","Pippi Langstrumpf","Das Dschungelbuch","Der kleine Prinz"),
    open("In welcher Stadt liegt ihr Grab?", [["berlin","schoeneberg"]], "In Berlin.") ]
},
// ================================================================ 5
{
  id:"nomen", group:"Grammatik", emoji:"📦", color:"#1f6fa8", title:"Nomen und Artikel", short:"Genus, Numerus, bestimmter und unbestimmter Artikel",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Nomen</b> (auch: Substantive) bezeichnen Lebewesen, Dinge, Gefühle und Gedanken. Man schreibt sie <b>groß</b>.</li>
    <li>Jedes Nomen hat ein <b>Genus</b>: <em>maskulin</em> (der), <em>feminin</em> (die) oder <em>neutrum</em> (das).</li>
    <li>Der <b>Numerus</b> sagt, wie viele es sind: <em>Singular</em> (eins) oder <em>Plural</em> (mehrere).</li>
    <li><b>Bestimmter Artikel:</b> der, die, das. <b>Unbestimmter Artikel:</b> ein, eine, ein.</li>
  </ul></div>
  <h3>Genus und Numerus</h3>
  <table class="tbl"><tr><th>Genus</th><th>Singular</th><th>Plural</th></tr>
    <tr><td>maskulin</td><td><em>der</em> / <em>ein</em> König</td><td><em>die</em> Könige / Könige</td></tr>
    <tr><td>feminin</td><td><em>die</em> / <em>eine</em> Krone</td><td><em>die</em> Kronen / Kronen</td></tr>
    <tr><td>neutrum</td><td><em>das</em> / <em>ein</em> Schloss</td><td><em>die</em> Schlösser / Schlösser</td></tr></table>
  <p>Im Plural heißt der bestimmte Artikel immer <b>die</b>. Einen unbestimmten Artikel gibt es im Plural <b>nicht</b>.</p>
  <h3>Bestimmt oder unbestimmt?</h3>
  <div class="box def"><b>Unbestimmter Artikel:</b> Etwas ist neu oder unbekannt.<br><b>Bestimmter Artikel:</b> Etwas ist schon bekannt.<br><br>Es war einmal <em>ein</em> König. <em>Der</em> König hatte <em>eine</em> Tochter. <em>Die</em> Tochter war klug.</div>
  <h3>So erkennst du Nomen</h3>
  <ul><li><b>Artikelprobe:</b> Kannst du einen Artikel davorsetzen? <em>das</em> Glück, <em>der</em> Mut</li>
    <li><b>Endungen:</b> -ung, -heit, -keit, -nis, -schaft, -tum: Prüf<em>ung</em>, Frei<em>heit</em>, Dankbar<em>keit</em>, Geheim<em>nis</em>, Freund<em>schaft</em>, Reich<em>tum</em></li></ul>
  <div class="box tip">💡 Merke dir jedes Nomen gleich mit seinem Artikel. Dann kennst du auch das Genus.</div>`,
  practice:[
    { type:"mark", id:"n1", title:"Nomen finden", prompt:"Tippe alle Nomen an.", lines:["Der jüngste *Bruder schützte die *Ameisen vor den anderen.","Im *Wald lagen unter dem *Moos tausend *Perlen.","Das arme *Mädchen schenkte dem hungrigen *Mann sein letztes *Brot.","Mit *Mut und *Geduld löste er jede *Aufgabe."] },
    { type:"sort", id:"n2", title:"Welches Genus?", prompt:"Ordne die Nomen nach ihrem Genus.", cats:[["m","maskulin"],["f","feminin"],["n","neutrum"]], items:[["Schlüssel","m"],["Stern","m"],["Taler","m"],["Wald","m"],["Biene","f"],["Krone","f"],["Freiheit","f"],["Hexe","f"],["Schloss","n"],["Hemd","n"],["Märchen","n"],["Geheimnis","n"]] },
    { type:"drill", id:"n3", title:"Artikel-Trainer", gen:"genus", n:10 },
    { type:"drill", id:"n4", title:"Plural-Trainer", gen:"plural", n:10 },
    { type:"gap", id:"n5", title:"Bestimmter oder unbestimmter Artikel?", prompt:"Setze den passenden Artikel ein (bestimmt oder unbestimmt).", lines:["Es war einmal [ein] Mädchen. [Das] Mädchen hatte keine Eltern mehr.","In einem Schloss lebte [eine] Königin. [Die] Königin hatte drei Töchter.","Im Baum hing [ein] Bienennest. [Das] Bienennest war voller Honig.","Am Tor stand [ein] Wächter. [Der] Wächter schlief tief."] },
    { type:"mark", id:"n6", title:"Artikel finden", prompt:"Tippe alle Artikel an (bestimmte und unbestimmte).", lines:["*Die Brüder kamen an *einen See.","*Der Dummling rettete *die Enten.","*Das graue Männchen öffnete *eine Tür.","Dann zeigte es ihnen *die Tafel."] },
    { type:"quiz", id:"n7", title:"Fragen zu Nomen und Artikeln", questions:[
      inn("Welches Genus hat „die Perle“?","feminin"), inn("Welches Genus hat „das Hemd“?","neutrum"), inn("Welches Genus hat „der Honig“?","maskulin"),
      inn("In welchem Numerus steht „die Schlösser“?","Plural","im Plural"), inn("In welchem Numerus steht „die Tür“?","Singular","im Singular"),
      mc("Was gibt der Numerus an?","Singular oder Plural","maskulin, feminin oder neutrum","bestimmt oder unbestimmt","groß oder klein"),
      mc("Was gibt das Genus an?","maskulin, feminin oder neutrum","Singular oder Plural","Präsens oder Präteritum","Positiv oder Komparativ"),
      mc("Welche Reihe enthält nur unbestimmte Artikel?","ein, eine, ein","der, die, das","er, sie, es","mein, dein, sein"),
      mc("Welches Wort ist ein Nomen?","Dankbarkeit","dankbar","danken","dankend"),
      mc("Wann benutzt man den unbestimmten Artikel?","Wenn etwas neu oder unbekannt ist","Wenn etwas schon bekannt ist","Nur im Plural","Nur vor Verben") ]},
    { type:"gap", id:"n8", extra:true, title:"Aus Adjektiven und Verben werden Nomen", prompt:"Bilde ein Nomen mit der Endung -heit, -keit, -ung oder -schaft. Schreibe es groß.", lines:["frei → die [Freiheit]","dankbar → die [Dankbarkeit]","prüfen → die [Prüfung]","schön → die [Schönheit]","einsam → die [Einsamkeit]","belohnen → die [Belohnung]","Freund → die [Freundschaft]","retten → die [Rettung]"] } ],
  cards:[["Nomen","Bezeichnet Lebewesen, Dinge, Gefühle und Gedanken. Wird großgeschrieben."],["Genus","maskulin, feminin oder neutrum"],["Numerus","Singular oder Plural"],["maskulin","der / ein: der König"],["feminin","die / eine: die Krone"],["neutrum","das / ein: das Schloss"],["bestimmter Artikel","der, die, das – für Bekanntes"],["unbestimmter Artikel","ein, eine, ein – für Neues oder Unbekanntes"],["Typische Nomen-Endungen","-ung, -heit, -keit, -nis, -schaft, -tum"]],
  test:[
    inn("Welches Genus hat „die Krone“?","feminin"), inn("Welches Genus hat „das Märchen“?","neutrum"), inn("Bilde den Plural: das Schloss → die …","die Schlösser","Schlösser"), inn("In welchem Numerus steht „die Könige“?","Plural","im Plural"),
    inn("Setze den unbestimmten Artikel ein: … Biene","eine","eine Biene"),
    mc("Welcher Artikel steht im Plural vor allen Nomen?","die","der","das","ein"),
    mc("Welcher Satz verwendet die Artikel richtig?","Es war einmal ein König. Der König war alt.","Es war einmal der König. Ein König war alt.","Es war einmal die König. Das König war alt.","Es war einmal eine König. Der König war alt."),
    mc("Welche Endung ist typisch für Nomen?","-heit","-lich","-ig","-te"),
    mc("Welche drei Genera gibt es?","maskulin, feminin, neutrum","Singular, Plural, Genus","Positiv, Komparativ, Superlativ","Präsens, Perfekt, Futur I"),
    mc("Welches Wort ist KEIN Nomen?","mutig","Mut","Wald","Prüfung") ]
},
// ================================================================ 6
{
  id:"pronomen", emoji:"🙋", color:"#a8326a", title:"Pronomen", short:"Personalpronomen und Possessivpronomen",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Personalpronomen</b> ersetzen Nomen: ich, du, er, sie, es, wir, ihr, sie.</li>
    <li><b>Possessivpronomen</b> zeigen, wem etwas gehört: mein, dein, sein, ihr, unser, euer, ihr.</li>
    <li>Mit Pronomen vermeidest du <b>Wiederholungen</b>.</li>
  </ul></div>
  <h3>Personal- und Possessivpronomen</h3>
  <div class="scroll"><table class="tbl"><tr><th>Person</th><th>Personalpronomen</th><th>Possessivpronomen</th></tr>
    <tr><td>1. Person Singular</td><td>ich</td><td>mein, meine</td></tr><tr><td>2. Person Singular</td><td>du</td><td>dein, deine</td></tr>
    <tr><td>3. Person Singular</td><td>er / sie / es</td><td>sein / ihr / sein</td></tr>
    <tr><td>1. Person Plural</td><td>wir</td><td>unser, unsere</td></tr><tr><td>2. Person Plural</td><td>ihr</td><td>euer, eure</td></tr><tr><td>3. Person Plural</td><td>sie</td><td>ihr, ihre</td></tr></table></div>
  <p>Personalpronomen haben auch andere Formen: ich – <em>mir</em>, <em>mich</em>; du – <em>dir</em>, <em>dich</em>; er – <em>ihm</em>, <em>ihn</em>; sie – <em>ihr</em>, <em>sie</em>; wir – <em>uns</em>; ihr – <em>euch</em>; sie – <em>ihnen</em>, <em>sie</em>.</p>
  <h3>Nomen ersetzen</h3>
  <div class="box def"><b>Der Dummling</b> weinte. <em>Er</em> fand die Perlen nicht.<br><b>Die Biene</b> flog los. <em>Sie</em> suchte den Honig.<br><b>Das Mädchen</b> fror. <em>Es</em> hatte alles verschenkt.<br><b>Die Enten</b> tauchten. <em>Sie</em> holten den Schlüssel.</div>
  <h3>Wem gehört es?</h3>
  <div class="box def">Der Junge sucht <em>seinen</em> Bruder. Die Königin trägt <em>ihre</em> Krone. Die Brüder verlassen <em>ihr</em> Haus.</div>
  <div class="box tip">💡 <b>Achtung bei „ihr“!</b> „<em>Ihr</em> lacht.“ → Personalpronomen. „Sie nimmt <em>ihr</em> Brot.“ → Possessivpronomen: Hier folgt ein Nomen.</div>`,
  practice:[
    { type:"sort", id:"p1", title:"Personal- oder Possessivpronomen?", prompt:"Ordne die Pronomen zu.", cats:[["p","Personalpronomen"],["o","Possessivpronomen"]], items:[["ich","p"],["wir","p"],["er","p"],["es","p"],["mich","p"],["euch","p"],["mein","o"],["unser","o"],["dein","o"],["eure","o"],["sein","o"],["meine","o"]] },
    { type:"drill", id:"p2", title:"Personalpronomen-Trainer", gen:"personal", n:10 },
    { type:"drill", id:"p3", title:"Possessivpronomen-Trainer", gen:"possessiv", n:10 },
    { type:"gap", id:"p4", title:"Personalpronomen einsetzen", prompt:"Ersetze das Nomen aus dem ersten Satz durch ein Personalpronomen.", lines:["Der König ist traurig. [Er] weint.","Die Königstochter schläft. [Sie] hat Honig gegessen.","Das Schloss ist verzaubert. [Es] ist ganz still.","Die Ameisen sind fleißig. [Sie] finden alle Perlen.","Lena und ich lesen gern. [Wir] mögen Märchen.","Du und Tom seid schnell. [Ihr] gewinnt bestimmt."] },
    { type:"gap", id:"p5", title:"Possessivpronomen einsetzen", prompt:"Setze das passende Possessivpronomen ein. In Klammern steht, wem es gehört.", lines:["Ich suche [mein] Buch. (ich)","Das Mädchen verschenkt [seine] Mütze. (das Mädchen)","Die Königin trägt [ihre] Krone. (die Königin)","Der Dummling findet [seine] Brüder. (der Dummling)","Wir lieben [unsere|unsre] Märchen. (wir)","Holt ihr [euer] Heft? (ihr)","Du hast [deinen] Schlüssel vergessen. (du)"] },
    { type:"mark", id:"p6", title:"Pronomen finden", prompt:"Tippe alle Pronomen an (Personal- und Possessivpronomen).", lines:["*Ich gebe *dir *mein Brot.","*Er sucht *seine Brüder im Wald.","*Wir helfen *euch bei der Aufgabe.","*Sie schenkt *ihm *ihre Mütze."] },
    { type:"quiz", id:"p7", title:"Fragen zu Pronomen", questions:[
      mc("Was machen Personalpronomen?","Sie ersetzen Nomen","Sie beschreiben Nomen","Sie zeigen den Ort","Sie bilden das Tempus"),
      mc("Was zeigen Possessivpronomen?","Wem etwas gehört","Wann etwas geschieht","Wo etwas ist","Wie etwas ist"),
      mc("Welche Reihe enthält nur Possessivpronomen?","mein, dein, unser","ich, du, wir","der, die, das","auf, unter, neben"),
      mc("„Ihr spielt im Garten.“ – Was ist „ihr“?","Personalpronomen","Possessivpronomen","Artikel","Präposition"),
      mc("„Die Hexe sucht ihr Buch.“ – Was ist „ihr“?","Possessivpronomen","Personalpronomen","Artikel","Adjektiv"),
      inn("Wie heißt das Personalpronomen der 1. Person Plural?","wir"), inn("Wie heißt das Personalpronomen der 2. Person Singular?","du"),
      inn("Welches Personalpronomen ersetzt „das Kind“?","es"),
      mc("In welcher Person und welchem Numerus steht „ihr“ in „Ihr lacht“?","2. Person Plural","3. Person Singular","1. Person Plural","2. Person Singular"),
      open("Warum benutzt man Pronomen?", [["wiederhol","ersetz","abwechs","nicht immer","nochmal","doppelt"]], "Um Wiederholungen zu vermeiden.") ]},
    { type:"write", id:"p8", extra:true, title:"Text verbessern", prompt:"Ersetze die Wiederholungen durch Pronomen: „Der Dummling ging in den Wald. Der Dummling suchte die Perlen. Die Perlen lagen im Moos. Der Dummling rief die Ameisen. Die Ameisen halfen dem Dummling.“", muster:"Der Dummling ging in den Wald. Er suchte die Perlen. Sie lagen im Moos. Da rief er die Ameisen. Sie halfen ihm." } ],
  cards:[["Personalpronomen","Ersetzen Nomen: ich, du, er, sie, es, wir, ihr, sie"],["Possessivpronomen","Zeigen, wem etwas gehört: mein, dein, sein, ihr, unser, euer, ihr"],["1. Person Singular","ich – mein"],["2. Person Singular","du – dein"],["3. Person Singular","er – sein, sie – ihr, es – sein"],["1. Person Plural","wir – unser"],["2. Person Plural","ihr – euer"],["3. Person Plural","sie – ihr"],["Wozu Pronomen?","Um Wiederholungen zu vermeiden"]],
  test:[
    inn("Ersetze „die Hexe“ durch ein Personalpronomen.","sie"), inn("Ersetze „das Schloss“ durch ein Personalpronomen.","es"), inn("Welches Possessivpronomen gehört zu „ich“? Das ist … Buch.","mein","mein Buch"), inn("Welches Possessivpronomen gehört zu „wir“? Das ist … Haus.","unser","unser Haus"), inn("Setze ein: Der König sucht … Krone. (Sie gehört ihm.)","seine","seine Krone"),
    mc("Welches Wort ist ein Possessivpronomen?","dein","du","der","durch"),
    mc("Welches Wort ist ein Personalpronomen?","wir","unser","das","neben"),
    mc("Welche Form gehört zur 3. Person Plural?","sie","wir","ihr","du"),
    mc("„Ich helfe dir.“ – Welche Wortart ist „dir“?","Personalpronomen","Possessivpronomen","Artikel","Verb"),
    mc("Welcher Satz enthält ein Possessivpronomen?","Euer Hund bellt.","Er schläft lange.","Der Hund bellt.","Sie laufen weg.") ]
},
// ================================================================ 7
{
  id:"praepositionen", emoji:"🧭", color:"#2a8a7a", title:"Präpositionen", short:"Lokal: Wo? Wohin? – Temporal: Wann?",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Präpositionen</b> zeigen, in welchem Verhältnis Dinge zueinander stehen. Sie stehen meist <b>vor</b> einem Artikel, Nomen oder Pronomen.</li>
    <li><b>Lokale Präpositionen</b> geben den Ort oder die Richtung an. Frage: <em>Wo? Wohin? Woher?</em></li>
    <li><b>Temporale Präpositionen</b> geben die Zeit an. Frage: <em>Wann? Seit wann? Wie lange?</em></li>
    <li>Präpositionen <b>verändern ihre Form nicht</b>.</li>
  </ul></div>
  <h3>Lokale Präpositionen: Wo ist die Biene?</h3>
  <div class="dg" data-d="prep"></div>
  <p>Weitere lokale Präpositionen: an, aus, bei, durch, gegenüber, nach, von, zu.</p>
  <h3>Temporale Präpositionen: Wann?</h3>
  <table class="tbl fintbl"><tr><th>Präposition</th><th>Beispiel</th></tr>
    <tr><td>um</td><td>um acht Uhr</td></tr><tr><td>am (an dem)</td><td>am Montag, am Abend</td></tr><tr><td>im (in dem)</td><td>im Winter, im Mai</td></tr><tr><td>vor / nach</td><td>vor dem Essen, nach der Schule</td></tr><tr><td>seit</td><td>seit drei Tagen</td></tr><tr><td>während</td><td>während der Pause</td></tr><tr><td>bis</td><td>bis Freitag</td></tr></table>
  <div class="box tip">💡 <b>Manche Präpositionen können beides sein!</b> Stelle die Frage:<br><em>vor</em> dem Schloss → Wo? → <b>lokal</b><br><em>vor</em> dem Sonnenuntergang → Wann? → <b>temporal</b></div>
  <div class="box def"><b>Kurzformen:</b> am = an dem · im = in dem · ins = in das · zum = zu dem · zur = zu der · beim = bei dem · vom = von dem</div>`,
  practice:[
    { type:"label", id:"r1", title:"Wo ist die Biene?", diagram:"prep" },
    { type:"sort", id:"r2", title:"Lokal oder temporal?", prompt:"Stelle die Frage „Wo? Wohin?“ oder „Wann?“ und ordne zu.", cats:[["l","📍 lokal"],["t","⏰ temporal"]], items:[["unter dem Moos","l"],["hinter der Tür","l"],["im Schloss","l"],["in den Wald","l"],["neben dem Baum","l"],["vor dem Tor","l"],["um Mitternacht","t"],["seit hundert Jahren","t"],["nach dem Essen","t"],["während der Nacht","t"],["am nächsten Morgen","t"],["vor Sonnenuntergang","t"]] },
    { type:"mark", id:"r3", title:"Präpositionen finden", prompt:"Tippe alle Präpositionen an. Auch Kurzformen wie „im“ zählen.", lines:["Die Perlen lagen *unter dem Moos.","Der Schlüssel lag *auf dem Grund.","Die Bienen wohnten *in einem Baum *neben dem See.","*Nach drei Tagen gingen sie *durch das Tor.","*Am Abend saß das Männchen *hinter der Tür."] },
    { type:"gap", id:"r4", title:"Lokale Präpositionen einsetzen", prompt:"Setze die passende Präposition ein: auf, durch, hinter, in, unter, zwischen. Jede kommt einmal vor.", lines:["Der König sitzt [auf] seinem Thron.","Der Troll wohnt [unter] der Brücke.","Der Schatz liegt [in] einer Truhe.","Das Mädchen steht in der Mitte, genau [zwischen] seinen beiden Brüdern.","Der Zwerg versteckt sich [hinter] dem Baum, damit ihn niemand sieht.","Der Prinz reitet [durch] das Tor hinein."] },
    { type:"gap", id:"r5", title:"Temporale Präpositionen einsetzen", prompt:"Setze die passende Präposition ein: am, im, nach, seit, um, während. Jede kommt einmal vor.", lines:["Der Ball beginnt genau [um] acht Uhr.","[Am] Sonntag besuchen wir Oma.","[Im] Winter schneit es oft.","Dornröschen schläft schon [seit] hundert Jahren.","[Nach] dem Essen räumen wir auf.","[Während] der Pause darf man reden."] },
    { type:"quiz", id:"r6", title:"Fragen zu Präpositionen", questions:[
      mc("Wo steht eine Präposition meistens?","Vor einem Artikel, Nomen oder Pronomen","Immer am Satzende","Immer nach dem Verb","Nur in Fragen"),
      open("Mit welcher Frage erkennst du eine lokale Präposition?", [["=wo","wohin","woher"]], "Wo? (oder Wohin? Woher?)"),
      open("Mit welcher Frage erkennst du eine temporale Präposition?", [["=wann","wie lange"]], "Wann? (oder Seit wann? Wie lange?)"),
      mc("„vor dem Haus“ – Was ist „vor“?","lokale Präposition","temporale Präposition","bestimmter Artikel","Adjektiv"),
      mc("„vor dem Frühstück“ – Was ist „vor“?","temporale Präposition","lokale Präposition","Personalpronomen","Verb"),
      inn("Welche zwei Wörter stecken in „im“?","in dem"), inn("Welche zwei Wörter stecken in „zur“?","zu der"), inn("Welche zwei Wörter stecken in „am“?","an dem"),
      mc("Welche Reihe enthält nur Präpositionen?","auf, unter, neben","mein, dein, sein","schön, klug, alt","gehen, laufen, sehen"),
      mc("Verändern Präpositionen ihre Form?","Nein, sie bleiben gleich","Ja, im Plural","Ja, im Präteritum","Ja, im Komparativ") ]},
    { type:"pick", id:"r7", extra:true, title:"Welche Präposition passt?", prompt:"Tippe die richtige Präposition an.", lines:["Der Dummling ging {*in|an} das Schloss.","Die Enten schwammen {*auf|unter} dem Wasser und tauchten dann {auf|*unter}.","Das Mädchen ging {*seit|um} Stunden durch das Feld.","Die Perlen mussten {*vor|hinter} Sonnenuntergang gefunden werden.","Das Männchen saß {*an|durch} einem Tisch."] },
    { type:"write", id:"r8", extra:true, title:"Schatzsuche", prompt:"Beschreibe den Weg zu einem versteckten Schatz. Benutze mindestens fünf lokale und zwei temporale Präpositionen.", muster:"Am Abend gehst du durch das alte Tor. Hinter dem Tor steht ein Brunnen. Neben dem Brunnen wächst eine Eiche. Unter der Eiche liegt ein Stein. Um Mitternacht hebst du ihn an. In dem Loch findest du die Truhe." } ],
  cards:[["Präposition","Zeigt ein Verhältnis an. Steht meist vor Artikel, Nomen oder Pronomen."],["lokale Präposition","Ort oder Richtung – Wo? Wohin? Woher?"],["temporale Präposition","Zeit – Wann? Seit wann? Wie lange?"],["Beispiele: lokal","auf, unter, neben, zwischen, hinter, vor, in, über"],["Beispiele: temporal","um, am, im, vor, nach, seit, während, bis"],["im","in dem"],["zum","zu dem"],["ins","in das"],["„vor“: lokal oder temporal?","Beides möglich: vor dem Haus (lokal), vor dem Essen (temporal)"]],
  test:[
    open("Nenne drei lokale Präpositionen.", [["=auf","=unter","=neben","=zwischen","=hinter","=vor","=in","=ueber","=an","=bei","=aus","=durch","=gegenueber","=nach","=von","=zu"]], "Zum Beispiel: auf, unter, neben.", 3),
    open("Nenne zwei temporale Präpositionen.", [["=um","=am","=an","=im","=in","=vor","=nach","=seit","=waehrend","=bis"]], "Zum Beispiel: seit, während.", 2),
    mc("„nach der Schule“ – Welche Art von Präposition ist „nach“?","temporal","lokal","maskulin","unbestimmt"),
    mc("„hinter dem Schloss“ – Welche Art von Präposition ist „hinter“?","lokal","temporal","neutrum","bestimmt"),
    inn("Setze ein: Der Film beginnt … 18 Uhr.","um"), inn("Welche Präposition steht in „Die Enten schwimmen auf dem See“?","auf"),
    mc("Welches Wort ist eine Präposition?","zwischen","zwölf","zaubern","zauberhaft"),
    mc("„ins“ ist die Kurzform von …","in das","in dem","an das","in des"),
    mc("In welchem Satz ist „vor“ temporal?","Vor dem Essen waschen wir die Hände.","Vor dem Haus steht ein Baum.","Der Hund liegt vor der Tür.","Das Pferd steht vor dem Stall."),
    mc("Welche Frage passt zu „unter dem Moos“?","Wo?","Wann?","Wer?","Wie oft?") ]
},
// ================================================================ 8
{
  id:"adjektive", emoji:"🎨", color:"#c4502f", title:"Adjektive und Komparation", short:"Positiv, Komparativ, Superlativ",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Adjektive</b> beschreiben, <b>wie</b> etwas ist: der <em>kluge</em> Dummling. Man schreibt sie klein.</li>
    <li>Adjektive kann man vergleichen. Das heißt <b>Komparation</b>.</li>
    <li>Es gibt drei Komparationsstufen: <b>Positiv</b>, <b>Komparativ</b> und <b>Superlativ</b>.</li>
  </ul></div>
  <div class="dg" data-d="stufen"></div>
  <table class="tbl fintbl"><tr><th>Stufe</th><th>Bildung</th><th>Beispiel</th></tr>
    <tr><td>Positiv</td><td>einfache Form</td><td>klein</td></tr><tr><td>Komparativ</td><td>+ <em>er</em></td><td>klein<em>er</em></td></tr><tr><td>Superlativ</td><td>am … + <em>sten</em> / <em>esten</em></td><td><em>am</em> klein<em>sten</em></td></tr></table>
  <h3>Wie oder als?</h3>
  <div class="box def"><b>Positiv + wie:</b> Tom ist so groß <em>wie</em> Lena. (gleich)<br><b>Komparativ + als:</b> Tom ist größer <em>als</em> Ben. (verschieden)</div>
  <h3>Besonderheiten</h3>
  <table class="tbl"><tr><th>Positiv</th><th>Komparativ</th><th>Superlativ</th></tr>
    <tr><td>alt</td><td><em>ä</em>lter</td><td>am <em>ä</em>ltesten</td></tr><tr><td>hoch</td><td>h<em>öh</em>er</td><td>am h<em>ö</em>chsten</td></tr><tr><td>nah</td><td>näher</td><td>am nä<em>ch</em>sten</td></tr><tr><td>dunkel</td><td>dunk<em>l</em>er</td><td>am dunkelsten</td></tr>
    <tr><td><b>gut</b></td><td><b>besser</b></td><td><b>am besten</b></td></tr><tr><td><b>viel</b></td><td><b>mehr</b></td><td><b>am meisten</b></td></tr><tr><td><b>gern</b></td><td><b>lieber</b></td><td><b>am liebsten</b></td></tr></table>
  <p class="small">„Gern“ ist kein Adjektiv, sondern ein Adverb. Man kann es aber genauso vergleichen.</p>
  <div class="box tip">💡 Der Superlativ kann auch vor dem Nomen stehen: der <em>jüngste</em> Königssohn, die <em>schwerste</em> Aufgabe.<br>Manche Adjektive kann man nicht sinnvoll vergleichen: tot, leer, dreieckig, steinern.</div>`,
  practice:[
    { type:"mark", id:"a1", title:"Adjektive finden", prompt:"Tippe alle Adjektive an.", lines:["Das *arme Mädchen ging durch den *dunklen Wald.","Ein *graues Männchen saß an einem *kleinen Tisch.","Die *fleißigen Ameisen fanden die *winzigen Perlen.","Das Schloss war *still und *leer."] },
    { type:"label", id:"a2", title:"Komparationsstufen beschriften", diagram:"stufen" },
    { type:"sort", id:"a3", title:"Welche Komparationsstufe?", prompt:"Ordne die Formen den Komparationsstufen zu.", cats:[["p","Positiv"],["k","Komparativ"],["s","Superlativ"]], items:[["schön","p"],["reich","p"],["teuer","p"],["dunkel","p"],["besser","k"],["höher","k"],["mutiger","k"],["ärmer","k"],["am besten","s"],["am ältesten","s"],["am meisten","s"],["am nächsten","s"]] },
    { type:"drill", id:"a4", title:"Komparations-Trainer", gen:"komp", n:10 },
    { type:"drill", id:"a5", title:"Stufen-Trainer", gen:"stufe", n:10 },
    { type:"gap", id:"a6", title:"Ergänze die Reihe", prompt:"Ergänze die fehlenden Komparationsstufen.", lines:["klug – [klüger] – am [klügsten]","groß – [größer] – am [größten]","gut – [besser] – am [besten]","[viel] – mehr – am [meisten]","[hoch] – höher – am [höchsten]","[warm] – [wärmer] – am wärmsten"] },
    { type:"pick", id:"a7", title:"Wie oder als?", prompt:"Tippe das richtige Wort an.", lines:["Der Dummling ist freundlicher {*als|wie} seine Brüder.","Die drei Königstöchter sind gleich schön: Die eine ist so schön {als|*wie} die andere.","Honig ist süßer {*als|wie} Brot.","Das neue Hemd ist nicht so alt {als|*wie} das erste.","Der zweite Bruder fand mehr Perlen {*als|wie} der erste.","Ameisen sind kleiner {*als|wie} Bienen."] },
    { type:"gap", id:"a8", title:"Setze die richtige Stufe ein", prompt:"Setze das Adjektiv in der passenden Komparationsstufe ein.", lines:["Die dritte Aufgabe war am [schwersten]. (schwer)","Zweihundert Perlen sind [mehr] als hundert. (viel)","Ein Schloss ist [größer] als ein Haus. (groß)","Der See ist so [tief] wie ein Brunnen. (tief)","Von allen drei Töchtern war sie am [jüngsten]. (jung)","Der König ist [älter] als sein Sohn. (alt)"] },
    { type:"quiz", id:"a9", extra:true, title:"Fragen zur Komparation", questions:[
      inn("Wie heißt die erste Komparationsstufe (die einfache Form)?","Positiv","der Positiv"), inn("Wie heißt die Stufe bei „schneller“?","Komparativ","der Komparativ"), inn("Wie heißt die Stufe bei „am schnellsten“?","Superlativ","der Superlativ"),
      mc("Wie nennt man das Vergleichen von Adjektiven?","Komparation","Konjugation","Präposition","Präsens"),
      mc("Welches Wort steht nach dem Komparativ?","als","wie","am","so"),
      mc("Welches Adjektiv kann man nicht sinnvoll vergleichen?","tot","müde","reich","laut"),
      mc("Welche Form ist richtig?","am höchsten","am hochsten","am höhsten","am höhersten"),
      mc("„der jüngste Königssohn“ – Welche Stufe ist „jüngste“?","Superlativ","Komparativ","Positiv","Plural") ]} ],
  cards:[["Adjektiv","Beschreibt, wie etwas ist. Wird kleingeschrieben."],["Komparation","Das Vergleichen von Adjektiven in drei Stufen"],["Positiv","Einfache Form: schön – „so schön wie“"],["Komparativ","Endung -er: schöner – „schöner als“"],["Superlativ","am … -sten: am schönsten"],["gut","besser – am besten"],["viel","mehr – am meisten"],["hoch","höher – am höchsten"],["nah","näher – am nächsten"],["als oder wie?","Komparativ + als, Positiv + wie"]],
  test:[
    open("Nenne die drei Komparationsstufen.", [["positiv"],["komparativ"],["superlativ"]], "Positiv, Komparativ, Superlativ."),
    inn("Bilde den Komparativ zu „arm“.","ärmer"), inn("Bilde den Superlativ mit „am“ zu „gut“.","am besten","besten"), inn("Wie heißt der Positiv zu „höher“?","hoch"), inn("Ergänze: Der Bär ist stärker … der Fuchs.","als"),
    mc("Welche Stufe ist „am klügsten“?","Superlativ","Komparativ","Positiv","Singular"),
    mc("Welcher Satz ist richtig?","Lena ist so schnell wie Tom.","Lena ist so schnell als Tom.","Lena ist schneller wie Tom.","Lena ist am schneller als Tom."),
    mc("Welche Reihe ist richtig?","viel – mehr – am meisten","viel – vieler – am vielsten","viel – mehrer – am mehrsten","viel – meist – am mehr"),
    mc("Welches Wort ist ein Adjektiv?","freundlich","Freund","anfreunden","Freundschaft"),
    mc("Wozu dienen Adjektive?","Sie beschreiben, wie etwas ist","Sie zeigen, wem etwas gehört","Sie geben das Tempus an","Sie ersetzen Nomen") ]
},
// ================================================================ 9
{
  id:"verben", emoji:"⚙️", color:"#5b4bb0", title:"Verben konjugieren", short:"Infinitiv, Personalform, Person und Numerus",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Verben</b> sagen, was jemand tut oder was geschieht: laufen, schlafen, regnen.</li>
    <li>Der <b>Infinitiv</b> ist die Form im Wörterbuch. Er endet auf <em>-en</em> oder <em>-n</em>: geh<em>en</em>, zauber<em>n</em>.</li>
    <li>Im Satz steht das Verb in der <b>Personalform</b>: ich geh<em>e</em>, du geh<em>st</em>.</li>
    <li>Das Bilden der Personalformen heißt <b>Konjugation</b>. Man <b>konjugiert</b> ein Verb.</li>
    <li>Die Personalform richtet sich nach <b>Person</b> (1., 2., 3.) und <b>Numerus</b> (Singular, Plural).</li>
  </ul></div>
  <h3>Stamm + Endung</h3>
  <div class="scroll"><table class="tbl"><tr><th>Person</th><th>lachen</th><th>laufen</th><th>sein</th><th>haben</th></tr>
    <tr><td>1. Pers. Sg.: ich</td><td>lach<em>e</em></td><td>lauf<em>e</em></td><td>bin</td><td>habe</td></tr><tr><td>2. Pers. Sg.: du</td><td>lach<em>st</em></td><td>l<em>äu</em>f<em>st</em></td><td>bist</td><td>hast</td></tr><tr><td>3. Pers. Sg.: er/sie/es</td><td>lach<em>t</em></td><td>l<em>äu</em>f<em>t</em></td><td>ist</td><td>hat</td></tr>
    <tr><td>1. Pers. Pl.: wir</td><td>lach<em>en</em></td><td>lauf<em>en</em></td><td>sind</td><td>haben</td></tr><tr><td>2. Pers. Pl.: ihr</td><td>lach<em>t</em></td><td>lauf<em>t</em></td><td>seid</td><td>habt</td></tr><tr><td>3. Pers. Pl.: sie</td><td>lach<em>en</em></td><td>lauf<em>en</em></td><td>sind</td><td>haben</td></tr></table></div>
  <div class="box def"><b>Regelmäßige Verben:</b> Der Stamm bleibt gleich: lachen – lachte – gelacht.<br><b>Unregelmäßige Verben:</b> Der Vokal im Stamm verändert sich: l<em>au</em>fen – l<em>ie</em>f – gel<em>au</em>fen, spr<em>e</em>chen – spr<em>a</em>ch – gespr<em>o</em>chen.</div>
  <div class="box tip">💡 <b>So bestimmst du eine Personalform:</b> Welches Personalpronomen passt? „Die Enten <em>tauchen</em>“ → <em>sie</em> tauchen → 3. Person Plural.</div>
  <div class="box tip">💡 <b>seid oder seit?</b> Ihr sei<em>d</em> → Verb. Sei<em>t</em> gestern → temporale Präposition.</div>`,
  practice:[
    { type:"mark", id:"v1", title:"Verben finden", prompt:"Tippe alle Verben an.", lines:["Der Dummling *sucht seine Brüder.","Die Enten *tauchen und *holen den Schlüssel.","Das Mädchen *friert, aber es *teilt sein Brot.","Die Sterne *fallen vom Himmel und *glänzen."] },
    { type:"gap", id:"v2", title:"Konjugiere „helfen“ im Präsens", prompt:"Schreibe die passende Personalform in jede Lücke.", lines:["ich [helfe]","du [hilfst]","er / sie / es [hilft]","wir [helfen]","ihr [helft]","sie (Plural) [helfen]"] },
    { type:"gap", id:"v3", title:"Konjugiere „sein“ und „haben“", prompt:"Diese beiden Verben brauchst du später für das Perfekt.", lines:["ich [bin] – ich [habe]","du [bist] – du [hast]","er / sie / es [ist] – er / sie / es [hat]","wir [sind] – wir [haben]","ihr [seid] – ihr [habt]","sie (Plural) [sind] – sie (Plural) [haben]"] },
    { type:"drill", id:"v4", title:"Konjugations-Trainer: Präsens", gen:"konj", tempora:["Präsens"], n:10 },
    { type:"drill", id:"v5", title:"Trainer: Person und Numerus bestimmen", gen:"person", n:10 },
    { type:"drill", id:"v6", title:"Infinitiv-Trainer", gen:"infinitiv", n:10 },
    { type:"sort", id:"v7", title:"Regelmäßig oder unregelmäßig?", prompt:"Bilde in Gedanken das Präteritum: Verändert sich der Vokal im Stamm?", cats:[["r","regelmäßig"],["u","unregelmäßig"]], items:[["lachen","r"],["suchen","r"],["spielen","r"],["retten","r"],["leben","r"],["gehen","u"],["laufen","u"],["sprechen","u"],["finden","u"],["schlafen","u"]] },
    { type:"sort", id:"v8", title:"Wortarten-Mix 1", prompt:"Ordne jedes Wort seiner Wortart zu.", cats:[["n","Nomen"],["v","Verb"],["a","Adjektiv"],["p","Präposition"]], items:[["Reichtum","n"],["Belohnung","n"],["Geheimnis","n"],["verzaubern","v"],["schwammen","v"],["glänzt","v"],["mutig","a"],["steinern","a"],["süßer","a"],["zwischen","p"],["während","p"],["unter","p"]] },
    { type:"quiz", id:"v9", title:"Wortarten-Mix 2", questions:[
      mc("„Der kluge Junge rettet die Bienen.“ – Welche Wortart ist „kluge“?","Adjektiv","Verb","Nomen","Präposition"),
      mc("„Sie nimmt ihre Mütze ab.“ – Welche Wortart ist „ihre“?","Possessivpronomen","Personalpronomen","bestimmter Artikel","Adjektiv"),
      mc("„Eine Biene flog ins Schloss.“ – Welche Wortart ist „eine“?","unbestimmter Artikel","bestimmter Artikel","Personalpronomen","Präposition"),
      mc("„Er wartet seit gestern.“ – Welche Wortart ist „seit“?","Präposition","Verb","Possessivpronomen","Nomen"),
      mc("„Ihr seid pünktlich.“ – Welche Wortart ist „seid“?","Verb","Präposition","Adjektiv","Possessivpronomen"),
      mc("„Die Freude war groß.“ – Welche Wortart ist „Freude“?","Nomen","Adjektiv","Verb","Artikel"),
      mc("„Wir freuen uns.“ – Welche Wortart ist „wir“?","Personalpronomen","Possessivpronomen","Artikel","Verb"),
      inn("Welche Wortart kann man konjugieren?","Verben","Verb","das Verb","die Verben") ]},
    { type:"gap", id:"v10", extra:true, title:"Personalform im Satz", prompt:"Setze das Verb im Präsens ein.", lines:["Die Hexe [liest] in einem Zauberbuch. (lesen)","Du [sprichst] mit dem Frosch. (sprechen)","Die Zwerge [tragen] Mützen. (tragen)","Ihr [fahrt] in der Kutsche. (fahren)","Der Riese [schläft] den ganzen Tag. (schlafen)","Ich [gebe] dir drei Wünsche. (geben)","Der König [isst] einen Apfel. (essen)","Du [nimmst] den Schlüssel. (nehmen)"] } ],
  cards:[["Verb","Sagt, was jemand tut oder was geschieht."],["Infinitiv","Form im Wörterbuch, endet auf -en oder -n: gehen, zaubern"],["Personalform","Die veränderte Form im Satz: ich gehe, du gehst"],["Konjugation","Das Bilden der Personalformen eines Verbs"],["Personalform richtet sich nach …","Person (1., 2., 3.) und Numerus (Singular, Plural)"],["regelmäßiges Verb","Der Stamm bleibt gleich: lachen – lachte – gelacht"],["unregelmäßiges Verb","Der Vokal im Stamm verändert sich: laufen – lief – gelaufen"],["sein: ich, du, er","ich bin, du bist, er ist"],["seid oder seit?","ihr seid (Verb), seit gestern (Präposition)"]],
  test:[
    inn("Wie heißt der Infinitiv zu „du hilfst“?","helfen"), inn("Konjugiere „laufen“ im Präsens: er …","läuft","er läuft"), inn("Konjugiere „sein“ im Präsens: ihr …","seid","ihr seid"), inn("Konjugiere „geben“ im Präsens: du …","gibst","du gibst"), inn("Wie heißt der Fachbegriff für die Form „gehen“, die im Wörterbuch steht?","Infinitiv","der Infinitiv"),
    mc("Was heißt „ein Verb konjugieren“?","Die Personalformen bilden","Es großschreiben","Es mit einem Adjektiv vergleichen","Es durch ein Pronomen ersetzen"),
    mc("Bestimme die Personalform „wir singen“.","1. Person Plural","3. Person Plural","2. Person Plural","1. Person Singular"),
    mc("Welches Verb ist unregelmäßig?","finden","lachen","suchen","spielen"),
    mc("Welche Personalform passt zu „die Bienen“?","fliegen","fliegt","fliegst","fliege"),
    mc("Wonach richtet sich die Personalform?","Nach Person und Numerus","Nach dem Genus","Nach dem Adjektiv","Nach der Präposition") ]
},
// ================================================================ 10
{
  id:"tempora", emoji:"⏳", color:"#8a5a12", title:"Die Tempora", short:"Präsens, Präteritum, Perfekt und Futur I",
  learn:`<h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li>Das <b>Tempus</b> (Plural: <b>Tempora</b>) eines Verbs sagt, wann etwas geschieht.</li>
    <li><b>Präsens:</b> Es geschieht jetzt oder ist immer so. <em>Ich gehe.</em></li>
    <li><b>Präteritum:</b> Es ist vorbei. So erzählt man meist <b>schriftlich</b>. <em>Ich ging.</em></li>
    <li><b>Perfekt:</b> Es ist vorbei. So erzählt man meist <b>mündlich</b>. <em>Ich bin gegangen.</em></li>
    <li><b>Futur I:</b> Es wird noch geschehen. <em>Ich werde gehen.</em></li>
  </ul></div>
  <h3>So bildest du die Tempora</h3>
  <table class="tbl fintbl"><tr><th>Tempus</th><th>Bildung</th><th>Beispiele</th></tr>
    <tr><td>Präsens</td><td>Stamm + Endung</td><td>er sucht, sie geht</td></tr>
    <tr><td>Präteritum</td><td>regelmäßig: Stamm + <em>te</em>; unregelmäßig: anderer Vokal im Stamm</td><td>er such<em>te</em>, sie g<em>i</em>ng</td></tr>
    <tr><td>Perfekt</td><td>Präsens von <em>haben</em> oder <em>sein</em> + Partizip II</td><td>er <em>hat gesucht</em>, sie <em>ist gegangen</em></td></tr>
    <tr><td>Futur I</td><td>Präsens von <em>werden</em> + Infinitiv</td><td>er <em>wird suchen</em>, sie <em>wird gehen</em></td></tr></table>
  <h3>Merksätze</h3>
  <div class="box def"><b>Präsens</b> – für das, was gerade geschieht, was immer gilt oder was man regelmäßig tut: „Jeden Abend <em>lese</em> ich.“ Mit einer Zeitangabe kann es auch etwas Kommendes ausdrücken: „Morgen <em>fahre</em> ich nach Berlin.“</div>
  <div class="box def"><b>Präteritum</b> – für schriftliches Erzählen und Berichten. Märchen stehen im Präteritum: „Es <em>war</em> einmal …“</div>
  <div class="box def"><b>Perfekt</b> – für mündliches Erzählen: „Gestern <em>habe</em> ich ein Märchen <em>gelesen</em>.“ Verben der Bewegung bilden das Perfekt meist mit <em>sein</em>: „Ich <em>bin gelaufen</em>.“</div>
  <div class="box def"><b>Futur I</b> – für Kommendes, Pläne und Vermutungen: „Es <em>wird</em> bald <em>regnen</em>.“</div>
  <div class="box tip">💡 <b>Tempus erkennen in zwei Schritten:</b><br>1. Besteht die Verbform aus <b>einem</b> Teil? → Präsens oder Präteritum.<br>2. Besteht sie aus <b>zwei</b> Teilen? → <em>haben/sein</em> + Partizip II = Perfekt, <em>werden</em> + Infinitiv = Futur I.</div>
  <h3>Wichtige unregelmäßige Verben</h3>
  <div class="scroll"><table class="tbl"><tr><th>Infinitiv</th><th>Präteritum</th><th>Perfekt</th></tr>${[["sein","er war","er ist gewesen"],["haben","er hatte","er hat gehabt"],["gehen","er ging","er ist gegangen"],["kommen","er kam","er ist gekommen"],["finden","er fand","er hat gefunden"],["sprechen","er sprach","er hat gesprochen"],["geben","er gab","er hat gegeben"],["helfen","er half","er hat geholfen"],["schwimmen","er schwamm","er ist geschwommen"],["schlafen","er schlief","er hat geschlafen"],["essen","er aß","er hat gegessen"],["fallen","er fiel","er ist gefallen"]].map(r => "<tr><td>" + r.join("</td><td>") + "</td></tr>").join("")}</table></div>`,
  practice:[
    { type:"sort", id:"t1", title:"Welches Tempus?", prompt:"Ordne jeden Satz dem richtigen Tempus zu.", cats:[["ps","Präsens"],["pt","Präteritum"],["pf","Perfekt"],["fu","Futur I"]], items:[["Die Biene fliegt.","ps"],["Ihr helft den Tieren.","ps"],["Der König schläft.","ps"],["Die Enten schwammen.","pt"],["Er suchte die Perlen.","pt"],["Es war einmal.","pt"],["Sie hat ihr Brot verschenkt.","pf"],["Wir sind gelaufen.","pf"],["Ich habe gelacht.","pf"],["Der Zauber wird enden.","fu"],["Du wirst gewinnen.","fu"],["Sie werden heiraten.","fu"]] },
    { type:"drill", id:"t2", title:"Trainer: Tempus erkennen", gen:"tempus", n:12 },
    { type:"gap", id:"t3", title:"Präteritum im Märchen", prompt:"Setze die Verben im Präteritum ein.", lines:["Es [war] einmal ein armes Mädchen. (sein)","Es [ging] hinaus ins Feld. (gehen)","Da [kam] ein armer Mann. (kommen)","Er [bat] um etwas zu essen. (bitten)","Das Mädchen [gab] ihm sein Brot. (geben)","Ein Kind [fror] am Kopf. (frieren)","Es [schenkte] ihm die Mütze. (schenken)","Da [fielen] die Sterne vom Himmel. (fallen)"] },
    { type:"drill", id:"t4", title:"Präteritum-Trainer", gen:"konj", tempora:["Präteritum"], n:10 },
    { type:"gap", id:"t5", title:"Perfekt: haben oder sein?", prompt:"Setze die passende Personalform von „haben“ oder „sein“ ein.", lines:["Der Dummling [ist] in den Wald gegangen.","Die Ameisen [haben] die Perlen gefunden.","Ich [habe] das Märchen gelesen.","Wir [sind] schnell gelaufen.","Du [hast] mir geholfen.","Ihr [seid] im See geschwommen.","Die Sterne [sind] vom Himmel gefallen."] },
    { type:"drill", id:"t6", title:"Perfekt-Trainer", gen:"konj", tempora:["Perfekt"], n:10 },
    { type:"drill", id:"t7", title:"Futur-I-Trainer", gen:"konj", tempora:["Futur I"], n:8 },
    { type:"quiz", id:"t8", title:"Merksätze anwenden", questions:[
      mc("In welchem Tempus erzählt man Märchen schriftlich?","Präteritum","Perfekt","Futur I","Präsens"),
      mc("Welches Tempus benutzt man meist, wenn man mündlich von gestern erzählt?","Perfekt","Futur I","Präsens","Infinitiv"),
      mc("Woraus besteht das Perfekt?","haben oder sein + Partizip II","werden + Infinitiv","Stamm + te","sein + Infinitiv"),
      mc("Woraus besteht das Futur I?","werden + Infinitiv","haben + Partizip II","sein + Partizip II","Stamm + Endung"),
      mc("„Die Sonne geht im Osten auf.“ – Warum steht das Präsens?","Weil es immer gilt","Weil es vorbei ist","Weil es ein Märchen ist","Weil es ein Plan ist"),
      mc("„Morgen schreiben wir einen Test.“ – Welches Tempus ist das?","Präsens","Futur I","Präteritum","Perfekt"),
      mc("„Er wird König.“ – Welches Tempus ist das?","Präsens (es fehlt ein Infinitiv)","Futur I","Perfekt","Präteritum"),
      inn("Wie lautet das Partizip II von „finden“?","gefunden"), inn("Wie heißt der Fachbegriff für „Präsens, Präteritum, Perfekt, Futur I“ im Singular?","Tempus","das Tempus"),
      open("Mit welchen zwei Hilfsverben bildet man das Perfekt?", [["=haben","=habe","=hat"],["=sein","=bin","=ist"]], "Mit haben und sein.") ]},
    { type:"gap", id:"t9", title:"Ein Satz – vier Tempora", prompt:"Setze „Die Enten holen den Schlüssel“ und „Er kommt“ in alle Tempora.", lines:["Präsens: Die Enten [holen] den Schlüssel.","Präteritum: Die Enten [holten] den Schlüssel.","Perfekt: Die Enten [haben] den Schlüssel [geholt].","Futur I: Die Enten [werden] den Schlüssel [holen].","Präteritum: Er [kam].","Perfekt: Er [ist] [gekommen].","Futur I: Er [wird] [kommen]."] },
    { type:"drill", id:"t10", extra:true, title:"Profi-Trainer: ins andere Tempus setzen", gen:"umformen", n:10 },
    { type:"drill", id:"t11", extra:true, title:"Profi-Trainer: alle Tempora gemischt", gen:"konj", n:15 },
    { type:"write", id:"t12", extra:true, title:"Vom Perfekt ins Präteritum", prompt:"Tom erzählt mündlich: „Gestern bin ich in den Wald gegangen. Dort habe ich einen Frosch gesehen. Er hat mit mir gesprochen. Da bin ich schnell nach Hause gelaufen.“ Schreibe den Text im Präteritum auf.", keywords:["ging","sah","sprach","lief"], muster:"Gestern ging ich in den Wald. Dort sah ich einen Frosch. Er sprach mit mir. Da lief ich schnell nach Hause." } ],
  cards:[["Tempus","Sagt, wann etwas geschieht. Plural: Tempora"],["Präsens","Jetzt oder immer gültig: ich gehe"],["Präteritum","Vorbei, meist schriftlich erzählt: ich ging"],["Perfekt","Vorbei, meist mündlich erzählt: ich bin gegangen"],["Futur I","Wird noch geschehen: ich werde gehen"],["Bildung Perfekt","haben oder sein (Präsens) + Partizip II"],["Bildung Futur I","werden (Präsens) + Infinitiv"],["Perfekt mit „sein“","Meist bei Verben der Bewegung: ich bin gelaufen"],["Tempus im Märchen","Präteritum: Es war einmal …"],["schwimmen","er schwamm – er ist geschwommen"]],
  test:[
    mc("„Sie hat gelacht.“ – Welches Tempus?","Perfekt","Präteritum","Präsens","Futur I"), mc("„Wir werden lesen.“ – Welches Tempus?","Futur I","Präsens","Perfekt","Präteritum"), mc("„Der Dummling weinte.“ – Welches Tempus?","Präteritum","Präsens","Perfekt","Futur I"),
    inn("Setze ins Präteritum: ich gehe → ich …","ging","ich ging"), inn("Setze ins Perfekt: er findet → er …","hat gefunden","er hat gefunden"), inn("Setze ins Futur I: du kommst → du …","wirst kommen","du wirst kommen"), inn("Setze ins Präteritum: sie sprechen → sie …","sprachen","sie sprachen"),
    mc("Welches Tempus passt zum schriftlichen Erzählen?","Präteritum","Perfekt","Futur I","Präsens"),
    mc("Welcher Satz steht im Perfekt?","Die Enten sind getaucht.","Die Enten tauchten.","Die Enten werden tauchen.","Die Enten tauchen."),
    inn("Mit welchem Hilfsverb bildet man das Futur I? (Infinitiv)","werden") ]
}
];

// ================= GROSSER ABSCHLUSSTEST =================
const FINAL_EXAM = {
  minutes: 35,
  grades: [[96,1,"sehr gut"],[80,2,"gut"],[60,3,"befriedigend"],[45,4,"ausreichend"],[16,5,"mangelhaft"],[0,6,"ungenügend"]],
  sections: [
  { title:"Märchenmerkmale", emoji:"🏰", ch:"maerchen", tasks:[
    P_(3, open("Nenne drei Märchenmerkmale.", CHAPTERS[0].test[1].keys, CHAPTERS[0].test[1].muster, 3)),
    { t:"sort", pts:3, q:"Welches Märchenmerkmal zeigt das Beispiel?", cats:[["z","magische Zahl"],["w","Zauber"],["f","Formel"]], items:[["sieben Raben","z"],["drei Federn","z"],["Es war einmal …","f"],["Und wenn sie nicht gestorben sind …","f"],["Ein Frosch wird zum Prinzen.","w"],["Der Spiegel kann sprechen.","w"]] },
    P_(1, mc("Was ist typisch für Ort und Zeit im Märchen?","Sie sind unbestimmt","Sie werden genau angegeben","Es ist immer Winter in Berlin","Es ist immer heute")),
    P_(1, open("Wie wurden Volksmärchen früher weitergegeben?", [["muendlich","erzaehl"]], "Mündlich, durch Weitererzählen.")),
    { t:"pick", pts:2, q:"Tippe das richtige Wort an.", lines:["Im Märchen siegt am Ende {*das Gute|das Böse}. Die Hauptfigur muss oft {Rechnungen|*Prüfungen} bestehen."] } ]},
  { title:"Die Bienenkönigin", emoji:"🐝", ch:"bienenkoenigin", tasks:[
    { t:"order", pts:3, q:"Bringe die Handlung in die richtige Reihenfolge.", items:["Der Dummling schützt Ameisen, Enten und Bienen.","Die Brüder finden das stille Schloss.","Die älteren Brüder werden zu Stein.","Die Ameisen finden die Perlen.","Die Enten holen den Schlüssel.","Die Bienenkönigin erkennt die Jüngste."] },
    P_(1, open("Warum helfen die Tiere dem Dummling bei den Aufgaben?", [["rett","schuetz","geholfen","half","hilf","dank","gut"]], "Weil er sie vorher vor seinen Brüdern geschützt hat.")),
    P_(1, mc("Woran erkennt die Bienenkönigin die jüngste Königstochter?","Am Honig auf ihrem Mund","An ihrer Krone","An ihrer Stimme","An einem Ring")),
    P_(1, open("Was geschieht mit dem, der eine Aufgabe nicht schafft?", [["stein"]], "Er wird zu Stein.")),
    P_(1, open("Wie viele Perlen liegen unter dem Moos?", [["tausend","1000","1.000"]], "Tausend.")) ]},
  { title:"Die Sterntaler und Vergleich", emoji:"✨", ch:"sterntaler", tasks:[
    { t:"order", pts:2, q:"In welcher Reihenfolge verschenkt das Mädchen seine Sachen?", items:["Brot","Mütze","Leibchen","Röcklein","Hemdlein"] },
    { t:"sort", pts:3, q:"Zu welchem Märchen passt es?", cats:[["b","Bienenkönigin"],["s","Sterntaler"],["x","beide"]], items:[["Tiere helfen.","b"],["Es gibt drei Aufgaben.","b"],["Die Hauptfigur ist arm.","s"],["Es regnet Taler.","s"],["Das Gute wird belohnt.","x"],["Etwas Wunderbares geschieht.","x"]] },
    P_(1, open("Wie wird das Mädchen am Ende belohnt?", [["taler","reich","geld","muenz","hemd"]], "Sterne fallen als Taler vom Himmel. Es ist reich und hat ein neues Hemdlein.")),
    P_(1, open("Nenne eine Eigenschaft, die der Dummling und das Mädchen gemeinsam haben.", [["hilf","gut","freundlich","nett","mitfuehl","mitleid","selbstlos","lieb","grosszuegig"]], "Beide sind hilfsbereit (gut, mitfühlend).")),
    P_(1, mc("Was fehlt in „Die Sterntaler“?","Ein Gegenspieler","Eine Hauptfigur","Ein gutes Ende","Ein Wunder")) ]},
  { title:"Die Brüder Grimm", emoji:"🪶", ch:"grimm", tasks:[
    P_(2, open("Wie hießen die Brüder Grimm mit Vornamen?", [["jacob","jakob"],["wilhelm"]], "Jacob und Wilhelm.")),
    P_(2, open("Wie heißt die berühmte Märchensammlung der Brüder Grimm?", [["kinder"],["hausmaerchen","haus"]], "Kinder- und Hausmärchen.")),
    P_(1, inn("In welchem Jahr erschien der erste Band dieser Sammlung?","1812","im jahr 1812")),
    P_(1, mc("Was stimmt?","Sie haben die Märchen gesammelt und bearbeitet","Sie haben alle Märchen selbst erfunden","Sie haben die Märchen nur vorgelesen","Sie haben die Märchen verfilmt")),
    P_(1, open("Welches große Werk über die deutsche Sprache haben sie begonnen?", [["woerterbuch","grammatik"]], "Das Deutsche Wörterbuch.")) ]},
  { title:"Nomen und Artikel", emoji:"📦", ch:"nomen", tasks:[
    { t:"mark", pts:3, q:"Tippe alle sechs Nomen an.", lines:["Die *Königin fand im alten *Turm einen *Schlüssel.","Voller *Freude lief sie durch das *Tor in den *Garten."] },
    { t:"sort", pts:3, q:"Bestimme das Genus.", cats:[["m","maskulin"],["f","feminin"],["n","neutrum"]], items:[["Stern","m"],["Honig","m"],["Mütze","f"],["Prüfung","f"],["Schloss","n"],["Mädchen","n"]] },
    { t:"gap", pts:2, q:"Setze bestimmte oder unbestimmte Artikel ein.", lines:["Es war einmal [ein] König. [Der] König hatte [eine] Tochter. [Die] Tochter war klug."] },
    P_(1, inn("Bilde den Plural: der Wald → die …","die Wälder","Wälder")),
    P_(1, inn("In welchem Numerus steht „die Perlen“?","Plural","im Plural")) ]},
  { title:"Pronomen", emoji:"🙋", ch:"pronomen", tasks:[
    { t:"sort", pts:3, q:"Personal- oder Possessivpronomen?", cats:[["p","Personalpronomen"],["o","Possessivpronomen"]], items:[["wir","p"],["es","p"],["du","p"],["mein","o"],["unser","o"],["deine","o"]] },
    P_(1, inn("Ersetze „die Enten“ durch ein Personalpronomen.","sie")),
    P_(1, inn("Setze ein Possessivpronomen ein: Ich suche … Heft.","mein","mein Heft")),
    P_(1, inn("Setze ein Possessivpronomen ein: Die Königin trägt … Krone.","ihre","ihre Krone")),
    P_(1, mc("„Ihr habt gewonnen.“ – Was ist „ihr“?","Personalpronomen","Possessivpronomen","Präposition","Artikel")) ]},
  { title:"Präpositionen", emoji:"🧭", ch:"praepositionen", tasks:[
    { t:"label", pts:4, q:"Schreibe zu jeder Nummer die passende Präposition.", diagram:"prep", items:["auf","unter","zwischen","hinter"] },
    { t:"sort", pts:3, q:"Lokal oder temporal?", cats:[["l","lokal"],["t","temporal"]], items:[["im Wald","l"],["neben dem See","l"],["durch das Tor","l"],["um Mitternacht","t"],["seit gestern","t"],["nach dem Essen","t"]] },
    { t:"mark", pts:2, q:"Tippe die vier Präpositionen an.", lines:["*Nach dem Regen saß der Frosch *auf einem Stein *neben dem Brunnen *hinter dem Haus."] },
    P_(1, inn("Welche zwei Wörter stecken in „beim“?","bei dem")),
    P_(1, open("Mit welcher Frage prüfst du, ob eine Präposition temporal ist?", [["=wann","wie lange"]], "Wann?")) ]},
  { title:"Adjektive und Komparation", emoji:"🎨", ch:"adjektive", tasks:[
    P_(3, open("Schreibe die Fachbegriffe für die drei Komparationsstufen auf.", [["positiv"],["komparativ"],["superlativ"]], "Positiv, Komparativ, Superlativ.")),
    { t:"gap", pts:3, q:"Ergänze die Komparationsstufen.", lines:["jung – [jünger] – am [jüngsten]","gut – [besser] – am [besten]","hoch – [höher] – am [höchsten]"] },
    { t:"sort", pts:3, q:"Bestimme die Komparationsstufe.", cats:[["p","Positiv"],["k","Komparativ"],["s","Superlativ"]], items:[["mehr","k"],["am kürzesten","s"],["dunkel","p"],["lieber","k"],["am meisten","s"],["reich","p"]] },
    { t:"pick", pts:2, q:"„Als“ oder „wie“?", lines:["Der Turm ist höher {*als|wie} das Haus. Das Haus ist so alt {als|*wie} der Turm."] },
    { t:"mark", pts:2, q:"Tippe die vier Adjektive an.", lines:["Der *freundliche Junge half den *kleinen Ameisen.","Im *dunklen Schloss war es *still."] } ]},
  { title:"Verben konjugieren", emoji:"⚙️", ch:"verben", tasks:[
    { t:"gap", pts:3, q:"Konjugiere „sprechen“ im Präsens.", lines:["ich [spreche], du [sprichst], er [spricht],","wir [sprechen], ihr [sprecht], sie [sprechen]"] },
    P_(1, inn("Wie heißt der Infinitiv zu „er schläft“?","schlafen")),
    P_(1, mc("Bestimme die Personalform „du nimmst“.","2. Person Singular","3. Person Singular","2. Person Plural","1. Person Singular")),
    P_(1, mc("Wie nennt man das Bilden der Personalformen?","Konjugation","Komparation","Präposition","Numerus")),
    { t:"sort", pts:3, q:"Bestimme die Wortart.", cats:[["n","Nomen"],["v","Verb"],["a","Adjektiv"],["p","Präposition"]], items:[["Freiheit","n"],["geholfen","v"],["klüger","a"],["zwischen","p"],["fliegt","v"],["mutig","a"]] } ]},
  { title:"Die Tempora", emoji:"⏳", ch:"tempora", tasks:[
    { t:"sort", pts:4, q:"Bestimme das Tempus.", cats:[["ps","Präsens"],["pt","Präteritum"],["pf","Perfekt"],["fu","Futur I"]], items:[["Sie liest.","ps"],["Ihr fahrt.","ps"],["Er kam.","pt"],["Wir lachten.","pt"],["Ich habe gesungen.","pf"],["Du bist gefallen.","pf"],["Es wird schneien.","fu"],["Sie werden siegen.","fu"]] },
    { t:"gap", pts:3, q:"Setze „Er geht“ in die anderen Tempora.", lines:["Präteritum: Er [ging].","Perfekt: Er [ist] [gegangen].","Futur I: Er [wird] [gehen]."] },
    { t:"gap", pts:3, q:"Setze die Verben im Präteritum ein.", lines:["Die Brüder [kamen] an einen See. (kommen)","Der Dummling [rettete] die Enten. (retten)","Die Enten [schwammen] davon. (schwimmen)"] },
    P_(1, mc("In welchem Tempus stehen Märchen?","Präteritum","Perfekt","Futur I","Präsens")),
    { t:"pick", pts:2, q:"Merksätze: Tippe das Richtige an.", lines:["Das Perfekt bildet man mit haben oder sein und dem {Infinitiv|*Partizip II}. Das Futur I bildet man mit {*werden|haben} und dem Infinitiv."] } ]}
  ]
};
