/* Partite online con un amico, con un link. Nessun account: ogni browser ha un codice segreto per ogni partita
   (salvato in «gioca.online», solo su questo dispositivo: non va nel salvataggio automatico).
   Uscire dalla schermata con il menu o Indietro chiede conferma e poi abbandona (o annulla se nessuno ha mosso).
   Ricaricare o chiudere la pagina NON abbandona: riaprendo il link (o «Riprendi» in Gioca) si torna al proprio posto.
   Le mosse passano dal server (server/sinc-worker.js, rotta /partita) con un controllo periodico:
   piano gratuito, nessun servizio in più. L'orologio lo tiene il server.
   Prima della partita: chi la crea vede il codice da mandare (pre-lobby), poi la scacchiera con l'avversario «in attesa»;
   quando entrambi ci sono, una finestra chiede a tutti e due «Gioca» e solo allora si può muovere.
   «Pronto» viaggia senza cambiare il server: è un segno invisibile (U+2060) in fondo al nome del giocatore. */
import { Chess } from "chess.js";
import { Board } from "../../core/board.js";
import { store } from "../../core/store.js";
import { PUNTINI, tastoDoc, apriDocumento, chiudiDocumento } from "./documento.js";
import { it } from "../../core/notation.js";
import { menu as tendina, scelta } from "../../core/menu.js";
import { server } from "../../core/sinc.js";
import { giocaUci } from "./motivi.js";
import { mostraFine } from "./fine.js";
import { custodisci, libera } from "../../core/uscita.js";
import { Sound } from "../../core/sound.js";
import { vociPgn, legaPgn } from "./importa.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NOME_COL = { w: "Bianco", b: "Nero" };
const ESITO_FINE = { matto: "matto", stallo: "stallo", materiale: "materiale", ripetizione: "ripetizione", cinquanta: "cinquanta" };
// «pronto a giocare» = segno invisibile in fondo al nome (il server lo conserva così com'è)
const PRONTO = "\u2060";
const senzaSegno = (n) => (typeof n === "string" ? n.replaceAll(PRONTO, "") : n) || null;
const conSegno = (n) => (typeof n === "string" && n.endsWith(PRONTO));
function leggiStato(j) {
  if (!j?.nomi) return j;
  return { ...j, pronti: { w: conSegno(j.nomi.w), b: conSegno(j.nomi.b) }, nomi: { w: senzaSegno(j.nomi.w), b: senzaSegno(j.nomi.b) } };
}
// codice da dettare o scrivere: «F4AB ENMJ»; si accetta in qualsiasi forma (minuscole, spazi, trattini)
const codiceLeggibile = (id) => id.toUpperCase().replace(/^(.{4})/, "$1 ");
const codiceDaTesto = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");

/* ---------- accesso al server ---------- */
async function chiama(corpo) {
  const r = await fetch(`${server()}/partita`, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(corpo), cache: "no-store" });
  let j = null; try { j = await r.json(); } catch { /* risposta non valida */ }
  j = leggiStato(j);
  if (!r.ok) { const e = new Error(j?.errore === "non trovato" ? "Il server delle partite online non è ancora aggiornato." : j?.errore || "Il server non risponde."); e.stato = r.status; e.assente = !!j?.assente; throw e; }
  return j;
}
/* Uscita dalla schermata: abbandono (o annullamento) mandato anche se la pagina si sta chiudendo */
function lascia(id, tok) {
  if (!id || !tok) return;
  ricorda(id, { fine: true });
  try { fetch(`${server()}/partita`, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify({ az: "abbandona", id, tok }), keepalive: true, cache: "no-store" }).catch(() => {}); } catch { /* niente rete */ }
}
/* Partite rimaste aperte (pagina chiusa o ricaricata): in Gioca compare «Riprendi». Si chiudono da sole solo
   le partite in cui l'amico non è mai entrato, dopo un'ora; le altre finiscono con l'orologio o con «Abbandona». */
const UN_ORA = 3_600_000;
async function partiteSospese() {
  const out = [];
  for (const [id, d] of Object.entries(archivio())) {
    if (d.fine || !d.tok) continue;
    let st;
    try { st = await chiama({ az: "stato", id, tok: d.tok }); } catch (e) { if (e.assente) ricorda(id, { fine: true }); continue; }
    if (st.ris || !st.tu) { ricorda(id, { fine: true }); continue; }
    if (!st.completa) { if (Date.now() - (d.t || 0) > UN_ORA) lascia(id, d.tok); continue; }
    out.push({ id, vs: st.nomi[st.tu === "w" ? "b" : "w"] || d.vs || "il tuo amico", mosse: st.mosse.length });
  }
  return out;
}
const nuovoToken = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");
const linkPartita = (id) => `${location.origin}${location.pathname}#gioca/online/${id}`;

/* ---------- le mie partite online (codici segreti) ---------- */
const archivio = () => store.get("gioca.online", {});
function ricorda(id, dati) {
  const a = { ...archivio(), [id]: { ...archivio()[id], ...dati, t: Date.now() } };
  const ids = Object.keys(a).sort((x, y) => a[y].t - a[x].t).slice(0, 10);
  store.set("gioca.online", Object.fromEntries(ids.map((k) => [k, a[k]])));
}
const nomeSalvato = () => store.get("gioca.nomeOnline", "");

/* ---------- stato dello schermo ---------- */
let el = null, vivo = false, gen = 0, G = null;
const $ = (s) => el?.querySelector(s);

