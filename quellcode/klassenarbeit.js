// ================= VORBEREITUNG AUF DIE KLASSENARBEIT =================
// Übungen und Reihenfolge nach der Übersicht der Schule. Nach dem Termin verschwindet der Plan von selbst.
// Für die nächste Arbeit: Datum, Kapitel und PFLICHT (in heft.js) anpassen.
const KLASSENARBEIT = { datum:"2027-01-13", titel:"2. Klassenarbeit Deutsch",
  teile:[["Grammatikteil", ["nomen","pronomen","adjektive","praepositionen","verben","tempora"]], ["Lesen: Märchen", ["grimm","maerchen","bienenkoenigin","sterntaler"]]],
  extra:["Extra – nicht in der Klassenarbeit", ["grossklein"]] };

// Kapitel in die Reihenfolge der Übersicht bringen
function kapitelOrdnen(chapters){ const neu = []; [...KLASSENARBEIT.teile, KLASSENARBEIT.extra].forEach(([name, ids]) => ids.forEach((id, i) => { const c = chapters.find(x => x.id === id); if(i) delete c.group; else c.group = name; neu.push(c); }));
  chapters.splice(0, chapters.length, ...neu); }

Object.assign(HEFT, {
maerchen:[
  { type:"sort", id:"m13", title:"Eigenschaft, Aussehen oder Handlung?", prompt:"Eine Eigenschaft sagt, wie eine Figur ist. Ordne zu.", cats:[["e","💛 Eigenschaft (Wie ist sie?)"],["a","👀 Aussehen (Wie sieht sie aus?)"],["h","🏃 Handlung (Was tut sie?)"]], items:[["hilfsbereit","e"],["mutig","e"],["habgierig","e"],["hochmütig","e"],["goldgelbe Haare","a"],["ein graues Bärtchen","a"],["eine krumme Nase","a"],["teilt ihr Brot","h"],["verspottet den Bruder","h"],["sucht den Schlüssel","h"]] },
  { type:"quiz", id:"m12", title:"Eigenschaften von Figuren erkennen", questions:[
    mc("„Ich habe keine Angst vor dem Drachen“, rief die Müllerstochter und ging allein in die Höhle. – Wie ist sie?","mutig","geizig","faul","neidisch"),
    mc("Der reiche Kaufmann besaß drei Truhen voll Gold, aber dem Bettler gab er nicht einmal eine Brotrinde. – Wie ist der Kaufmann?","geizig","großzügig","ängstlich","bescheiden"),
    mc("„Niemand im ganzen Land ist so klug und schön wie ich!“, sprach der Prinz. – Wie ist der Prinz?","hochmütig","bescheiden","hilfsbereit","traurig"),
    mc("Die Schwester sah das neue Kleid und dachte: „Warum hat sie es und nicht ich?“ – Wie ist die Schwester?","neidisch","mitfühlend","mutig","fleißig"),
    mc("Der Fuchs versprach dem Wolf einen Fisch und lockte ihn damit in die Falle. – Wie ist der Fuchs?","listig","ehrlich","dumm","ängstlich"),
    mc("Das Mädchen fand den verletzten Vogel, verband seinen Flügel und pflegte ihn. – Wie ist das Mädchen?","mitfühlend","grausam","ungeduldig","hochmütig"),
    mc("Der Diener verriet das Geheimnis nicht, auch als man ihm Gold dafür bot. – Wie ist der Diener?","treu","habgierig","faul","neidisch"),
    mc("Woran erkennst du die Eigenschaften einer Figur im Text?","Daran, was sie tut, sagt und denkt","Nur an ihrem Namen","An der Länge des Märchens","Am Titel des Buches"),
    open("Nenne zwei Eigenschaften, die oft zu einem Helden oder einer Heldin im Märchen passen.", [["mutig","tapfer","gut","hilfsbereit","freundlich","ehrlich","mitfuehl","fleissig","klug","treu","bescheiden","grosszuegig","geduldig","lieb","fromm","selbstlos","nett"]], "Zum Beispiel mutig und hilfsbereit.", 2),
    open("Nenne eine Eigenschaft, die oft zu einem Gegenspieler passt.", [["boese","gemein","geizig","neidisch","habgierig","grausam","hochmuetig","listig","hinterlistig","eitel","gierig","gefaehrlich","herzlos"]], "Zum Beispiel böse, neidisch oder habgierig.") ]} ],
bienenkoenigin:[
  { type:"sort", id:"b12", story:"biene", title:"Wie sind die Figuren?", prompt:"Zu wem passt die Eigenschaft?", cats:[["d","🧑 der Dummling"],["b","👬 die älteren Brüder"]], items:[["mitfühlend","d"],["hilfsbereit","d"],["tierlieb","d"],["bescheiden","d"],["friedlich","d"],["grausam","b"],["hochmütig","b"],["spöttisch","b"],["rücksichtslos","b"]] },
  { type:"quiz", id:"b13", story:"biene", title:"Eigenschaften mit Textstellen belegen", questions:[
    mc("„Lasst die Tiere in Frieden, ich leid’s nicht, dass ihr sie stört.“ – Welche Eigenschaft zeigt diese Textstelle?","Der Dummling ist mitfühlend.","Der Dummling ist faul.","Der Dummling ist hochmütig.","Der Dummling ist habgierig."),
    mc("„… verspotteten sie ihn, dass er mit seiner Einfalt sich durch die Welt schlagen wolle …“ – Wie sind die Brüder hier?","überheblich","hilfsbereit","schüchtern","dankbar"),
    mc("„Die zwei wollten Feuer unter den Baum legen und die Bienen ersticken …“ – Wie sind die Brüder hier?","grausam","friedlich","vorsichtig","großzügig"),
    mc("Welche Textstelle zeigt, dass die Tiere dankbar sind?","Die Enten, die er gerettet hatte, holten den Schlüssel.","Auf dem See schwammen viele, viele Enten.","Der Honig lief am Stamm herunter.","In den Ställen standen steinerne Pferde."),
    open("Der Dummling sucht im Moos, findet aber zu wenige Perlen. Wie fühlt er sich? Achte darauf, was er tut.", [["traurig","verzweifel","hoffnungslos","mutlos","ratlos","ungluecklich","weint"]], "Er ist traurig und verzweifelt, denn er setzt sich auf einen Stein und weint."),
    open("Nenne zwei Eigenschaften des Dummlings.", [["hilf","mitfuehl","gut","freundlich","lieb","friedlich","bescheiden","mutig","nett","mitleid","ruecksicht","geduldig"]], "Zum Beispiel hilfsbereit und mitfühlend.", 2) ]} ],
sterntaler:[
  { type:"quiz", id:"s11", story:"stern", title:"Eigenschaften mit Textstellen belegen", questions:[
    mc("„Es reichte ihm das ganze Stückchen Brot …“ – Welche Eigenschaft zeigt diese Textstelle?","großzügig","geizig","ängstlich","faul"),
    mc("„… ging es im Vertrauen auf den lieben Gott hinaus ins Feld.“ – Welche Eigenschaft passt?","fromm","habgierig","hochmütig","neidisch"),
    mc("Welche Textstelle zeigt, dass das Mädchen arm ist?","… dass es kein Kämmerchen mehr hatte, darin zu wohnen","… und es war schon dunkel geworden","„Gott segne dir’s“","… fielen auf einmal die Sterne vom Himmel"),
    mc("Das Mädchen gibt sogar sein Hemdlein weg. Welche Eigenschaft passt am besten?","selbstlos","eitel","listig","ungeduldig"),
    mc("„… das ihm ein mitleidiges Herz geschenkt hatte.“ – Wer war mitleidig?","Der Mensch, der dem Mädchen das Brot gab","Das Mädchen","Der arme Mann","Der Wald"),
    open("Nenne zwei Eigenschaften des Mädchens.", [["gut","fromm","hilf","grosszuegig","selbstlos","mitfuehl","freundlich","lieb","arm","nett","mitleid","bescheiden"]], "Zum Beispiel großzügig und fromm.", 2) ]},
  { type:"sort", id:"s12", story:"stern", title:"Märchenmerkmale belegen", prompt:"Welches Märchenmerkmal zeigt das Beispiel aus „Sterntaler“?", cats:[["f","Anfangsformel"],["n","Notlage am Anfang"],["o","Ort und Zeit ungenau"],["w","Zauber und Wunder"],["g","glückliches Ende"]], items:[["Es war einmal …","f"],["Vater und Mutter sind gestorben.","n"],["Es hat kein Bettchen mehr.","n"],["irgendwo in einem Wald","o"],["hinaus ins Feld","o"],["Sterne werden zu Talern.","w"],["Plötzlich hat es ein neues Hemd an.","w"],["Es war reich für sein Lebtag.","g"]] } ]
});
HEFT.adjektive.push(
  { type:"sort", id:"a17", title:"Zwei Namen für jede Stufe", prompt:"Jede Komparationsstufe hat einen lateinischen und einen deutschen Namen. Für die Klassenarbeit brauchst du beide. Ordne auch die Beispiele zu.", cats:[["p","Positiv"],["k","Komparativ"],["s","Superlativ"]], items:[["Grundform","p"],["1. Steigerungsstufe","k"],["2. Steigerungsstufe","s"],["mutig","p"],["mutiger","k"],["am mutigsten","s"],["so … wie","p"],["… als","k"],["am …sten","s"]] });
