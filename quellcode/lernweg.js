// ================= LERNWEG =================
// Jede Pflichtübung ist eine Station. Eine Station öffnet sich, wenn die davor geschafft ist.
// Zusatzübungen hängen als Abzweigung an einer Station, auf halber Strecke steht eine Truhe, am Ziel der Kapiteltest.
const WEG_ICON = { quiz:"❓", sort:"🗂️", order:"🔢", label:"🖼️", pick:"👆", write:"✍️", gap:"✏️", mark:"🔍", snake:"🐍", grid:"🔠", drill:"🎯" };
const STICKER = { maerchen:"👑", bienenkoenigin:"🍯", sterntaler:"🌟", grimm:"📜", nomen:"💎", pronomen:"🎭", praepositionen:"⚓", adjektive:"🌈", verben:"🚀", tempora:"⏰", grossklein:"🦉" };
const WEG_W = 340, WEG_H = 142; // Breite des Weges und Abstand der Stationen in Pixeln

function wegPunkte(ch){ const pf = pflicht(ch), halb = Math.ceil(pf.length / 2), pts = [];
  pf.forEach((ex, i) => { pts.push({ art:"station", ex, i }); if(i === halb - 1) pts.push({ art:"truhe", nach:i }); });
  pts.push({ art:"ziel" });
  pts.forEach((p, k) => { p.x = Math.round(WEG_W/2 + Math.sin(k * 0.95) * 76); p.y = 78 + k * WEG_H; }); return pts; }
function alleOffen(){ return !!P.offen; }
function stationOffen(ch, i){ const p = chP(ch.id), pf = pflicht(ch); return alleOffen() || i === 0 || !!p.ex[pf[i].id] || !!p.ex[pf[i-1].id]; }
function testOffen(ch){ const p = chP(ch.id); return alleOffen() || !!(p.testDone || p.stars) || pflicht(ch).every(e => p.ex[e.id]); }
// Zusatzübungen gleichmäßig auf die Stationen verteilen
function zusatzAn(ch){ const n = pflicht(ch).length, ex = ch.practice.filter(e => e.extra); const m = {}; ex.forEach((e, j) => { m[Math.floor(j * n / ex.length)] = e; }); return m; }

function konfetti(){ if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const k = el("div", { class:"konfetti", "aria-hidden":"true" }); const f = ["#f4b400","#d6455d","#2f9e6e","#1f6fa8","#c4502f","#a8326a"];
  for(let i = 0; i < 46; i++) k.appendChild(el("i", { style:`left:${Math.random()*100}%;background:${f[i%6]};animation-delay:${(Math.random()*.6).toFixed(2)}s;animation-duration:${(1.8+Math.random()*1.4).toFixed(2)}s` }));
  document.body.appendChild(k); setTimeout(() => k.remove(), 4200); }

