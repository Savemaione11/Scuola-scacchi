/* Area «Gioca e analizza»: partite contro Maia o Stockfish, revisione con «perché questa mossa è meglio». */
import "./gioca.css";
import { Chess } from "chess.js";
import { Board } from "../../core/board.js";
import { store } from "../../core/store.js";
import { it } from "../../core/notation.js";
import { Motore, winProb } from "./engine.js";
import { caricaPesi, probabilita } from "./maia.js";
import { spiega, parolaValutazione, lineaTesto } from "./spiega.js";
import { caratteristiche, descriviMossa, ETICHETTE_TEMI, giocaUci } from "./motivi.js";
import { rivedi, temiRicorrenti, CLASSI } from "./review.js";
import { lezionePerTema } from "./temi.js";
import { leggiPgn, daLichess, daChessCom, esportaPgn } from "./importa.js";
import { leggiRichiesta } from "./api.js";
import { menu as tendina, scelta } from "../../core/menu.js";

const BASE = import.meta.env?.BASE_URL ?? "/";
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const LIVELLI = [1100, 1300, 1500, 1700, 1900];
// Livelli con gli stessi nomi del percorso della Scuola. «Debole» = Stockfish a bassa profondità con errori umani.
const AVVERSARI = [
  { id: "deb-400", elo: 400, nome: "Il primo giorno", gruppo: "Principiante", d: "Muove quasi a caso: lascia pezzi in presa e non vede i matti. Per chi ha appena imparato le regole.", debole: { profondita: 1, rosa: 20, T: 700, svista: 0.35 } },
  { id: "deb-600", elo: 600, nome: "Sa muovere i pezzi", gruppo: "Principiante", d: "Prende i pezzi che trova in presa, ma si dimentica di difendere i suoi.", debole: { profondita: 1, rosa: 12, T: 400, svista: 0.18 } },
  { id: "deb-800", elo: 800, nome: "Apprendista", gruppo: "Apprendista", d: "Vede le minacce di una mossa, non di due. Cade nelle forchette.", debole: { profondita: 2, rosa: 10, T: 250, svista: 0.08 } },
  { id: "deb-1000", elo: 1000, nome: "Allievo", gruppo: "Allievo", d: "Gioca decentemente, ma ogni tanto regala un pezzo.", debole: { profondita: 3, rosa: 8, T: 160, svista: 0.03 } },
  { id: "maia-1100", elo: 1100, nome: "Maia", gruppo: "Giocatore di circolo", d: "Gioca come una persona da circa 1100: attacca, ma lascia pezzi in presa." },
  { id: "maia-1300", elo: 1300, nome: "Maia", gruppo: "Giocatore di circolo", d: "Conosce i principi, cade nelle trappole." },
  { id: "maia-1500", elo: 1500, nome: "Maia", gruppo: "Intermedio", d: "Tattica discreta, qualche svista nei finali." },
  { id: "maia-1700", elo: 1700, nome: "Maia", gruppo: "Intermedio", d: "Giocatore solido: pochi regali." },
  { id: "maia-1900", elo: 1900, nome: "Maia", gruppo: "Avanzato", d: "Forte giocatore di club: sbaglia di rado." },
  { id: "sf-2200", elo: 2200, nome: "Stockfish", gruppo: "Esperto", d: "Il motore con forza limitata: a volte gioca mosse che nessuna persona farebbe." },
  { id: "sf-2800", elo: 2800, nome: "Stockfish", gruppo: "Esperto", d: "Livello da grande maestro." },
  { id: "sf-max", elo: 3300, nome: "Stockfish al massimo", gruppo: "Esperto", d: "Non perdona nulla." },
];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- stato dell'area (azzerato a ogni ingresso) ---------- */
let el = null, motore = null, vivo = false, token = 0;
const reti = {};
let imp = [];           // partite importate in attesa di scelta

function getMotore() { if (!motore) motore = new Motore(); return motore; }
function rete(liv) {
  if (!reti[liv]) reti[liv] = caricaPesi(`${BASE}dati/gioca/maia/maia-${liv}.bin`).catch((e) => { delete reti[liv]; throw e; });
  return reti[liv];
}
const livelloUtente = () => store.get("gioca.livello", 1500);
const partite = () => store.get("gioca.partite", []);
const revisioni = () => store.get("gioca.revisioni", {});

export function mount(root, ctx) {
  el = root; vivo = true; token++; imp = [];
  const rich = leggiRichiesta();
  if (rich?.tipo === "rivedi") { const p = leggiPgn(rich.pgn); if (p) return apriRevisione({ ...p, id: "x-" + Date.now(), origine: "Biblioteca" }); }
  if (rich?.tipo === "gioca") return menu(rich);
  menu();
}
export function unmount() { vivo = false; token++; motore?.chiudi(); motore = null; el = null; }

const $ = (s) => el.querySelector(s);
const vivi = (t) => vivo && t === token;
const pc = (x) => Math.round(x * 100);

