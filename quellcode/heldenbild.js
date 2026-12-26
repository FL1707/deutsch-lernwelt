// ================= BILD FÜR DAS PUZZLE (selbst gezeichnet, 800 × 500) =================
// Neonheld im Weltraum: Lichtstrahlen, Ringplanet, leuchtendes Gitter und ein fliegender Held mit Helm und Umhang
function heldenbildSvg(){
  const cx = 430, cy = 235, pt = (a, r) => `${(cx + r*Math.cos(a)).toFixed(0)},${(cy + r*Math.sin(a)).toFixed(0)}`;
  const farben = ["#ff2fa0","#27e0ff","#8a3dff","#ff8a2b","#2bffb0","#ff2fa0","#3d6bff"];
  const strahlen = Array.from({ length:22 }, (_, i) => { const a = i * Math.PI/11 + .08, b = a + [.13,.07,.17,.1][i%4]; return `<path d="M${pt(a,40)} L${pt(a,900)} L${pt(b,900)} L${pt(b,40)} Z" fill="${farben[i%7]}" opacity="${[.6,.45,.36,.52][i%4]}"/>`; }).join("");
  const zufall = (i, k, n) => { const v = Math.sin((i + 1) * k) * 43758.5453; return Math.floor((v - Math.floor(v)) * n); }; // immer gleich verteilt
  const sterne = Array.from({ length:70 }, (_, i) => `<circle cx="${zufall(i, 12.9898, 800)}" cy="${zufall(i, 78.233, 385)}" r="${[1.2,2,1.5,2.800][i%4]}" fill="${["#fff","#9ff3ff","#ffd0f0","#ffe98a"][i%4]}"/>`).join("");
  const gitter = Array.from({ length:19 }, (_, i) => `<path d="M${400+(i-9)*26},400 L${400+(i-9)*120},500"/>`).join("") + [400,408,420,437,460,490].map(y => `<path d="M0,${y} H800"/>`).join("");
  // Neonlinie: breiter Schein und heller Kern
  const neon = (d, f, b = 4) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b*3}" opacity=".3" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const L = "#0a0730", teil = (d, f) => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="6" stroke-linejoin="round"/>`;
  return `<defs><radialGradient id="hbR" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="520"><stop offset="0" stop-color="#6a2bd9"/><stop offset=".35" stop-color="#2a1590"/><stop offset="1" stop-color="#07052a"/></radialGradient>
    <radialGradient id="hbS"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffc2f1" stop-opacity=".9"/><stop offset="1" stop-color="#ff2fa0" stop-opacity="0"/></radialGradient>
    <linearGradient id="hbA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39f0ff"/><stop offset=".5" stop-color="#2b7dff"/><stop offset="1" stop-color="#5b22d6"/></linearGradient>
    <linearGradient id="hbD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b7dff"/><stop offset="1" stop-color="#35128f"/></linearGradient>
    <linearGradient id="hbC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a2b"/><stop offset=".5" stop-color="#ff2f8e"/><stop offset="1" stop-color="#b3128f"/></linearGradient>
    <linearGradient id="hbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ff5c"/><stop offset="1" stop-color="#1fd98a"/></linearGradient>
    <linearGradient id="hbP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb34a"/><stop offset=".55" stop-color="#ff3f8e"/><stop offset="1" stop-color="#5a1799"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#hbR)"/>${strahlen}${sterne}
  <circle cx="${cx}" cy="${cy}" r="250" fill="url(#hbS)" opacity=".75"/>
  <!-- Ringplanet, Mond, Komet -->
  <g transform="rotate(-18 118 100)"><path d="M28,100 A90,24 0 0 1 208,100" fill="none" stroke="#2bffb0" stroke-width="7"/><circle cx="118" cy="100" r="52" fill="url(#hbP)" stroke="${L}" stroke-width="5"/><path d="M70,84 Q118,100 167,82 M68,112 Q118,130 168,112" fill="none" stroke="#ffd0a0" stroke-width="5" opacity=".55"/><path d="M28,100 A90,24 0 0 0 208,100" fill="none" stroke="#2bffb0" stroke-width="7"/><path d="M36,112 A90,24 0 0 0 200,112" fill="none" stroke="#27e0ff" stroke-width="3"/></g>
  <circle cx="716" cy="330" r="30" fill="#7b5cff" stroke="${L}" stroke-width="5"/><g fill="#5333c9"><circle cx="706" cy="322" r="7"/><circle cx="726" cy="338" r="9"/><circle cx="722" cy="314" r="4"/></g>
  ${neon("M330,38 L262,20","#ffe95c",4)}<circle cx="336" cy="40" r="8" fill="#fff"/>
  <!-- Leuchtendes Gitter -->
  <rect y="400" width="800" height="100" fill="#0b0636" opacity=".88"/><g fill="none" stroke="#ff2fa0" stroke-width="2" opacity=".85">${gitter}</g>${neon("M0,400 H800","#27e0ff",3)}
  <!-- Flugspur -->
  ${neon("M12,392 L128,350","#2bffb0",5)}${neon("M4,330 L104,302","#ff2fa0",4)}${neon("M40,440 L190,392","#27e0ff",4)}
  <g transform="rotate(-15 400 260)">
    <!-- Umhang -->
    ${teil("M492,214 C420,150 330,168 250,116 C262,152 210,166 138,142 C166,182 128,206 62,204 C104,232 96,252 60,276 C160,286 260,262 350,268 L480,270 Z","url(#hbC)")}
    <path d="M440,206 C360,190 300,196 210,172 M420,232 C330,222 240,226 134,210 M390,254 C310,248 230,258 130,262" fill="none" stroke="#7d0f6c" stroke-width="5" stroke-linecap="round" opacity=".7"/>${neon("M492,214 C420,150 330,168 250,116","#ffd84a",3)}
    <!-- hinterer Arm, nach vorn gestreckt -->
    ${teil("M478,240 C520,216 570,220 622,216 L626,250 C574,262 530,276 486,276 Z","url(#hbD)")}
    ${teil("M612,206 L668,200 C676,214 676,240 668,254 L614,258 C606,240 606,222 612,206 Z","url(#hbG)")}
    ${teil("M664,198 C690,188 718,194 722,212 C726,232 720,250 706,256 C690,262 672,258 664,252 Z","url(#hbG)")}<path d="M694,212 H720 M694,226 H722 M692,240 H718" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
    <!-- hinteres Bein, gestreckt -->
    ${teil("M352,250 C290,250 236,262 178,268 L176,298 C240,308 300,312 352,300 Z","url(#hbD)")}
    ${teil("M196,256 L190,306 C150,308 112,304 74,316 C58,320 50,308 60,298 C90,276 140,262 196,256 Z","url(#hbG)")}
    <!-- vorderes Bein, angewinkelt -->
    ${teil("M372,262 C340,262 312,282 288,318 C276,336 282,362 304,366 C326,368 346,352 362,334 C378,318 392,300 396,284 Z","url(#hbA)")}
    ${teil("M308,322 C276,318 236,332 206,346 L214,384 C250,384 290,382 314,366 C332,352 326,326 308,322 Z","url(#hbA)")}
    ${teil("M236,326 L246,388 C206,396 172,398 140,414 C122,420 112,406 124,394 C152,364 192,338 236,326 Z","url(#hbG)")}
    <ellipse cx="308" cy="343" rx="17" ry="20" fill="#e6ff5c" stroke="${L}" stroke-width="5"/>
    <!-- Rumpf -->
    ${teil("M500,206 C528,226 532,266 508,292 C470,316 410,306 360,300 C342,290 340,258 354,244 C400,222 450,202 500,206 Z","url(#hbA)")}
    ${teil("M352,244 L378,234 C370,256 372,284 384,304 L360,301 C342,290 340,258 352,244 Z","#ff2f8e")}
    ${neon("M404,236 C398,256 400,282 410,298 M432,228 C428,254 430,282 438,300","#9ff9ff",3)}
    <!-- vorderer Arm, Faust an der Seite -->
    ${teil("M462,246 C438,238 420,250 408,274 L386,322 C382,342 402,352 418,344 L450,300 C470,282 478,258 462,246 Z","url(#hbA)")}
    ${teil("M388,316 C402,306 424,312 432,326 L482,330 L484,366 L420,366 C394,362 378,336 388,316 Z","url(#hbG)")}
    ${teil("M478,324 C502,314 526,320 528,338 C530,360 520,374 502,376 C490,376 480,374 476,368 Z","url(#hbG)")}<path d="M502,336 H526 M502,349 H527 M500,362 H520" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
    ${teil("M456,232 C480,232 490,252 480,270 C462,286 430,280 424,262 C424,244 438,232 456,232 Z","#ff2f8e")}
    <path transform="rotate(15 453 252)" d="M453,234 l5.500,11 12,2 -8.500,8.500 2,12 -11,-5.500 -11,5.500 2,-12 -8.500,-8.500 12,-2 z" fill="#fff36b" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Kopf mit Helm -->
    ${teil("M500,206 L526,186 L548,232 L518,246 Z","url(#hbD)")}
    ${teil("M524,132 C556,112 604,122 616,160 C624,192 612,226 584,236 C556,242 528,228 516,202 C506,176 508,146 524,132 Z","url(#hbA)")}
    ${teil("M556,158 C580,150 604,152 616,164 C620,178 618,192 610,200 C590,206 568,204 552,196 C546,182 548,168 556,158 Z","#120a45")}
    <path d="M566,176 L586,170 M594,170 L610,174" stroke="#fff36b" stroke-width="8" stroke-linecap="round"/>
    <path d="M578,218 Q592,220 602,210" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
    ${teil("M540,126 C520,102 486,92 452,98 C476,108 488,124 508,152 Z","#ff2f8e")}<circle cx="532" cy="186" r="11" fill="#e6ff5c" stroke="${L}" stroke-width="5"/>
    ${neon("M546,136 C566,128 588,134 600,146","#d8fdff",4)}
  </g>
  <!-- Funken an der Faust -->
  ${neon("M716,112 L752,92 M724,138 L768,136 M700,92 L716,58","#fff36b",5)}`;
}