HEFT.praepositionen.push(
  { type:"pick", id:"r13", title:"Örtlich oder zeitlich?", prompt:"„Lokal“ heißt: Die Präposition beschreibt ein örtliches Verhältnis. „Temporal“ heißt: ein zeitliches Verhältnis. Tippe das Richtige an.", lines:[
    "Lokale Präpositionen beschreiben ein {*örtliches|zeitliches} Verhältnis.","Temporale Präpositionen beschreiben ein {örtliches|*zeitliches} Verhältnis.","„Wo?“ und „Wohin?“ fragen nach dem {*örtlichen|zeitlichen} Verhältnis.","„Wann?“ fragt nach dem {örtlichen|*zeitlichen} Verhältnis.",
    "Nach dem Essen: {lokal|*temporal}.","Nach Berlin: {*lokal|temporal}.","Vor der Tür: {*lokal|temporal}.","Vor den Ferien: {lokal|*temporal}."] });
HEFT.verben.push(
  { type:"sort", id:"v16", title:"Alle Wortarten bestimmen", info:'<div class="box def">Der Dummling findet unter einem alten Baum seine Brüder. Er hilft ihnen.</div>', prompt:"Bestimme die Wortart jedes Wortes aus diesem Text.", cats:[["b","bestimmter Artikel"],["u","unbestimmter Artikel"],["n","Nomen"],["v","Verb"],["a","Adjektiv"],["p","Personalpronomen"],["o","Possessivpronomen"],["r","Präposition"]],
    items:[["Der","b"],["einem","u"],["Dummling","n"],["Baum","n"],["Brüder","n"],["findet","v"],["hilft","v"],["alten","a"],["Er","p"],["ihnen","p"],["seine","o"],["unter","r"]] },
  { type:"pick", id:"v17", title:"Merksätze zu den Wortarten", prompt:"Tippe das Richtige an. Lies danach jeden Merksatz einmal laut.", lines:[
    "{*Nomen|Verben} bezeichnen Lebewesen, Dinge, Gefühle und Ideen. Man schreibt sie {*groß|klein}.","Nomen haben ein {*Genus|Tempus}: maskulin, feminin oder neutrum.","{*Der, die, das|Ein, eine} sind bestimmte Artikel.","{*Verben|Adjektive} sagen, was jemand tut oder was geschieht.","{*Adjektive|Präpositionen} beschreiben, wie etwas ist.",
    "{*Personalpronomen|Possessivpronomen} ersetzen ein Nomen: er, sie, es.","{Personalpronomen|*Possessivpronomen} zeigen, wem etwas gehört: mein, dein, sein.","{*Präpositionen|Artikel} zeigen, in welchem Verhältnis Dinge zueinander stehen: auf, neben, seit."] });
HEFT.tempora.push(
  { type:"label", id:"t27", title:"Der Zeitstrahl", prompt:"Welches Tempus gehört wohin? Tippe unten einen Begriff an und dann die passende Nummer im Bild.", diagram:"zeitstrahl" },
  { type:"gap", id:"t28", title:"Merksätze zu den Tempora", prompt:"Ergänze die Merksätze. Tempora: Futur I, Perfekt, Präsens, Präteritum.", lines:[
    "Was jetzt geschieht oder immer gilt, steht im [Präsens].","Vergangenes erzählt man schriftlich im [Präteritum].","Vergangenes erzählt man mündlich meist im [Perfekt].","Was noch geschehen wird, steht im [Futur I|Futur 1|Futur].","Das Perfekt bildet man mit haben oder [sein] und dem Partizip II.","Das Futur I bildet man mit [werden] und dem Infinitiv."] });