/* ---------- menu ---------- */
function menu(rich = null) {
  token++;
  const sc = { colore: "w", opp: rich?.livello ? "maia-" + rich.livello : store.get("gioca.avversario", "deb-800"), fen: rich?.fen || null };
  if (rich?.colore) sc.colore = rich.colore;
  const salvate = partite();
  const deboli = puntiDeboli();
  el.innerHTML = `<div class="gioca">
    <h1>Gioca e analizza</h1>
    <details class="info"><summary>Come funziona</summary><div>
      <p><b>Maia</b> è un avversario che imita le persone: sceglie le mosse che farebbe un giocatore di quel livello, errori compresi. <b>Stockfish</b> è il motore: più forte di qualsiasi persona.</p>
      <p>Dopo la partita Stockfish rivede ogni mossa e segnala le svarioni. Su ogni errore puoi chiedere «perché questa mossa è meglio?».</p>
      <p>Tutto gira nel tuo browser, senza account e senza costi.</p></div></details>
    <div class="grid2">
      <div class="panel" id="nuova">
        <h2>Nuova partita</h2>
        ${sc.fen ? `<p class="callout">Si parte da una posizione particolare, proposta da un'altra sezione.</p>` : ""}
        <div class="etich">Il tuo colore</div>
        <div class="riga" id="col">${[["w", "Bianco"], ["b", "Nero"], ["r", "A caso"]].map(([v, n]) => `<button class="chip${sc.colore === v ? " on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
        <div class="etich">Avversario</div>
        ${scelta("opp", AVVERSARI.map((a) => ({ v: a.id, nome: `${a.nome} · ~${a.elo}`, d: a.d, gruppo: a.gruppo })), sc.opp)}
        <p class="nota" id="oppd"></p>
        <div class="actions"><button class="btn pri" id="via">Inizia la partita</button></div>
      </div>
      <div class="panel">
        <h2>Le tue partite</h2>
        ${salvate.length ? `<div class="lista">${salvate.slice(0, 8).map((p) => voce(p)).join("")}</div>` : `<p class="nota">Qui compariranno le partite giocate o importate.</p>`}
      </div>
    </div>
    ${deboli.length ? `<div class="panel"><h2>I tuoi errori ricorrenti</h2><div class="lista">${deboli.map((x) => rigaTema(x)).join("")}</div></div>` : ""}
    <details class="panel" id="importa">
      <summary>Importa le tue partite <small>da Lichess, Chess.com o PGN</small></summary>
      <div class="grid2" style="margin-top:0">
        <div><div class="etich" style="margin-top:0">Da Lichess</div><div class="riga"><input type="text" id="u-li" placeholder="nome utente" autocomplete="off" value="${esc(store.get("gioca.utente.lichess", ""))}"><button class="btn" id="b-li">Cerca</button></div></div>
        <div><div class="etich" style="margin-top:0">Da Chess.com</div><div class="riga"><input type="text" id="u-cc" placeholder="nome utente" autocomplete="off" value="${esc(store.get("gioca.utente.chesscom", ""))}"><button class="btn" id="b-cc">Cerca</button></div></div>
      </div>
      <div class="etich">Oppure incolla un PGN</div>
      <textarea id="pgn" placeholder="[Event &quot;…&quot;] 1. e4 e5 2. Nf3 …"></textarea>
      <div class="actions"><button class="btn" id="b-pgn">Analizza il PGN</button></div>
      <p class="errore-msg" id="err" role="alert"></p>
      <div class="lista" id="trovate"></div>
    </details>
  </div>`;
  const aggDesc = () => { $("#oppd").textContent = AVVERSARI.find((a) => a.id === sc.opp)?.d || ""; };
  aggDesc();
  const chips = (sel, chiave) => $(sel).addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    sc[chiave] = b.dataset.v; $(sel).querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b)); aggDesc();
  });
  chips("#col", "colore");
  $("#opp").addEventListener("change", () => { sc.opp = $("#opp").dataset.v; aggDesc(); });
  $("#via").onclick = () => nuovaPartita(sc);
  el.querySelectorAll("[data-riv]").forEach((b) => b.onclick = () => { const p = partite().find((x) => x.id === b.dataset.riv); if (p) apriRevisione(p); });
  $("#b-li").onclick = () => cerca("lichess");
  $("#b-cc").onclick = () => cerca("chesscom");
  $("#b-pgn").onclick = () => {
    const p = leggiPgn($("#pgn").value);
    if (!p) { $("#err").textContent = "Non riesco a leggere questo PGN. Controlla di aver incollato tutta la partita."; return; }
    apriRevisione({ ...p, id: "pgn-" + Date.now(), origine: "PGN" });
  };
}

function voce(p) {
  const rev = revisioni()[p.id];
  return `<div class="voce"><div><b>${esc(p.bianco)} – ${esc(p.nero)}</b><small>${esc(p.origine || "")} ${esc(p.data || "")} · ${esc(p.risultato)} · ${Math.ceil(p.mosse.length / 2)} mosse${rev ? " · rivista" : ""}</small></div><button class="btn" data-riv="${esc(p.id)}">${rev ? "Riapri" : "Rivedi"}</button></div>`;
}
function rigaTema({ tema, n }, quando = "nelle ultime partite") {
  const l = lezionePerTema(tema);
  const link = l ? [l.href && `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>`, l.puzzle && `<a class="lnk" href="${l.puzzle}">Esercizi</a>`].filter(Boolean).join(" · ") : "";
  return `<div class="voce"><div><b>${esc(ETICHETTE_TEMI[tema] || tema)}</b><small>${n} ${n === 1 ? "volta" : "volte"} ${quando}</small></div><span>${link}</span></div>`;
}

