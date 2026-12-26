// ================= BILD FÜR DAS PUZZLE (selbst gezeichnet, 500 × 800) =================
function heldenbildSvg(){
  const strahlen = Array.from({ length:16 }, (_, i) => { const a = i * Math.PI/8, b = a + Math.PI/16, r = 900; return `<path d="M250,270 L${(250+r*Math.cos(a)).toFixed(0)},${(270+r*Math.sin(a)).toFixed(0)} L${(250+r*Math.cos(b)).toFixed(0)},${(270+r*Math.sin(b)).toFixed(0)} Z"/>`; }).join("");
  const sterne = [[40,60,3],[95,130,2],[150,45,2.5],[330,35,2],[395,85,3],[455,40,2.5],[470,150,2],[30,215,2],[70,330,2.5],[478,275,3],[445,350,2],[210,25,2],[25,430,2]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  const haus = (x, y, w, f, l) => `<rect x="${x}" y="${y}" width="${w}" height="${800-y}" fill="${f}"/>` + Array.from({ length:Math.floor((740-y)/26) }, (_, r) => Array.from({ length:Math.floor((w-10)/18) }, (_, c) => (r*7+c*5+x) % l < 3 ? `<rect x="${x+9+c*18}" y="${y+14+r*26}" width="9" height="13" fill="#ffd76a"/>` : "").join("")).join("");
  return `<defs><linearGradient id="hbH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b52"/><stop offset=".55" stop-color="#7a2f86"/><stop offset="1" stop-color="#f58b4c"/></linearGradient>
    <linearGradient id="hbC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a5f"/><stop offset="1" stop-color="#a51232"/></linearGradient>
    <linearGradient id="hbA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b9bff"/><stop offset=".6" stop-color="#2468d8"/><stop offset="1" stop-color="#174a9f"/></linearGradient></defs>
  <rect width="500" height="800" fill="url(#hbH)"/><g fill="#fff" opacity=".07">${strahlen}</g><g fill="#fff">${sterne}</g>
  <circle cx="250" cy="262" r="186" fill="#ffe9a0"/><circle cx="250" cy="262" r="168" fill="#fff3c4"/><g fill="#f3dd96"><circle cx="140" cy="225" r="17"/><circle cx="345" cy="165" r="21"/><circle cx="374" cy="292" r="12"/><circle cx="170" cy="365" r="13"/></g>
  ${haus(0,470,78,"#3a2560",8)}${haus(84,540,62,"#4a2c6e",7)}${haus(340,520,70,"#4a2c6e",7)}${haus(416,440,84,"#3a2560",8)}${haus(150,600,60,"#3f2866",9)}${haus(280,590,58,"#3f2866",8)}
  <path d="M440,440 V385 M436,400 h8" stroke="#3a2560" stroke-width="5"/>
  <!-- Umhang -->
  <path d="M192,300 C130,340 92,440 40,520 C70,522 74,545 62,580 C96,566 112,590 104,632 C140,606 160,625 168,664 L250,640 L330,668 C342,628 368,612 398,640 C396,596 420,575 456,590 C442,552 452,528 482,522 C420,450 372,344 308,300 Z" fill="url(#hbC)" stroke="#6e0b22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M176,360 C150,440 120,510 104,560 M196,400 C186,490 172,560 168,630 M324,360 C352,440 384,510 404,575 M306,400 C316,490 328,560 332,630" fill="none" stroke="#7f1029" stroke-width="5" stroke-linecap="round" opacity=".65"/>
  <!-- Dach -->
  <rect x="0" y="742" width="500" height="58" fill="#241640"/><rect x="0" y="732" width="500" height="16" fill="#5a3c86"/><path d="M20,770 h60 M110,784 h80 M230,768 h70 M330,784 h60 M420,770 h60" stroke="#3a2560" stroke-width="5"/>
  <!-- Beine -->
  <g stroke="#0f2f6b" stroke-width="5" stroke-linejoin="round"><path d="M200,478 L250,482 L246,560 L226,650 L176,650 L186,560 Z" fill="url(#hbA)"/><path d="M300,478 L250,482 L254,560 L274,650 L324,650 L314,560 Z" fill="url(#hbA)"/></g>
  <g stroke="#a06a00" stroke-width="5" stroke-linejoin="round"><path d="M172,628 L232,628 L222,712 L222,734 L140,734 C140,716 156,708 168,704 Z" fill="#ffc62e"/><path d="M328,628 L268,628 L278,712 L278,734 L360,734 C360,716 344,708 332,704 Z" fill="#ffc62e"/><path d="M166,624 L236,624 L232,644 L170,644 Z M334,624 L264,624 L268,644 L330,644 Z" fill="#ffe07a"/></g>
  <!-- Rumpf -->
  <path d="M176,306 C200,290 300,290 324,306 C338,340 322,400 304,440 L304,486 L196,486 L196,440 C178,400 162,340 176,306 Z" fill="url(#hbA)" stroke="#0f2f6b" stroke-width="5" stroke-linejoin="round"/>
  <path d="M196,392 C224,410 276,410 304,392 M250,406 V452 M218,430 h20 M262,430 h20" fill="none" stroke="#174a9f" stroke-width="5" stroke-linecap="round"/>
  <path d="M194,456 H306 V482 H194 Z" fill="#ffc62e" stroke="#a06a00" stroke-width="5"/><rect x="232" y="450" width="36" height="38" rx="8" fill="#ffe07a" stroke="#a06a00" stroke-width="5"/>
  <!-- Stern auf der Brust -->
  <path d="M250,312 l13,26 29,4 -21,20 5,29 -26,-14 -26,14 5,-29 -21,-20 29,-4 z" fill="#ffd84a" stroke="#a06a00" stroke-width="5" stroke-linejoin="round"/>
  <!-- Arme in die Hüfte gestemmt -->
  <g stroke="#0f2f6b" stroke-width="5" stroke-linejoin="round"><path d="M180,302 C150,306 138,330 126,372 L112,412 C108,428 118,440 132,440 L150,410 L172,372 C184,350 190,322 180,302 Z" fill="url(#hbA)"/><path d="M320,302 C350,306 362,330 374,372 L388,412 C392,428 382,440 368,440 L350,410 L328,372 C316,350 310,322 320,302 Z" fill="url(#hbA)"/></g>
  <g stroke="#a06a00" stroke-width="5" stroke-linejoin="round"><path d="M112,410 L138,394 L186,438 C202,446 206,466 194,476 C182,484 166,478 160,466 L118,440 C108,432 106,420 112,410 Z" fill="#ffc62e"/><path d="M388,410 L362,394 L314,438 C298,446 294,466 306,476 C318,484 334,478 340,466 L382,440 C392,432 394,420 388,410 Z" fill="#ffc62e"/></g>
  <!-- Kragen des Umhangs -->
  <path d="M182,306 C200,284 226,280 250,296 C274,280 300,284 318,306 C296,318 270,316 250,304 C230,316 204,318 182,306 Z" fill="#ff4a5f" stroke="#6e0b22" stroke-width="5" stroke-linejoin="round"/>
  <!-- Kopf -->
  <path d="M230,262 H270 V292 C262,302 238,302 230,292 Z" fill="#e0a679" stroke="#8a5230" stroke-width="4"/>
  <ellipse cx="186" cy="212" rx="11" ry="17" fill="#f3c39b" stroke="#8a5230" stroke-width="4"/><ellipse cx="314" cy="212" rx="11" ry="17" fill="#f3c39b" stroke="#8a5230" stroke-width="4"/>
  <path d="M190,180 C190,130 310,130 310,180 C314,232 294,276 250,282 C206,276 186,232 190,180 Z" fill="#f3c39b" stroke="#8a5230" stroke-width="5"/>
  <path d="M184,196 C170,120 220,88 262,100 C286,84 330,108 322,150 C324,168 318,186 314,196 C308,176 300,164 288,158 C262,172 226,166 208,160 C198,170 192,182 184,196 Z" fill="#5a3422" stroke="#2f180d" stroke-width="5" stroke-linejoin="round"/><path d="M226,118 C244,108 262,112 274,120 M212,140 C228,128 250,128 262,136" fill="none" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round"/>
  <path d="M186,192 C210,180 236,186 250,194 C264,186 290,180 314,192 C316,218 300,234 280,230 C264,228 256,216 250,212 C244,216 236,228 220,230 C200,234 184,218 186,192 Z" fill="#e0364f" stroke="#6e0b22" stroke-width="5" stroke-linejoin="round"/>
  <g><ellipse cx="221" cy="208" rx="16" ry="11" fill="#fff"/><ellipse cx="279" cy="208" rx="16" ry="11" fill="#fff"/><circle cx="224" cy="208" r="7" fill="#1d3f8a"/><circle cx="276" cy="208" r="7" fill="#1d3f8a"/><circle cx="226" cy="205" r="2.500" fill="#fff"/><circle cx="278" cy="205" r="2.500" fill="#fff"/></g>
  <path d="M245,232 q5,5 10,0" fill="none" stroke="#b0744c" stroke-width="4" stroke-linecap="round"/><path d="M224,248 C240,264 264,264 280,246 C268,252 240,254 224,248 Z" fill="#fff" stroke="#7a3b22" stroke-width="4" stroke-linejoin="round"/>
  <!-- Blitze -->
  <g fill="#ffe04a" stroke="#a06a00" stroke-width="4" stroke-linejoin="round"><path d="M66,96 L40,150 H60 L46,196 L92,134 H70 L86,96 Z"/><path d="M434,190 L460,240 H440 L456,284 L410,226 H432 L414,190 Z"/></g>`;
}
