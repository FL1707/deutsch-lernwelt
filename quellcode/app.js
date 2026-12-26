(function(){
"use strict";
// ================= Hilfen =================
const $ = (s, r=document) => r.querySelector(s);
const el = (tag, attrs={}, html) => { const e = document.createElement(tag); for(const k in attrs){ if(k==="class") e.className=attrs[k]; else if(k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } if(html!=null) e.innerHTML = html; return e; };
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function norm(s){
  return String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/[^a-z0-9,\. ]+/g," ").replace(/\s+/g," ").trim();
}
function lev(a,b){ const m=a.length,n=b.length; if(Math.abs(m-n)>2) return 9; let prev=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++){ cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); } prev=cur; } return prev[n]; }
// Findet eine Alternative im Text; liefert Position oder -1
function findAlt(ans, alt){
  if(alt.startsWith("=")) { const a = norm(alt.slice(1)); const toks = ans.split(/[ ,\.]+/); return toks.indexOf(a) >= 0 ? Math.max(0, ans.indexOf(a)) : -1; }
  const a = norm(alt); if(!a) return -1;
  const i = ans.indexOf(a); if(i >= 0) return i;
  if(a.includes(" ") || a.length < 5) return -1;
  const tol = a.length >= 9 ? 2 : 1;
  let pos = 0;
  for(const w of ans.split(" ")){
    if(w.length >= a.length - tol){
      if(lev(w.slice(0, a.length), a) <= tol || lev(w, a) <= tol) return pos;
      for(let k=1; k+a.length <= w.length+1 && k<=w.length-3; k++){ if(lev(w.slice(k, k+a.length), a) <= tol-0 && tol>1) return pos+k; }
    }
    pos += w.length + 1;
  }
  return -1;
}
// Genaue Antwort (Wortformen, Fachbegriffe): nur Groß-/Kleinschreibung, Leerzeichen und Satzzeichen am Ende sind egal
function clean(s){ return String(s).toLowerCase().replace(/[\u200b\u00ad]/g,"").replace(/\s+/g," ").replace(/[.!?,;]+$/,"").trim(); }
// gross = true: Nomen müssen in der Antwort großgeschrieben sein
function exact(list, v, gross){ const x = clean(v), i = s => s.trim().split(/\s+/).pop()[0];
  return x !== "" && list.some(a => clean(a) === x && (!gross || i(a) === i(a).toLowerCase() || i(v) === i(a))); }
const GROSS_TIPP = "Achtung: Nomen schreibt man groß!";
function solPlain(q){ return q.t === "mc" ? q.opts[q.a] : q.t === "in" ? q.a[0] : q.muster; }
const NOAUTO = { type:"text", autocomplete:"off", autocapitalize:"off", autocorrect:"off", spellcheck:"false" };
function checkOpen(q, answer){
  const ans = norm(answer);
  if(ans.length === 0) return false;
  if(q.min){
    const pool = q.pool || q.keys[0];
    const hits = new Set(); pool.forEach(a => { if(findAlt(ans, a) >= 0) hits.add(norm(a)); });
    return hits.size >= q.min;
  }
  let last = -1;
  for(const group of q.keys){
    let best = -1;
    for(const alt of group){ const p = findAlt(ans, alt); if(p >= 0 && (best < 0 || p < best)) best = p; }
    if(best < 0) return false;
    if(q.ordered){ if(best < last) return false; last = best; }
  }
  return true;
}

// ================= Speicher (pro Kind ein Profil) =================
const KEY = "deutsch-" + TOPIC.key + "-v1";
const PKEY = "deutsch-profile-v1";
let PROF = { list:[], cur:null };
try { PROF = JSON.parse(localStorage.getItem(PKEY) || "null") || PROF; } catch(e) {}
function saveProf(){ try { localStorage.setItem(PKEY, JSON.stringify(PROF)); } catch(e) {} }
function progKey(id){ return KEY + ":" + (id || PROF.cur); }
function loadProg(id){ try { return JSON.parse(localStorage.getItem(progKey(id)) || "{}") || {}; } catch(e) { return {}; } }
let P = PROF.cur ? loadProg() : {};
function save(){ if(!PROF.cur) return; try { localStorage.setItem(progKey(), JSON.stringify(P)); } catch(e) {} }
function chP(id){ if(!P[id]) P[id] = { ex:{}, stars:0, notes:{}, ohneKarten:false }; const p = P[id]; if(!p.notes) p.notes={};
  if(p.ohneKarten === undefined){ p.ohneKarten = altFertig(CHAPTERS.find(c => c.id === id), p); p.wegPos = null; } return p; }
// Wer alle Stationen schon geschafft hatte, bevor es die Karten-Runden gab, muss sie nicht nachholen (ohneKarten).
function altFertig(ch, p){ return pflicht(ch).every(e => e.type === "karten" || (p.ex||{})[e.id]); }
function muss(ch, e, p){ return e.type !== "karten" || !!(p.ex||{})[e.id] || !(p.ohneKarten === undefined ? altFertig(ch, p) : p.ohneKarten); }
function noetig(ch, p){ return pflicht(ch).filter(e => muss(ch, e, p)); }
function markEx(ch, ex){ const p = chP(ch); planHeute(); if(p.ex[ex]) return ""; p.ex[ex] = true; return creditPlus(CREDIT_STATION); }
function curName(){ const p = PROF.list.find(x => x.id === PROF.cur); return p ? p.name : ""; }
function addProfile(name){
  const id = "k" + Date.now().toString(36);
  PROF.list.push({ id, name });
  switchProfile(id);
}
function switchProfile(id){ PROF.cur = id; saveProf(); P = loadProg(); window.__examMem = null; }