// Errori ricorrenti nelle partite già riviste in cui si conosce il colore dell'utente
function puntiDeboli() {
  const rv = Object.values(revisioni()).filter((r) => r.mio);
  const m = new Map();
  for (const r of rv) for (const p of r.plies) {
    if (p.col !== r.mio || !p.tema || !["errore", "grave"].includes(p.classe)) continue;
    m.set(p.tema, (m.get(p.tema) || 0) + 1);
  }
  return [...m].filter(([t]) => t !== "generico" && t !== "posizionale").sort((a, b) => b[1] - a[1]).slice(0, 5).map(([tema, n]) => ({ tema, n }));
}

async function cerca(sito) {
  const t = token; const err = $("#err"), out = $("#trovate");
  const nome = $(sito === "lichess" ? "#u-li" : "#u-cc").value.trim();
  err.textContent = ""; out.innerHTML = "";
  if (!nome) { err.textContent = "Scrivi il tuo nome utente."; return; }
  store.set(sito === "lichess" ? "gioca.utente.lichess" : "gioca.utente.chesscom", nome);
  out.innerHTML = `<p class="nota">Cerco le tue partite…</p>`;
  try {
    imp = await (sito === "lichess" ? daLichess(nome) : daChessCom(nome));
  } catch (e) {
    if (!vivi(t)) return;
    out.innerHTML = ""; err.textContent = e.message && !/fetch|Failed|network/i.test(e.message) ? e.message : "Non riesco a collegarmi: controlla la connessione e riprova."; return;
  }
  if (!vivi(t)) return;
  if (!imp.length) { out.innerHTML = `<p class="nota">Nessuna partita trovata.</p>`; return; }
  out.innerHTML = imp.map((p, i) => `<div class="voce"><div><b>${esc(p.bianco)} – ${esc(p.nero)}</b><small>${esc(p.data)} · ${esc(p.risultato)} · ${Math.ceil(p.mosse.length / 2)} mosse</small></div><button class="btn" data-i="${i}">Analizza</button></div>`).join("");
  out.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => apriRevisione(imp[+b.dataset.i]));
}

/* ---------- partita ---------- */
function layoutPartita(titolo) {
  el.innerHTML = `<div class="gioca">
    <div class="lhead"><button class="back" id="indietro">← Indietro</button><h1>${titolo}</h1></div>
    <div class="lesson">
      <div>
        <div class="gwrap"><div class="evalbar" id="eb" hidden><i style="height:50%"></i></div><div class="boardbox" id="board"></div></div>
        <div class="underboard"><span class="turn" id="turn"></span><span id="bmeta"></span></div>
        <div id="sotto"></div>
      </div>
      <div class="panel" id="pannello"></div>
    </div>
  </div>`;
}

async function nuovaPartita(sc) {
  const t = ++token;
  const colore = sc.colore === "r" ? (Math.random() < 0.5 ? "w" : "b") : sc.colore;
  const base = AVVERSARI.find((a) => a.id === sc.opp);
  const opp = { ...base, nome: /^(Maia|Stockfish)$/.test(base.nome) ? `${base.nome} ${base.elo}` : base.nome };
  const liv = opp.id.startsWith("maia-") ? +opp.id.slice(5) : null;
  store.set("gioca.avversario", opp.id);
  if (liv) store.set("gioca.livello", liv);
  const inizio = sc.fen || START;
  layoutPartita(`Partita contro ${esc(opp.nome)}`);
  const G = { colore, opp, liv, fens: [inizio], mosse: [], finita: false, pensa: false, valuta: store.get("gioca.mostraValutazione", false), inizio };
  const board = new Board($("#board"), { fen: inizio, orient: colore, onRender: (b) => { const tt = b.game.turn(); const tx = $("#turn"); if (tx) tx.innerHTML = `<i style="background:${tt === "w" ? "#fbfaf6" : "#1b1d1c"}"></i>Muove il ${tt === "w" ? "Bianco" : "Nero"}`; } });
  G.board = board;
  $("#indietro").onclick = () => { if (!G.finita && G.mosse.length > 1 && !confirm("Vuoi lasciare la partita? Non verrà salvata.")) return; menu(); };
  board.onMove = (f, to) => muoviUtente(G, f, to, t);
  if (liv) rete(liv).catch(() => {});   // scarica i pesi mentre si guarda la scacchiera
  getMotore().avvia().catch(() => {});
  pannelloPartita(G, t);
  if (board.game.turn() !== colore) muoveAvversario(G, t); else board.interactive = true;
  if (G.valuta) aggiornaBarra(G, t);
}