export function chiudiOnline() {
  vivo = false; gen++; chiudiAttesa(); chiudiDocumento();
  if (G) {
    clearTimeout(G.poll); clearInterval(G.orologio); document.removeEventListener("visibilitychange", G.vis); removeEventListener("online", G.vis);
    libera(G.custode);
    if (!G.finita && !G.lasciata) lascia(G.id, G.tok);
  }
  G = null; el = null;
}

/* ===================== pannello nel menu di Gioca ===================== */
export function htmlSfida(TEMPI, aperto = false) {
  const tempo = store.get("gioca.tempoAmico", "10+0");
  const tm = TEMPI.some((x) => x.v === tempo) ? tempo : "10+0";
  return `<details class="panel" id="amico"${aperto ? " open" : ""}>
    <summary>Gioca online con un amico</summary>
    <div class="etich">Il tuo nome</div>
    <input type="text" id="a-nome" maxlength="20" placeholder="come ti vedrà il tuo amico" autocomplete="off" value="${esc(nomeSalvato())}">
    <div class="etich">Il tuo colore</div>
    <div class="riga" id="a-col">${[["r", "A caso"], ["w", "Bianco"], ["b", "Nero"]].map(([v, n]) => `<button class="chip${v === "r" ? " on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
    <div class="etich">Tempo</div>
    ${scelta("a-tempo", TEMPI.map((x) => ({ v: x.v, nome: x.nome, d: x.d, gruppo: x.gruppo })), tm)}
    <p class="errore-msg" id="a-err" role="alert"></p>
    <div class="etich"><label for="a-cod">Hai ricevuto un codice?</label></div>
    <div class="riga a-codice"><input type="text" id="a-cod" maxlength="12" placeholder="es. F4AB ENMJ" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><button class="btn" id="a-entra">Entra</button></div>
    <p class="errore-msg" id="a-cerr" role="alert"></p>
    <div class="actions"><button class="btn pri" id="a-crea">Crea la partita</button></div>
    <div id="a-sospese"></div>
  </details>`;
}

export function attivaSfida(root, TEMPI) {
  const q = (s) => root.querySelector(s);
  let colore = "r";
  q("#a-col")?.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    colore = b.dataset.v; q("#a-col").querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b));
  });
  partiteSospese().then((L) => {
    const box = q("#a-sospese"); if (!box || !box.isConnected || !L.length) return;
    box.innerHTML = `<div class="etich">Partite in corso</div>` + L.map((p) => `<div class="riga a-sosp"><span>Con ${esc(p.vs)} · ${p.mosse < 2 ? "appena cominciata" : p.mosse < 3 ? "una mossa" : `${Math.ceil(p.mosse / 2)} mosse`}</span><a class="btn" href="#gioca/online/${p.id}">Riprendi</a></div>`).join("");
  }).catch(() => {});
  const entraCodice = () => {
    const c = codiceDaTesto(q("#a-cod").value);
    if (!/^[a-z0-9]{8}$/.test(c)) { q("#a-cerr").textContent = "Il codice ha 8 tra lettere e numeri, come F4AB ENMJ."; return; }
    q("#a-cerr").textContent = ""; location.hash = `#gioca/online/${c}`;
  };
  q("#a-entra")?.addEventListener("click", entraCodice);
  q("#a-cod")?.addEventListener("keydown", (e) => { if (e.key === "Enter") entraCodice(); });
  q("#a-crea")?.addEventListener("click", async () => {
    const btn = q("#a-crea"), err = q("#a-err"); err.textContent = "";
    const nome = q("#a-nome").value.trim().slice(0, 20);
    const tv = q("#a-tempo").dataset.v, tm = TEMPI.find((x) => x.v === tv) || TEMPI[0];
    store.set("gioca.nomeOnline", nome); store.set("gioca.tempoAmico", tm.v);
    btn.disabled = true; btn.textContent = "Creo la partita…";
    try {
      const tok = nuovoToken();
      const st = await chiama({ az: "crea", tok, nome, minuti: tm.min, inc: tm.inc, colore });
      ricorda(st.id, { tok, nome, tm: tm.nome, creata: true });
      location.hash = `#gioca/online/${st.id}`;
    } catch (e) {
      btn.disabled = false; btn.textContent = "Crea la partita";
      err.textContent = e.stato ? e.message : "Non riesco a collegarmi al server: controlla la connessione e riprova.";
    }
  });
}

/* ===================== schermata della partita ===================== */
/* dep: { layout(titolo, orologi), apriRevisione(partita), partite() , salvaPartita(p), indietro() } */
export async function apriOnline(root, id, dep) {
  chiudiOnline();
  el = root; vivo = true; const mio = ++gen;
  const attivo = () => vivo && mio === gen;
  const mia = archivio()[id];
  el.innerHTML = `<div class="gioca"><div class="lhead"><button class="back" id="indietro">← Indietro</button><h1>Partita con un amico</h1></div><div class="panel"><p class="nota">Mi collego alla partita…</p></div></div>`;
  $("#indietro").onclick = dep.indietro;
  let st;
  try {
    st = mia ? await chiama({ az: "entra", id, tok: mia.tok, ...(mia.pronto ? {} : { nome: mia.nome ?? nomeSalvato() }) }) : await chiama({ az: "stato", id });
  } catch (e) {
    if (!attivo()) return;
    return schermataMessaggio(e.assente ? "Partita non trovata" : "Non riesco a collegarmi", e.assente ? "Questa partita non esiste più, oppure il codice o il link è sbagliato. Le partite online si cancellano dopo due settimane." : "Controlla la connessione e riprova.", dep, e.assente ? null : () => apriOnline(root, id, dep));
  }
  if (!attivo()) return;
  if (st.tu) return gioca(id, st, dep, mio);
  if (st.completa) return schermataMessaggio("La partita è al completo", "Questa partita ha già due giocatori. Chiedi al tuo amico un nuovo link, oppure creane una tu da Gioca.", dep);
  if (st.ris) return schermataMessaggio("Partita chiusa", "Questa partita è stata annullata.", dep);
  schermataEntra(id, st, dep, mio);
}

