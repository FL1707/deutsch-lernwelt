// ================= PONG =================
// Belohnung: Wer das Tagesziel erreicht, bekommt einmal am Tag 5 Credits. Ein Spiel kostet 1 Credit.
const PONG_CREDITS = 5, PONG_SIEG = 7, WDH_ZIEL = 3; // WDH_ZIEL: Wiederholungen am Tag, wenn schon alles geschafft ist
const PONG = { B:600, H:400, SH:78, SB:12, R:8, RAND:22 };
const PONG_STUFEN = { leicht:{ name:"Leicht", cpu:50, tempo:210, max:350 }, mittel:{ name:"Mittel", cpu:92, tempo:260, max:450 }, schwer:{ name:"Schwer", cpu:150, tempo:310, max:560 } };

// ---------- Tagesziel und Credits ----------
function planRest(id){ const c = CHAPTERS.find(x => x.id === id), p = chP(id), st = pflicht(c).filter(e => !p.ex[e.id]).length, test = !(p.testDone || p.stars); return { c, st, test, n:st + (test ? 1 : 0), alle:pflicht(c).length + 1 }; }
function planOffen(){ return KLASSENARBEIT.teile.flatMap(t => t[1]).reduce((s, id) => s + planRest(id).n, 0); }
function planTage(){ return dateNum(KLASSENARBEIT.datum) - today(); }
// Stand von heute; am ersten Aufruf des Tages wird das Ziel festgelegt
function planHeute(){ const tage = planTage(); if(!PROF.cur || tage < 0) return null; const rest = planOffen();
  if(!P.plan || P.plan.d !== today()){ P.plan = { d:today(), rest, ziel:Math.min(15, Math.ceil(rest / Math.max(1, tage))), n:0 }; save(); }
  const wdh = P.plan.ziel === 0, ziel = wdh ? WDH_ZIEL : P.plan.ziel, heute = wdh ? P.plan.n || 0 : Math.max(0, P.plan.rest - rest);
  return { rest, tage, wdh, ziel, heute, fertig:heute >= ziel }; }
function zielPruefen(){ const h = planHeute(); if(!h || !h.fertig || P.creditTag === today()) return;
  P.creditTag = today(); P.credits = (P.credits || 0) + PONG_CREDITS; save(); konfetti();
  document.querySelectorAll(".zielbox").forEach(x => x.remove());
  const b = el("div", { class:"zielbox", role:"status" }, `<div class="big">🎮</div><b>Tagesziel geschafft!</b><p>Du bekommst ${PONG_CREDITS} Credits für Pong.</p>`), r = el("div", { class:"row" });
  r.append(el("button", { class:"btn ghost", onclick:() => b.remove() }, "Später"), el("button", { class:"btn", onclick:() => { b.remove(); location.hash = "pong"; } }, "Jetzt spielen")); b.appendChild(r); document.body.appendChild(b); }
function uebungFertig(){ if(P.plan && P.plan.d === today()){ P.plan.n = (P.plan.n || 0) + 1; save(); } zielPruefen(); }
function creditText(n){ return n === 1 ? "1 Credit" : n + " Credits"; }
function pongKarte(){ const n = P.credits || 0, h = planHeute(); if(!n && !h) return "";
  return `<section class="plan"><a class="pongkarte${n ? "" : " leer"}" href="#pong"><span class="pongicon">🎮</span><span><b>Pong</b><small>${n ? creditText(n) + " – los geht’s!" : h.fertig ? "Credits für heute verbraucht. Morgen gibt es neue!" : `Schaffe das Tagesziel und bekomme ${PONG_CREDITS} Credits.`}</small></span><i>${n ? "🪙 " + n : "🔒"}</i></a></section>`; }