function pannelloPartita(G, t) {
  const p = $("#pannello"); if (!p) return;
  const g = G.board.game;
  const stato = G.finita ? G.esito : G.pensa ? "L'avversario sta pensando…" : g.turn() === G.colore ? "Tocca a te." : "";
  p.innerHTML = `<span class="kind">${esc(G.opp.nome)}</span>
    <p class="stato" id="stato" aria-live="polite">${esc(stato)}</p>
    <div class="moves" id="mv">${listaMosse(G)}</div>
    <div class="comment" id="com" aria-live="polite">${G.nota || "Muovi trascinando un pezzo o toccandolo e poi toccando la casa di arrivo."}</div>
    <div class="actions">
      ${G.finita ? `<button class="btn pri" id="riv">Rivedi la partita</button><button class="btn" id="nuova">Nuova partita</button>` : `
      <button class="btn" id="sugg" ${G.pensa ? "disabled" : ""}>Suggerimento</button>
      ${tendina("Altro", `<button type="button" id="annulla" ${G.pensa || G.mosse.length < 2 ? "disabled" : ""}>Annulla la mossa</button><button type="button" id="resa">Abbandona la partita</button>`, "dx")}`}
    </div>
    <div class="riga"><label><input type="checkbox" id="val" ${G.valuta ? "checked" : ""}> Mostra la valutazione di Stockfish</label></div>`;
  $("#val").onchange = (e) => { G.valuta = e.target.checked; store.set("gioca.mostraValutazione", G.valuta); $("#eb").hidden = !G.valuta; if (G.valuta) aggiornaBarra(G, t); };
  $("#eb").hidden = !G.valuta;
  if (G.finita) {
    $("#riv").onclick = () => apriRevisione(G.salvata);
    $("#nuova").onclick = () => menu();
  } else {
    $("#sugg").onclick = () => suggerimento(G, t);
    $("#annulla").onclick = () => annulla(G, t);
    $("#resa").onclick = () => { if (confirm("Vuoi abbandonare la partita?")) finePartita(G, G.colore === "w" ? "0-1" : "1-0", "Hai abbandonato.", t); };
  }
}

function listaMosse(G) {
  const g = new Chess(G.inizio); let h = ""; let n = parseInt(G.inizio.split(" ")[5] || "1", 10);
  if (G.inizio.split(" ")[1] === "b" && G.mosse.length) h += `<span class="n">${n}…</span>`;
  G.mosse.forEach((u, i) => {
    const turnoB = g.turn() === "w"; const m = giocaUci(g, u); if (!m) return;
    if (turnoB) h += `<span class="n">${n}.</span>`; else n++;
    h += `<button disabled>${esc(it(m.san))}</button>`;
  });
  return h || `<span class="nota">Nessuna mossa ancora.</span>`;
}

function muoviUtente(G, da, a, t) {
  if (!vivi(t) || G.finita || G.pensa) return;
  const g = G.board.game;
  const mv = g.moves({ square: da, verbose: true }).find((m) => m.to === a);
  if (!mv) return;
  eseguiMossa(G, da + a + (mv.promotion ? "q" : ""), t);
}

function eseguiMossa(G, uci, t) {
  const b = G.board;
  const m = b.play(uci); if (!m) return;
  G.mosse.push(uci); G.fens.push(b.game.fen()); G.nota = "";
  b.interactive = false; b.sel = null; b.render();
  const g = b.game;
  if (g.in_checkmate()) return finePartita(G, g.turn() === "w" ? "0-1" : "1-0", `Scacco matto! Vince il ${g.turn() === "w" ? "Nero" : "Bianco"}.`, t);
  if (g.in_stalemate()) return finePartita(G, "1/2-1/2", "Patta per stallo.", t);
  if (g.insufficient_material()) return finePartita(G, "1/2-1/2", "Patta per materiale insufficiente.", t);
  if (g.in_threefold_repetition()) return finePartita(G, "1/2-1/2", "Patta per triplice ripetizione.", t);
  if (g.in_draw()) return finePartita(G, "1/2-1/2", "Patta per la regola delle 50 mosse.", t);
  if (g.turn() !== G.colore) muoveAvversario(G, t);
  else { b.interactive = true; b.render(); pannelloPartita(G, t); if (G.valuta) aggiornaBarra(G, t); }
  pannelloPartita(G, t);
}