function schermataMessaggio(titolo, testo, dep, riprova = null) {
  el.innerHTML = `<div class="gioca"><div class="lhead"><button class="back" id="indietro">← Indietro</button><h1>${esc(titolo)}</h1></div><div class="panel"><p>${esc(testo)}</p><div class="actions">${riprova ? `<button class="btn pri" id="ripr">Riprova</button>` : ""}<button class="btn" id="torna">Vai a Gioca</button></div></div></div>`;
  $("#indietro").onclick = dep.indietro; $("#torna").onclick = dep.indietro;
  if (riprova) $("#ripr").onclick = riprova;
}

// Chi apre il link vede chi lo sfida e con che tempo, e sceglie il nome prima di entrare.
function schermataEntra(id, st, dep, mio) {
  const creatore = st.tu ?? (st.nomi.w ? "w" : "b"), io = creatore === "w" ? "b" : "w";
  const sfidante = st.nomi[creatore] || NOME_COL[creatore];
  const tempo = st.minuti ? `${st.minuti} minuti${st.inc ? ` + ${st.inc} secondi a mossa` : " a testa"}` : "senza orologio";
  el.innerHTML = `<div class="gioca"><div class="lhead"><button class="back" id="indietro">← Indietro</button><h1>Una partita ti aspetta</h1></div>
    <div class="panel" style="max-width:520px">
      <p><b>${esc(sfidante)}</b> ti sfida a scacchi.</p>
      <p class="nota">Giocherai con il <b>${NOME_COL[io]}</b> · ${esc(tempo)}${st.fen ? " · da una posizione scelta" : ""}.</p>
      <div class="etich">Il tuo nome</div>
      <input type="text" id="e-nome" maxlength="20" placeholder="come ti vedrà il tuo amico" autocomplete="off" value="${esc(nomeSalvato())}">
      <p class="errore-msg" id="e-err" role="alert"></p>
      <div class="actions"><button class="btn pri" id="e-via">Entra nella partita</button></div>
    </div></div>`;
  $("#indietro").onclick = dep.indietro;
  $("#e-via").onclick = async () => {
    const nome = $("#e-nome").value.trim().slice(0, 20); store.set("gioca.nomeOnline", nome);
    const b = $("#e-via"); b.disabled = true;
    try {
      const tok = nuovoToken();
      const s = await chiama({ az: "entra", id, tok, nome });
      if (vivo && mio === gen) {
        if (!s.tu) return schermataMessaggio("La partita è al completo", "Nel frattempo si è unito qualcun altro.", dep);
        ricorda(id, { tok, nome, tm: s.minuti ? `${s.minuti} min${s.inc ? ` + ${s.inc} s` : ""}` : "Senza tempo", vs: s.nomi[creatore] });
        gioca(id, s, dep, mio);
      }
    } catch (e) { b.disabled = false; $("#e-err").textContent = e.stato ? e.message : "Non riesco a collegarmi: controlla la connessione e riprova."; }
  };
}

/* ---------- la partita ---------- */
const parole = (st) => st.minuti ? `${st.minuti} min${st.inc ? ` + ${st.inc} s` : ""}` : "Senza tempo";
const avversario = (S) => S.st.nomi[S.tu === "w" ? "b" : "w"] || "Il tuo amico";

function gioca(id, st, dep, mio) {
  const mia = archivio()[id] || {};
  const tok = mia.tok;
  const tu = st.tu;
  dep.layout(`Con ${esc(st.nomi[tu === "w" ? "b" : "w"] || "un amico")}`, true, "gonline gtel");
  const S = { id, tok, tu, st, dep, mio, mosse: [], offset: 0, errori: 0, inVolo: false, salvata: false, offerta: false, avviso: "", ultimaForzatura: 0, tempiLoc: [], mioDa: null,
    nome: mia.nome ?? nomeSalvato(), creata: !!mia.creata, invito: !!mia.creata && !mia.inviato && !st.completa && !st.ris };
  G = S;
  // pre-lobby (solo per chi ha creato la partita): il codice da mandare, poi «Ho inviato il codice» apre la scacchiera
  el.querySelector(".gioca").insertAdjacentHTML("beforeend", htmlInvito(S));
  attivaInvito(S);
  const iniz = st.fen || "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  S.inizio = iniz;
  S.board = new Board($("#board"), { fen: iniz, orient: tu, onRender: (b) => { const tx = $("#turn"); if (!tx) return; const t = b.game.turn(); tx.innerHTML = `<i class="pal pal-${t === "w" ? "w" : "b"}"></i>Muove il ${NOME_COL[t]}`; } });
  S.board.onMove = (da, a, mv) => muoviIo(S, da, a, mv);
  S.board.premoveColor = store.get("gioca.premove", true) ? tu : null;
  $("#indietro").onclick = dep.indietro;
  S.vis = () => { if (!S.finita && document.visibilityState !== "hidden") sonda(S, 0); };
  document.addEventListener("visibilitychange", S.vis); addEventListener("online", S.vis);
  S.orologio = setInterval(() => disegnaOrologi(S), 200);
  // uscire dalla schermata chiude la partita: con mosse già giocate si chiede prima conferma
  const giocata = () => !S.finita && S.st.completa && S.mosse.length >= 2;
  S.custode = () => !giocata() || confirm(`Se esci dalla partita, abbandoni e vince ${avversario(S)}. Vuoi uscire?`);
  custodisci(S.custode);
  applica(S, st, true);
  sonda(S, st.completa && !st.ris ? 1500 : 2000);
}