// ================= Fragenpool & Wiederholung =================
function hash(s){ let h = 0; for(const c of String(s)) h = (h*31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); }
const QBANK = [], QMAP = {};
function qidOf(chId, q){ return chId + ":" + hash(q.q); }
CHAPTERS.forEach((ch, ci) => {
  const add = q => { if(!["mc","open","in"].includes(q.t)) return; const id = qidOf(ch.id, q); if(QMAP[id]) return; QMAP[id] = { id, ch:ch.id, q }; QBANK.push(QMAP[id]); };
  ch.practice.forEach(ex => { if(ex.type === "quiz") ex.questions.forEach(add); });
  ch.test.forEach(add);
  const sec = FINAL_EXAM.sections.find(s => s.ch === ch.id) || FINAL_EXAM.sections[ci];
  if(sec) sec.tasks.forEach(add);
});
const IV = [0, 1, 3, 7, 14, 30]; // Tage bis zur nächsten Wiederholung je Kasten
function pflicht(ch){ return ch.practice.filter(e => !e.extra); }
function dateNum(s){ const [y,m,d] = s.split("-").map(Number); return Date.UTC(y, m-1, d) / 86400000; }
function today(){ const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset()*60000) / 86400000); }
function dayLabel(n){ const d = new Date(n*86400000); return d.toLocaleDateString("de-DE", { weekday:"short", day:"numeric", month:"numeric", timeZone:"UTC" }); }
function record(id, ok){
  if(!QMAP[id] || !PROF.cur) return;
  if(!P.qs) P.qs = {}; if(!P.mist) P.mist = {}; if(!P.days) P.days = {};
  const s = P.qs[id] || (P.qs[id] = { box:0, due:0, r:0, w:0 });
  const t = today();
  if(ok){ s.r++; s.box = Math.min(5, (s.box||0) + 1); s.due = t + IV[s.box]; if(id in P.mist){ P.mist[id]++; if(P.mist[id] >= 2) delete P.mist[id]; } }
  else { s.w++; s.box = 1; s.due = t + 1; P.mist[id] = 0; }
  s.last = t; P.days[t] = (P.days[t]||0) + 1; P.lastAt = Date.now();
  save();
}
// ================= Vorlesen =================
const TTS = { ok: typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined", voice:null, rate:1 };
const VKEY = "deutsch-stimme-v1";
let VSET = {}; try { VSET = JSON.parse(localStorage.getItem(VKEY) || "{}") || {}; } catch(e) {}
if(VSET.rate) TTS.rate = VSET.rate;
// Natürlich klingende Stimmen bevorzugen (Edge „Natural“, Apple „Premium/Erweitert“, Google), Roboterstimmen nach hinten
function voiceScore(v){
  const n = v.name.toLowerCase(); let s = 0;
  if(/natural|neural|online/.test(n)) s += 100;
  if(/premium/.test(n)) s += 90; if(/enhanced|erweitert|verbessert/.test(n)) s += 70;
  if(/google/.test(n)) s += 60;
  if(/seraphina|katja|amala|conrad|killian|florian|anna|petra|helena|markus|yannick|viktor/.test(n)) s += 20;
  if(/de-de/i.test(v.lang.replace("_","-"))) s += 5;
  if(/hedda|stefan|eloquence|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox/.test(n)) s -= 80;
  return s;
}
function deVoices(){ try { return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)); } catch(e) { return []; } }
function pickVoice(){
  const vs = deVoices(); if(!vs.length){ TTS.voice = null; return; }
  const chosen = VSET.voice && vs.find(v => v.name === VSET.voice);
  TTS.voice = chosen || vs.slice().sort((a,b) => voiceScore(b) - voiceScore(a))[0];
}
if(TTS.ok){ pickVoice(); try { speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", pickVoice) : (speechSynthesis.onvoiceschanged = pickVoice); } catch(e) {} }
let spkBtn = null, spkRun = 0;
function stopSpeak(){ if(!TTS.ok) return; spkRun++; try { if(speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch(e) {} if(spkBtn) spkBtn.classList.remove("on"); spkBtn = null; }
// iPhone/iPad: lange Texte in Sätze teilen (Safari bricht lange Vorlesetexte sonst ab)
function chunks(t){
  const sent = []; t.replace(/([.!?:;])\s+/g, "$1\u0001").split("\u0001").forEach(p => { while(p.length > 220){ const k = p.lastIndexOf(" ", 220); sent.push(p.slice(0, k > 40 ? k : 220)); p = p.slice(k > 40 ? k + 1 : 220); } if(p.trim()) sent.push(p); });
  const out = []; sent.forEach(x => { if(out.length && out[out.length-1].length + x.length < 220) out[out.length-1] += " " + x; else out.push(x); });
  return out;
}
function speak(text, btn){
  if(!TTS.ok) return;
  const again = spkBtn === btn;
  const wasBusy = (() => { try { return speechSynthesis.speaking || speechSynthesis.pending; } catch(e) { return false; } })();
  stopSpeak(); if(again) return;
  if(!TTS.voice) pickVoice();
  const clean = String(text).replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").replace(/[→←⬆⬇↔]/g, " ").replace(/\s*\n+\s*/g, ". ").replace(/\.\s*\./g, ".").replace(/\s+/g, " ").trim();
  const parts = chunks(clean); const run = spkRun;
  if(btn) btn.classList.add("on"); spkBtn = btn;
  let started = false;
  try { if(navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; } catch(e) {} // iPhone: Ton auch bei Stummschalter
  setTimeout(() => { if(!started && run === spkRun){ toast("🔇 Kein Ton? Prüfe: Stummschalter an der Seite aus, Lautstärke hoch, Seite neu laden. Wenn es dann noch nicht klappt: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch – dort eine Stimme laden."); if(btn) btn.classList.remove("on"); if(spkBtn === btn) spkBtn = null; } }, 3000);
  const say = k => {
    if(run !== spkRun) return;
    if(k >= parts.length){ if(btn) btn.classList.remove("on"); if(spkBtn === btn) spkBtn = null; return; }
    const u = new SpeechSynthesisUtterance(parts[k]); u.lang = "de-DE"; if(TTS.voice) u.voice = TTS.voice; u.rate = TTS.rate; u.pitch = 1; u.volume = 1;
    u.onstart = () => { started = true; };
    u.onend = () => { started = true; say(k + 1); };
    u.onerror = e => { started = true; if(btn) btn.classList.remove("on"); if(spkBtn === btn) spkBtn = null; if(e && e.error && e.error !== "interrupted" && e.error !== "canceled") toast("🔇 Vorlesen hat nicht geklappt (" + e.error + "). Bitte Seite neu laden und nochmal tippen."); };
    try { speechSynthesis.resume(); } catch(e) {}
    speechSynthesis.speak(u);
  };
  // direkt im Tipp starten (Safari verlangt das); nur nach einem Abbruch kurz warten
  if(wasBusy) setTimeout(() => say(0), 120); else say(0);
}
function toast(msg){ const old = document.querySelector(".toast"); if(old) old.remove(); const t = el("div", { class:"toast" }, esc(msg)); const x = el("button", { class:"tx" }, "✕"); x.onclick = () => t.remove(); t.appendChild(x); document.body.appendChild(t); setTimeout(() => t.remove(), 12000); }
const READ_ALOUD = false; // Vorlesefunktion an/aus
function spk(getText, extra){ if(!READ_ALOUD) return document.createTextNode(""); const b = el("button", { class:"spk" + (extra ? " " + extra : ""), "aria-label":"Vorlesen", title:"Vorlesen", type:"button" }, "🔊"); if(!TTS.ok) b.classList.add("hidden"); b.onclick = e => { e.preventDefault(); e.stopPropagation(); speak(typeof getText === "function" ? getText() : getText, b); }; return b; }
function textOf(n){ if(n.matches && n.matches(".dg,[data-w],.spk")) return ""; const c = n.cloneNode(true); c.querySelectorAll(".spk,.dg,[data-w],svg").forEach(x => x.remove()); return c.innerText || c.textContent || ""; }
function addLearnSpeakers(art){
  if(!READ_ALOUD) return;
  const groups = []; let cur = { head:null, nodes:[] };
  [...art.children].forEach(n => { if(n.tagName === "H3"){ groups.push(cur); cur = { head:n, nodes:[] }; } else cur.nodes.push(n); });
  groups.push(cur);
  groups.forEach(g => {
    const txt = () => [g.head ? textOf(g.head) : "", ...g.nodes.map(textOf)].filter(x => x.trim()).join(". ");
    if(!txt().trim()) return;
    if(g.head) g.head.appendChild(spk(txt));
    else { const first = g.nodes.find(n => !n.matches(".dg,[data-w]")); if(first) first.prepend(spk(txt, "fl")); }
  });
}
const DICT_HINT = "🎤 Tipp: Du kannst deine Antwort auch einsprechen – tippe auf das Mikrofon der iPad-Tastatur.";

// ================= Profile =================
function renderProfiles(){
  stopSpeak();
  app.innerHTML = `<header class="hero"><div class="hero-in"><div class="pill">Deutsch-Lernwelt</div><h1>Wer übt gerade?</h1><p>Jedes Kind hat seinen eigenen Fortschritt und seine eigenen Sterne.</p></div></header>
  <main class="content"><div class="proflist" id="pl"></div>
  <div class="q"><div class="qtext">Neues Kind anlegen</div><div class="row addp"><input id="pname" type="text" maxlength="24" autocomplete="off" autocapitalize="words" placeholder="Vorname"><button class="btn" id="padd">Anlegen</button></div></div></main>`;
  const pl = $("#pl");
  PROF.list.forEach(p => { const b = el("button", { class:"profbtn" + (p.id===PROF.cur?" cur":"") }, `<span class="pav">${esc(p.name.slice(0,1).toUpperCase())}</span><b>${esc(p.name)}</b>`); b.onclick = () => { switchProfile(p.id); location.hash = ""; route(); }; pl.appendChild(b); });
  const add = () => { const n = $("#pname").value.trim(); if(n.length < 1){ $("#pname").focus(); return; } addProfile(n); location.hash = ""; route(); };
  $("#padd").onclick = add; $("#pname").onkeydown = e => { if(e.key === "Enter") add(); };
}

function pageHead(title, emoji, color, sub){
  return `<div class="chhead" style="--c:${color};padding-bottom:12px"><a class="back" href="#">← Übersicht</a><div class="chtitle"><span class="chemoji">${emoji}</span><div><small>${esc(sub)}</small><h1>${title}</h1></div></div></div>`;
}
// ================= Stimme einstellen =================
function drawVoiceBox(host){
  if(!TTS.ok){ host.innerHTML = `<p class="small">Dieser Browser kann leider nicht vorlesen.</p>`; return; }
  const draw = () => {
    const vs = deVoices().sort((a,b) => voiceScore(b) - voiceScore(a));
    if(!vs.length){ host.innerHTML = `<p class="small">Auf diesem Gerät ist keine deutsche Stimme installiert.</p>`; return; }
    host.innerHTML = `<label>Stimme<select id="vsel">${vs.map(v => `<option value="${esc(v.name)}"${TTS.voice && TTS.voice.name === v.name ? " selected" : ""}>${esc(v.name)}${voiceScore(v) >= 60 ? " ★" : ""}</option>`).join("")}</select></label>
      <label>Tempo <input id="vrate" type="range" min="0.75" max="1.15" step="0.05" value="${TTS.rate}"> <span id="vrv">${Math.round(TTS.rate*100)} %</span></label>
      <button class="btn small" id="vtest">▶ Probe hören</button>
      <p class="small">★ = besonders natürlich klingende Stimme. Welche Stimmen es gibt, hängt vom Gerät und Browser ab.</p>`;
    $("#vsel", host).onchange = e => { VSET.voice = e.target.value; try { localStorage.setItem(VKEY, JSON.stringify(VSET)); } catch(x) {} pickVoice(); };
    $("#vrate", host).oninput = e => { TTS.rate = +e.target.value; VSET.rate = TTS.rate; $("#vrv", host).textContent = Math.round(TTS.rate*100) + " %"; try { localStorage.setItem(VKEY, JSON.stringify(VSET)); } catch(x) {} };
    const tb = $("#vtest", host); tb.onclick = () => speak("Hallo! Es war einmal ein kleines Mädchen.", tb);
  };
  draw();
  try { speechSynthesis.addEventListener("voiceschanged", () => { if(document.body.contains(host)) draw(); }); } catch(e) {}
}

// ================= Elternansicht =================
function renderParents(){
  stopSpeak();
  app.innerHTML = pageHead("Elternansicht", "👪", "#25232b", "Lernstand der Kinder") + `<main class="content" id="pc" style="--c:#2f6fd0"></main>`;
  const c = $("#pc");
  if(!PROF.list.length){ c.innerHTML = `<p>Noch kein Kind angelegt.</p>`; return; }
  const tabs = el("div", { class:"seg ptabs" }); c.appendChild(tabs); const box = el("div"); c.appendChild(box);
  let sel = PROF.cur || PROF.list[0].id;
  const draw = () => {
    tabs.innerHTML = ""; PROF.list.forEach(p => { const b = el("button", { class:"segb" + (p.id===sel?" on":"") }, esc(p.name)); b.onclick = () => { sel = p.id; draw(); }; tabs.appendChild(b); });
    const D = sel === PROF.cur ? P : loadProg(sel); const qs = D.qs || {}, mist = D.mist || {}, days = D.days || {};
    const t = today(); const name = PROF.list.find(p => p.id === sel).name;
    const last = D.lastAt ? new Date(D.lastAt) : null;
    const lastTxt = last ? last.toLocaleDateString("de-DE", { weekday:"long", day:"numeric", month:"long" }) + ", " + last.toLocaleTimeString("de-DE", { hour:"2-digit", minute:"2-digit" }) + " Uhr" : "noch nie";
    const d14 = []; for(let k = 13; k >= 0; k--) d14.push([t-k, days[t-k] || 0]);
    const mx = Math.max(10, ...d14.map(x => x[1]));
    const sumR = Object.values(qs).reduce((s,x)=>s+x.r,0), sumW = Object.values(qs).reduce((s,x)=>s+x.w,0);
    const rows = CHAPTERS.map(ch => {
      const bank = QBANK.filter(x => x.ch === ch.id); const seen = bank.filter(x => qs[x.id]);
      const r = seen.reduce((s,x)=>s+qs[x.id].r,0), w = seen.reduce((s,x)=>s+qs[x.id].w,0);
      const firm = bank.filter(x => qs[x.id] && qs[x.id].box >= 3).length;
      const p = D[ch.id] || { ex:{}, stars:0 };
      return `<tr><td>${ch.emoji} ${esc(ch.title)}</td><td>${starsHtml(p.stars||0)}<br><span class="small">${noetig(ch, p).filter(e=>(p.ex||{})[e.id]).length}/${noetig(ch, p).length} Pflicht · ${Object.keys(p.ex||{}).length}/${ch.practice.length} alle · Test ${p.testDone||p.stars?"✅":"–"}</span></td>
        <td>${r+w ? Math.round(r/(r+w)*100) + " %" : "–"}<br><span class="small">${r+w} Antworten</span></td>
        <td><div class="minibar" title="${firm} von ${bank.length}"><i style="width:${Math.round(firm/bank.length*100)}%"></i></div><span class="small">${firm} von ${bank.length} Fragen sicher</span></td></tr>`;
    }).join("");
    const worst = Object.entries(qs).filter(([id,x]) => x.w > 0 && QMAP[id]).sort((a,b) => (b[1].w - b[1].r*0.5) - (a[1].w - a[1].r*0.5)).slice(0, 10);
    const hist = D.examHist || [];
    box.innerHTML = `
      <div class="pcards">
        <div><b>${sumR+sumW ? Math.round(sumR/(sumR+sumW)*100) + " %" : "–"}</b><span>richtig (alle Antworten)</span></div>
        <div><b>${Object.values(qs).reduce((s,x)=>s+x.r+x.w,0)}</b><span>Antworten insgesamt</span></div>
      </div>
      <p><b>Zuletzt geübt:</b> ${lastTxt}</p>
      <h3>Beantwortete Fragen – letzte 14 Tage</h3>
      <div class="days">${d14.map(([d,n]) => `<div title="${n}"><i style="height:${Math.round(n/mx*100)}%"></i><b>${n||""}</b><span>${dayLabel(d).split(",")[0]}</span></div>`).join("")}</div>
      <h3>Kapitel</h3>
      <table class="tbl ptbl"><tr><th>Kapitel</th><th>Test & Übungen</th><th>Trefferquote</th><th>Gefestigt</th></tr>${rows}</table>
      <p class="small">„Sicher“ heißt: Die Frage wurde mindestens dreimal in Folge richtig beantwortet.</p>
      <h3>Lernweg</h3>
      <label class="offenwahl"><input type="checkbox" id="poffen"${D.offen ? " checked" : ""}> <span>Alle Stationen und Kapiteltests für ${esc(name)} öffnen</span></label>
      <p class="small">Ohne Haken öffnet sich eine Station erst, wenn die davor geschafft ist. Mit Haken ist alles frei wählbar, zum Beispiel vor einer Klassenarbeit.</p>
      <h3>Häufigste Fehler</h3>
      ${worst.length ? `<div class="worst">${worst.map(([id,x]) => `<div class="revitem bad"><div class="revh"><span>${esc(CHAPTERS.find(c=>c.id===QMAP[id].ch).title)}</span><b>${x.w}× falsch · ${x.r}× richtig</b></div><div class="revq">${esc(QMAP[id].q.q)}</div><div class="revs"><small>Richtig ist:</small>${esc(solPlain(QMAP[id].q))}</div></div>`).join("")}</div>` : `<p class="small">Noch keine Fehler gespeichert.</p>`}
      <h3>Großer Abschlusstest</h3>
      <p>${examUnlocked(D) ? (EXAM_LOCK ? "✅ Freigeschaltet – alle Pflichtübungen und Kapiteltests sind erledigt." : "✅ Jederzeit freigegeben.") : "🔒 Noch gesperrt. Dafür fehlen noch: " + CHAPTERS.filter(ch => !chapterReady(ch, D).ok).map(ch => { const r = chapterReady(ch, D); return esc(ch.title) + " (" + [r.exDone < r.exAll ? (r.exAll - r.exDone) + " Pflichtübungen" : "", r.test ? "" : "Kapiteltest"].filter(Boolean).join(", ") + ")"; }).join("; ")}</p>
      ${hist.length ? `<table class="tbl"><tr><th>Datum</th><th>Punkte</th><th>Note</th></tr>${hist.slice().reverse().map(h => `<tr><td>${new Date(h.at).toLocaleDateString("de-DE")}</td><td>${h.points} / ${h.max}</td><td><b>${h.grade}</b> (${h.word})</td></tr>`).join("")}</table>` : `<p class="small">Noch nicht geschrieben.</p>`}
      ${READ_ALOUD ? `<h3>🔊 Vorlesestimme (für dieses Gerät)</h3><div class="voicebox" id="vbox"></div>` : ""}
      <details class="check"><summary>Profil verwalten</summary><div class="row"><button class="btn ghost small" id="pren">Umbenennen</button><button class="btn ghost small" id="pdel">Profil von ${esc(name)} löschen</button></div></details>`;
    if(READ_ALOUD) drawVoiceBox($("#vbox"));
    $("#poffen").onchange = e => { D.offen = e.target.checked; if(sel === PROF.cur) save(); else try { localStorage.setItem(progKey(sel), JSON.stringify(D)); } catch(err) {} };
    $("#pren").onclick = () => { const n = prompt("Neuer Name:", name); if(n && n.trim()){ PROF.list.find(p => p.id === sel).name = n.trim(); saveProf(); draw(); } };
    $("#pdel").onclick = () => { const b = $("#pdel"); if(!b.dataset.sure){ b.dataset.sure = "1"; b.textContent = "Wirklich löschen? Alles von " + name + " geht verloren. Nochmal tippen."; return; }
      try { localStorage.removeItem(progKey(sel)); localStorage.removeItem(EXAM_KEY + ":" + sel); } catch(e) {}
      PROF.list = PROF.list.filter(p => p.id !== sel); if(PROF.cur === sel){ PROF.cur = PROF.list[0] ? PROF.list[0].id : null; P = PROF.cur ? loadProg() : {}; } saveProf();
      if(!PROF.list.length){ location.hash = ""; route(); return; } sel = PROF.list[0].id; draw(); };
  };
  draw();
}



// ================= Navigation =================
const app = $("#app");
let current = null;
function route(){
  const full = (location.hash || "").replace("#",""); const [h, tabWanted] = full.split(":");
  const ch = CHAPTERS.find(c => c.id === h);
  window.scrollTo(0,0); stopSpeak(); if(pongStopp) pongStopp();
  if(examTimer){ clearInterval(examTimer); examTimer = null; }
  if(h === "eltern" && PROF.list.length) return renderParents();
  if(!PROF.cur || h === "profil") return renderProfiles();
  if(h === "pong") return renderPong();
  if(h === "puzzle") return renderPuzzle();
  if(h === "abschlusstest") renderExam();
  else if(ch) renderChapter(ch, tabWanted); else renderHome();
}
window.addEventListener("hashchange", route);

function starsHtml(n){ return [1,2,3].map(i => `<span class="star ${i<=n?"on":""}">★</span>`).join(""); }

// ================= Plan bis zur Klassenarbeit =================
// Tagesziel, Credits und das Spiel stehen in pong.js und werden von build.py hier eingesetzt.
/*PONG*/
// Bild und Puzzle: heldenbild.js und puzzle.js
/*HELDENBILD*/
/*PUZZLE*/
function planHtml(){
  const h = planHeute(); if(!h) return ""; const { tage, ziel, heute, rest } = h;
  const teile = KLASSENARBEIT.teile.map(([name, ids]) => [name, ids.map(planRest)]), alle = teile.flatMap(t => t[1]), ges = alle.reduce((s, x) => s + x.alle, 0), dran = alle.find(x => x.n > 0);
  const satz = tage === 0 ? "Heute ist es so weit. Du hast geübt – viel Erfolg! 🍀" : !dran ? "Du hast alle Stationen und Kapiteltests geschafft! Prüfe dich jetzt mit dem großen Abschlusstest." : h.fertig ? `Tagesziel geschafft: ${heute} von ${ziel} ✅ Wenn du magst, mach noch weiter.` : `Tagesziel: <b>${heute} von ${ziel}</b> Stationen geschafft`;
  return `<section class="plan"><div class="planin"><div class="plankopf"><div><b>📅 ${esc(KLASSENARBEIT.titel)}</b><small>am ${KLASSENARBEIT.datum.split("-").reverse().join(".")}</small></div><div class="plantage">${tage === 0 ? "heute!" : `noch <b>${tage}</b> ${tage === 1 ? "Tag" : "Tage"}`}</div></div>
    <p>${satz}</p><div class="planbar" role="img" aria-label="${ges - rest} von ${ges} geschafft"><i style="width:${Math.round((ges - rest) / ges * 100)}%"></i></div>
    <a class="btn" href="#${dran ? dran.c.id + (dran.st ? ":practice" : ":test") : "abschlusstest"}">${dran ? (dran.st ? "Weiter: " : "Kapiteltest: ") + esc(dran.c.title) : "Zum Abschlusstest"} →</a>
    <details><summary>Was kommt in der Klassenarbeit dran?</summary>${teile.map(([name, l]) => `<h4>${esc(name)}</h4><ul>${l.map(x => `<li><a href="#${x.c.id}">${x.n ? "⬜" : "✅"} ${esc(x.c.title)}</a><span>${x.n ? `noch ${x.n}` : "fertig"}</span></li>`).join("")}</ul>`).join("")}</details></div></section>`;
}
function renderHome(){
  current = null;
  const total = CHAPTERS.reduce((s,c)=>s+3,0);
  const got = CHAPTERS.reduce((s,c)=>s+(chP(c.id).stars||0),0);
  app.innerHTML = `
  <header class="hero home">
    <div class="hero-in">
      <div class="toprow"><div class="pill">Klasse 5 · Deutsch</div><a class="who" href="#profil">👤 ${esc(curName())} · wechseln</a></div>
      <h1>Deutsch-Lernwelt</h1><div class="topic">${TOPIC.emoji} Thema: ${esc(TOPIC.title)}</div>
      <p>Lerne, übe und teste dich in ${CHAPTERS.length} Kapiteln. Für jeden Test bekommst du bis zu drei Sterne.</p>
      <div class="total"><span>${got} von ${total} Sternen</span><div class="bar"><i style="width:${Math.round(got/total*100)}%"></i></div></div>
    </div>
  </header>
  ${planHtml()}<section class="plan zwei">${pongKarte()}${puzzleKarte()}</section>
  <main class="grid" id="chapters"></main>
  <footer class="foot"><a class="parentlink" href="#eltern">👪 Elternansicht</a><br>Der Fortschritt wird nur in diesem Browser gespeichert. <button class="link" id="reset">Fortschritt von ${esc(curName())} löschen</button></footer>`;
  const g = $("#chapters");
  CHAPTERS.forEach((c, i) => {
    if(c.group) g.appendChild(el("h2", { class:"grp" }, esc(c.group)));
    const p = chP(c.id); const pf = noetig(c, p); const exDone = pf.filter(e => p.ex[e.id]).length; const exAll = pf.length;
    const fertig = chapterReady(c).ok;
    const a = el("a", { class:"chcard" + (fertig ? " fertig" : ""), href:"#"+c.id, style:`--c:${c.color}` }, `
      ${fertig ? `<div class="band">Geschafft!</div>` : `<div class="chnum">${i+1}</div>`}<div class="chemoji">${c.emoji}</div>
      <div class="chtxt"><b>${c.title}</b><span>${c.short}</span>
      <div class="chmeta"><span class="stars">${starsHtml(p.stars||0)}</span><span class="exc">${fertig ? "Übungen + Test ✅" : `${exDone}/${exAll} Pflichtübungen${p.testDone||p.stars?" · Test ✅":""}`}</span><span class="teile" title="Puzzleteile">🧩 ${kapitelTeile(c.id).join("/")}</span></div></div>`);
    g.appendChild(a);
  });
  const ex = examState(); const last = ex && ex.result;
  const unl = examUnlocked(); const nReady = CHAPTERS.filter(ch => chapterReady(ch).ok).length;
  const card = el("a", { class:"examcard" + (unl ? "" : " locked"), href:"#abschlusstest" }, `<div class="chemoji">${unl ? "🎓" : "🔒"}</div><div class="chtxt"><b>Großer Abschlusstest</b><span>${EXAM_TASKS.length} Aufgaben · ${FINAL_EXAM.minutes} Minuten · mit Note</span>${unl ? "" : `<div class="chmeta"><span class="exc">Gesperrt – erst alle Pflichtübungen und Kapiteltests schaffen (${nReady} von ${CHAPTERS.length} Kapiteln fertig)</span></div>`}${last?`<div class="chmeta"><span class="exc">Letztes Ergebnis: ${esc(last.name)} – Note ${last.grade} (${last.points}/${last.max} Punkte)</span></div>`:(ex&&ex.start&&!ex.done?`<div class="chmeta"><span class="exc">⏳ Test läuft gerade</span></div>`:"")}</div>`);
  g.appendChild(card);
  $("#reset").onclick = () => { const b = $("#reset"); if(b.dataset.sure){ P = {}; save(); try{ localStorage.removeItem(examKey()); }catch(e){} window.__examMem = null; renderHome(); } else { b.dataset.sure = "1"; b.textContent = "Wirklich alles löschen? Nochmal tippen."; } };
}

function renderChapter(ch, tab0){
  current = ch;
  const idx = CHAPTERS.indexOf(ch);
  app.innerHTML = `
  <div class="chhead" style="--c:${ch.color}">
    <a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">${ch.emoji}</span><div><small>Kapitel ${idx+1}</small><h1>${ch.title}</h1></div></div>
    <nav class="tabs" role="tablist">
      <button data-tab="learn" class="on">📖 Lernen</button><button data-tab="practice">✏️ Üben</button><button data-tab="test">🏆 Test</button>
    </nav>
  </div>
  <main class="content" id="tabc" style="--c:${ch.color}"></main>
  <div class="chnav">${idx>0?`<a href="#${CHAPTERS[idx-1].id}">← ${CHAPTERS[idx-1].title}</a>`:"<span></span>"}${idx<CHAPTERS.length-1?`<a href="#${CHAPTERS[idx+1].id}">${CHAPTERS[idx+1].title} →</a>`:""}</div>`;
  const tabs = app.querySelectorAll(".tabs button");
  tabs.forEach(b => b.onclick = () => { tabs.forEach(x=>x.classList.toggle("on", x===b)); showTab(ch, b.dataset.tab); });
  const t0 = tab0 === "cards" ? "practice" : ["learn","practice","test"].includes(tab0) ? tab0 : "learn"; // „cards“: alter Link
  tabs.forEach(x => x.classList.toggle("on", x.dataset.tab === t0)); showTab(ch, t0);
}

function showTab(ch, tab){
  const c = $("#tabc"); c.innerHTML = "";
  if(tab === "learn") renderLearn(ch, c);
  if(tab === "practice") renderPracticeList(ch, c);
  if(tab === "test") renderTest(ch, c);
}

// ================= Lernen =================
function renderLearn(ch, c){
  c.innerHTML = `<article class="learn">${ch.learn}</article><div class="next"><button class="btn" id="toPractice">Weiter zum Üben ✏️</button></div>`;
  $("#toPractice").onclick = () => app.querySelector('.tabs [data-tab="practice"]').click();
  const pl = chP(ch.id); if(!pl.learned){ pl.learned = true; save(); }
  mountDiagrams(c);
  addLearnSpeakers(c.querySelector("article"));
}

// ================= Üben =================
// Der Lernweg (renderPracticeList) steht in lernweg.js und wird von build.py hier eingesetzt.
/*LERNWEG*/
function exKind(ex){ if(ex.type==="label" && ex.mode==="write") return "Bild beschriften (schreiben)"; return ({ karten:"Lernkarten umdrehen", quiz:"Fragen", sort:"Zuordnen", order:"Reihenfolge", label:"Bild beschriften", labelw:"Bild beschriften (schreiben)", pick:"Richtiges Wort wählen", write:"Schreibaufgabe", gap:"Lücken ausfüllen", mark:"Wörter im Text antippen", snake:"Wörter trennen", grid:"Wortgitter", drill:"♾️ Trainer – jedes Mal neue Aufgaben" })[ex.type] || ""; }

function exShell(ch, ex, c){
  c.innerHTML = "";
  const top = el("div", { class:"exhead" }, `<button class="back2">← Zum Lernweg</button><h2>${ex.title}</h2>`);
  top.querySelector("button").onclick = () => renderPracticeList(ch, (c.innerHTML="", c));
  c.appendChild(top);
  if(ex.story) c.appendChild(el("div", {}, storyHtml(ex.story, "📖 Märchen lesen: " + STORIES[ex.story].title)));
  if(ex.heft) c.appendChild(el("div", { class:"heftnote" }, `📗 Passt zum Arbeitsheft ${ex.heft}`));
  if(ex.info){ const inf = el("div", {}, ex.info); c.appendChild(inf); mountDiagrams(inf); }
  const body = el("div", { class:"exbody" }); c.appendChild(body);
  return body;
}
function finishBox(body, ch, ex, msg){
  const plus = markEx(ch.id, ex.id);
  const f = el("div", { class:"finish" }, `<div class="big">🎉</div><b>${msg||"Übung geschafft!"}</b>${plus}`);
  const again = el("button", { class:"btn ghost", onclick:()=>openExercise(ch, ex, $("#tabc")) }, "Nochmal");
  const back = el("button", { class:"btn", onclick:()=>renderPracticeList(ch, ($("#tabc").innerHTML="", $("#tabc"))) }, "Weiter auf dem Lernweg 🦸");
  const row = el("div", { class:"row" }); row.append(again, back); f.appendChild(row);
  body.appendChild(f); f.scrollIntoView({ behavior:"smooth", block:"center" });
}

function openExercise(ch, ex, c){
  const body = exShell(ch, ex, c);
  ({ quiz:exQuiz, sort:exSort, order:exOrder, label:exLabel, pick:exPick, write:exWrite, gap:exGap, mark:exMark, snake:exSnake, grid:exGrid, drill:exQuiz, karten:exKarten })[ex.type](ch, ex, body);
}

// ---------- Fragen (offen + Auswahl) ----------
function questionWidget(q, onDone){
  const w = el("div", { class:"q" });
  const qt = el("div", { class:"qtext" }, esc(q.q)); w.appendChild(qt);
  qt.appendChild(spk(() => q.q + (q.t === "mc" ? ". " + [...w.querySelectorAll(".opt")].map(o => o.textContent).join(". ") : "")));
  if(q.t === "mc"){
    const opts = shuffle(q.opts.map((o,i)=>({o,i})));
    const box = el("div", { class:"opts" });
    opts.forEach(({o,i}) => {
      const b = el("button", { class:"opt" }, esc(o));
      b.onclick = () => {
        if(w.dataset.done) return; w.dataset.done = "1";
        const ok = i === q.a;
        b.classList.add(ok ? "ok" : "bad");
        if(!ok) box.querySelectorAll(".opt")[opts.findIndex(x=>x.i===q.a)].classList.add("ok");
        w.appendChild(el("div", { class:"fb " + (ok?"ok":"bad") }, ok ? "Richtig! 👍" : "Nicht ganz – die richtige Antwort ist grün markiert."));
        onDone(ok);
      };
      box.appendChild(b);
    });
    w.appendChild(box);
  } else if(q.t === "in"){
    const inp = el("input", Object.assign({ class:"ans one", placeholder:"Deine Antwort …", "aria-label":"Deine Antwort" }, NOAUTO));
    const btn = el("button", { class:"btn small" }, "Antwort prüfen");
    w.append(inp, btn);
    btn.onclick = () => {
      if(w.dataset.done) return;
      if(!inp.value.trim()){ inp.focus(); inp.classList.add("shake"); setTimeout(()=>inp.classList.remove("shake"), 400); return; }
      w.dataset.done = "1"; inp.readOnly = true; btn.remove();
      const ok = exact(q.a, inp.value, q.gross);
      w.appendChild(el("div", { class:"fb " + (ok?"ok":"bad") }, ok ? "Richtig! 👍" : `${q.gross && exact(q.a, inp.value) ? GROSS_TIPP : "Nicht ganz."} Richtig ist: <b>${esc(q.a[0])}</b>`));
      onDone(ok);
    };
    inp.onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); e.stopPropagation(); btn.click(); } };
  } else {
    const ta = el("textarea", { rows:"2", placeholder:"Deine Antwort … (schreiben oder 🎤 einsprechen)", class:"ans" });
    const btn = el("button", { class:"btn small" }, "Antwort prüfen");
    w.append(ta, el("div", { class:"dict" }, DICT_HINT), btn);
    btn.onclick = () => {
      if(w.dataset.done) return;
      if(!ta.value.trim()){ ta.focus(); ta.classList.add("shake"); setTimeout(()=>ta.classList.remove("shake"), 400); return; }
      w.dataset.done = "1"; ta.readOnly = true; btn.remove();
      if(checkOpen(q, ta.value)){
        w.appendChild(el("div", { class:"fb ok" }, `Richtig! 👍<div class="muster"><small>Musterlösung:</small> ${esc(q.muster)}</div>`));
        onDone(true);
      } else {
        const fb = el("div", { class:"fb maybe" }, `<div class="muster"><small>Vergleiche mit der Musterlösung:</small> ${esc(q.muster)}</div><div class="self">Hast du das Gleiche gemeint?</div>`);
        const row = el("div", { class:"row" });
        const yes = el("button", { class:"btn small ghost" }, "✅ Ja, stimmt");
        const no = el("button", { class:"btn small ghost" }, "❌ Nein, noch nicht");
        yes.onclick = () => { row.remove(); fb.className = "fb ok"; fb.insertAdjacentHTML("afterbegin","Gut gemacht! 👍"); onDone(true); };
        no.onclick = () => { row.remove(); fb.className = "fb bad"; fb.insertAdjacentHTML("afterbegin","Merk dir die Musterlösung. 💪"); onDone(false); };
        row.append(yes, no); fb.appendChild(row); w.appendChild(fb);
      }
    };
  }
  return w;
}
function exQuiz(ch, ex, body){
  const qs = ex.type === "drill" ? drillSet(ex) : shuffle(ex.questions);
  if(ex.note) body.appendChild(el("p", { class:"note" }, ex.note));
  let i = 0, right = 0;
  const holder = el("div"); body.appendChild(holder);
  const prog = el("div", { class:"prog" }); body.insertBefore(prog, holder);
  const next = () => {
    prog.textContent = `Frage ${Math.min(i+1, qs.length)} von ${qs.length}`;
    if(i >= qs.length){ finishBox(body, ch, ex, `${right} von ${qs.length} richtig!`); return; }
    const w = questionWidget(qs[i], ok => {
      if(ok) right++; record(qidOf(ch.id, qs[i]), ok);
      const b = el("button", { class:"btn" }, i+1 < qs.length ? "Nächste Frage →" : "Fertig");
      b.onclick = () => { b.remove(); i++; next(); };
      w.appendChild(b);
    });
    holder.appendChild(w); w.scrollIntoView({ behavior:"smooth", block:"start" });
    const t = w.querySelector("textarea,input"); if(t) setTimeout(()=>t.focus({preventScroll:true}), 300);
  };
  next();
}

// ---------- Zuordnen ----------
function exSort(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const pool = el("div", { class:"chips" });
  const cats = el("div", { class:"cats n" + ex.cats.length });
  let sel = null, left = ex.items.length, errors = 0;
  const catEls = {};
  ex.cats.forEach(([k, label]) => {
    const ce = el("div", { class:"cat" }, `<div class="cath">${label}</div><div class="catb"></div>`);
    ce.onclick = () => {
      if(!sel) { ce.classList.add("nudge"); setTimeout(()=>ce.classList.remove("nudge"),300); return; }
      if(sel.dataset.cat === k){
        sel.classList.remove("sel"); sel.classList.add("placed"); ce.querySelector(".catb").appendChild(sel); sel.onclick = null; sel = null; left--;
        if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig zugeordnet – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`);
      } else { errors++; sel.classList.add("wrong"); const s = sel; setTimeout(()=>s.classList.remove("wrong"), 500); }
    };
    catEls[k] = ce; cats.appendChild(ce);
  });
  shuffle(ex.items).forEach(([t, k]) => {
    const chip = el("button", { class:"chip" }, esc(t)); chip.dataset.cat = k;
    chip.onclick = () => { if(sel) sel.classList.remove("sel"); sel = chip === sel ? null : chip; if(sel) sel.classList.add("sel"); };
    pool.appendChild(chip);
  });
  body.append(pool, cats);
}

// ---------- Reihenfolge ----------
function exOrder(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const pool = el("div", { class:"chips" });
  const list = el("ol", { class:"olist" });
  let n = 0, errors = 0;
  shuffle(ex.items).forEach(t => {
    const chip = el("button", { class:"chip" }, esc(t));
    chip.onclick = () => {
      if(t === ex.items[n]){ chip.remove(); list.appendChild(el("li", {}, esc(t))); n++;
        if(n === ex.items.length) finishBox(body, ch, ex, errors===0 ? "Perfekte Reihenfolge!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`); }
      else { errors++; chip.classList.add("wrong"); setTimeout(()=>chip.classList.remove("wrong"), 500); }
    };
    pool.appendChild(chip);
  });
  body.append(pool, list);
}

// ---------- Zeichnungen in Lerntexten ----------
function mountDiagrams(root){
  root.querySelectorAll("[data-d]").forEach(e => { e.innerHTML = diagramSvg(e.dataset.d, e.dataset.mode || "names", { state:e.dataset.state, items: e.dataset.items ? e.dataset.items.split(",") : null }); });
}
// ---------- Bild beschriften ----------
function labelItems(t){ const d = DIAGRAMS[t.diagram]; return t.items ? t.items.map(id => d.items.find(x => x.id === id)) : d.items; }
function labelSvg(t){ const d = DIAGRAMS[t.diagram]; return `<svg class="diag" viewBox="${d.vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(t.state)}${markerSvg(labelItems(t), "numbers")}</svg>`; }
function exLabel(ch, ex, body){
  const items = labelItems(ex);
  body.appendChild(el("p", { class:"note" }, ex.prompt || (ex.mode==="write" ? "Schreibe zu jeder Nummer den richtigen Begriff." : "Tippe unten einen Begriff an und dann die passende Nummer im Bild.")));
  const wrap = el("div", { class:"dg" }, labelSvg(ex)); body.appendChild(wrap);
  if(ex.mode === "write"){
    const form = el("div", { class:"lblform" });
    const inputs = items.map((it, i) => { const row = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", autocapitalize:"words", spellcheck:"false", placeholder:"…" }); row.appendChild(inp); form.appendChild(row); return inp; });
    const btn = el("button", { class:"btn" }, "Prüfen"), sol = el("button", { class:"btn ghost" }, "Lösung zeigen");
    const row = el("div", { class:"row" }); row.append(btn, sol);
    const fb = el("div", { class:"fb hidden" });
    body.append(form, row, fb);
    btn.onclick = () => {
      let right = 0;
      items.forEach((it, i) => { const ok = checkOpen({ keys:[it.keys] }, inputs[i].value); inputs[i].parentNode.classList.toggle("ok", ok); inputs[i].parentNode.classList.toggle("bad", !ok && inputs[i].value.trim()!==""); if(ok) right++; });
      fb.classList.remove("hidden");
      if(right === items.length){ fb.className = "fb ok"; fb.textContent = "Alles richtig beschriftet!"; btn.remove(); sol.remove(); finishBox(body, ch, ex, "Bild komplett beschriftet!"); }
      else { fb.className = "fb maybe"; fb.textContent = `${right} von ${items.length} richtig. Die grünen stimmen schon – versuch die anderen nochmal.`; }
    };
    sol.onclick = () => { items.forEach((it,i)=>{ const p = inputs[i].parentNode; if(!p.classList.contains("ok")){ p.classList.add("shown"); inputs[i].value = it.name; inputs[i].readOnly = true; } }); fb.classList.remove("hidden"); fb.className="fb maybe"; fb.textContent = "Schau dir die Lösung genau an und probiere die Übung später noch einmal."; };
    return;
  }
  const chips = el("div", { class:"chips center" }); body.appendChild(chips);
  let sel = null, left = items.length, errors = 0;
  shuffle(items.map((it,i)=>i)).forEach(i => { const c = el("button", { class:"chip" }, esc(items[i].name)); c.dataset.i = i; c.onclick = () => { if(sel) sel.classList.remove("sel"); sel = c === sel ? null : c; if(sel) sel.classList.add("sel"); }; chips.appendChild(c); });
  wrap.querySelectorAll(".d-mark").forEach(m => m.addEventListener("click", () => {
    if(m.classList.contains("filled")) return;
    if(!sel){ chips.classList.add("nudge"); setTimeout(()=>chips.classList.remove("nudge"), 300); return; }
    if(sel.dataset.i === m.dataset.i){
      m.classList.add("filled"); m.querySelector(".d-name").textContent = items[+m.dataset.i].name; m.parentNode.appendChild(m);
      sel.remove(); sel = null; left--;
      if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`);
    } else { errors++; m.classList.add("wrong"); setTimeout(()=>m.classList.remove("wrong"), 500); }
  }));
}

// ---------- Richtiges Wort wählen (Durchstreichen / Lückentext) ----------
function pickParse(lines){
  return lines.map(ln => { const parts = []; let last = 0;
    ln.replace(/\{([^}]+)\}/g, (m, inner, pos) => { parts.push({ txt: ln.slice(last, pos) }); const o = inner.split("|"); parts.push({ gap:true, opts:o.map(x=>x.replace(/^\*/,"")), right:o.findIndex(x=>x.startsWith("*")) }); last = pos + m.length; return m; });
    parts.push({ txt: ln.slice(last) }); return parts; });
}
function pickGaps(t){ return pickParse(t.lines).flat().filter(p => p.gap); }
function pickNode(t, onPick){
  const box = el("div", { class:"pickbox" }); let gi = 0;
  pickParse(t.lines).forEach(parts => {
    const p = el("p", { class:"pickline" });
    parts.forEach(pt => {
      if(!pt.gap){ p.appendChild(document.createTextNode(pt.txt)); return; }
      const g = el("span", { class:"pickg" }); const myIndex = gi++;
      pt.opts.forEach((o, k) => { if(k) g.appendChild(el("span", { class:"pksep" }, "/")); const b = el("button", { class:"pk" }, esc(o)); b.onclick = () => onPick(myIndex, k, b, g, pt); g.appendChild(b); });
      p.appendChild(g);
    });
    box.appendChild(p);
  });
  return box;
}
function exPick(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  if(ex.diagram) body.appendChild(el("div", { class:"dg" }, diagramSvg(ex.diagram, ex.dmode || "names", { state:ex.state })));
  let left = pickGaps(ex).length, errors = 0;
  body.appendChild(pickNode(ex, (gi, k, b, g, pt) => {
    if(g.dataset.done) return;
    if(k === pt.right){ g.dataset.done = "1"; g.querySelectorAll(".pk").forEach((x, j) => x.classList.add(j === k ? "ok" : "struck")); left--;
      if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`); }
    else { errors++; b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"), 500); }
  }));
}

// ---------- Trainer (zufällige Aufgaben aus drills.js) ----------
function drillSet(ex){ const out = [], seen = new Set(); let guard = 0; while(out.length < (ex.n || 10) && guard++ < 500){ const q = DRILLS[ex.gen](ex); if(seen.has(q.q)) continue; seen.add(q.q); out.push(q); } return out; }

// ---------- Lücken ausfüllen: [Lösung|andere Lösung] ----------
function gapNode(t, vals, locked){
  const box = el("div", { class:"pickbox" }), gaps = [];
  t.lines.forEach(ln => { const p = el("p", { class:"pickline" });
    ln.split(/(\[[^\]]+\])/).forEach(part => {
      if(part[0] !== "["){ p.appendChild(document.createTextNode(part)); return; }
      const a = part.slice(1,-1).split("|"); const inp = el("input", Object.assign({ class:"gapin", "aria-label":"Lücke " + (gaps.length+1) }, NOAUTO));
      inp.style.width = Math.max(4, Math.max(...a.map(x => x.length)) + 3) + "ch";
      if(vals) inp.value = vals[gaps.length] || ""; inp.readOnly = !!locked;
      const me = gaps.length; inp.onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); const n = gaps[me+1]; if(n) n.inp.focus(); else inp.blur(); } };
      gaps.push({ inp, a }); p.appendChild(inp);
    }); box.appendChild(p); });
  return { box, gaps };
}
function gapList(t){ return t.lines.join(" ").match(/\[[^\]]+\]/g).map(x => x.slice(1,-1).split("|")); }
function exGap(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const { box, gaps } = gapNode(ex); body.appendChild(box);
  const btn = el("button", { class:"btn" }, "Prüfen"), sol = el("button", { class:"btn ghost hidden" }, "Lösung zeigen");
  const row = el("div", { class:"row" }); row.append(btn, sol); const fb = el("div", { class:"fb hidden" }); body.append(row, fb);
  let tries = 0;
  btn.onclick = () => {
    let right = 0; tries++;
    gaps.forEach(g => { const ok = exact(g.a, g.inp.value, ex.gross); if(ok){ right++; g.inp.readOnly = true; } g.inp.classList.toggle("ok", ok); g.inp.classList.toggle("bad", !ok); });
    if(right === gaps.length){ row.remove(); fb.className = "fb ok"; fb.textContent = "Alles richtig! 👍"; finishBox(body, ch, ex, tries === 1 ? "Alles richtig – beim ersten Versuch!" : `Geschafft! (${tries} Versuche)`); }
    else { sol.classList.remove("hidden"); fb.className = "fb maybe"; fb.textContent = `${right} von ${gaps.length} richtig. Die grünen stimmen schon – verbessere die roten.` + (ex.gross && gaps.some(g => exact(g.a, g.inp.value) && !exact(g.a, g.inp.value, true)) ? " " + GROSS_TIPP : ""); }
  };
  sol.onclick = () => { gaps.forEach(g => { if(!exact(g.a, g.inp.value, ex.gross)){ g.inp.value = g.a[0]; g.inp.classList.remove("bad"); g.inp.classList.add("shown"); } g.inp.readOnly = true; });
    row.innerHTML = ""; const again = el("button", { class:"btn" }, "Noch einmal versuchen"); again.onclick = () => openExercise(ch, ex, $("#tabc")); row.appendChild(again);
    fb.className = "fb maybe"; fb.textContent = "Die gelben Lücken sind Lösungen. Schau sie dir genau an und versuche die Übung noch einmal."; };
}