async function muoveAvversario(G, t) {
  G.pensa = true; pannelloPartita(G, t);
  const fen = G.board.game.fen(); const inizio = Date.now();
  let uci = null;
  try {
    if (G.liv) {
      const net = await rete(G.liv);
      const cron = G.fens.slice(0, -1).reverse().slice(0, 7);
      const pr = probabilita(net, new Chess(fen), G.inizio === START ? cron : null);
      uci = scegli(pr, G.fens.length);
    } else if (G.opp.debole) {
      uci = await getMotore().mossaDebole(fen, { ...G.opp.debole, legali: G.board.game.moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion || "")) });
    } else {
      const elo = G.opp.id === "sf-2200" ? 2200 : G.opp.id === "sf-2800" ? 2800 : null;
      uci = await getMotore().mossaAvversario(fen, { elo, movetime: elo ? 400 : 700 });
    }
  } catch (e) {
    console.error('Avversario:', e);
    if (!vivi(t)) return;
    // se Maia o il motore non partono, si gioca una mossa legale a caso per non bloccare la partita
    const l = G.board.game.moves({ verbose: true }); const m = l[Math.floor(Math.random() * l.length)];
    uci = m.from + m.to + (m.promotion || "");
    G.nota = "Il motore non si è avviato: l'avversario ha giocato una mossa a caso.";
  }
  const resto = 650 - (Date.now() - inizio); if (resto > 0) await new Promise((r) => setTimeout(r, resto));
  if (!vivi(t)) return;
  G.pensa = false;
  const b = G.board;
  const m = b.play(uci); if (!m) { G.nota = "Mossa non valida dell'avversario."; return; }
  G.mosse.push(uci); G.fens.push(b.game.fen());
  const g = b.game;
  if (g.in_checkmate()) return finePartita(G, g.turn() === "w" ? "0-1" : "1-0", `Scacco matto! Vince il ${g.turn() === "w" ? "Nero" : "Bianco"}.`, t);
  if (g.in_stalemate()) return finePartita(G, "1/2-1/2", "Patta per stallo.", t);
  if (g.insufficient_material()) return finePartita(G, "1/2-1/2", "Patta per materiale insufficiente.", t);
  if (g.in_threefold_repetition()) return finePartita(G, "1/2-1/2", "Patta per triplice ripetizione.", t);
  if (g.in_draw()) return finePartita(G, "1/2-1/2", "Patta per la regola delle 50 mosse.", t);
  b.interactive = true; b.render(); pannelloPartita(G, t);
  if (G.valuta) aggiornaBarra(G, t);
}

// Estrae una mossa dalla distribuzione Maia, scartando le mosse quasi impossibili per una persona.
function scegli(pr, plyCorrente) {
  const ok = pr.filter((x) => x.p >= 0.02); const l = ok.length ? ok : pr.slice(0, 1);
  const z = l.reduce((s, x) => s + x.p, 0); let r = Math.random() * z;
  for (const x of l) { r -= x.p; if (r <= 0) return x.uci; }
  return l[0].uci;
}

async function suggerimento(G, t) {
  const c = $("#com"); c.textContent = "Chiedo a Stockfish…";
  const fen = G.board.game.fen();
  const r = await getMotore().analizza(fen, { depth: 13 });
  if (!vivi(t) || G.finita) return;
  const best = r.linee[0]; const u = best.mosse[0];
  const car = caratteristiche(fen, u);
  G.board.arrows = [[u.slice(0, 2), u.slice(2, 4)]]; G.board.render();
  c.innerHTML = `Stockfish consiglia <b>${esc(it(car.san))}</b>${descriviMossa(car) ? `: ${esc(descriviMossa(car))}` : ""}. Valutazione: ${esc(parolaValutazione(best.cp, best.matto))}.`;
  setTimeout(() => { if (vivi(t)) { G.board.arrows = []; G.board.render(); } }, 6000);
}

function annulla(G, t) {
  if (G.pensa || G.mosse.length < 2) return;
  const n = G.board.game.turn() === G.colore ? 2 : 1;
  G.mosse.splice(-n); G.fens.splice(-n);
  G.board.setFen(G.fens[G.fens.length - 1]); G.board.arrows = []; G.board.interactive = true; G.board.render();
  G.nota = "Mossa annullata."; pannelloPartita(G, t);
  if (G.valuta) aggiornaBarra(G, t);
}

async function aggiornaBarra(G, t) {
  const eb = $("#eb"); if (!eb) return;
  const fen = G.board.game.fen();
  const g = new Chess(fen); if (g.game_over()) return;
  const r = await getMotore().analizza(fen, { depth: 10 });
  if (!vivi(t) || !$("#eb") || G.board.game.fen() !== fen) return;
  const l = r.linee[0]; const p = winProb(l.cp ?? 0, l.matto); const bianco = g.turn() === "w" ? p : 1 - p;
  const h = $("#eb i"); const orient = G.colore === "w";
  h.style.height = pc(orient ? bianco : 1 - bianco) + "%";
  eb.title = parolaValutazione(g.turn() === "w" ? l.cp : -l.cp, l.matto != null ? (g.turn() === "w" ? l.matto : -l.matto) : null).replace("per te", "per il Bianco").replace("per l'avversario", "per il Nero");
}

function finePartita(G, risultato, testo, t) {
  G.finita = true; G.pensa = false; G.esito = testo;
  G.board.interactive = false; G.board.arrows = []; G.board.render();
  const bianco = G.colore === "w" ? "Tu" : G.opp.nome, nero = G.colore === "w" ? G.opp.nome : "Tu";
  const p = { id: "p-" + Date.now(), bianco, nero, mosse: G.mosse.slice(), fenIniziale: G.inizio === START ? undefined : G.inizio, risultato, data: new Date().toISOString().slice(0, 10), origine: "Partita", mio: G.colore };
  G.salvata = p;
  store.set("gioca.partite", [p, ...partite()].slice(0, 40));
  pannelloPartita(G, t);
}

