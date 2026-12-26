// ================= TRAINER: Wortlisten und Zufallsaufgaben =================
// Neue Wörter einfach unten in die Listen eintragen.
const rnd = a => a[Math.floor(Math.random() * a.length)];

// Infinitiv | du | er/sie/es | ihr | Präteritum (ich) | Partizip II | Hilfsverb (h = haben, s = sein)
const VERBEN = `lachen|lachst|lacht|lacht|lachte|gelacht|h
spielen|spielst|spielt|spielt|spielte|gespielt|h
suchen|suchst|sucht|sucht|suchte|gesucht|h
leben|lebst|lebt|lebt|lebte|gelebt|h
weinen|weinst|weint|weint|weinte|geweint|h
sagen|sagst|sagt|sagt|sagte|gesagt|h
machen|machst|macht|macht|machte|gemacht|h
lernen|lernst|lernt|lernt|lernte|gelernt|h
wohnen|wohnst|wohnt|wohnt|wohnte|gewohnt|h
schenken|schenkst|schenkt|schenkt|schenkte|geschenkt|h
reisen|reist|reist|reist|reiste|gereist|s
arbeiten|arbeitest|arbeitet|arbeitet|arbeitete|gearbeitet|h
retten|rettest|rettet|rettet|rettete|gerettet|h
erzählen|erzählst|erzählt|erzählt|erzählte|erzählt|h
verzaubern|verzauberst|verzaubert|verzaubert|verzauberte|verzaubert|h
gehen|gehst|geht|geht|ging|gegangen|s
kommen|kommst|kommt|kommt|kam|gekommen|s
laufen|läufst|läuft|lauft|lief|gelaufen|s
fahren|fährst|fährt|fahrt|fuhr|gefahren|s
fliegen|fliegst|fliegt|fliegt|flog|geflogen|s
fallen|fällst|fällt|fallt|fiel|gefallen|s
springen|springst|springt|springt|sprang|gesprungen|s
schwimmen|schwimmst|schwimmt|schwimmt|schwamm|geschwommen|s
bleiben|bleibst|bleibt|bleibt|blieb|geblieben|s
geben|gibst|gibt|gebt|gab|gegeben|h
nehmen|nimmst|nimmt|nehmt|nahm|genommen|h
sehen|siehst|sieht|seht|sah|gesehen|h
lesen|liest|liest|lest|las|gelesen|h
essen|isst|isst|esst|aß|gegessen|h
sprechen|sprichst|spricht|sprecht|sprach|gesprochen|h
helfen|hilfst|hilft|helft|half|geholfen|h
finden|findest|findet|findet|fand|gefunden|h
trinken|trinkst|trinkt|trinkt|trank|getrunken|h
singen|singst|singt|singt|sang|gesungen|h
schreiben|schreibst|schreibt|schreibt|schrieb|geschrieben|h
schlafen|schläfst|schläft|schlaft|schlief|geschlafen|h
tragen|trägst|trägt|tragt|trug|getragen|h
rufen|rufst|ruft|ruft|rief|gerufen|h
halten|hältst|hält|haltet|hielt|gehalten|h
bringen|bringst|bringt|bringt|brachte|gebracht|h
denken|denkst|denkt|denkt|dachte|gedacht|h`.split("\n").map(z => { const [inf, du, er, ihr, pt, p2, hv] = z.split("|"); return { inf, du, er, ihr, pt, p2, hv }; });