// ---------- Spielregeln (ohne Anzeige, damit man sie testen kann) ----------
function pongNeu(stufe){ const z = { stufe, ich:PONG.H/2, cpu:PONG.H/2, punkte:[0, 0], ende:false }; pongAnstoss(z, Math.random() < .5 ? 1 : -1); return z; }
function pongAnstoss(z, richtung){ const w = (Math.random() - .5) * .9, v = PONG_STUFEN[z.stufe].tempo; Object.assign(z, { x:PONG.B/2, y:PONG.H/2, vx:Math.cos(w) * v * richtung, vy:Math.sin(w) * v, pause:.9, fehler:0 }); }
// Ein Zeitschritt; ziel = gewünschte Höhe des eigenen Schlägers. Gibt zurück, was passiert ist (für den Ton).
function pongSchritt(z, dt, ziel){
  if(z.ende) return "";
  const { B, H, SH, SB, R, RAND } = PONG, grenze = y => Math.max(SH/2, Math.min(H - SH/2, y)), naeher = (von, nach, max) => von + Math.max(-max, Math.min(max, nach - von));
  z.ich = grenze(naeher(z.ich, ziel, 1100 * dt));
  z.cpu = grenze(naeher(z.cpu, z.vx > 0 ? z.y + z.fehler : H/2, PONG_STUFEN[z.stufe].cpu * dt));
  if(z.pause > 0){ z.pause -= dt; return ""; }
  z.x += z.vx * dt; z.y += z.vy * dt; let was = "";
  if(z.y < R && z.vy < 0 || z.y > H - R && z.vy > 0){ z.y = z.y < R ? R : H - R; z.vy = -z.vy; was = "wand"; }
  const treffer = (sx, sy, r) => { const v = Math.min(PONG_STUFEN[z.stufe].max, Math.hypot(z.vx, z.vy) * 1.05), w = Math.max(-1, Math.min(1, (z.y - sy) / (SH/2 + R))) * .95; z.x = sx; z.vx = Math.cos(w) * v * r; z.vy = Math.sin(w) * v; z.fehler = (Math.random() - .5) * SH * .9; was = "schlag"; };
  const l = RAND + SB + R, r = B - RAND - SB - R;
  if(z.vx < 0 && z.x <= l && z.x > RAND - R && Math.abs(z.y - z.ich) <= SH/2 + R) treffer(l, z.ich, 1);
  else if(z.vx > 0 && z.x >= r && z.x < B - RAND + R && Math.abs(z.y - z.cpu) <= SH/2 + R) treffer(r, z.cpu, -1);
  if(z.x < -R || z.x > B + R){ const wer = z.x < 0 ? 1 : 0; z.punkte[wer]++; if(z.punkte[wer] >= PONG_SIEG) z.ende = true; else pongAnstoss(z, wer ? -1 : 1); return z.ende ? "ende" : "punkt"; }
  return was; }