/* ---------- revisione ---------- */
async function apriRevisione(partita) {
  const t = ++token;
  const salvata = revisioni()[partita.id];
  const mio = partita.mio || indovinaColore(partita);
  layoutPartita(`${esc(partita.bianco)} – ${esc(partita.nero)}`);
  $("#indietro").onclick = () => { if (R.annulla) R.annulla.v = true; menu(); };
  const orient = mio === "b" ? "b" : "w";
  const R = { partita, mio, idx: -1, annulla: { v: false }, rev: null, vista: "dopo", prova: false, liv: livelloUtente() };
  const board = new Board($("#board"), { fen: partita.fenIniziale || START, orient, onRender: (b) => { const tx = $("#turn"); if (tx) tx.textContent = ""; } });
  R.board = board;
  board.onMove = (f, to) => provaMossa(R, f, to, t);
  getMotore().avvia().catch(() => {});
  if (salvata) { R.rev = espandi(salvata, partita); mostraRevisione(R, t); return; }
  $("#pannello").innerHTML = `<span class="kind">Revisione</span><h2>Sto analizzando la partita…</h2><div class="barra"><i id="prog"></i></div><p class="nota" id="progt">Stockfish valuta ogni posizione, nel tuo browser.</p>`;
  const rev = await rivedi(getMotore(), partita, {
    depth: 12, annulla: R.annulla,
    onProgress: (i, n) => { if (!vivi(t)) return; const p = $("#prog"); if (p) p.style.width = pc((i + 1) / (n + 1)) + "%"; const tt = $("#progt"); if (tt) tt.textContent = `Posizione ${i + 1} di ${n + 1}`; },
  }).catch((e) => { console.error(e); return null; });
  if (!vivi(t)) return;
  if (!rev) { $("#pannello").innerHTML = `<h2>Analisi non riuscita</h2><p>Non sono riuscito ad avviare Stockfish. Ricarica la pagina e riprova.</p>`; return; }
  rev.mio = mio;
  R.rev = rev;
  store.set("gioca.revisioni", { ...Object.fromEntries(Object.entries(revisioni()).slice(-19)), [partita.id]: comprimi(rev) });
  if (!partite().some((p) => p.id === partita.id)) store.set("gioca.partite", [{ ...partita, mio }, ...partite()].slice(0, 40));
  mostraRevisione(R, t);
}

function indovinaColore(p) {
  const u = [store.get("gioca.utente.lichess", ""), store.get("gioca.utente.chesscom", "")].map((x) => x.toLowerCase()).filter(Boolean);
  if (u.includes(String(p.bianco).toLowerCase())) return "w";
  if (u.includes(String(p.nero).toLowerCase())) return "b";
  return p.bianco === "Tu" ? "w" : p.nero === "Tu" ? "b" : null;
}

// Salvataggio compatto: le FEN si ricostruiscono rigiocando la partita
function comprimi(rev) {
  return {
    mio: rev.mio, fenIniziale: rev.fenIniziale, valori: rev.valori.map((v) => +v.toFixed(3)), bianco: rev.bianco, nero: rev.nero,
    plies: rev.plies.map((p) => ({ i: p.i, col: p.col, uci: p.uci, san: p.san, migliore: p.migliore, lineaMigliore: p.lineaMigliore.slice(0, 6), cpPrima: p.cpPrima, mattoPrima: p.mattoPrima, pPrima: +p.pPrima.toFixed(3), pDopo: +p.pDopo.toFixed(3), perdita: +p.perdita.toFixed(3), replica: p.replica, lineaDopo: p.lineaDopo.slice(0, 6), valBianco: +p.valBianco.toFixed(3), tb: p.tb, classe: p.classe, tema: p.tema, precisione: +p.precisione.toFixed(1) })),
  };
}
function espandi(c, partita) {
  const g = new Chess(c.fenIniziale); const out = { ...c, plies: [] };
  for (const p of c.plies) { const fenPrima = g.fen(); giocaUci(g, p.uci); out.plies.push({ ...p, fenPrima, fenDopo: g.fen() }); }
  return out;
}

function mostraRevisione(R, t) {
  const { rev } = R; const p = $("#pannello"); if (!p) return;
  const nome = (c) => (c === "w" ? R.partita.bianco : R.partita.nero);
  const cnt = (c) => rev[c === "w" ? "bianco" : "nero"];
  const ric = temiRicorrenti([rev], R.mio).filter((x) => x.tema !== "generico");
  p.innerHTML = `<span class="kind">Revisione</span>
    <div class="summary">
      <div><b>${cnt("w").precisione ?? "–"}<small>%</small></b><span>precisione ${esc(nome("w"))}</span></div>
      <div><b>${cnt("b").precisione ?? "–"}<small>%</small></b><span>precisione ${esc(nome("b"))}</span></div>
      <div><b>${[...rev.plies].filter((x) => ["errore", "grave"].includes(x.classe) && (!R.mio || x.col === R.mio)).length}</b><span>${R.mio ? "tuoi errori" : "errori"}</span></div>
    </div>
    <div class="moves" id="mv"></div>
    <div id="dett"></div>
    ${ric.length ? `<h2 style="margin-top:18px">Errori ricorrenti in questa partita</h2><div class="lista">${ric.map((x) => rigaTema(x, "in questa partita")).join("")}</div>` : ""}
    <div class="riga" style="margin-top:14px"><label class="nota">Confronta con un giocatore di circa
      <select id="liv">${LIVELLI.map((l) => `<option value="${l}"${l === R.liv ? " selected" : ""}>${l}</option>`).join("")}</select> punti</label>
      <button class="btn" id="pgn">Copia il PGN</button></div>`;
  $("#liv").onchange = (e) => { R.liv = +e.target.value; store.set("gioca.livello", R.liv); };
  $("#pgn").onclick = async () => { try { await navigator.clipboard.writeText(esportaPgn(R.partita, R.partita.risultato)); $("#pgn").textContent = "Copiato"; } catch { $("#pgn").textContent = "Non riesco a copiare"; } };
  // grafico
  $("#sotto").innerHTML = grafico(rev);
  $("#sotto svg").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect(); const n = rev.plies.length;
    vai(R, Math.max(-1, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * n) - 1)), t);
  });
  rev.plies.length && vai(R, primoErrore(R), t);
  if (!rev.plies.length) vai(R, -1, t);
  disegnaMosse(R, t);
}