// Prossimo controllo: spesso se aspetto la mossa dell'altro, più piano se tocca a me, molto piano a scheda nascosta.
function intervallo(S) {
  const st = S.st;
  if (st.ris) return 0;
  if (document.visibilityState === "hidden") return 6000;
  if (!st.completa) return 2000;
  if (!via(S)) return 1500;
  return st.turno === S.tu && !st.patta ? 4000 : 1500;
}
function sonda(S, attesa) {
  if (G !== S) return;
  clearTimeout(S.poll);
  S.poll = setTimeout(async () => {
    if (G !== S) return;
    let r = null;
    try { r = await chiama({ az: "stato", id: S.id, tok: S.tok, rev: S.st.rev }); S.errori = 0; }
    catch (e) {
      if (e.assente) { S.avviso = "La partita non esiste più."; r = { ...S.st, rev: S.st.rev + 1, ris: "*", motivo: "annullata" }; }
      else { S.errori++; if (S.errori >= 2 && !S.inVolo) { S.avviso = "Connessione assente: provo a ricollegarmi…"; pannello(S); } }
    }
    if (G !== S) return;
    if (S.inVolo) return;                 // una mossa è in viaggio: ci pensa lei a riprendere i controlli
    if (r) applica(S, r);
    if (!S.finita) { const t = intervallo(S); if (t) sonda(S, S.errori ? 3000 : t); }
  }, attesa);
}

/* Riceve lo stato del server (completo o «uguale») e aggiorna scacchiera, orologi e pannello. */
function ricostruisci(S, mosse) {
  const b = S.board; b.setFen(S.inizio); let ult = null;
  for (const u of mosse) { ult = giocaUci(b.game, u); if (!ult) break; }
  b.last = ult ? [ult.from, ult.to] : null; b.render(); S.mosse = mosse.slice();
}
function applica(S, r, primo = false) {
  if (r.rev < S.st.rev) return;       // risposta arrivata in ritardo: ne esiste già una più recente
  if (r.uguale) { S.st = { ...S.st, presenti: r.presenti, turno: r.turno, ora: r.ora }; S.offset = r.ora - Date.now(); if (S.avviso) S.avviso = ""; aggiornaAttesa(S); return pannello(S); }
  const prima = S.st;
  S.st = r; S.offset = r.ora - Date.now(); S.avviso = "";
  const b = S.board, mosse = r.mosse;
  // mosse nuove: si giocano una per volta (con suono e animazione); se la storia non coincide si ricostruisce la posizione
  const coincide = S.mosse.every((u, i) => mosse[i] === u);
  if (primo || !coincide) {
    ricostruisci(S, mosse);
  } else if (mosse.length > S.mosse.length) {
    for (const u of mosse.slice(S.mosse.length)) { b.play(u); S.mosse.push(u); }
  }
  if (prima.patta && !r.patta && !r.ris && S.offerta) S.avviso = `${avversario(S)} ha rifiutato la patta.`;
  if (!r.patta) S.offerta = false;
  b.arrows = [];
  // l'avversario è appena entrato: si lascia la pre-lobby e si chiede «Gioca» a tutti e due
  if (r.completa && !prima.completa && !primo) { Sound.esito("giusto"); try { navigator.vibrate?.(80); } catch { /* niente */ } }
  if (r.completa && S.invito) chiudiInvito(S);
  if (r.completa && !prima.completa) { const h = el?.querySelector(".lhead h1"); if (h) h.textContent = `Con ${avversario(S)}`; }
  aggiornaAttesa(S);
  b.interactive = r.completa && !r.ris && r.turno === S.tu && !S.inVolo && via(S);
  // riserva per «Il tuo tempo» se il server non manda i tempi (Worker non aggiornato): da quando vedo il mio turno
  if (b.interactive && S.mioDa == null) S.mioDa = Date.now();
  b.sel = null;
  const anticipata = b.interactive ? b.takePre() : null;
  if (r.ris || !r.completa || !via(S)) b.pre = null;
  b.render();
  if (anticipata) setTimeout(() => { if (G === S && !S.finita && !S.inVolo && b.interactive) muoviIo(S, anticipata.slice(0, 2), anticipata.slice(2, 4)); }, 120);
  if (r.ris && !S.finita) fine(S, primo);
  pannello(S);
  disegnaOrologi(S);
  if (S.finita) clearTimeout(S.poll);
}

