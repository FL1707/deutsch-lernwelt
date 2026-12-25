// ================= ZEICHNUNGEN (SVG) – alle selbst gezeichnet =================
// item: { id, name, keys, t:[x,y] (Ziel), m:[x,y] (Nummer/Beschriftung), a:"start"|"end"|"middle" }
function markerSvg(items, mode){
  return items.map((it, i) => {
    const [mx,my] = it.m;
    if(mode === "names") return `<text x="${mx}" y="${my}" class="d-lbl" text-anchor="middle">${it.name}</text>`;
    return `<g class="d-mark" data-i="${i}" transform="translate(${mx},${my})"><circle r="19"/><text dy="0.36em">${i+1}</text><text class="d-name side" x="26" dy="0.36em" text-anchor="start"></text></g>`;
  }).join("");
}
function bee(x, y, s){ return `<g transform="translate(${x},${y}) scale(${s||1})"><ellipse cx="-5" cy="-17" rx="9" ry="14" fill="#dff0fa" stroke="#8fb3c9" stroke-width="2" transform="rotate(-20 -5 -17)"/><ellipse cx="9" cy="-17" rx="9" ry="14" fill="#dff0fa" stroke="#8fb3c9" stroke-width="2" transform="rotate(20 9 -17)"/><ellipse rx="22" ry="15" fill="#f7c331" stroke="#3a2b12" stroke-width="2.5"/><path d="M-6,-14 V14 M4,-14.500 V14.500" stroke="#3a2b12" stroke-width="5"/><circle cx="14" cy="-3" r="2.600" fill="#3a2b12"/><path d="M12,4 q4,4 7,0" stroke="#3a2b12" stroke-width="2" fill="none"/></g>`; }
const crate = (x, y, w=72, h=62) => `<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="#c98a4b" stroke="#7a4a1f" stroke-width="3"/><path d="M${x-w/2},${y+h/3} h${w} M${x-w/2},${y+h*2/3} h${w}" stroke="#7a4a1f" stroke-width="2"/>`;
const table = x => `<rect x="${x-62}" y="78" width="124" height="12" rx="4" fill="#a8683a" stroke="#6b3f1e" stroke-width="2.500"/><path d="M${x-50},90 V150 M${x+50},90 V150" stroke="#6b3f1e" stroke-width="8"/>`;
const PREP = [
  ["auf",      x => table(x) + bee(x, 62)],
  ["über",     x => table(x) + bee(x, 40, .8) + `<path d="M${x-22},58 v14 M${x},58 v14 M${x+22},58 v14" stroke="#9a9aa3" stroke-width="2" stroke-dasharray="4 4"/>`],
  ["unter",    x => table(x) + bee(x, 130)],
  ["neben",    x => crate(x-30, 88) + bee(x+42, 134)],
  ["zwischen", x => crate(x-66, 98, 52, 52) + crate(x+66, 98, 52, 52) + bee(x, 134)],
  ["in",       x => `<ellipse cx="${x}" cy="92" rx="48" ry="12" fill="#5a3414" stroke="#7a4a1f" stroke-width="3"/>` + bee(x, 86) + `<path d="M${x-48},92 A48,12 0 0 0 ${x+48},92 L${x+40},150 H${x-40} Z" fill="#c98a4b" stroke="#7a4a1f" stroke-width="3"/>`],
  ["vor",      x => crate(x, 62, 96, 88) + bee(x, 132)],
  ["hinter",   x => bee(x, 60, 1.150) + crate(x, 66, 96, 84)]
];
function prepSvg(){
  return PREP.map(([n, f], i) => { const cx = 100 + (i%4)*200, y = Math.floor(i/4)*230;
    return `<g transform="translate(0,${y})"><rect x="${cx-94}" y="4" width="188" height="218" rx="16" fill="#fdf7ea" stroke="#e8dfd2" stroke-width="2"/><path d="M${cx-84},151 h168" stroke="#b9a882" stroke-width="3"/>${f(cx)}</g>`; }).join("");
}
function stufenSvg(){
  const st = [["Königssohn 1",90,150],["Königssohn 2",300,200],["Königssohn 3",510,250]];
  const fig = (x, y, h, c) => `<g transform="translate(${x},${y})"><path d="M-22,0 L-14,${-h*.6} H14 L22,0 Z" fill="${c}"/><circle cy="${-h*.6-16}" r="17" fill="#f3cfa8" stroke="#b98b5c" stroke-width="2"/><path d="M-14,${-h*.6-30} l4,-14 6,9 4,-12 4,12 6,-9 4,14 Z" fill="#f4b400" stroke="#a97c00" stroke-width="1.500"/><circle cx="-5" cy="${-h*.6-17}" r="2"/><circle cx="5" cy="${-h*.6-17}" r="2"/></g>`;
  return `<rect x="20" y="240" width="200" height="60" fill="#e7b7a0"/><rect x="220" y="190" width="200" height="110" fill="#d98a6a"/><rect x="420" y="140" width="200" height="160" fill="#c4502f"/>` +
    fig(120,240,70,"#4b7bb5") + fig(320,190,70,"#7b2d5b") + fig(520,140,70,"#2f9e6e") +
    `<text x="120" y="277" class="d-w" fill="#25232b">klug</text><text x="320" y="277" class="d-w" fill="#25232b">klüger</text><text x="520" y="277" class="d-w" fill="#fff">am klügsten</text>`;
}
function star(x, y, r, c){ let p = ""; for(let i = 0; i < 10; i++){ const a = Math.PI/5*i - Math.PI/2, q = i%2 ? r*.45 : r; p += `${(x+q*Math.cos(a)).toFixed(1)},${(y+q*Math.sin(a)).toFixed(1)} `; } return `<polygon points="${p}" fill="${c||"#ffd84d"}"/>`; }
function sternSvg(){
  const s = [[70,50,11],[160,95,8],[250,40,12],[330,90,9],[470,45,12],[560,100,9],[650,50,12],[720,120,8],[110,150,8],[600,170,10],[410,30,8],[200,170,9]];
  const tal = [[360,120],[440,150],[330,185],[470,205],[300,240],[500,255],[395,75]];
  return `<rect width="780" height="340" rx="14" fill="#1d2450"/><circle cx="690" cy="215" r="0"/>${s.map(a => star(...a)).join("")}
    ${tal.map(([x,y]) => star(x, y-26, 8) + `<circle cx="${x}" cy="${y}" r="11" fill="#f4b400" stroke="#a97c00" stroke-width="2.500"/><path d="M${x},${y-14} v-8" stroke="#ffe9a8" stroke-width="2"/>`).join("")}
    <path d="M0,300 Q200,235 400,285 T780,270 V326 Q780,340 766,340 H14 Q0,340 0,326 Z" fill="#23402f"/>
    <path d="M60,285 l28,-90 28,90 Z M100,275 l24,-74 24,74 Z M660,280 l30,-96 30,96 Z" fill="#17301f"/>
    <g transform="translate(400,288)"><path d="M-34,0 L-13,-62 H13 L34,0 Z" fill="#fff" stroke="#cfd6ea" stroke-width="2"/><path d="M-12,-56 L-44,-78 M12,-56 L44,-78" stroke="#f3cfa8" stroke-width="8" stroke-linecap="round"/><path d="M-20,-66 Q-26,-106 0,-106 Q26,-106 20,-66 Z" fill="#a8683a"/><circle cy="-82" r="16" fill="#f3cfa8"/><circle cx="-5" cy="-85" r="2"/><circle cx="6" cy="-85" r="2"/><path d="M-5,-76 q5,5 10,0" fill="none" stroke="#8a4b2a" stroke-width="2"/><path d="M-10,0 v12 M10,0 v12" stroke="#f3cfa8" stroke-width="7"/></g>`;
}
function schlossSvg(){
  const turm = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="${290-y}" fill="#b8a9c9"/><path d="M${x-10},${y} L${x+w/2},${y-62} L${x+w+10},${y} Z" fill="#7b2d5b"/><rect x="${x+w/2-9}" y="${y+26}" width="18" height="30" rx="9" fill="#4a3560"/>`;
  return `<rect width="780" height="340" rx="14" fill="#fbe3b5"/><circle cx="650" cy="70" r="34" fill="#fff3cf"/>
    <path d="M0,290 Q200,255 420,285 T780,275 V326 Q780,340 766,340 H14 Q0,340 0,326 Z" fill="#8bb174"/>
    ${turm(270,130,60)}${turm(450,130,60)}<rect x="320" y="180" width="140" height="112" fill="#cdc0db"/><path d="M320,180 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16" fill="#cdc0db"/><path d="M364,292 v-46 a26,26 0 0 1 52,0 v46 Z" fill="#5a3414"/>
    <ellipse cx="640" cy="304" rx="96" ry="18" fill="#7fb8d6"/>${[600,650,692].map((x,i) => `<g transform="translate(${x},${298+i%2*6})"><ellipse rx="17" ry="9" fill="#fff" stroke="#8a8a94" stroke-width="1.500"/><circle cx="14" cy="-12" r="7" fill="#2f9e6e"/><path d="M20,-12 l9,2 -9,3 Z" fill="#e07b39"/></g>`).join("")}
    <path d="M70,308 q50,-62 100,0 Z" fill="#8a5a33"/>${[[60,314],[95,318],[130,313],[180,316],[205,310],[230,317]].map(([x,y]) => `<g fill="#2b1a12"><circle cx="${x}" cy="${y}" r="4"/><circle cx="${x+7}" cy="${y}" r="3"/><circle cx="${x+13}" cy="${y}" r="4"/></g>`).join("")}
    ${bee(180,110,1.700)}<path d="M160,82 l5,-17 9,10 6,-14 7,14 9,-10 4,17 Z" fill="#f4b400" stroke="#a97c00" stroke-width="2"/>${bee(90,70,.7)}${bee(110,175,.7)}${bee(255,60,.6)}`;
}
const DIAGRAMS = {
  prep: { vb:"0 0 800 456", draw:prepSvg, items:PREP.map(([n], i) => ({ id:n, name:n, keys:["=" + n], t:[0,0], m:[100 + (i%4)*200, 188 + Math.floor(i/4)*230] })) },
  stufen: { vb:"0 0 640 350", draw:stufenSvg, items:[["positiv","Positiv",120],["komparativ","Komparativ",320],["superlativ","Superlativ",520]].map(([id, name, x]) => ({ id, name, keys:["=" + id], t:[0,0], m:[x,326] })) },
  stern: { vb:"0 0 780 340", draw:sternSvg, items:[] },
  schloss: { vb:"0 0 780 340", draw:schlossSvg, items:[] }
};
// mode: "names" (beschriftet), "numbers" (Nummern), "plain"
function diagramSvg(key, mode, opts){
  const d = DIAGRAMS[key]; opts = opts || {};
  const items = opts.items ? d.items.filter(it => opts.items.includes(it.id)) : d.items;
  return `<svg class="diag" viewBox="${d.vb}" xmlns="http://www.w3.org/2000/svg">${d.draw()}${mode === "plain" ? "" : markerSvg(items, mode)}</svg>`;
}