function primoErrore(R) {
  const e = R.rev.plies.find((p) => ["errore", "grave"].includes(p.classe) && (!R.mio || p.col === R.mio));
  return e ? e.i : -1;
}

function grafico(rev) {
  const n = rev.valori.length, W = 600, H = 84;
  const x = (i) => (n > 1 ? (i / (n - 1)) * W : 0), y = (v) => (1 - v) * H;
  const pts = rev.valori.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `0,${H} ${pts} ${W},${H}`;
  const dots = rev.plies.filter((p) => ["errore", "grave"].includes(p.classe)).map((p) => `<circle cx="${x(p.i + 1).toFixed(1)}" cy="${y(p.valBianco).toFixed(1)}" r="4" fill="var(--bad)"/>`).join("");
  return `<svg class="grafico" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Andamento della valutazione: sopra il Bianco è meglio, sotto il Nero. Tocca per saltare a una mossa."><rect width="${W}" height="${H}" fill="#1b1d1c" opacity=".85"/><polygon points="${area}" fill="#fbfaf6" opacity=".92"/><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="var(--muted)" stroke-dasharray="4 4" stroke-width="1"/>${dots}<line id="cur" x1="0" x2="0" y1="0" y2="${H}" stroke="var(--sec,var(--accent))" stroke-width="3"/></svg>`;
}

function disegnaMosse(R, t) {
  const mv = $("#mv"); if (!mv) return; let h = "";
  const i0 = R.rev.plies[0];
  if (i0 && i0.col === "b") h += `<span class="n">1…</span>`;
  R.rev.plies.forEach((p, i) => {
    if (p.col === "w") h += `<span class="n">${Math.floor(i / 2 + 1)}.</span>`;
    const c = CLASSI[p.classe];
    h += `<button data-i="${i}" class="c-${p.classe}${R.idx === i ? " on" : ""}" title="${c.nome}">${esc(it(p.san))}${c.simbolo && ["imprecisione", "errore", "grave"].includes(p.classe) ? esc(c.simbolo) : ""}</button>`;
  });
  mv.innerHTML = h;
  mv.querySelectorAll("button").forEach((b) => b.onclick = () => vai(R, +b.dataset.i, t));
}

function vai(R, i, t) {
  R.idx = i; R.vista = "dopo"; R.prova = false;
  const b = R.board; const p = R.rev.plies[i];
  b.interactive = false; b.arrows = [];
  if (p) { b.setFen(p.fenDopo); b.last = [p.uci.slice(0, 2), p.uci.slice(2, 4)]; } else { b.setFen(R.rev.fenIniziale); b.last = null; }
  b.render();
  const n = R.rev.plies.length;
  const cur = document.getElementById("cur"); if (cur) { const x = ((i + 1) / Math.max(1, n)) * 600; cur.setAttribute("x1", x); cur.setAttribute("x2", x); }
  disegnaMosse(R, t); dettaglio(R, t);
}

