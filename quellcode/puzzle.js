// ================= PUZZLE =================
// 40 Teile: 2 bis 3 Überraschungen je Kapitel (zusammen 29) und ein Teil je abgeschlossenem Kapiteltest (11).
// Gespeichert wird p.teile = { 0:true, … } je Kapitel; das Teil für den Test ergibt sich aus testDone.
const UEBERRASCHUNGEN = { nomen:3, pronomen:3, adjektive:3, praepositionen:2, verben:3, tempora:3, grimm:2, maerchen:3, bienenkoenigin:3, sterntaler:2, grossklein:2 };
const PZ = { sp:8, ze:5, g:100 }, PZ_ALLE = PZ.sp * PZ.ze;
const PZ_LISTE = CHAPTERS.flatMap(c => [...Array.from({ length:UEBERRASCHUNGEN[c.id] }, (_, k) => [c.id, k]), [c.id, "test"]]);
const pzPlatz = i => (i * 17 + 6) % PZ_ALLE; // verteilt die Teile bunt über das Bild

// Früher gab es eine Überraschung je Kapitel (truhe): Wer sie geöffnet hat, behält dafür ein Teil.
function teile(id){ const p = chP(id); if(!p.teile){ p.teile = {}; if(p.truhe) p.teile[Math.floor((UEBERRASCHUNGEN[id] - 1) / 2)] = true; } return p.teile; }
function hatTeil([id, k]){ const p = chP(id); return k === "test" ? !!(p.testDone || p.stars) : !!teile(id)[k]; }
function teileHaben(){ return PZ_LISTE.map((t, i) => [t, i]).filter(([t]) => hatTeil(t)).map(([, i]) => i); }
function kapitelTeile(id){ const l = PZ_LISTE.filter(t => t[0] === id); return [l.filter(hatTeil).length, l.length]; }
// Überraschung k steht nach dieser Station (gleichmäßig verteilt)
function truheNach(ch, k){ return Math.round((k + 1) * pflicht(ch).length / (UEBERRASCHUNGEN[ch.id] + 1)) - 1; }

// ---------- Teile zeichnen ----------
const pzVorz = (a, b, c) => ((a * 7 + b * 13 + c * 5) % 3) % 2 ? 1 : -1;
function pzKante(x0, y0, x1, y1, s){ const g = PZ.g, dx = x1 - x0, dy = y1 - y0, P2 = (t, n) => `${((x0 + dx*t + dy*n*s) * g).toFixed(1)},${((y0 + dy*t - dx*n*s) * g).toFixed(1)}`;
  return s ? `L${P2(.36,0)} C${P2(.43,0)} ${P2(.42,.05)} ${P2(.37,.1)} C${P2(.28,.25)} ${P2(.72,.25)} ${P2(.63,.1)} C${P2(.58,.05)} ${P2(.57,0)} ${P2(.64,0)} L${P2(1,0)}` : `L${P2(1,0)}`; }
function pzPfad(platz){ const c = platz % PZ.sp, r = Math.floor(platz / PZ.sp), h = z => z > 0 && z < PZ.ze ? pzVorz(z, c, 1) : 0, v = s => s > 0 && s < PZ.sp ? pzVorz(r, s, 2) : 0;
  return `M${c*PZ.g},${r*PZ.g} ` + pzKante(c, r, c+1, r, h(r)) + pzKante(c+1, r, c+1, r+1, v(c+1)) + pzKante(c+1, r+1, c, r+1, -h(r+1)) + pzKante(c, r+1, c, r, -v(c)) + "Z"; }

function puzzleKarte(){ const n = teileHaben().length, neu = n - (P.puzzleGesehen || []).length;
  return `<a class="pongkarte puzzlekarte" href="#puzzle"><span class="pongicon">🧩</span><span><b>Puzzle</b><small>${n >= PZ_ALLE ? "Komplett! Schau es dir an." : neu > 0 ? (neu === 1 ? "1 neues Teil!" : neu + " neue Teile!") : "Sammle alle Teile!"}</small></span><i>${n}/${PZ_ALLE}</i></a>`; }

function renderPuzzle(){
  const haben = teileHaben(), alt = P.puzzleGesehen || [], neu = haben.filter(i => !alt.includes(i)), fertig = haben.length >= PZ_ALLE;
  P.puzzleGesehen = haben; save();
  const deckel = PZ_LISTE.map((t, i) => { const d = pzPfad(pzPlatz(i)), x = pzPlatz(i) % PZ.sp * 100 + 50, y = Math.floor(pzPlatz(i) / PZ.sp) * 100 + 50, n = neu.indexOf(i);
    if(!haben.includes(i)) return `<g class="pz-zu"><path d="${d}"/><text x="${x}" y="${y + 12}">?</text></g>`;
    return (fertig ? "" : `<path class="pz-da" d="${d}"/>`) + (n >= 0 ? `<g class="pz-zu pz-neu" style="animation-delay:${(.5 + Math.min(n, 12) * .25).toFixed(2)}s"><path d="${d}"/><text x="${x}" y="${y + 12}">?</text></g>` : ""); }).join("");
  const liste = CHAPTERS.map(c => { const [a, b] = kapitelTeile(c.id); return `<li><a href="#${c.id}:practice">${c.emoji} ${esc(c.title)}</a><span>${a === b ? "✅" : "🧩"} ${a} von ${b}</span></li>`; }).join("");
  app.innerHTML = pageHead("Dein Puzzle", "🧩", "#25232b", "Wer steckt dahinter?") + `<main class="content puzzle" style="--c:#7b2d5b">
    <p class="pz-stand"><b>${haben.length} von ${PZ_ALLE}</b> Teilen${neu.length ? ` · <span>${neu.length === 1 ? "1 neues Teil!" : neu.length + " neue Teile!"}</span>` : ""}</p>
    <svg class="pz-bild${fertig ? " fertig" : ""}" viewBox="-4 -4 ${PZ.sp * PZ.g + 8} ${PZ.ze * PZ.g + 8}" role="img" aria-label="Puzzle, ${haben.length} von ${PZ_ALLE} Teilen gefunden">${haben.length ? `<svg width="${PZ.sp * PZ.g}" height="${PZ.ze * PZ.g}" overflow="hidden">${heldenbildSvg()}</svg>` : ""}${deckel}</svg>
    ${fertig ? `<div class="finish"><div class="big">🦸</div><b>Puzzle komplett!</b><p>Du hast den Superhelden der Deutsch-Lernwelt enthüllt. Er ist stolz auf dich!</p></div>` : `<div class="box tip">🎁 Teile findest du in den Überraschungen auf dem Lernweg. Für jeden abgeschlossenen Kapiteltest bekommst du noch eins dazu.</div>`}
    <h3>Hier findest du die Teile</h3><ul class="pz-liste">${liste}</ul></main>`;
  if(fertig && neu.length) setTimeout(konfetti, 700);
}