// ---------- Wörter antippen: *Wort ist richtig ----------
function markWords(t){ return t.lines.flatMap(l => l.split(" ")).map(w => ({ w:w.replace("*",""), ok:w.includes("*") })); }
function markNode(t, onTap){
  const box = el("div", { class:"pickbox" }); let n = 0;
  t.lines.forEach(l => { const p = el("p", { class:"markline" }); l.split(" ").forEach(w => { const i = n++; const b = el("button", { class:"mw", type:"button" }, esc(w.replace("*",""))); b.onclick = () => onTap(i, b); p.append(b, " "); }); box.appendChild(p); });
  return box;
}
function exMark(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const ws = markWords(ex), total = ws.filter(x => x.ok).length; let found = 0, errors = 0;
  const cnt = el("div", { class:"prog" }, `0 von ${total} gefunden`); body.appendChild(cnt);
  body.appendChild(markNode(ex, (i, b) => {
    if(b.classList.contains("ok") || found === total) return;
    if(ws[i].ok){ b.classList.add("ok"); found++; cnt.textContent = `${found} von ${total} gefunden`; if(found === total) finishBox(body, ch, ex, errors===0 ? "Alle gefunden – ohne Fehler!" : `Alle gefunden! (${errors} Fehlversuch${errors===1?"":"e"})`); }
    else { errors++; b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"), 500); }
  }));
}

// ---------- Wörterschlange: erst trennen, dann Nomen antippen ----------
function exSnake(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const words = ex.words.map(w => ({ w:w.replace("*","").toUpperCase(), n:w[0] === "*" })), ends = new Set(); let pos = 0;
  words.forEach(x => { pos += x.w.length; ends.add(pos - 1); }); ends.delete(pos - 1);
  const cnt = el("div", { class:"prog" }), box = el("div", { class:"snake" }); body.append(cnt, box);
  let left = ends.size, errors = 0; const show = () => { cnt.textContent = `${ends.size - left} von ${ends.size} Strichen gesetzt`; }; show();
  [...words.map(x => x.w).join("")].forEach((l, i) => { const b = el("button", { type:"button" }, l); box.appendChild(b);
    b.onclick = () => { if(b.classList.contains("cut")) return;
      if(!ends.has(i)){ errors++; b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"), 500); return; }
      b.classList.add("cut"); left--; show();
      if(left) return;
      body.appendChild(el("p", { class:"note" }, "Super, alle Wörter sind getrennt! Tippe jetzt alle Nomen an."));
      const chips = el("div", { class:"chips" }); body.appendChild(chips); let nn = words.filter(x => x.n).length;
      words.forEach(x => { const c = el("button", { class:"chip" }, x.w); chips.appendChild(c); c.onclick = () => { if(c.classList.contains("hit") || !nn) return;
        if(!x.n){ errors++; c.classList.add("wrong"); setTimeout(()=>c.classList.remove("wrong"), 500); return; }
        c.classList.add("hit"); if(--nn === 0) finishBox(body, ch, ex, errors ? `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})` : "Alles richtig – ohne Fehler!"); }; }); }; });
}
// ---------- Wortgitter: ersten und letzten Buchstaben antippen ----------
function gridCells(rows, y1, x1, y2, x2){ if(y1 !== y2 && x1 !== x2) return []; const o = [], n = Math.max(Math.abs(y2-y1), Math.abs(x2-x1)), dy = Math.sign(y2-y1), dx = Math.sign(x2-x1); for(let k = 0; k <= n; k++) o.push([y1+k*dy, x1+k*dx]); return o; }
function exGrid(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const cnt = el("div", { class:"prog" }), g = el("div", { class:"wgrid", style:`grid-template-columns:repeat(${ex.rows[0].length},1fr)` }), list = el("div", { class:"chips" }), stop = el("button", { class:"btn ghost hidden" }, "Fertig – Rest zeigen"); body.append(cnt, g, list, stop);
  const cell = (y, x) => g.children[y * ex.rows[0].length + x], found = new Set(); let first = null, done = false;
  const show = () => { cnt.textContent = `${found.size} von ${ex.words.length} Nomen gefunden`; }; show();
  const end = () => { done = true; stop.remove(); finishBox(body, ch, ex, `${found.size} Nomen gefunden!`); };
  const mark = (cs, w, cls) => { cs.forEach(([y, x]) => cell(y, x).classList.add(cls)); list.appendChild(el("span", { class:"chip " + cls }, w)); };
  ex.rows.forEach((r, y) => [...r].forEach((l, x) => { const b = el("button", { type:"button" }, l); g.appendChild(b);
    b.onclick = () => { if(done) return; if(!first){ first = [y, x]; b.classList.add("sel"); return; }
      const [y1, x1] = first; cell(y1, x1).classList.remove("sel"); first = null; if(y1 === y && x1 === x) return;
      let cs = gridCells(ex.rows, y1, x1, y, x), w = cs.map(([a, c]) => ex.rows[a][c]).join(""); if(!ex.words.includes(w)) w = [...w].reverse().join("");
      if(!ex.words.includes(w)){ b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"), 500); return; }
      if(found.has(w)) return; found.add(w); mark(cs, w, "hit"); show();
      if(found.size === ex.words.length) end(); else if(found.size >= ex.min) stop.classList.remove("hidden"); }; }));
  stop.onclick = () => { ex.words.filter(w => !found.has(w)).forEach(w => { ex.rows.forEach((r, y) => [...r].forEach((_, x) => [[0,1],[1,0]].forEach(([dy, dx]) => { const cs = [...w].map((_, k) => [y+k*dy, x+k*dx]); if(cs.every(([a, c], k) => (ex.rows[a] || "")[c] === w[k])) mark(cs, w, "rest"); }))); }); end(); };
}

// ---------- Schreibaufgabe ----------
function exWrite(ch, ex, body){
  const p = chP(ch.id);
  body.appendChild(el("p", { class:"note" }, esc(ex.prompt)));
  if(ex.keywords) body.appendChild(el("div", { class:"kw" }, ex.keywords.map(k=>`<span>${esc(k)}</span>`).join("")));
  if(ex.deck){ const dk = el("div", { class:"deck" }), re = el("button", { class:"btn small ghost" }, "🎲 Neue Karten ziehen");
    const saved = "karten-" + ex.id, show = () => { dk.innerHTML = BAUKASTEN.map(([k, l], i) => `<div class="tile"><small>${esc(k)}</small><b>${esc(l[(p.notes[saved] || [])[i] || 0])}</b></div>`).join(""); };
    const pull = () => { p.notes[saved] = BAUKASTEN.map(x => Math.floor(Math.random() * x[1].length)); save(); show(); };
    if(p.notes[saved]) show(); else pull(); re.onclick = pull; body.append(dk, re); }
  const ta = el("textarea", { rows:"8", class:"ans big", placeholder:"Schreibe hier deinen Text … oder sprich ihn mit 🎤 ein." }); ta.value = p.notes[ex.id] || "";
  ta.oninput = () => { p.notes[ex.id] = ta.value; save(); };
  const btn = el("button", { class:"btn" }, "Fertig – Musterlösung zeigen");
  body.append(ta, btn);
  btn.onclick = () => {
    if(ta.value.trim().split(/\s+/).length < 8){ body.appendChild(el("div", { class:"fb bad" }, "Schreib noch ein bisschen mehr – mindestens zwei, drei Sätze. ✍️")); return; }
    btn.remove();
    const used = ex.keywords ? ex.keywords.filter(k => { const parts = norm(k).split(/[ ,]+/).filter(w=>w.length>=5); return parts.some(w => findAlt(norm(ta.value), w) >= 0); }).length : null;
    body.appendChild(el("div", { class:"fb maybe" }, `${used!==null?`Du hast <b>${used} von ${ex.keywords.length}</b> Stichwörtern verwendet.<br>`:""}<div class="muster"><small>So könnte ein Text aussehen:</small> ${esc(ex.muster)}</div><div class="self">Vergleiche: Fehlt in deinem Text etwas Wichtiges? Dann ergänze es. Dein Text bleibt gespeichert.</div>`));
    finishBox(body, ch, ex, "Schreibaufgabe erledigt!");
  };
}

// ================= Lernkarten =================
// Geschafft, wenn jede Karte einmal „Gewusst“ war; die anderen kommen am Ende noch einmal.
function exKarten(ch, ex, c){
  const deck = shuffle(ex.cards.map((x,i)=>i)); let k = 0, known = 0;
  const wrap = el("div", { class:"fcwrap" });
  c.appendChild(el("p", { class:"note" }, "Lies den Begriff, überlege die Erklärung und tippe dann auf die Karte. Die Runde ist geschafft, wenn du jede Karte einmal gewusst hast."));
  c.appendChild(wrap);
  function show(){
    wrap.innerHTML = "";
    if(known >= ex.cards.length) return finishBox(c, ch, ex, `Karten-Runde geschafft! Alle ${known} Karten gewusst.`);
    const [front, back] = ex.cards[deck[k]];
    wrap.appendChild(el("div", { class:"fcprog" }, `${known} von ${ex.cards.length} Karten gewusst`));
    const card = el("button", { class:"fc" }, `<div class="fc-in"><div class="fc-f"><span>${esc(front)}</span><small>antippen zum Umdrehen</small></div><div class="fc-b"><b>${esc(front)}</b><span>${esc(back)}</span></div></div>`);
    const row = el("div", { class:"row hidden" });
    const no = el("button", { class:"btn ghost" }, "🔁 Nochmal üben"); const yes = el("button", { class:"btn" }, "✅ Gewusst");
    no.onclick = () => { deck.push(deck[k]); k++; show(); };
    yes.onclick = () => { known++; k++; show(); };
    row.append(no, yes, spk(() => front + ". " + back));
    card.onclick = () => { card.classList.toggle("flip"); row.classList.remove("hidden"); };
    wrap.append(card, row);
  }
  show();
}

// ================= Test =================
function renderTest(ch, c){
  const p = chP(ch.id);
  if(!testOffen(ch)){ const n = noetig(ch, p).filter(e => !p.ex[e.id]).length;
    const z = el("div", { class:"testintro" }, `<div class="big">🔒</div><h2>Der Test ist noch gesperrt</h2><p>Er öffnet sich, wenn du alle Stationen auf dem Lernweg geschafft hast. Es ${n === 1 ? "fehlt noch 1 Station" : `fehlen noch ${n} Stationen`}.</p>`);
    z.appendChild(el("button", { class:"btn", onclick:() => app.querySelector('.tabs [data-tab="practice"]').click() }, "Zum Lernweg 🦸")); c.appendChild(z); return; }
  const intro = el("div", { class:"testintro" }, `<div class="big">🏆</div><h2>Abschlusstest: ${ch.title}</h2>
    <p>${ch.test.length} Fragen – einige beantwortest du durch Auswählen, bei anderen schreibst du die Antwort selbst. Ab ${Math.ceil(ch.test.length/2)+1} richtigen Antworten gibt es Sterne.</p>
    <div class="stars big">${starsHtml(p.stars||0)}</div><p class="small">${p.stars?"Dein bisher bestes Ergebnis.":"Noch kein Ergebnis."}</p>`);
  intro.appendChild(el("p", { class:"creditplus creditinfo" }, p.testCredit ? `🪙 Die ${creditText(CREDIT_TEST)} für diesen Test hast du schon bekommen.` : `🪙 Schaffst du mindestens ${CREDIT_AB} von ${ch.test.length} richtigen Antworten, bekommst du ${creditText(CREDIT_TEST)} für Pong!`));
  const b = el("button", { class:"btn" }, "Test starten"); intro.append(el("br"), b); c.appendChild(intro);
  b.onclick = () => {
    c.innerHTML = "";
    const qs = shuffle(ch.test); let i = 0, right = 0;
    const prog = el("div", { class:"prog" }); const holder = el("div"); c.append(prog, holder);
    const next = () => {
      if(i >= qs.length){
        const n = qs.length; const stars = right >= n ? 3 : right >= n-2 ? 2 : right >= Math.ceil(n/2)+1 ? 1 : 0;
        planHeute(); const teilNeu = !(p.testDone || p.stars), neu = right >= CREDIT_AB && !p.testCredit; if(neu) p.testCredit = true; p.testDone = true; if(stars > (p.stars||0)) p.stars = stars; const plus = neu ? creditPlus(CREDIT_TEST) : p.testCredit ? "" : `<p class="creditplus">🪙 Ab ${CREDIT_AB} richtigen Antworten gibt es ${creditText(CREDIT_TEST)} für Pong. Versuch es noch einmal!</p>`; save();
        prog.textContent = "";
        const r = el("div", { class:"finish" }, `<div class="big">${stars===3?"🥇":stars===2?"🥈":stars===1?"🥉":"💪"}</div><b>${right} von ${n} richtig</b><div class="stars big">${starsHtml(stars)}</div>${plus}${teilNeu ? `<p class="creditplus">🧩 Neues Puzzleteil! <a href="#puzzle">Zum Puzzle</a></p>` : ""}<p>${stars===3?"Super! Du bist Expertin bzw. Experte für dieses Thema.":stars>0?"Gut gemacht! Mit den Karten-Runden auf dem Lernweg schaffst du noch mehr.":"Schau dir das Kapitel noch einmal an und versuche es dann erneut."}</p>`);
        const row = el("div", { class:"row" });
        const again = el("button", { class:"btn ghost" }, "Test wiederholen"); again.onclick = () => { c.innerHTML=""; renderTest(ch, c); };
        const home = el("a", { class:"btn", href:"#" }, "Zur Übersicht");
        row.append(again, home); r.appendChild(row); c.appendChild(r); r.scrollIntoView({ behavior:"smooth" }); if(stars) konfetti();
        return;
      }
      prog.textContent = `Frage ${i+1} von ${qs.length}`;
      const w = questionWidget(qs[i], ok => {
        if(ok) right++; record(qidOf(ch.id, qs[i]), ok);
        const nb = el("button", { class:"btn" }, i+1 < qs.length ? "Nächste Frage →" : "Ergebnis anzeigen");
        nb.onclick = () => { nb.remove(); i++; next(); };
        w.appendChild(nb);
      });
      holder.appendChild(w); w.scrollIntoView({ behavior:"smooth", block:"start" });
    };
    next();
  };
}

// ================= GROSSER ABSCHLUSSTEST =================
const EXAM_KEY = "deutsch-" + TOPIC.key + "-abschlusstest-v4";
var examTimer = null;
const EXAM_TASKS = [];
FINAL_EXAM.sections.forEach((sec, si) => sec.tasks.forEach((t, ti) => EXAM_TASKS.push(Object.assign({ sec: si, id: "s"+si+"t"+ti }, t))));
const EXAM_MAX = EXAM_TASKS.reduce((s,t)=>s+t.pts, 0);
function newOrder(){ const o = []; FINAL_EXAM.sections.forEach((sec, si) => { const idx = EXAM_TASKS.map((t,k)=>k).filter(k => EXAM_TASKS[k].sec === si); shuffle(idx).forEach(k => o.push(k)); }); return o; }
function seq(S){ return (S.order && S.order.length === EXAM_TASKS.length ? S.order : EXAM_TASKS.map((t,k)=>k)).map(k => EXAM_TASKS[k]); }

function examKey(){ return EXAM_KEY + ":" + PROF.cur; }
function examState(){ try { return JSON.parse(localStorage.getItem(examKey()) || "null"); } catch(e) { return window.__examMem || null; } }
function examSave(S){ window.__examMem = S; try { localStorage.setItem(examKey(), JSON.stringify(S)); } catch(e) {} }
function examLoad(){ const s = examState(); return s || window.__examMem || null; }

function gradeFor(points, max){
  const pct = max ? points / max * 100 : 0;
  for(const [min, g, word] of FINAL_EXAM.grades) if(pct >= min - 1e-9) return { grade:g, word, pct };
  return { grade:6, word:"ungenügend", pct };
}
function pointsTable(){
  const g = FINAL_EXAM.grades;
  return g.map(([min, n, w], i) => {
    const lo = Math.ceil(EXAM_MAX * min / 100 - 1e-9);
    const hi = i === 0 ? EXAM_MAX : Math.ceil(EXAM_MAX * g[i-1][0] / 100 - 1e-9) - 1;
    return `<tr><td><b>${n}</b> – ${w}</td><td>${i===0?"ab ":""}${min} %${i===0?"":` – ${g[i-1][0]-1} %`}</td><td>${lo}–${hi}</td></tr>`;
  }).join("");
}

// ---------- Bewertung ----------
function scoreTask(t, v){
  if(v == null) return 0;
  if(t.t === "mc") return v === t.a ? t.pts : 0;
  if(t.t === "in") return exact(t.a, v, t.gross) ? t.pts : 0;
  if(t.t === "gap"){ const g = gapList(t); let c = 0; g.forEach((a, i) => { if(exact(a, v[i] || "", t.gross)) c++; }); return Math.floor(c * t.pts / g.length + 1e-9); }
  if(t.t === "mark"){ const ws = markWords(t), n = ws.filter(x => x.ok).length; let c = 0; v.forEach(i => { c += ws[i].ok ? 1 : -1; }); return Math.floor(Math.max(0, c) * t.pts / n + 1e-9); }
  if(t.t === "open"){
    const ans = norm(v); if(!ans) return 0;
    if(t.min){
      const pool = t.pool || t.keys[0]; const hits = new Set();
      pool.forEach(a => { if(findAlt(ans, a) >= 0) hits.add(norm(a)); });
      return Math.floor(Math.min(hits.size, t.min) * t.pts / t.min);
    }
    let m = 0; t.keys.forEach(g => { if(g.some(a => findAlt(ans, a) >= 0)) m++; });
    return Math.floor(m * t.pts / t.keys.length + 1e-9);
  }
  if(t.t === "sort"){ let c = 0; t.items.forEach(([txt, k], i) => { if(v[i] === k) c++; }); return Math.floor(c * t.pts / t.items.length + 1e-9); }
  if(t.t === "order"){ let c = 0; t.items.forEach((x, i) => { if(v[i] === x) c++; }); return Math.floor(c * t.pts / t.items.length + 1e-9); }
  if(t.t === "label"){ const its = labelItems(t); let c = 0; its.forEach((it, i) => { if(checkOpen({ keys:[it.keys] }, v[i] || "")) c++; }); return Math.floor(c * t.pts / its.length + 1e-9); }
  if(t.t === "pick"){ const g = pickGaps(t); let c = 0; g.forEach((x, i) => { if(v[i] === x.right) c++; }); return Math.floor(c * t.pts / g.length + 1e-9); }
  return 0;
}
function answerText(t, v){
  if(v == null) return "<i>keine Antwort</i>";
  if(t.t === "mc") return esc(t.opts[v]);
  if(t.t === "open" || t.t === "in") return esc(v);
  if(t.t === "gap") return v.map(x => esc(x || "–")).join(" · ");
  if(t.t === "mark"){ const ws = markWords(t); return v.slice().sort((a,b)=>a-b).map(i => esc(ws[i].w.replace(/[.,!?„“:]/g,""))).join(" · "); }
  if(t.t === "sort") return t.items.map(([x], i) => `${esc(x)} → ${esc((t.cats.find(c=>c[0]===v[i])||["","?"])[1])}`).join("<br>");
  if(t.t === "order") return v.map(esc).join(" → ");
  if(t.t === "label") return labelItems(t).map((it, i) => `${i+1}: ${esc(v[i] || "–")}`).join("<br>");
  if(t.t === "pick") return pickGaps(t).map((x, i) => esc(x.opts[v[i]] || "–")).join(" · ");
  return "";
}
function solutionText(t){
  if(t.t === "mc") return esc(t.opts[t.a]);
  if(t.t === "open") return esc(t.muster);
  if(t.t === "in") return esc(t.a[0]);
  if(t.t === "gap") return gapList(t).map(a => esc(a[0])).join(" · ");
  if(t.t === "mark") return markWords(t).filter(x => x.ok).map(x => esc(x.w.replace(/[.,!?„“:]/g,""))).join(" · ");
  if(t.t === "sort") return t.items.map(([x, k]) => `${esc(x)} → ${esc(t.cats.find(c=>c[0]===k)[1])}`).join("<br>");
  if(t.t === "order") return t.items.map(esc).join(" → ");
  if(t.t === "label") return labelItems(t).map((it, i) => `${i+1}: ${esc(it.name)}`).join("<br>");
  if(t.t === "pick") return pickGaps(t).map(x => esc(x.opts[x.right])).join(" · ");
  return "";
}

// ---------- Ablauf ----------

// ---------- Freischaltung des Abschlusstests ----------
function chapterReady(ch, D){ const p = (D || P)[ch.id] || { ex:{} }; const pf = noetig(ch, p), exDone = pf.filter(e => (p.ex||{})[e.id]).length; return { exDone, exAll: pf.length, test: !!(p.testDone || p.stars), ok: exDone === pf.length && !!(p.testDone || p.stars) }; }
const EXAM_LOCK = false; // true = Abschlusstest erst nach allen Pflichtübungen und Kapiteltests
function examUnlocked(D){ return !EXAM_LOCK || CHAPTERS.every(ch => chapterReady(ch, D).ok); }
function readyList(){
  return `<ul class="ready">${CHAPTERS.map(ch => { const r = chapterReady(ch); return `<li class="${r.ok?"ok":""}"><a href="#${ch.id}">${ch.emoji} <b>${esc(ch.title)}</b></a><span>${r.exDone===r.exAll?"✅":"⬜"} Pflichtübungen ${r.exDone}/${r.exAll}</span><span>${r.test?"✅":"⬜"} Kapiteltest</span></li>`; }).join("")}</ul>`;
}
function renderExamLocked(){
  app.innerHTML = `<div class="chhead exam-head" style="--c:#25232b"><a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">🔒</span><div><small>Noch gesperrt</small><h1>Großer Abschlusstest</h1></div></div></div>
    <main class="content" style="--c:#2f7fb8"><div class="examintro"><p>Den großen Abschlusstest kannst du erst schreiben, wenn du in <b>jedem Kapitel alle Pflichtübungen</b> gemacht und den <b>Kapiteltest</b> abgeschlossen hast. So bist du richtig gut vorbereitet!</p>${readyList()}<a class="btn" href="#">Zur Übersicht</a></div></main>`;
}
function renderExam(){
  const S = examLoad();
  if(S && S.done) return renderExamResult(S);
  if(S && S.start) return renderExamRun(S);
  if(!examUnlocked()) return renderExamLocked();
  renderExamIntro();
}
function renderExamIntro(){
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b"><a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">🎓</span><div><small>Klassenarbeit</small><h1>Großer Abschlusstest</h1></div></div></div>
  <main class="content" style="--c:#2f7fb8">
    <div class="examintro">
      <p>In diesem Test zeigst du, was du gelernt hast. Er funktioniert wie eine richtige Klassenarbeit. Themen: ${FINAL_EXAM.sections.map(s=>s.title).join(", ")}.</p>
      <ul class="rules">
        <li>⏱️ Du hast <b>${FINAL_EXAM.minutes} Minuten</b> Zeit. Danach wird der Test automatisch abgegeben.</li>
        <li>📝 <b>${EXAM_TASKS.length} Aufgaben</b> mit insgesamt <b>${EXAM_MAX} Punkten</b> – zum Auswählen, Zuordnen und Selberschreiben.</li>
        <li>🔒 Jede Antwort musst du <b>bestätigen</b>. Eine bestätigte Antwort kann <b>nicht mehr geändert</b> werden. Überlege also gut!</li>
        <li>↔️ Du darfst Aufgaben überspringen und später wiederkommen. Nicht bestätigte Antworten zählen nicht.</li>
        <li>🏅 Am Ende bekommst du deine Punkte und die Note, die es dafür in der Schule gäbe.</li>
      </ul>
      <details class="key"><summary>Notenschlüssel ansehen</summary><table class="tbl"><tr><th>Note</th><th>Prozent</th><th>Punkte</th></tr>${pointsTable()}</table></details>
      <label class="namefield"><span>Dein Name</span><input id="exName" type="text" autocomplete="off" autocapitalize="words" maxlength="40" placeholder="Vor- und Nachname" value="${esc(curName())}"></label>
      <div class="fb bad hidden" id="nameErr">Bitte trage zuerst deinen Namen ein.</div>
      <button class="btn" id="exStart">Test starten</button>
    </div>
  </main>`;
  $("#exStart").onclick = () => {
    const name = $("#exName").value.trim();
    if(name.length < 2){ $("#nameErr").classList.remove("hidden"); $("#exName").focus(); return; }
    const S = { name, start: Date.now(), answers:{}, cur:0, done:false, order: newOrder() };
    examSave(S); renderExamRun(S);
  };
}
function timeLeft(S){ return Math.max(0, S.start + FINAL_EXAM.minutes*60000 - Date.now()); }
function fmt(ms){ const s = Math.ceil(ms/1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }

function renderExamRun(S){
  if(timeLeft(S) <= 0) return finishExam(S, true);
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b">
    <div class="exbar"><span class="exname">👤 ${esc(S.name)}</span><span class="extimer" id="exTimer">⏱️ ${fmt(timeLeft(S))}</span></div>
    <div class="exnav" id="exNav"></div>
  </div>
  <main class="content" style="--c:#2f7fb8" id="exMain"></main>`;
  if(examTimer) clearInterval(examTimer);
  examTimer = setInterval(() => {
    const t = $("#exTimer"); if(!t){ clearInterval(examTimer); examTimer = null; return; }
    const left = timeLeft(S); t.textContent = "⏱️ " + fmt(left); t.classList.toggle("warn", left < 5*60000);
    if(left <= 0){ clearInterval(examTimer); examTimer = null; finishExam(S, true); }
  }, 1000);
  showExamTask(S, S.cur || 0);
}
function renderExamNav(S, cur){
  const nav = $("#exNav"); nav.innerHTML = "";
  seq(S).forEach((t, i) => {
    const b = el("button", { class:"exdot" + (S.answers[t.id] ? " done" : "") + (i===cur ? " cur" : ""), "aria-label":"Aufgabe "+(i+1) }, String(i+1));
    b.onclick = () => showExamTask(S, i);
    nav.appendChild(b);
  });
  const sub = el("button", { class:"exdot submit" }, "Abgeben");
  sub.onclick = () => showSubmit(S);
  nav.appendChild(sub);
  const c = nav.querySelector(".cur"); if(c) c.scrollIntoView({ inline:"center", block:"nearest" });
}
function showExamTask(S, i){
  S.cur = i; examSave(S);
  renderExamNav(S, i);
  const T = seq(S); const t = T[i], sec = FINAL_EXAM.sections[t.sec];
  const main = $("#exMain"); main.innerHTML = "";
  window.scrollTo(0,0);
  const locked = !!S.answers[t.id];
  const box = el("div", { class:"q extask" + (locked ? " locked" : "") });
  box.appendChild(el("div", { class:"exsec" }, `${sec.emoji} ${esc(sec.title)} · Aufgabe ${i+1} von ${EXAM_TASKS.length} · <b>${t.pts} ${t.pts===1?"Punkt":"Punkte"}</b>`));
  const eqt = el("div", { class:"qtext" }, esc(t.q)); eqt.appendChild(spk(() => t.q + (t.t === "mc" ? ". " + [...box.querySelectorAll(".opt")].map(o => o.textContent).join(". ") : ""))); box.appendChild(eqt);
  const w = examWidget(t, locked ? S.answers[t.id].v : undefined, locked);
  box.appendChild(w.node);
  const msg = el("div", { class:"fb hidden" });
  box.appendChild(msg);
  const row = el("div", { class:"row exrow" });
  if(locked){
    box.appendChild(el("div", { class:"lockinfo" }, "🔒 Antwort bestätigt – sie kann nicht mehr geändert werden."));
  } else {
    const conf = el("button", { class:"btn" }, "✔ Antwort bestätigen");
    conf.onclick = () => {
      const v = w.value();
      if(v == null){ msg.className = "fb bad"; msg.textContent = w.emptyMsg || "Du hast noch nichts beantwortet."; return; }
      S.answers[t.id] = { v, at: Date.now() }; examSave(S);
      const nextOpen = T.findIndex((x, k) => k > i && !S.answers[x.id]);
      const anyOpen = T.findIndex(x => !S.answers[x.id]);
      if(nextOpen >= 0) showExamTask(S, nextOpen); else if(anyOpen >= 0) showExamTask(S, anyOpen); else showSubmit(S);
    };
    row.appendChild(conf);
  }
  const prev = el("button", { class:"btn ghost" }, "← Zurück"); prev.disabled = i === 0; prev.onclick = () => showExamTask(S, i-1);
  const next = el("button", { class:"btn ghost" }, i < EXAM_TASKS.length-1 ? (locked ? "Weiter →" : "Überspringen →") : "Zur Abgabe →");
  next.onclick = () => i < EXAM_TASKS.length-1 ? showExamTask(S, i+1) : showSubmit(S);
  row.append(prev, next);
  box.appendChild(row);
  main.appendChild(box);
}
function showSubmit(S){
  renderExamNav(S, -1);
  const open = EXAM_TASKS.filter(t => !S.answers[t.id]).length;
  const main = $("#exMain");
  main.innerHTML = `<div class="q extask"><div class="qtext">Test abgeben?</div>
    <p>${open === 0 ? "Du hast alle Aufgaben beantwortet. 👍" : `Noch <b>${open}</b> Aufgabe${open===1?" ist":"n sind"} nicht bestätigt. Diese zählen dann <b>0 Punkte</b>.`}</p>
    <p>Nach dem Abgeben kannst du nichts mehr ändern.</p></div>`;
  const row = el("div", { class:"row" });
  if(open){ const back = el("button", { class:"btn ghost" }, "Zurück zu offenen Aufgaben"); back.onclick = () => showExamTask(S, seq(S).findIndex(t => !S.answers[t.id])); row.appendChild(back); }
  const sub = el("button", { class:"btn" }, "Endgültig abgeben"); sub.onclick = () => finishExam(S, false);
  row.appendChild(sub); main.querySelector(".extask").appendChild(row);
}
function finishExam(S, timeout){
  if(examTimer){ clearInterval(examTimer); examTimer = null; }
  S.done = true; S.end = Math.min(Date.now(), S.start + FINAL_EXAM.minutes*60000); S.timeout = timeout;
  S.scores = {}; EXAM_TASKS.forEach(t => { S.scores[t.id] = S.answers[t.id] ? scoreTask(t, S.answers[t.id].v) : 0; });
  S.adjust = {};
  examResult(S); examSave(S);
  EXAM_TASKS.forEach(t => { if(["mc","open","in"].includes(t.t) && S.answers[t.id]){ const sec = FINAL_EXAM.sections[t.sec]; const chId = sec.ch || (CHAPTERS[t.sec] || {}).id; if(chId) record(qidOf(chId, t), S.scores[t.id] >= t.pts); } });
  if(!P.examHist) P.examHist = []; P.examHist.push(Object.assign({ at: S.start }, S.result)); save();
  renderExamResult(S);
}
function examResult(S){
  if(S.done){ S.scores = {}; EXAM_TASKS.forEach(t => { S.scores[t.id] = S.answers[t.id] ? scoreTask(t, S.answers[t.id].v) : 0; }); }
  const pts = EXAM_TASKS.reduce((s, t) => s + Math.max(0, Math.min(t.pts, (S.scores[t.id]||0) + ((S.adjust||{})[t.id]||0))), 0);
  const g = gradeFor(pts, EXAM_MAX);
  S.result = { name:S.name, points:pts, max:EXAM_MAX, grade:g.grade, word:g.word, pct:Math.round(g.pct) };
  return S.result;
}
function renderExamResult(S){
  const r = examResult(S);
  const mins = Math.max(1, Math.round((S.end - S.start)/60000));
  const d = new Date(S.start);
  const secRows = FINAL_EXAM.sections.map((sec, si) => {
    const ts = EXAM_TASKS.filter(t => t.sec === si);
    const got = ts.reduce((s,t)=>s+Math.max(0,Math.min(t.pts,(S.scores[t.id]||0)+((S.adjust||{})[t.id]||0))),0), max = ts.reduce((s,t)=>s+t.pts,0);
    return `<tr><td>${sec.emoji} ${esc(sec.title)}</td><td>${got} / ${max}</td><td><div class="minibar"><i style="width:${Math.round(got/max*100)}%"></i></div></td></tr>`;
  }).join("");
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b"><a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">🎓</span><div><small>Ergebnis</small><h1>Großer Abschlusstest</h1></div></div></div>
  <main class="content" style="--c:#2f7fb8">
    <div class="examresult">
      <div class="resname">${esc(S.name)}</div>
      <div class="resdate">${d.toLocaleDateString("de-DE")} · Bearbeitungszeit: ${mins} Min.${S.timeout?" · Zeit abgelaufen":""}</div>
      <div class="gradebig g${r.grade}"><span>${r.grade}</span><small>${r.word}</small></div>
      <div class="respts"><b>${r.points}</b> von ${r.max} Punkten (${r.pct} %)</div>
    </div>
    <h3>Punkte nach Themen</h3>
    <table class="tbl">${secRows}</table>
    <details class="key"><summary>Notenschlüssel</summary><table class="tbl"><tr><th>Note</th><th>Prozent</th><th>Punkte</th></tr>${pointsTable()}</table></details>
    <h3>Alle Aufgaben mit Lösungen</h3>
    <label class="adjtoggle"><input type="checkbox" id="adjOn"> Korrektur durch Lehrkraft oder Eltern: Punkte bei offenen Antworten anpassen</label>
    <div id="review"></div>
    <div class="row" style="margin-top:16px"><button class="btn ghost" id="exNew">Neuen Versuch starten</button><a class="btn" href="#">Zur Übersicht</a></div>
  </main>`;
  const rev = $("#review");
  const drawReview = () => {
    const adj = $("#adjOn").checked;
    rev.innerHTML = "";
    seq(S).forEach((t, i) => {
      const base = S.scores[t.id] || 0, delta = (S.adjust||{})[t.id] || 0, got = Math.max(0, Math.min(t.pts, base + delta));
      const cls = got === t.pts ? "ok" : got > 0 ? "part" : "bad";
      const it = el("div", { class:"revitem " + cls }, `<div class="revh"><span>Aufgabe ${i+1}</span><b>${got} / ${t.pts} P.</b></div>
        <div class="revq">${esc(t.q)}</div>
        <div class="reva"><small>Deine Antwort:</small>${answerText(t, S.answers[t.id] ? S.answers[t.id].v : null)}</div>
        <div class="revs"><small>Lösung:</small>${solutionText(t)}</div>`);
      if(adj && S.answers[t.id]){
        const r2 = el("div", { class:"adjrow" });
        const minus = el("button", { class:"btn small ghost" }, "− 1 Punkt"), plus = el("button", { class:"btn small ghost" }, "+ 1 Punkt");
        minus.disabled = got <= 0; plus.disabled = got >= t.pts;
        minus.onclick = () => { S.adjust[t.id] = delta - 1; examResult(S); examSave(S); renderExamResultKeep(S); };
        plus.onclick = () => { S.adjust[t.id] = delta + 1; examResult(S); examSave(S); renderExamResultKeep(S); };
        r2.append(minus, plus); if(delta) r2.appendChild(el("span", { class:"small" }, ` (korrigiert: ${delta>0?"+":""}${delta})`));
        it.appendChild(r2);
      }
      rev.appendChild(it);
    });
  };
  $("#adjOn").checked = !!S.adjOpen;
  $("#adjOn").onchange = () => { S.adjOpen = $("#adjOn").checked; examSave(S); drawReview(); };
  drawReview();
  $("#exNew").onclick = () => { const b = $("#exNew"); if(b.dataset.sure){ examSave(null); try{ localStorage.removeItem(examKey()); }catch(e){} window.__examMem = null; renderExamIntro(); } else { b.dataset.sure = "1"; b.textContent = "Ergebnis wird gelöscht – nochmal tippen"; } };
}
function renderExamResultKeep(S){ const y = window.scrollY; renderExamResult(S); window.scrollTo(0, y); }

// ---------- Aufgaben-Bausteine ----------
function examWidget(t, val, locked){
  const node = el("div", { class:"exw" });
  if(t.t === "mc"){
    let sel = val; const order = locked ? t.opts.map((o,i)=>i) : shuffle(t.opts.map((o,i)=>i));
    const box = el("div", { class:"opts" });
    order.forEach(i => { const b = el("button", { class:"opt" + (sel===i?" chosen":"") }, esc(t.opts[i])); b.disabled = locked;
      b.onclick = () => { sel = i; box.querySelectorAll(".opt").forEach(x=>x.classList.remove("chosen")); b.classList.add("chosen"); }; box.appendChild(b); });
    node.appendChild(box);
    return { node, value: () => sel == null ? null : sel, emptyMsg:"Wähle zuerst eine Antwort aus." };
  }
  if(t.t === "open"){
    const ta = el("textarea", { rows:"3", class:"ans", placeholder:"Deine Antwort … (schreiben oder 🎤 einsprechen)" }); ta.value = val || ""; ta.readOnly = locked;
    node.appendChild(ta);
    return { node, value: () => ta.value.trim() ? ta.value.trim() : null, emptyMsg:"Schreibe zuerst eine Antwort." };
  }
  if(t.t === "in"){
    const inp = el("input", Object.assign({ class:"ans one", placeholder:"Deine Antwort …", "aria-label":"Deine Antwort" }, NOAUTO)); inp.value = val || ""; inp.readOnly = locked;
    node.appendChild(inp);
    return { node, value: () => inp.value.trim() || null, emptyMsg:"Schreibe zuerst eine Antwort." };
  }
  if(t.t === "gap"){
    const { box, gaps } = gapNode(t, val, locked); node.appendChild(box);
    return { node, value: () => gaps.every(g => g.inp.value.trim()) ? gaps.map(g => g.inp.value.trim()) : null, emptyMsg:"Fülle zuerst jede Lücke aus." };
  }
  if(t.t === "mark"){
    const v = new Set(val || []);
    const box = markNode(t, (i, b) => { if(locked) return; if(v.has(i)) v.delete(i); else v.add(i); b.classList.toggle("chosen", v.has(i)); });
    box.querySelectorAll(".mw").forEach((b, i) => b.classList.toggle("chosen", v.has(i)));
    node.appendChild(box); if(!locked) node.appendChild(el("p", { class:"small" }, "Tippe die Wörter an. Nochmal tippen hebt die Auswahl auf. Falsch angetippte Wörter geben Abzug."));
    return { node, value: () => v.size ? [...v] : null, emptyMsg:"Tippe zuerst mindestens ein Wort an." };
  }
  if(t.t === "sort"){
    const v = val ? val.slice() : t.items.map(() => null);
    t.items.forEach(([txt], i) => {
      const r = el("div", { class:"sortrow" }, `<div class="sortitem">${esc(txt)}</div>`);
      const seg = el("div", { class:"seg" });
      t.cats.forEach(([k, label]) => { const b = el("button", { class:"segb" + (v[i]===k?" on":"") }, esc(label)); b.disabled = locked;
        b.onclick = () => { v[i] = k; seg.querySelectorAll(".segb").forEach(x=>x.classList.remove("on")); b.classList.add("on"); }; seg.appendChild(b); });
      r.appendChild(seg); node.appendChild(r);
    });
    return { node, value: () => v.every(x => x) ? v.slice() : null, emptyMsg:"Ordne zuerst jedes Feld zu." };
  }
  if(t.t === "order"){
    let v = val ? val.slice() : [];
    const list = el("ol", { class:"olist" }); const pool = el("div", { class:"chips" });
    const reset = el("button", { class:"btn small ghost" }, "↺ Neu ordnen");
    const draw = () => {
      list.innerHTML = v.map(x => `<li>${esc(x)}</li>`).join("") || `<li class="ph">Tippe die Begriffe unten in der richtigen Reihenfolge an.</li>`;
      pool.innerHTML = "";
      if(!locked) shuffledItems.filter(x => !v.includes(x)).forEach(x => { const c = el("button", { class:"chip" }, esc(x)); c.onclick = () => { v.push(x); draw(); }; pool.appendChild(c); });
    };
    const shuffledItems = shuffle(t.items);
    reset.onclick = () => { v = []; draw(); };
    node.append(list, pool); if(!locked) node.appendChild(reset);
    draw();
    return { node, value: () => v.length === t.items.length ? v.slice() : null, emptyMsg:"Bringe zuerst alle Begriffe in eine Reihenfolge." };
  }
  if(t.t === "label"){
    const items = labelItems(t);
    node.appendChild(el("div", { class:"dg" }, labelSvg(t)));
    const form = el("div", { class:"lblform" });
    const inputs = items.map((it, i) => { const r = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", spellcheck:"false", placeholder:"…" }); inp.value = val ? (val[i]||"") : ""; inp.readOnly = locked; r.appendChild(inp); form.appendChild(r); return inp; });
    node.appendChild(form);
    return { node, value: () => inputs.some(x => x.value.trim()) ? inputs.map(x => x.value.trim()) : null, emptyMsg:"Schreibe zuerst mindestens einen Begriff." };
  }
  if(t.t === "pick"){
    const n = pickGaps(t).length; const v = val ? val.slice() : Array(n).fill(null);
    if(t.diagram) node.appendChild(el("div", { class:"dg" }, diagramSvg(t.diagram, "names", { state:t.state })));
    const box = pickNode(t, (gi, k, b, g) => { if(locked) return; v[gi] = k; g.querySelectorAll(".pk").forEach((x, j) => { x.classList.toggle("chosen", j === k); x.classList.toggle("struck", j !== k); }); });
    if(val) box.querySelectorAll(".pickg").forEach((g, gi) => g.querySelectorAll(".pk").forEach((x, j) => { if(val[gi] != null){ x.classList.toggle("chosen", j === val[gi]); x.classList.toggle("struck", j !== val[gi]); } }));
    node.appendChild(box);
    if(!locked) node.appendChild(el("p", { class:"small" }, "Tippe jeweils das richtige Wort an. Die falschen werden durchgestrichen."));
    return { node, value: () => v.every(x => x != null) ? v.slice() : null, emptyMsg:"Wähle zuerst in jeder Lücke ein Wort." };
  }
  return { node, value: () => null };
}

route();
})();