const PERSONEN = [["ich","1. Person Singular"],["du","2. Person Singular"],["er","3. Person Singular"],["wir","1. Person Plural"],["ihr","2. Person Plural"],["sie","3. Person Plural"]];
const TEMPORA = ["Präsens","Präteritum","Perfekt","Futur I"];
const HILFSV = { h:["habe","hast","hat","haben","habt","haben"], s:["bin","bist","ist","sind","seid","sind"], w:["werde","wirst","wird","werden","werdet","werden"] };
// Liefert alle richtigen Formen (die erste ist die Musterlösung)
function verbForm(v, p, t){
  const pl = p === 3 || p === 5;
  if(t === "Präsens") return [p === 0 ? (v.inf.endsWith("ern") ? v.inf.slice(0,-1).replace(/n$/,"") + "e" : v.inf.slice(0,-1)) : p === 1 ? v.du : p === 2 ? v.er : p === 4 ? v.ihr : v.inf];
  if(t === "Perfekt") return [HILFSV[v.hv][p] + " " + v.p2];
  if(t === "Futur I") return [HILFSV.w[p] + " " + v.inf];
  const s = v.pt;
  if(p === 0 || p === 2) return [s];
  if(s.endsWith("te")) return [s + (p === 1 ? "st" : p === 4 ? "t" : "n")];
  if(pl) return [s + "en"];
  if(p === 4) return [s + (/[td]$/.test(s) ? "et" : "t")];
  if(/[sß]$/.test(s)) return [s + "est", s + "t"];
  if(/[td]$/.test(s)) return [s + "st", s + "est"];
  return [s + "st"];
}
const mitPron = (p, f) => PERSONEN[p][0] + " " + f;

// Positiv | Komparativ | Superlativ (ohne „am“)
const ADJ = `schön|schöner|schönsten
klein|kleiner|kleinsten
schnell|schneller|schnellsten
reich|reicher|reichsten
mutig|mutiger|mutigsten
fleißig|fleißiger|fleißigsten
hell|heller|hellsten
leise|leiser|leisesten
wild|wilder|wildesten
süß|süßer|süßesten
spannend|spannender|spannendsten
freundlich|freundlicher|freundlichsten
alt|älter|ältesten
jung|jünger|jüngsten
arm|ärmer|ärmsten
klug|klüger|klügsten
groß|größer|größten
kalt|kälter|kältesten
warm|wärmer|wärmsten
stark|stärker|stärksten
kurz|kürzer|kürzesten
lang|länger|längsten
hoch|höher|höchsten
nah|näher|nächsten
gut|besser|besten
viel|mehr|meisten
gern|lieber|liebsten
dunkel|dunkler|dunkelsten
teuer|teurer|teuersten`.split("\n").map(z => z.split("|"));

// Nomen | Genus (m, f, n) | Nominativ Plural
const NOMEN = `König|m|Könige
Königin|f|Königinnen
Schloss|n|Schlösser
Prinz|m|Prinzen
Krone|f|Kronen
Märchen|n|Märchen
Wald|m|Wälder
Biene|f|Bienen
Ente|f|Enten
Ameise|f|Ameisen
Perle|f|Perlen
Schlüssel|m|Schlüssel
Stern|m|Sterne
Taler|m|Taler
Mädchen|n|Mädchen
Bruder|m|Brüder
Schwester|f|Schwestern
Hemd|n|Hemden
Mütze|f|Mützen
Kind|n|Kinder
Haus|n|Häuser
Hexe|f|Hexen
Tür|f|Türen
Buch|n|Bücher
Stein|m|Steine
Aufgabe|f|Aufgaben
Baum|m|Bäume
See|m|Seen
Zwerg|m|Zwerge
Spiegel|m|Spiegel
Apfel|m|Äpfel
Brot|n|Brote`.split("\n").map(z => { const [w, g, pl] = z.split("|"); return { w, g, pl }; });
const ART = { m:"der", f:"die", n:"das" }, EIN = { m:"ein", f:"eine", n:"ein" }, GEN = { m:"maskulin", f:"feminin", n:"neutrum" };
const POSS = [["ich","mein"],["du","dein"],["er","sein"],["wir","unser"],["ihr","euer"],["sie (Plural)","ihr"]];
const possF = (st, g) => g === "f" ? (st === "euer" ? "eure" : st + "e") : st;