function dettaglio(R, t) {
  const d = $("#dett"); if (!d) return; const p = R.rev.plies[R.idx];
  if (!p) { d.innerHTML = `<p class="nota">Scegli una mossa dall'elenco o dal grafico. Parto dal primo errore.</p>`; return; }
  const c = CLASSI[p.classe]; const num = `${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"}`;
  const miglioreSan = p.migliore ? sanDa(p.fenPrima, p.migliore) : null;
  const tbTesto = p.tb && p.tb.prima !== p.tb.dopo ? ` Con le tablebase: la posizione era ${paroleTb(p.tb.prima)}, ora è ${paroleTb(p.tb.dopo)}.` : p.tb ? " (Finale con tablebase: la valutazione è esatta.)" : "";
  const eq = p.migliore === p.uci;
  d.innerHTML = `<div class="callout" style="margin-top:14px">
      <span class="tag ${c.colore === "bad" ? "bad" : c.colore === "warn" ? "warn" : "ok"}">${c.nome}</span>
      <b>${num} ${esc(it(p.san))}</b>
      ${eq ? "<p>È la mossa che consiglia Stockfish.</p>" : miglioreSan ? `<p>Stockfish preferisce <b>${esc(it(miglioreSan))}</b>. Valutazione prima della mossa: ${esc(parolaValutazione(p.cpPrima, p.mattoPrima))}.${esc(tbTesto)}</p>` : ""}
    </div>
    <div class="actions">
      ${!eq && miglioreSan ? `<button class="btn pri" id="perche">Perché ${esc(it(miglioreSan))} è meglio?</button>` : `<button class="btn" id="perche">Perché è una buona mossa?</button>`}
      ${tendina("Altro", `${!eq && miglioreSan ? `<button type="button" id="mostra">Mostra la mossa migliore</button>` : ""}<button type="button" id="prova">Prova un'altra mossa</button>`, "dx")}
    </div>
    <div class="spiega" id="spiega" aria-live="polite"></div>`;
  $("#perche").onclick = () => chiediPerche(R, p, t);
  $("#mostra")?.addEventListener("click", () => { R.vista = "prima"; R.board.setFen(p.fenPrima); R.board.last = null; R.board.arrows = [[p.migliore.slice(0, 2), p.migliore.slice(2, 4)]]; R.board.render(); });
  $("#prova").onclick = () => { R.prova = true; R.board.setFen(p.fenPrima); R.board.last = null; R.board.arrows = []; R.board.interactive = true; R.board.render(); $("#spiega").innerHTML = `<p class="nota">La scacchiera mostra la posizione prima della mossa. Gioca la mossa che ti interessa: ti spiego come si confronta con quella di Stockfish.</p>`; };
}

const paroleTb = (c) => ({ win: "vinta", "cursed-win": "vinta ma patta per la regola delle 50 mosse", draw: "patta", "blessed-loss": "persa ma patta per la regola delle 50 mosse", loss: "persa" }[c] || c);
function sanDa(fen, uci) { const g = new Chess(fen); const m = giocaUci(g, uci); return m ? m.san : null; }

function maiaPer(R) { return (fen) => rete(R.liv).then((n) => probabilita(n, new Chess(fen), null)); }

async function chiediPerche(R, p, t) {
  const box = $("#spiega"); box.innerHTML = `<p class="nota">Sto confrontando le due mosse…</p>`;
  const a = p.migliore, b = p.uci;
  try {
    if (p.migliore === p.uci) {
      // mossa già ottima: si spiega che cosa fa e quali alternative sono peggiori
      const car = caratteristiche(p.fenPrima, p.uci);
      const r = await getMotore().analizza(p.fenPrima, { depth: 12, multipv: 2 });
      if (!vivi(t)) return;
      const alt = r.linee[1];
      const par = [`${esc(it(p.san))} ${esc(descriviMossa(car) || "mantiene la posizione sotto controllo")}.`, `Linea probabile: ${esc(lineaTesto(p.fenPrima, p.lineaMigliore, 6))}.`];
      box.innerHTML = par.map((x) => `<p>${x}</p>`).join("");
      if (alt) { const sp = await spiega(getMotore(), p.fenPrima, p.uci, alt.mosse[0], { maia: maiaPer(R), livelloMaia: R.liv }); if (!vivi(t)) return; mostraSpiegazione(box, sp, true); }
      return;
    }
    const sp = await spiega(getMotore(), p.fenPrima, a, b, { maia: maiaPer(R), livelloMaia: R.liv });
    if (!vivi(t)) return;
    mostraSpiegazione(box, sp);
  } catch (e) { console.error(e); if (vivi(t)) box.innerHTML = `<p class="errore-msg">Non sono riuscito a completare il confronto. Riprova.</p>`; }
}

function mostraSpiegazione(box, sp, aggiungi = false) {
  const html = sp.paragrafi.map((x) => `<p>${esc(x)}</p>`).join("");
  const l = sp.lezione;
  const link = l ? `<p class="callout">${l.href ? `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}${l.puzzle ? ` · <a class="lnk" href="${l.puzzle}">Esercizi su questo tema</a>` : ""}</p>` : "";
  box.innerHTML = (aggiungi ? box.innerHTML : "") + html + link;
}

async function provaMossa(R, da, a, t) {
  if (!vivi(t) || !R.prova) return;
  const p = R.rev.plies[R.idx]; if (!p) return;
  const g = R.board.game; const mv = g.moves({ square: da, verbose: true }).find((m) => m.to === a); if (!mv) return;
  const uci = da + a + (mv.promotion ? "q" : "");
  R.board.interactive = false;
  const box = $("#spiega"); box.innerHTML = `<p class="nota">Confronto la tua mossa con quella di Stockfish…</p>`;
  R.board.play(uci); R.board.arrows = [];
  const ref = p.migliore || p.uci;
  if (uci === ref) { box.innerHTML = `<p>È proprio la mossa che consiglia Stockfish.</p>`; R.board.interactive = false; return; }
  try {
    const sp = await spiega(getMotore(), p.fenPrima, ref, uci, { maia: maiaPer(R), livelloMaia: R.liv });
    if (!vivi(t)) return;
    mostraSpiegazione(box, sp);
    box.insertAdjacentHTML("beforeend", `<div class="actions"><button class="btn" id="ancora">Prova un'altra mossa</button></div>`);
    $("#ancora").onclick = () => { R.board.setFen(p.fenPrima); R.board.last = null; R.board.interactive = true; R.board.render(); box.innerHTML = ""; };
  } catch (e) { console.error(e); box.innerHTML = `<p class="errore-msg">Non sono riuscito a completare il confronto.</p>`; }
}