// ---------- Seite ----------
let pongStopp = null;
function renderPong(){
  app.innerHTML = pageHead("Pong", "🎮", "#25232b", "Deine Belohnung") + `<main class="content pong" id="pg" style="--c:#7b2d5b"></main>`;
  pongMenue($("#pg"));
}
function pongMenue(c, z){
  const n = P.credits || 0, h = planHeute(); c.innerHTML = "";
  const box = el("div", { class:"testintro" }, `${z ? `<div class="big">${z.punkte[0] > z.punkte[1] ? "🏆" : "💪"}</div><h2>${z.punkte[0] > z.punkte[1] ? "Gewonnen!" : "Der Computer gewinnt."} ${z.punkte[0]} : ${z.punkte[1]}</h2>` : `<div class="big">🏓</div><h2>Bereit für Pong?</h2><p>Du spielst links. Zieh deinen Schläger mit dem Finger oder der Maus hoch und runter. Auf der Tastatur gehen auch ↑ und ↓. Wer zuerst ${PONG_SIEG} Punkte hat, gewinnt.</p>`}
    <p class="credits">🪙 ${creditText(n)}</p>`);
  if(n){ box.appendChild(el("p", {}, "Ein Spiel kostet 1 Credit. Wie stark soll der Computer sein?")); const r = el("div", { class:"row" });
    Object.entries(PONG_STUFEN).forEach(([k, s]) => r.appendChild(el("button", { class:"btn", "data-stufe":k, onclick:() => { if(!(P.credits > 0)) return; P.credits--; save(); pongSpiel(c, k); } }, s.name))); box.appendChild(r); }
  else { box.appendChild(el("p", {}, !h ? "Zurzeit gibt es keine neuen Credits." : h.fertig ? "Für heute sind deine Credits verbraucht. Morgen kannst du dir neue verdienen!" : `Schaffe dein Tagesziel und du bekommst ${PONG_CREDITS} Credits. Heute: ${h.heute} von ${h.ziel}.`)); box.appendChild(el("a", { class:"btn", href:"#" }, "Zur Übersicht")); }
  c.appendChild(box);
}
function pongSpiel(c, stufe){
  const { B, H, SH, SB, R, RAND } = PONG, z = pongNeu(stufe); let ziel = H/2, pause = false, letzte = 0, rest = 0, lauf = 0, ton = P.pongTon !== false, audio = null; const tasten = {};
  c.innerHTML = ""; const leiste = el("div", { class:"pongleiste" }), cv = el("canvas", { class:"pongfeld", width:B*2, height:H*2, role:"img", "aria-label":"Pong-Spielfeld" }), g = cv.getContext("2d"); g.scale(2, 2);
  const bp = el("button", { class:"btn ghost small" }, "⏸ Pause"), bt = el("button", { class:"btn ghost small", "aria-label":"Ton an oder aus" }, ton ? "🔊" : "🔇"), stand = el("span", {}, PONG_STUFEN[stufe].name); leiste.append(bp, stand, bt); c.append(leiste, cv);
  const anhalten = p => { pause = p; bp.textContent = p ? "▶ Weiter" : "⏸ Pause"; letzte = 0; malen(); };
  bp.onclick = () => anhalten(!pause); bt.onclick = () => { ton = !ton; P.pongTon = ton; save(); bt.textContent = ton ? "🔊" : "🔇"; };
  const piep = (f, d) => { if(!ton) return; try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); const o = audio.createOscillator(), v = audio.createGain(); o.type = "square"; o.frequency.value = f; v.gain.value = .04; o.connect(v); v.connect(audio.destination); o.start(); o.stop(audio.currentTime + d); } catch(e) {} };
  const zeiger = e => { const r = cv.getBoundingClientRect(); ziel = (e.clientY - r.top) / r.height * H; };
  cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch(err) {} if(pause) anhalten(false); zeiger(e); }; cv.onpointermove = zeiger;
  const taste = e => { const t = { ArrowUp:"hoch", w:"hoch", ArrowDown:"runter", s:"runter" }[e.key]; if(t){ tasten[t] = e.type === "keydown"; e.preventDefault(); } };
  const weg = () => { if(document.hidden && !pause) anhalten(true); };
  function malen(){ g.fillStyle = "#101014"; g.fillRect(0, 0, B, H); g.fillStyle = "#fff"; for(let y = 8; y < H; y += 26) g.fillRect(B/2 - 2, y, 4, 14);
    g.font = "700 54px 'Courier New', monospace"; g.textAlign = "center"; g.fillText(z.punkte[0], B/2 - 70, 58); g.fillText(z.punkte[1], B/2 + 70, 58);
    g.fillStyle = "#ffd84a"; g.fillRect(RAND, z.ich - SH/2, SB, SH); g.fillStyle = "#fff"; g.fillRect(B - RAND - SB, z.cpu - SH/2, SB, SH); if(!z.ende) g.fillRect(z.x - R, z.y - R, R*2, R*2);
    if(pause){ g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, 0, B, H); g.fillStyle = "#fff"; g.font = "700 40px 'Courier New', monospace"; g.fillText("PAUSE", B/2, H/2 + 12); } }
  const bild = t => { lauf = requestAnimationFrame(bild); if(pause) return; if(letzte) rest += Math.min(.1, (t - letzte) / 1000); letzte = t;
    while(rest >= 1/120){ rest -= 1/120; if(tasten.hoch) ziel = Math.max(SH/2, z.ich - 14); if(tasten.runter) ziel = Math.min(H - SH/2, z.ich + 14);
      const was = pongSchritt(z, 1/120, ziel); if(was === "schlag") piep(440, .05); if(was === "wand") piep(220, .04); if(was === "punkt" || was === "ende") piep(130, .25); if(was === "ende") break; }
    malen(); if(z.ende){ pongStopp(); if(z.punkte[0] > z.punkte[1]) konfetti(); pongMenue(c, z); } };
  pongStopp = () => { cancelAnimationFrame(lauf); removeEventListener("keydown", taste); removeEventListener("keyup", taste); document.removeEventListener("visibilitychange", weg); if(audio) setTimeout(() => audio.close(), 400); pongStopp = null; };
  addEventListener("keydown", taste); addEventListener("keyup", taste); document.addEventListener("visibilitychange", weg);
  malen(); lauf = requestAnimationFrame(bild); cv.scrollIntoView({ block:"center" });
}