const DRILLS = {
  konj: ex => { const v = rnd(VERBEN), p = Math.floor(Math.random()*6), t = rnd(ex.tempora || TEMPORA); const f = verbForm(v, p, t);
    return { t:"in", q:`${PERSONEN[p][0]} … („${v.inf}“, ${PERSONEN[p][1]}, ${t})`, a:[mitPron(p, f[0]), ...f, ...f.map(x => mitPron(p, x))] }; },
  tempus: () => { const v = rnd(VERBEN), p = Math.floor(Math.random()*6), t = Math.floor(Math.random()*4);
    return { t:"mc", q:`In welchem Tempus steht das Verb: „${mitPron(p, verbForm(v, p, TEMPORA[t])[0])}“?`, opts:TEMPORA, a:t }; },
  umformen: () => { const v = rnd(VERBEN), p = Math.floor(Math.random()*6), [von, nach] = rnd([["Präsens","Präteritum"],["Präsens","Perfekt"],["Präsens","Futur I"],["Präteritum","Perfekt"],["Perfekt","Präteritum"],["Futur I","Präsens"],["Präteritum","Präsens"]]);
    const f = verbForm(v, p, nach); return { t:"in", q:`„${mitPron(p, verbForm(v, p, von)[0])}“ (${von}) → ${nach}`, a:[mitPron(p, f[0]), ...f, ...f.map(x => mitPron(p, x))] }; },
  infinitiv: () => { const v = rnd(VERBEN), p = Math.floor(Math.random()*6), t = rnd(["Präsens","Präteritum","Perfekt"]);
    return { t:"in", q:`Wie heißt der Infinitiv zu „${mitPron(p, verbForm(v, p, t)[0])}“?`, a:[v.inf] }; },
  person: () => { const v = rnd(VERBEN), p = rnd([0,1,2,3,4]), t = rnd(["Präsens","Perfekt","Futur I"]);
    return { t:"mc", q:`Bestimme Person und Numerus: „${mitPron(p, verbForm(v, p, t)[0])}“`, opts:PERSONEN.map(x => x[1]), a:p }; },
  komp: () => { const a = rnd(ADJ);
    return Math.random() < .5 ? { t:"in", q:`Bilde den Komparativ zu „${a[0]}“.`, a:[a[1]] } : { t:"in", q:`Bilde den Superlativ mit „am“ zu „${a[0]}“.`, a:["am " + a[2], a[2]] }; },
  stufe: () => { const a = rnd(ADJ), k = Math.floor(Math.random()*3);
    return { t:"mc", q:`Welche Komparationsstufe ist „${k === 2 ? "am " + a[2] : a[k]}“?`, opts:["Positiv (Grundform)","Komparativ (1. Steigerungsstufe)","Superlativ (2. Steigerungsstufe)"], a:k }; },
  genus: () => { const n = rnd(NOMEN), k = Math.floor(Math.random()*3), gs = ["m","f","n"];
    return k === 0 ? { t:"mc", q:`Welches Genus hat das Nomen „${n.w}“?`, opts:gs.map(g => GEN[g]), a:gs.indexOf(n.g) }
         : k === 1 ? { t:"in", q:`Setze den bestimmten Artikel (Singular) ein: … ${n.w}`, a:[ART[n.g], ART[n.g] + " " + n.w] }
         : { t:"in", q:`Setze den unbestimmten Artikel ein: … ${n.w}`, a:[EIN[n.g], EIN[n.g] + " " + n.w] }; },
  plural: () => { const n = rnd(NOMEN); return { t:"in", q:`Bilde den Plural: ${ART[n.g]} ${n.w} → die …`, a:["die " + n.pl, n.pl] }; },
  personal: () => { const n = rnd(NOMEN), pl = Math.random() < .3; const o = ["er","sie","es"]; 
    return pl ? { t:"in", q:`Ersetze durch ein Personalpronomen: „die ${n.pl}“ (Plural)`, a:["sie"] } : { t:"in", q:`Ersetze durch ein Personalpronomen: „${ART[n.g]} ${n.w}“`, a:[o[["m","f","n"].indexOf(n.g)]] }; },
  possessiv: () => { const n = rnd(NOMEN.filter(x => !/^(König|Prinz)$/.test(x.w))), p = rnd(POSS); const f = possF(p[1], n.g);
    return { t:"in", q:`Possessivpronomen zu „${p[0]}“: Das ist … ${n.w}.`, a:[f, f + " " + n.w].concat(f === "eure" ? ["euere"] : f === "unsere" ? ["unsre"] : []) }; }
};