/* ---------- orologi ---------- */
const fmt = (ms) => {
  const s = Math.max(0, ms) / 1000;
  if (s < 20) return `${Math.floor(s)}.${Math.floor((s % 1) * 10)}`;
  const m = Math.floor(s / 60); return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
const restante = (S, c) => {
  const st = S.st; let ms = st.ms[c];
  if (st.orologio && st.turno === c && !st.ris) ms -= Date.now() + S.offset - st.ts;
  return ms;
};
function disegnaOrologi(S) {
  if (G !== S) return;
  const mio = S.tu, altro = mio === "w" ? "b" : "w", st = S.st;
  for (const [sel, c] of [["#ck-me", mio], ["#ck-opp", altro]]) {
    const e = $(sel); if (!e) continue;
    const ms = restante(S, c);
    e.dataset.col = c; e.querySelector(".cv").textContent = st.minuti ? fmt(ms) : ""; e.classList.toggle("senza", !st.minuti);
    e.classList.toggle("on", !st.ris && st.completa && st.turno === c);
    e.classList.toggle("low", !!st.minuti && ms < 20000);
  }
  const n = $("#ck-opp .cn");
  if (n) n.innerHTML = `<span class="pres ${st.presenti[altro] ? "si" : "no"}" title="${st.presenti[altro] ? "connesso" : "non connesso"}"></span>${esc(S.st.nomi[altro] || "In attesa dell'amico…")}`;
  const m = $("#ck-me .cn"); if (m) m.textContent = S.st.nomi[mio] ? `Tu · ${S.st.nomi[mio]}` : "Tu";
  // bandierina: si chiede subito al server, che ha l'ultima parola
  if (st.minuti && st.orologio && !st.ris && restante(S, st.turno) <= 0 && Date.now() - S.ultimaForzatura > 1500) { S.ultimaForzatura = Date.now(); sonda(S, 0); }
}

/* ---------- mosse ---------- */
async function muoviIo(S, da, a, scelta) {
  if (G !== S || S.finita || S.inVolo) return;
  const st = S.st, b = S.board;
  if (!st.completa || st.turno !== S.tu || st.ris) return;
  const mv = b.game.moves({ square: da, verbose: true }).find((m) => m.to === a && (!scelta?.promotion || m.promotion === scelta.promotion)); if (!mv) return;
  const uci = da + a + (mv.promotion || "");
  const n = S.mosse.length;
  b.play(uci); S.mosse.push(uci); b.interactive = false; b.sel = null; b.render();
  if (S.mioDa != null) S.tempiLoc[n] = (Date.now() - S.mioDa) / 1000;
  S.mioDa = null;
  // fine partita sulla scacchiera: la dichiara chi ha mosso, insieme alla mossa
  const g = b.game; let motivo = null;
  if (g.in_checkmate()) motivo = "matto"; else if (g.in_stalemate()) motivo = "stallo"; else if (g.insufficient_material()) motivo = "materiale";
  else if (g.in_threefold_repetition()) motivo = "ripetizione"; else if (g.in_draw()) motivo = "cinquanta";
  S.inVolo = true;
  try {
    const r = await chiama({ az: "muovi", id: S.id, tok: S.tok, n, uci, fine: motivo ? { motivo: ESITO_FINE[motivo] } : undefined });
    S.inVolo = false; if (G !== S) return;
    S.errori = 0;
    applica(S, r);
  } catch (e) {
    S.inVolo = false; if (G !== S) return;
    // mossa non arrivata: si toglie e si riprova a sincronizzare
    S.avviso = "La mossa non è arrivata: riprova.";
    ricostruisci(S, S.mosse.slice(0, n)); b.interactive = true; b.render();
    delete S.tempiLoc[n]; S.mioDa = Date.now();
    pannello(S);
  }
  if (!S.finita) sonda(S, intervallo(S));
}

async function azione(S, corpo, ok) {
  if (G !== S || S.inVolo) return;
  S.inVolo = true;
  try {
    const r = await chiama({ id: S.id, tok: S.tok, ...corpo });
    S.inVolo = false; if (G !== S) return;
    if (ok) ok();
    applica(S, r);
  } catch (e) { S.inVolo = false; if (G !== S) return; S.avviso = e.stato ? e.message : "Connessione assente: riprova tra poco."; pannello(S); }
  if (!S.finita) sonda(S, intervallo(S));
}

/* ---------- fine partita ---------- */
function testoEsito(S) {
  const { ris, motivo } = S.st, tu = S.tu, altro = avversario(S);
  const vinto = ris === (tu === "w" ? "1-0" : "0-1");
  switch (motivo) {
    case "annullata": return "Partita annullata prima di cominciare.";
    case "matto": return vinto ? "Scacco matto: hai vinto!" : `Scacco matto: ha vinto ${altro}.`;
    case "tempo": return vinto ? `${altro} ha finito il tempo: hai vinto!` : "Hai finito il tempo.";
    case "abbandono": return vinto ? `${altro} ha abbandonato: hai vinto!` : "Hai abbandonato.";
    case "accordo": return "Patta per accordo.";
    case "stallo": return "Patta per stallo.";
    case "materiale": return "Patta per materiale insufficiente.";
    case "ripetizione": return "Patta per triplice ripetizione.";
    case "cinquanta": return "Patta per la regola delle 50 mosse.";
    default: return vinto ? "Hai vinto!" : ris === "1/2-1/2" ? "Patta." : "Hai perso.";
  }
}
function fine(S, primo = false) {
  S.finita = true; clearInterval(S.orologio);
  S.esito = testoEsito(S);
  S.board.interactive = false; S.board.premoveColor = null; S.board.pre = null; S.board.arrows = []; S.board.render();
  { const tx = $("#turn"); if (tx) tx.textContent = ""; }
  ricorda(S.id, { fine: true });
  chiudiAttesa();
  if (S.st.motivo === "annullata" && !primo && !S.annullo) return finestraAnnullata(S);
  if (S.st.motivo === "annullata" || S.mosse.length < 2) return;
  const altro = avversario(S), cont = S.tu === "w" ? ["Tu", altro] : [altro, "Tu"];
  const p = { id: `o-${S.id}`, bianco: cont[0], nero: cont[1], mosse: S.mosse.slice(), fenIniziale: S.st.fen || undefined, risultato: S.st.ris, data: new Date().toISOString().slice(0, 10), origine: "Online", mio: S.tu, ...tempiPartita(S) };
  S.salvata = p;
  if (!S.dep.partite().some((x) => x.id === p.id)) S.dep.salvaPartita(p);
  // la finestra compare solo se la partita finisce mentre la guardi, non riaprendo il link di una partita già chiusa
  if (!primo) mostraFine({ risultato: S.st.ris, mio: S.tu, motivo: S.st.motivo, bianco: cont[0], nero: cont[1],
    azioni: [
      { t: "Analizza la partita", pri: true, fn: () => { const d = S.dep; chiudiOnline(); d.apriRevisione(p); } },
      { t: "Torna a Gioca", fn: () => S.dep.indietro() },
    ] });
}

/* Secondi per mossa da salvare con la partita (per «Il tuo tempo» nella revisione).
   Prima scelta: i tempi del server, che sono quelli scalati dall'orologio. Se il server è vecchio e non li manda,
   quelli misurati qui per le mie mosse (le altre restano vuote: la revisione guarda solo le mie). */
function tempiPartita(S) {
  const st = S.st, n = S.mosse.length;
  const dalServer = Array.isArray(st.tempi) && st.tempi.length === n;
  const tempi = Array.from({ length: n }, (_, i) => {
    // la prima mossa per il server conta anche l'attesa prima di «Gioca»: per quella vale il tempo misurato qui
    const t = dalServer && !(i === 0 && Number.isFinite(S.tempiLoc[0])) ? st.tempi[i] : S.tempiLoc[i];
    return Number.isFinite(t) ? Math.round(t) : null;
  });
  if (!tempi.some((t) => t != null)) return {};
  return { tempi, cadenza: st.minuti ? `${st.minuti}+${st.inc || 0}` : "inf", perTempo: st.motivo === "tempo" };
}

/* ---------- pannello ---------- */
function elencoMosse(S) {
  const g = new Chess(S.inizio); let h = ""; let n = parseInt(S.inizio.split(" ")[5] || "1", 10);
  if (S.inizio.split(" ")[1] === "b" && S.mosse.length) h += `<span class="n">${n}…</span>`;
  for (const u of S.mosse) {
    const turnoB = g.turn() === "w"; const m = giocaUci(g, u); if (!m) break;
    if (turnoB) h += `<span class="n">${n}.</span>`; else n++;
    h += `<button disabled>${esc(it(m.san))}</button>`;
  }
  return h || `<span class="nota">Nessuna mossa ancora.</span>`;
}

/* la partita online com'è adesso, per copiarne il PGN prima della fine */
function partitaOnline(S) {
  const altro = avversario(S), cont = S.tu === "w" ? ["Tu", altro] : [altro, "Tu"];
  return { bianco: cont[0], nero: cont[1], mosse: S.mosse.slice(), fenIniziale: S.st.fen || undefined, risultato: S.st.ris || "*", data: new Date().toISOString().slice(0, 10), origine: "Online", evento: "Partita online su Chess.o" };
}

function pannello(S) {
  const p = $("#pannello"); if (!p || G !== S) return;
  const st = S.st, altro = avversario(S), mioTurno = st.turno === S.tu;
  let stato, corpo = "", azioni = "";
  if (S.finita) {
    stato = S.esito;
    azioni = `${S.salvata ? `<button class="btn pri" id="riv">Analizza la partita</button>` : ""}<button class="btn${S.salvata ? "" : " pri"}" id="torna">Torna a Gioca</button>${tastoDoc()}${S.mosse.length ? tendina(PUNTINI, vociPgn(), "dx ico", "Altro") : ""}`;
  } else if (!st.completa) {
    stato = "In attesa del tuo amico…";
    corpo = `<p class="nota">Codice <b class="gl-mini">${esc(codiceLeggibile(S.id))}</b> · <button type="button" class="gl-link" id="rimanda">${navigator.share ? "Rimandalo" : "Copia il link"}</button></p>`;
    azioni = `<button class="btn" id="annulla">Annulla</button>`;
  } else if (!via(S)) {
    stato = "Pronti a giocare?";
    azioni = `<button class="btn" id="annulla">Annulla</button>`;
  } else {
    stato = mioTurno ? "Tocca a te" : `Tocca a ${altro}`;
    if (st.patta && st.patta !== S.tu && !S.offertaVista) { S.offertaVista = true; setTimeout(() => $("#p-si")?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 50); }
    if (!st.patta) S.offertaVista = false;
    if (st.patta && st.patta !== S.tu) corpo += `<div class="offerta"><b>${esc(altro)} propone la patta.</b><div class="riga"><button class="btn pri" id="p-si">Accetta</button><button class="btn" id="p-no">Rifiuta</button></div></div>`;
    else if (st.patta === S.tu) corpo += `<div class="offerta"><span>Hai proposto la patta: aspetto la risposta.</span><button class="btn" id="p-ritira">Ritira</button></div>`;
    if (!st.presenti[S.tu === "w" ? "b" : "w"]) corpo += `<p class="nota">${esc(altro)} non risulta connesso.</p>`;
    azioni = tastoDoc() + tendina(PUNTINI, `<button type="button" id="patta" ${st.patta || S.mosse.length < 2 ? "disabled" : ""}>Proponi la patta</button><button type="button" id="resa">${S.mosse.length < 2 ? "Annulla la partita" : "Abbandona la partita"}</button>${S.mosse.length ? vociPgn() : ""}`, "dx ico", "Altro");
  }
  p.innerHTML = `<span class="kind">Con un amico · ${esc(parole(st))}</span>
    <p class="stato" id="stato" aria-live="polite">${via(S) && !S.finita ? `<i class="pal pal-${st.turno}" aria-hidden="true"></i>` : ""}${esc(stato)}</p>
    ${S.avviso ? `<p class="errore-msg" role="alert">${esc(S.avviso)}</p>` : ""}
    ${corpo}
    <div class="moves" id="mv">${elencoMosse(S)}</div>
    <div class="actions">${azioni}</div>`;
  const mv = $("#mv"); if (mv) { mv.scrollTop = mv.scrollHeight; mv.scrollLeft = mv.scrollWidth; }
  legaPgn(p, () => S.salvata || partitaOnline(S));
  $("#gdoc")?.addEventListener("click", () => apriDocumento(`<div class="gq-testa"><h2>Mosse</h2></div><div class="gq-corpo"><div class="moves gq-mosse">${elencoMosse(S)}</div></div>`));
  $("#rimanda")?.addEventListener("click", (e) => condividi(S, e.currentTarget));
  $("#annulla")?.addEventListener("click", S.dep.indietro);   // uscire annulla la partita (nessuno ha ancora mosso)
  $("#patta")?.addEventListener("click", () => azione(S, { az: "patta", mossa: "offri" }, () => { S.offerta = true; S.avviso = ""; }));
  $("#p-si")?.addEventListener("click", () => azione(S, { az: "patta", mossa: "accetta" }));
  $("#p-no")?.addEventListener("click", () => azione(S, { az: "patta", mossa: "rifiuta" }));
  $("#p-ritira")?.addEventListener("click", () => azione(S, { az: "patta", mossa: "ritira" }));
  $("#resa")?.addEventListener("click", () => {
    if (S.mosse.length >= 2 && !confirm("Vuoi abbandonare la partita?")) return;
    if (S.mosse.length < 2) S.annullo = true;
    azione(S, { az: "abbandona" });
  });
  $("#riv")?.addEventListener("click", () => { const pa = S.salvata, d = S.dep; chiudiOnline(); d.apriRevisione(pa); });
  $("#torna")?.addEventListener("click", S.dep.indietro);
}

/* ===================== prima della partita ===================== */
const via = (S) => !!S.st.ris || S.mosse.length > 0 || !!(S.st.pronti?.w && S.st.pronti?.b);
const testoInvito = (S) => `${S.nome || "Un amico"} ti sfida a scacchi su Chess.o. Apri il link, oppure in Gioca › Online scrivi il codice ${codiceLeggibile(S.id)}.`;

// Manda il link: «Condividi» del telefono se c'è, altrimenti copia negli appunti.
async function condividi(S, btn) {
  const url = linkPartita(S.id);
  if (navigator.share) { try { await navigator.share({ title: "Una partita a scacchi", text: testoInvito(S), url }); } catch { /* annullato */ } return; }
  try { await navigator.clipboard.writeText(`${testoInvito(S)}\n${url}`); if (btn) btn.textContent = "Link copiato"; }
  catch { if (btn) btn.textContent = "Non riesco a copiare"; }
}

function htmlInvito(S) {
  const tempo = S.st.minuti ? `${S.st.minuti} min${S.st.inc ? ` + ${S.st.inc} s` : ""}` : "senza orologio";
  return `<section class="gl-inv" id="invito" aria-labelledby="glT">
    <h2 id="glT">Manda il codice al tuo amico</h2>
    <p class="nota">Lo scrive in Gioca › Online, oppure apre il link che gli mandi.</p>
    <button type="button" class="gl-cod" id="i-cod" aria-label="Codice ${esc(codiceLeggibile(S.id))}: tocca per copiarlo">${esc(codiceLeggibile(S.id))}<small id="i-codn">Tocca per copiarlo</small></button>
    <p class="gl-info"><i class="gf-pz gf-${S.tu}" aria-hidden="true"></i>Giochi con il ${NOME_COL[S.tu]} · ${esc(tempo)}${S.st.fen ? " · da una posizione scelta" : ""}</p>
    <button type="button" class="btn gl-manda" id="i-manda">${navigator.share ? "Condividi il link" : "Copia il link"}</button>
    <div class="actions"><button type="button" class="btn pri" id="i-ok">Ho inviato il codice</button><button type="button" class="btn" id="i-ann">Annulla</button></div>
    <p class="nota">Resta in questa schermata finché non entra: se esci, la partita si annulla.</p>
  </section>`;
}
function attivaInvito(S) {
  const root = el.querySelector(".gioca");
  root.classList.toggle("invito", S.invito);
  if (S.invito) { const h = root.querySelector(".lhead h1"); if (h) { S.titolo = h.innerHTML; h.textContent = "Invita un amico"; } }
  $("#i-cod").onclick = async () => {
    try { await navigator.clipboard.writeText(codiceLeggibile(S.id)); $("#i-codn").textContent = "Copiato"; } catch { $("#i-codn").textContent = "Non riesco a copiarlo: scrivilo a mano"; }
  };
  $("#i-manda").onclick = (e) => condividi(S, e.currentTarget);
  $("#i-ok").onclick = () => { ricorda(S.id, { inviato: true }); chiudiInvito(S); };
  $("#i-ann").onclick = S.dep.indietro;   // uscire annulla la partita
}
function chiudiInvito(S) {
  if (!S.invito) return;
  S.invito = false;
  const root = el?.querySelector(".gioca"); if (!root) return;
  root.classList.remove("invito");
  const h = root.querySelector(".lhead h1"); if (h && S.titolo != null) h.innerHTML = S.titolo;
  root.querySelector("#indietro")?.focus();
}

/* Finestra «Gioca»: compare quando ci sono tutti e due e resta finché entrambi non hanno toccato «Gioca». */
let attesa = null;
function chiudiAttesa() { if (attesa) { const d = attesa; attesa = null; try { d.close(); } catch { /* già chiusa */ } d.remove(); } }
function riga(S, c) {
  const st = S.st, mio = c === S.tu;
  const nome = mio ? `Tu${st.nomi[c] && st.nomi[c] !== "Amico" ? ` · ${st.nomi[c]}` : ""}` : st.nomi[c] || "Il tuo amico";
  const pronto = st.pronti?.[c], assente = !mio && !st.presenti?.[c];
  return `<div class="gf-g"><i class="gf-pz gf-${c}" aria-hidden="true"></i><span>${esc(nome)}</span><em class="${pronto ? "si" : ""}">${pronto ? "Pronto" : assente ? "Non connesso" : "Non ancora"}</em></div>`;
}
function aggiornaAttesa(S) {
  if (G !== S) return;
  const serve = S.st.completa && !S.st.ris && !via(S);
  if (!serve) return chiudiAttesa();
  const altro = avversario(S), io = S.st.pronti?.[S.tu];
  const tempo = S.st.minuti ? `${S.st.minuti} min${S.st.inc ? ` + ${S.st.inc} s` : ""}` : "senza orologio";
  const html = `<div class="gf-testa"><h2 id="glA">${esc(S.creata ? `${altro === "Amico" ? "Il tuo amico" : altro} è entrato` : `Partita con ${altro}`)}</h2><p>Giochi con il ${NOME_COL[S.tu]} · ${esc(tempo)}</p></div>
    <div class="gf-gioc">${riga(S, "w")}${riga(S, "b")}</div>
    <p class="gf-nota" aria-live="polite">${io ? `Aspetto che ${esc(altro)} tocchi «Gioca»…` : "La partita comincia quando toccate entrambi «Gioca»."}</p>
    ${S.erroreAttesa ? `<p class="gf-nota gl-err" role="alert">${esc(S.erroreAttesa)}</p>` : ""}
    <div class="gf-az"><button type="button" class="btn pri" data-a="gioca"${io ? " disabled" : ""}>${io ? "Pronto" : "Gioca"}</button><button type="button" class="btn" data-a="esci">Esci</button></div>`;
  let d = attesa;
  if (!d) {
    d = document.createElement("dialog"); d.className = "gf gl-att"; d.setAttribute("aria-labelledby", "glA");
    d.addEventListener("cancel", (e) => e.preventDefault());       // senza «Gioca» o «Esci» non si chiude
    d.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]")?.dataset.a; if (!a || G !== S) return;
      if (a === "gioca") sonoPronto(S); else S.dep.indietro();
    });
    attesa = d; d.innerHTML = html; d.dataset.h = html; document.body.append(d);
    try { d.showModal(); } catch { d.setAttribute("open", ""); }
    d.querySelector("[data-a=gioca]:not([disabled])")?.focus();
    return;
  }
  if (d.dataset.h !== html) { d.innerHTML = html; d.dataset.h = html; }
}
async function sonoPronto(S) {
  if (G !== S || S.inVolo || S.st.pronti?.[S.tu]) return;
  // il segno «pronto» va in fondo al nome: il server tiene 20 caratteri, quindi il nome si accorcia di uno
  const base = (S.st.nomi[S.tu] || S.nome || "Amico").slice(0, 19);
  S.erroreAttesa = "";
  ricorda(S.id, { pronto: true });
  S.inVolo = true;
  try {
    const r = await chiama({ az: "entra", id: S.id, tok: S.tok, nome: base + PRONTO });
    S.inVolo = false; if (G !== S) return;
    applica(S, r);
  } catch (e) {
    S.inVolo = false; if (G !== S) return;
    ricorda(S.id, { pronto: false });
    S.erroreAttesa = e.stato ? e.message : "Connessione assente: riprova.";
    aggiornaAttesa(S);
  }
  if (!S.finita) sonda(S, intervallo(S));
}
// L'altro è uscito prima di cominciare: la partita è annullata, lo si dice e si torna a Gioca.
function finestraAnnullata(S) {
  const altro = avversario(S);
  const d = document.createElement("dialog"); d.className = "gf gl-att"; d.setAttribute("aria-labelledby", "glX");
  d.innerHTML = `<div class="gf-testa"><h2 id="glX">Partita annullata</h2><p>${esc(S.st.completa ? `${altro} è uscito: nessuno aveva ancora mosso.` : "La partita non è più disponibile.")}</p></div>
    <div class="gf-az"><button type="button" class="btn pri">Torna a Gioca</button></div>`;
  attesa = d; document.body.append(d);
  d.querySelector("button").onclick = () => S.dep.indietro();
  d.addEventListener("cancel", (e) => { e.preventDefault(); S.dep.indietro(); });
  try { d.showModal(); } catch { d.setAttribute("open", ""); }
}