function renderPracticeList(ch, c){
  const p = chP(ch.id), pf = pflicht(ch), pts = wegPunkte(ch), extra = zusatzAn(ch), done = pf.filter(e => p.ex[e.id]).length;
  let akt = pf.findIndex(e => !p.ex[e.id]); if(akt < 0) akt = pf.length; // pf.length = Ziel
  const ziel = pts[pts.length-1], aktP = akt === pf.length ? ziel : pts.find(q => q.i === akt), aktK = pts.indexOf(aktP);
  const testDone = !!(p.testDone || p.stars);
  c.appendChild(el("h3", { class:"exsechead" }, `🐝 Dein Lernweg <span>${done} von ${pf.length} Stationen geschafft</span>`));
  const hoehe = ziel.y + 220, weg = el("div", { class:"weg", style:`height:${hoehe}px` }); c.appendChild(weg);
  // Weg zeichnen: grau, darüber der geschaffte Teil
  const pfad = l => l.map((q, k) => k ? `C${l[k-1].x},${l[k-1].y + WEG_H/2} ${q.x},${q.y - WEG_H/2} ${q.x},${q.y}` : `M${q.x},${q.y}`).join(" ");
  const seite = q => q.x > WEG_W/2 ? 34 : WEG_W - 34;
  weg.innerHTML = `<svg class="wegsvg" width="${WEG_W}" height="${hoehe}" viewBox="0 0 ${WEG_W} ${hoehe}" aria-hidden="true">
    ${pts.filter(q => q.art === "station" && extra[q.i]).map(q => `<path class="weg-ab" d="M${q.x},${q.y} L${seite(q)},${q.y + 8}"/>`).join("")}
    <path class="weg-grau" d="${pfad(pts)}"/>${aktK > 0 ? `<path class="weg-gold" d="${pfad(pts.slice(0, aktK + 1))}"/>` : ""}</svg>`;
  let pop = null; const zu = () => { if(pop){ pop.remove(); pop = null; } };
  const auf = (q, x, html, knopf, tun) => { const alt = pop && pop.dataset.k === q; zu(); if(alt) return;
    pop = el("div", { class:"wegpop", role:"dialog", style:`top:${+q.split("|")[1] + 40}px;--pfeil:${x - 20}px` }, html); pop.dataset.k = q;
    if(knopf){ const b = el("button", { class:"btn" }, knopf); b.onclick = tun; pop.appendChild(b); }
    weg.appendChild(pop); pop.scrollIntoView({ behavior:"smooth", block:"nearest" }); };
  weg.onclick = e => { if(e.target === weg || e.target.closest("svg.wegsvg")) zu(); };
  const knoten = (cls, x, y, icon, titel, label) => { const b = el("button", { type:"button", class:"wk " + cls, style:`left:${x}px;top:${y}px`, "aria-label":label }, `<span class="wki">${icon}</span>`); weg.appendChild(b);
    if(titel) weg.appendChild(el("div", { class:"wt" + (cls.includes("zu") ? " zu" : ""), style:`left:${x}px;top:${y + 40}px` }, titel)); return b; };
  const info = ex => `<b>${ex.title}</b><small>${exKind(ex)}</small>${ex.heft ? `<small>📗 wie Arbeitsheft ${ex.heft}</small>` : ""}`;
  const wackel = b => { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); };

  pts.forEach(q => { const key = q.art + "|" + q.y;
    if(q.art === "station"){
      const ex = q.ex, fertig = !!p.ex[ex.id], offen = stationOffen(ch, q.i), st = fertig ? "fertig" : offen ? "offen" : "zu";
      const b = knoten(st + (q.i === akt ? " jetzt" : ""), q.x, q.y, st === "zu" ? "🔒" : WEG_ICON[ex.type] || "⭐", ex.title, `Station ${q.i+1}: ${ex.title}${fertig ? ", geschafft" : offen ? "" : ", noch gesperrt"}`);
      b.dataset.ex = ex.id; if(fertig) b.appendChild(el("i", { class:"haken" }, "✓"));
      b.onclick = () => { if(offen) auf(key, q.x, info(ex), fertig ? "Nochmal üben" : "Los geht’s!", () => openExercise(ch, ex, c));
        else { wackel(b); const vor = pf.findIndex(e => !p.ex[e.id]); auf(key, q.x, info(ex) + `<p>🔒 Noch gesperrt. Schaffe zuerst Station ${vor + 1}: „${pf[vor].title}“.</p>`); } };
      const z = extra[q.i];
      if(z){ const zf = !!p.ex[z.id], zo = zf || fertig || alleOffen(), zx = seite(q);
        const zb = knoten("klein " + (zf ? "fertig" : zo ? "offen" : "zu"), zx, q.y + 8, zf ? "✓" : zo ? "＋" : "🔒", "", `Zusatzübung: ${z.title}${zo ? "" : ", noch gesperrt"}`); zb.dataset.ex = z.id;
        zb.onclick = () => zo ? auf("z" + key, zx, `<small class="ztag">➕ Zusatzübung – freiwillig</small>` + info(z), zf ? "Nochmal üben" : "Los geht’s!", () => openExercise(ch, z, c))
          : (wackel(zb), auf("z" + key, zx, `<small class="ztag">➕ Zusatzübung – freiwillig</small>` + info(z) + `<p>🔒 Schaffe zuerst die Station daneben.</p>`)); }
    } else if(q.art === "truhe"){
      const bereit = pf.slice(0, q.nach + 1).every(e => p.ex[e.id]);
      const b = knoten("truhe " + (p.truhe ? "fertig" : bereit ? "offen bereit" : "zu"), q.x, q.y, p.truhe ? STICKER[ch.id] || "🌟" : "🎁", p.truhe ? "Dein Sticker" : "Überraschung", p.truhe ? "Dein Sticker" : bereit ? "Überraschung öffnen" : "Überraschung, noch gesperrt");
      b.dataset.truhe = "1";
      b.onclick = () => { if(p.truhe) auf(key, q.x, `<b>${STICKER[ch.id] || "🌟"} Dein Sticker</b><small>Du findest ihn auch auf der Startseite.</small>`);
        else if(!bereit){ wackel(b); auf(key, q.x, `<b>🎁 Überraschung</b><p>🔒 Schaffe zuerst alle Stationen davor.</p>`); }
        else { p.truhe = true; save(); konfetti(); b.className = "wk truhe fertig pop"; b.querySelector(".wki").textContent = STICKER[ch.id] || "🌟"; b.nextSibling.textContent = "Dein Sticker";
          auf(key, q.x, `<b>${STICKER[ch.id] || "🌟"} Neuer Sticker!</b><small>Halbzeit! Der Sticker klebt jetzt auf der Startseite.</small>`); } };
    } else {
      const offen = testOffen(ch);
      const b = knoten("ziel " + (testDone ? "fertig" : offen ? "offen" : "zu") + (akt === pf.length && !testDone ? " jetzt" : ""), q.x, q.y, offen ? "🏆" : "🔒", `Ziel: Kapiteltest${testDone ? `<br><span class="stars">${starsHtml(p.stars||0)}</span>` : ""}`, "Ziel: Kapiteltest" + (offen ? "" : ", noch gesperrt")); b.dataset.ziel = "1";
      b.onclick = () => { if(offen) auf(key, q.x, `<b>🏆 Kapiteltest</b><small>${ch.test.length} Fragen, bis zu drei Sterne</small>`, testDone ? "Nochmal testen" : "Zum Test!", () => app.querySelector('.tabs [data-tab="test"]').click());
        else { wackel(b); auf(key, q.x, `<b>🏆 Kapiteltest</b><p>🔒 Der Test öffnet sich, wenn du alle ${pf.length} Stationen geschafft hast.</p>`); } };
    } });
  if(!(akt === pf.length && testDone)) weg.appendChild(el("div", { class:"wegblase", style:`left:${aktP.x}px;top:${aktP.y - 70}px`, "aria-hidden":"true" }, akt === pf.length ? "Zum Test!" : done ? "Weiter!" : "Start!"));

  // Die Biene fliegt von der letzten bekannten Stelle zur aktuellen Station
  const platz = k => `translate(${pts[k].x + (pts[k].x > WEG_W/2 ? 62 : -62) - 27}px,${pts[k].y - 58}px)`;
  const alt = Math.min(p.wegPos == null ? aktK : p.wegPos, pts.length - 1), biene = el("div", { class:"wegbiene", style:"transform:" + platz(alt), "aria-hidden":"true" }, `<svg viewBox="-32 -34 64 62" width="54" height="52">${bee(0, 0, 1)}</svg>`);
  weg.appendChild(biene);
  if(alt < aktK){ const vor = pts.slice(alt, aktK).filter(q => q.art === "station").map(q => weg.querySelector(`[data-ex="${q.ex.id}"]`)); vor.forEach(b => b && b.classList.add("pop")); if(akt === pf.length) konfetti(); }
  if(alt !== aktK) setTimeout(() => { biene.style.transform = platz(aktK); }, 350);
  if(p.wegPos !== aktK){ p.wegPos = aktK; save(); }
  if(aktK > 0) requestAnimationFrame(() => { const b = weg.querySelector(".jetzt") || weg.querySelector("[data-ziel]"); if(b) window.scrollTo({ top: b.getBoundingClientRect().top + scrollY - innerHeight * .45, behavior:"smooth" }); });
}
