/* Area «Gioca e analizza»: partite contro Maia o Stockfish, revisione con «perché questa mossa è meglio». */
import { logoOrigine } from "../../core/loghi.js";
import "./gioca.css";
import { Chess } from "chess.js";
import { Board } from "../../core/board.js";
import { Sound } from "../../core/sound.js";
import { store } from "../../core/store.js";
import { it } from "../../core/notation.js";
import { Motore, winProb } from "./engine.js";
import { caricaPesi, probabilita } from "./maia.js";
import { spiega, parolaValutazione, lineaTesto } from "./spiega.js";
import { caratteristiche, descriviMossa, ETICHETTE_TEMI, giocaUci, temaErrore } from "./motivi.js";
import { rivedi, temiRicorrenti, CLASSI, comprimi, analisiGiudizio, giudica, classeTb, VERSIONE as VERSIONE_REV } from "./review.js";
import { tieni, MAX_REVISIONI, ascolta as ascoltaSinc, info as infoSinc, statoTesto, sincronizzaOra, haNomi, analizzaInAttesa, memoAnalisi, salvaMemo, chiudiMemo } from "./sincpartite.js";
import { lezionePerTema } from "./temi.js";
import { prendiPgn } from "../../core/pgnarrivo.js";
import { mettiAvatar, chiE } from "../../core/avatar.js";
import { ritratto } from "../../core/personaggi.js";
import { leggiPgn, leggiPgnMulti, lettoreAccount, erroreAccount, esportaPgn, scaricaFile, vociPgn, legaPgn, orologiDi, dataIt } from "./importa.js";
import { studi, rigaStudio, moduloSalva, apriStudio } from "./studio.js";
import { leggiRichiesta } from "./api.js";
import { avviso } from "../../core/avviso.js";
import { LAMPADINA, PUNTINI, tastoDoc, apriDocumento, chiudiDocumento } from "./documento.js";
import { menu as tendina, scelta } from "../../core/menu.js";
import { interroga as interrogaTb, inverti as invertiTb, tablebaseAccesa, accendiTablebase } from "./tablebase.js";
import { finaliDaGiocare, apertureDaGiocare, apertureGiaPronte, controllaFen, miniScacchiera, contaPezzi } from "./posizioni.js";
import { parere, parereHtml } from "./maestro.js";
import { analisiTempo, durata } from "./tempo.js";
import { disponibile } from "../scuola/lessons/index.js";
import { htmlSfida, attivaSfida, apriOnline, chiudiOnline } from "./online.js";
import { mostraFine, chiudiFine, motivoDaTesto } from "./fine.js";
import { frecce } from "../../core/frecce.js";

const BASE = import.meta.env?.BASE_URL ?? "/";
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const LIVELLI = [1100, 1300, 1500, 1700, 1900];
// Gruppi con gli stessi nomi dei livelli dell'app; nomi «nome + aggettivo», una riga senza punteggi (vecchi = nomi di prima, per le partite già salvate). «Debole» = Stockfish a bassa profondità con errori umani.
const AVVERSARI = [
  { id: "deb-400", elo: 400, nome: "Tito pasticcione", vecchi: ["Il primo giorno"], gruppo: "Principiante", d: "Ha appena imparato le mosse.", debole: { profondita: 1, rosa: 20, T: 700, svista: 0.35 } },
  { id: "deb-600", elo: 600, nome: "Leo goloso", vecchi: ["Sa muovere i pezzi"], gruppo: "Principiante", d: "Mangia tutto quello che trova. Tutto.", debole: { profondita: 1, rosa: 12, T: 400, svista: 0.18 } },
  { id: "deb-800", elo: 800, nome: "Nico frettoloso", vecchi: ["Apprendista"], gruppo: "Apprendista", d: "Ha fretta: cade negli attacchi doppi.", debole: { profondita: 2, rosa: 10, T: 250, svista: 0.08 } },
  { id: "deb-1000", elo: 1000, nome: "Ale distratto", vecchi: ["Allievo"], gruppo: "Allievo", d: "Gioca bene, ma ogni tanto si distrae.", debole: { profondita: 3, rosa: 8, T: 160, svista: 0.03 } },
  { id: "maia-1100", elo: 1100, nome: "Maia grintosa", gruppo: "Giocatore di circolo", d: "Attacca a testa bassa, difende poco." },
  { id: "maia-1300", elo: 1300, nome: "Maia curiosa", gruppo: "Giocatore di circolo", d: "Parte bene, ma cade nei tranelli." },
  { id: "maia-1500", elo: 1500, nome: "Maia studiosa", gruppo: "Intermedio", d: "Forte negli attacchi, debole nei finali." },
  { id: "maia-1700", elo: 1700, nome: "Maia paziente", gruppo: "Intermedio", d: "Gioca con calma e regala pochissimo." },
  { id: "maia-1900", elo: 1900, nome: "Maia laureata", gruppo: "Avanzato", d: "Veterana dei tornei: batterla è dura." },
  { id: "sf-2200", elo: 2200, nome: "Stockfish veloce", gruppo: "Esperto", d: "A mezza forza, ed è già fortissimo." },
  { id: "sf-2800", elo: 2800, nome: "Stockfish incoronato", vecchi: ["Stockfish reale"], gruppo: "Esperto", d: "Il re dell'acquario: gioca da campione." },
  { id: "sf-max", elo: 3300, nome: "Stockfish spietato", vecchi: ["Stockfish al massimo"], gruppo: "Esperto", d: "Non perdona nulla. Buona fortuna." },
];
// Cadenze di gioco: minuti per giocatore + secondi di incremento a ogni mossa.
const TEMPI = [
  { v: "inf", nome: "Senza tempo", gruppo: "Libera", d: "Pensa quanto vuoi.", min: 0, inc: 0 },
  { v: "1+0", nome: "1 min", gruppo: "Bullet", d: "Un minuto a testa: si gioca d'istinto.", min: 1, inc: 0 },
  { v: "3+2", nome: "3 min + 2 s", gruppo: "Blitz", d: "Tre minuti, più due secondi a mossa.", min: 3, inc: 2 },
  { v: "5+0", nome: "5 min", gruppo: "Blitz", d: "Cinque minuti a testa.", min: 5, inc: 0 },
  { v: "10+0", nome: "10 min", gruppo: "Rapid", d: "Dieci minuti: c'è tempo per pensare.", min: 10, inc: 0 },
  { v: "15+10", nome: "15 min + 10 s", gruppo: "Rapid", d: "Quindici minuti, più dieci a mossa.", min: 15, inc: 10 },
  { v: "30+20", nome: "30 min + 20 s", gruppo: "Classica", d: "Mezz'ora, più venti secondi a mossa.", min: 30, inc: 20 },
  { v: "60+30", nome: "60 min + 30 s", gruppo: "Classica", d: "Un'ora, più trenta secondi a mossa.", min: 60, inc: 30 },
];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- stato dell'area (azzerato a ogni ingresso) ---------- */
let el = null, motore = null, vivo = false, token = 0, togliSinc = null;
let area = "gioca";     // «gioca» = giocare; «revisione» = le tue partite, analisi, importazione (voce Revisione del menu)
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

/* Dal 02/12/2026 gli aiuti in partita partono spenti (si accendono dal tasto «Aiuti»): una volta sola si spengono
   anche quelli accesi prima, quando erano attivi di default. La mossa anticipata resta com'è (attiva di default). */
function aiutiSpenti() {
  if (store.get("gioca.aiutiSpenti", false)) return;
  store.set("gioca.analisiLive", false); store.set("gioca.mostraValutazione", false); accendiTablebase(false);
  store.set("gioca.aiutiSpenti", true);
}
export function mount(root, ctx) {
  el = root; vivo = true; token++; imp = []; area = "gioca";
  aiutiSpenti();
  const rich = leggiRichiesta();
  if (rich?.tipo === "rivedi") { const p = leggiPgn(rich.pgn); if (p) return apriRevisione({ ...p, id: "x-" + Date.now(), origine: "Biblioteca" }, true); }
  if (rich?.tipo === "gioca") return menu(rich);
  const [a, id] = String(ctx?.sub || "").split("/");
  // #gioca/online/<codice>: partita con un amico (il link che si manda)
  if (a === "online" && id) return apriOnline(el, decodeURIComponent(id), depOnline());
  menu();
}
/* Voce «Revisione» del menu: stesso codice di Gioca (motore, revisione, posizioni da studiare), pagina sua.
   #revisione = le tue partite · #revisione/partita/<id> = revisione di una partita salvata · #revisione/studio/<id> = posizione da studiare.
   I vecchi #gioca/rivedi/<id> e #gioca/studio/<id> arrivano qui (main.js). */
export function mountRevisione(root, ctx) {
  el = root; vivo = true; token++; imp = []; area = "revisione";
  const rich = leggiRichiesta();
  if (rich?.tipo === "rivedi") { const p = leggiPgn(rich.pgn); if (p) return apriRevisione({ ...p, id: "x-" + Date.now(), origine: "Biblioteca" }, true); }
  const [a, id] = String(ctx?.sub || "").split("/");
  if (a === "studio" && id) { const k = decodeURIComponent(id), s = studi().find((x) => x.id === k) || aperte.get("s:" + k); if (s) return studia(s, aperte.get("sp:" + k) || null); }
  if (a === "partita" && id) { const k = decodeURIComponent(id), p = partite().find((x) => x.id === k) || aperte.get("p:" + k); if (p) return apriRevisione(p); }
  if (a) history.replaceState(null, "", "#revisione");
  menuRevisione(a === "importa");
}
/* «Indietro» da una revisione o da una posizione da studiare: si torna alla pagina da cui si è partiti */
const tornaMenu = () => (area === "revisione" ? menuRevisione() : menu());
/* Schermate dentro Gioca e Revisione (revisione di una partita, posizione da studiare, partita in corso): ognuna è un passo
   della cronologia sopra la pagina da cui si arriva, così il gesto «indietro» del telefono (e il tasto del browser) torna
   alla lista e non a Oggi (Saverio 02/12). Le partite non salvate (PGN incollato, Biblioteca) si ricordano qui per l'«avanti». */
const aperte = new Map();
function passo(hash, sostituisci = false) {
  if (location.hash === hash) return;
  if (sostituisci) history.replaceState({ passo: hash }, "", hash);
  else history.pushState({ passo: hash }, "", hash);
}
/* «← Indietro» in pagina: se si è arrivati da una lista dell'app si torna indietro nella cronologia (come il gesto),
   altrimenti (indirizzo aperto da un link, pagina ricaricata) si mostra la lista senza lasciare un passo in più. */
function indietroPasso(altrimenti = tornaMenu) {
  if (history.state?.passo && history.state.passo === location.hash) { history.back(); return; }
  history.replaceState(null, "", "#" + area);
  altrimenti();
}
const depOnline = () => ({ layout: layoutPartita, apriRevisione: (p) => apriRevisione(p, true), partite, salvaPartita: (p) => { store.set("gioca.partite", tieni([p, ...partite()])); analizzaInAttesa(); }, indietro: () => { location.hash = "#gioca"; } });
export function unmount() { chiudiDocumento(); togliTasti?.(); togliTasti = null; togliSinc?.(); togliSinc = null; chiudiFine(); chiudiOnline(); chiudiAccount(); vivo = false; token++; motore?.chiudi(); motore = null; el = null; }

const $ = (s) => el.querySelector(s);
const vivi = (t) => vivo && t === token;
let togliTasti = null; // frecce della tastiera nella revisione
const pc = (x) => Math.round(x * 100);

/* ---------- menu ---------- */
function menu(rich = null) {
  token++;
  document.body.classList.remove("focus");
  const sc = { colore: "r", opp: rich?.opp && AVVERSARI.some((a) => a.id === rich.opp) ? rich.opp : rich?.livello ? "maia-" + rich.livello : store.get("gioca.avversario", "deb-800"), fen: null, titolo: null, tempo: store.get("gioca.tempo", "inf"),
    partenza: rich?.fen ? "proposta" : store.get("gioca.partenza", "inizio"), fenTesto: "" };
  if (rich?.colore) sc.colore = rich.colore;
  else if (rich?.fen) sc.colore = rich.fen.split(" ")[1] === "b" ? "b" : "w";
  const proposta = rich?.fen ? { fen: rich.fen, titolo: rich.titolo || "La posizione che hai scelto" } : null;
  // tutte le partenze in un solo elenco: partita normale, posizione proposta, FEN, finali, aperture (caricate dopo)
  const BASE_PART = [
    ...(proposta ? [{ v: "proposta", nome: proposta.titolo, d: "La posizione da cui sei arrivato.", fen: proposta.fen, colore: proposta.fen.split(" ")[1] }] : []),
    { v: "inizio", nome: "La posizione iniziale", d: "Una partita normale, dalla prima mossa." },
    { v: "fen", nome: "Una posizione mia (FEN)", d: "Incolla la FEN di qualsiasi posizione." },
    ...finaliDaGiocare(),
  ];
  /* aperture già calcolate (all'avvio dell'app o alla visita prima): l'elenco è completo fin dal primo disegno */
  const apPronte = apertureGiaPronte();
  let partenze = apPronte ? [...BASE_PART, ...apPronte] : BASE_PART;
  if (!partenze.some((x) => x.v === sc.partenza) && !sc.partenza.startsWith("ap:")) sc.partenza = "inizio";
  // «A caso» è il predefinito; un finale scelto l'ultima volta propone il suo colore, come quando lo si sceglie
  if (!rich?.colore) { const x0 = partenze.find((x) => x.v === sc.partenza); if (x0?.colore) sc.colore = x0.colore; }
  const modo = store.get("gioca.modo", "pc") === "amico" ? "amico" : "pc";
  el.innerHTML = `<div class="gioca" data-modo="${modo}">
    <h1>Gioca</h1>
    ${corsoHtml()}
    <div class="g-modo" role="tablist" aria-label="Come vuoi giocare">${[["pc", "Offline"], ["amico", "Online"]].map(([v, n]) => `<button type="button" role="tab" data-m="${v}" aria-selected="${v === modo}">${n}</button>`).join("")}</div>
    <div class="grid2">
      <div class="panel" id="nuova">
        <h2>Nuova partita</h2>
        <div class="etich">Si parte da</div>
        <div id="partsel">${scelta("part", partenze, sc.partenza)}</div>
        <div id="fenbox"></div>
        <div class="g-colpart"><div><div class="etich">Il tuo colore</div>
        <div class="riga" id="col">${[["r", "A caso"], ["w", "Bianco"], ["b", "Nero"]].map(([v, n]) => `<button class="chip${sc.colore === v ? " on" : ""}" data-v="${v}">${n}</button>`).join("")}</div></div><div id="partenza"></div></div>
        <div class="etich">Tempo</div>
        ${scelta("tempo", TEMPI.map((x) => ({ v: x.v, nome: x.nome, d: x.d, gruppo: x.gruppo })), sc.tempo)}
        <div class="etich">Avversario</div>
        ${scelta("opp", AVVERSARI.map((a) => ({ v: a.id, nome: a.nome, d: a.d, gruppo: a.gruppo, ico: ritratto(a.id) })), sc.opp)}
        <p class="nota" id="oppd"></p>
        <div class="actions"><button class="btn pri" id="via">Inizia la partita</button></div>
      </div>
    </div>
    ${htmlSfida(TEMPI, true)}
  </div>`;
  attivaSfida($("#amico"), TEMPI);
  // telefono: in alto Offline (contro il computer) / Online (con un amico), sotto solo la voce scelta
  $(".g-modo").addEventListener("click", (e) => {
    const b = e.target.closest("[data-m]"); if (!b) return;
    $(".gioca").dataset.modo = b.dataset.m; store.set("gioca.modo", b.dataset.m);
    $(".g-modo").querySelectorAll("[data-m]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    $("#amico").open = true;
  });
  const aggDesc = () => { $("#oppd").textContent = AVVERSARI.find((a) => a.id === sc.opp)?.d || ""; };
  aggDesc();
  const chips = (sel, chiave) => $(sel).addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    sc[chiave] = b.dataset.v; $(sel).querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b)); aggDesc();
  });
  chips("#col", "colore");
  const metti = (c) => { sc.colore = c; $("#col").querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x.dataset.v === c)); };
  // Posizione di partenza: anteprima accanto al colore, colore proposto = chi ha la mossa
  const orient = () => (sc.colore === "b" ? "b" : "w");
  const disegnaPartenza = () => {
    const box = $("#partenza"), fb = $("#fenbox");
    const x = partenze.find((y) => y.v === sc.partenza);
    sc.fen = null; sc.titolo = null; box.innerHTML = ""; box.title = "";
    if (sc.partenza === "fen") {
      if (!$("#fen")) fb.innerHTML = `<input type="text" id="fen" class="g-fen" placeholder="es. 8/8/8/4k3/8/8/8/3QK3 w - - 0 1" autocomplete="off" spellcheck="false" value="${esc(sc.fenTesto)}"><p class="nota" id="fenm"></p>`;
      const r = controllaFen(sc.fenTesto);
      sc.fen = r.fen || null; sc.titolo = r.fen ? "Una posizione tua" : null;
      $("#fenm").className = sc.fenTesto.trim() && !r.fen ? "errore-msg" : "nota";
      $("#fenm").textContent = !sc.fenTesto.trim() ? "La FEN descrive una posizione in una riga: la trovi in ogni sito di scacchi, di solito sotto «Condividi»." : r.fen ? `Muove il ${r.fen.split(" ")[1] === "w" ? "Bianco" : "Nero"}${contaPezzi(r.fen) <= 7 ? ": con pochi pezzi giudica la tablebase." : "."}` : r.errore;
      if (r.fen) box.innerHTML = miniScacchiera(r.fen, orient());
      return;
    }
    fb.innerHTML = "";
    if (!x?.fen) return;
    sc.fen = x.fen; sc.titolo = x.nome;
    box.innerHTML = miniScacchiera(x.fen, orient());
    box.title = x.d || "";
  };
  const caricaAperture = () => apertureDaGiocare().then((ap) => {
    if (!vivo || !$("#partsel")) return;
    partenze = [...BASE_PART, ...ap];
    if (!partenze.some((x) => x.v === sc.partenza)) sc.partenza = "inizio";
    $("#partsel").innerHTML = scelta("part", partenze, sc.partenza);
    $("#part").addEventListener("change", cambiaPartenza);
    disegnaPartenza();
  }).catch(() => {});
  const cambiaPartenza = () => {
    sc.partenza = $("#part").dataset.v; store.set("gioca.partenza", sc.partenza === "proposta" ? "inizio" : sc.partenza);
    const x = partenze.find((y) => y.v === sc.partenza);
    if (x?.colore) metti(x.colore);
    disegnaPartenza();
    if (sc.partenza === "fen") $("#fen")?.focus();
  };
  $("#part").addEventListener("change", cambiaPartenza);
  $("#fenbox").addEventListener("input", (e) => { if (e.target.id !== "fen") return; sc.fenTesto = e.target.value; disegnaPartenza(); if (sc.fen) metti(sc.fen.split(" ")[1]); });
  $("#col").addEventListener("click", () => disegnaPartenza());
  disegnaPartenza(); if (!apPronte) caricaAperture();
  $("#opp").addEventListener("change", () => { sc.opp = $("#opp").dataset.v; aggDesc(); });
  $("#tempo").addEventListener("change", () => { sc.tempo = $("#tempo").dataset.v; });
  $("#riprendi")?.addEventListener("click", () => { const c = store.get("gioca.corso", null); if (c) nuovaPartita(c.sc, c); });
  $("#scarta")?.addEventListener("click", () => { store.set("gioca.corso", null); menu(rich); });
  $("#via").onclick = () => {
    if (sc.partenza !== "inizio" && !sc.fen) { $("#fen")?.focus(); return; }
    nuovaPartita(sc);
  };
}

/* ---------- Revisione: le tue partite, analisi, importazione, errori ricorrenti, posizioni da studiare ---------- */
function menuRevisione(importa = false) {
  token++;
  document.body.classList.remove("focus");
  const deboli = puntiDeboli(), st = studi();
  el.innerHTML = `<div class="gioca rev">
    <h1>Revisione</h1>
    <div class="rev-col">
      <div class="panel" id="tuePanel">${tuePartiteHtml()}</div>
    </div>
    <div class="rev-col">
      <div class="panel" id="importa">
        <h2>Analizza un'altra partita</h2>
        <form class="riga g-acc" id="f-acc" autocomplete="off"><select id="u-sito" aria-label="Sito"><option value="lichess">Lichess</option><option value="chesscom">Chess.com</option></select><input type="text" id="u-nome" placeholder="nome utente" aria-label="Nome utente" spellcheck="false" autocapitalize="off"><button class="btn" id="b-acc">Cerca</button></form>
        <p class="errore-msg" id="err-acc" role="alert"></p>
        <div class="g-recenti" id="recenti"></div>
        <div class="etich">Oppure un PGN</div>
        <textarea id="pgn" placeholder="[Event &quot;…&quot;] 1. e4 e5 2. Nf3 …"></textarea>
        <div class="actions"><button class="btn" id="b-pgn">Leggi il PGN</button><label class="btn g-file">Apri un file PGN<input type="file" id="f-pgn" accept=".pgn,.txt,application/x-chess-pgn,text/plain"></label></div>
        <p class="errore-msg" id="err" role="alert"></p>
        <div class="lista" id="trovate"></div>
      </div>
      ${deboli.length ? `<div class="panel" id="ricorrenti"><h2>I tuoi errori ricorrenti</h2><div class="lista">${deboli.map((x) => rigaTema(x)).join("")}</div>
        <div class="actions"><a class="btn" href="#allenamento/errori">Ripassa i tuoi errori</a></div></div>` : ""}
      ${st.length ? `<div class="panel" id="studi"><h2>Posizioni da studiare</h2><div class="lista" id="studiL">${st.map((x) => rigaStudio(x)).join("")}</div>
        ${st.length > 3 ? `<div class="actions"><button class="btn" id="studiTutte">Mostra tutte</button></div>` : ""}</div>` : ""}
    </div>
  </div>`;
  $(".gioca").addEventListener("click", (e) => {
    const x = e.target.closest("[data-elimina]"); if (x) { eliminaPartita(x.dataset.elimina); return; }
    const b = e.target.closest("[data-riv]"); if (b) { const p = partite().find((x) => x.id === b.dataset.riv); if (p) apriRevisione(p); return; }
    const s = e.target.closest("[data-studio]"); if (s) { const x = studi().find((y) => y.id === s.dataset.studio); if (x) studia(x); }
  });
  legaTuePartite();
  $("#studiTutte")?.addEventListener("click", (e) => {
    const L = $("#studiL"), tutte = !L.dataset.tutte;
    if (tutte) L.dataset.tutte = "1"; else delete L.dataset.tutte;
    e.currentTarget.textContent = tutte ? "Mostra meno" : "Mostra tutte";
  });
  if (importa) $("#importa").scrollIntoView({ block: "start" }); // #revisione/importa: sul telefono il riquadro è sotto le partite
  const t0 = token;
  const via = ascoltaSinc(() => {
    if (!vivi(t0) || !$("#tuePanel")) { via(); return; }
    const st = $("#tueStato");
    if (st) { st.textContent = statoTesto(); st.hidden = !st.textContent; const so = $("#sincOra"); if (so) so.disabled = infoSinc().inCorso; }
    segnaInAnalisi();
    // a fine scaricamento o analisi si ridisegna l'elenco (se non si sta guardando «Mostra tutte»)
    const firma = partite().map((p) => p.id).join() + Object.keys(revisioni()).length;
    if (firma !== $("#tuePanel").dataset.firma && !$("#tue")?.dataset.tutte) { $("#tuePanel").innerHTML = tuePartiteHtml(); legaTuePartite(); }
  });
  togliSinc?.(); togliSinc = via;
  $("#f-pgn").addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    if (f.size > 5e6) { $("#err").textContent = "Il file è troppo grande: dividilo in file più piccoli."; return; }
    mostraPgn(await f.text());
  });
  $("#f-acc").onsubmit = (e) => { e.preventDefault(); cercaAccount($("#u-sito").value, $("#u-nome").value); };
  disegnaRecenti();
  $("#recenti").addEventListener("click", (e) => {
    const x = e.target.closest("[data-togli]");
    if (x) { store.set("gioca.accountRecenti", recenti().filter((_, i) => i !== +x.dataset.togli)); disegnaRecenti(); return; }
    const r = recenti()[+e.target.closest("[data-rec]")?.dataset.rec]; if (!r) return;
    $("#u-sito").value = r.sito; $("#u-nome").value = r.nome; cercaAccount(r.sito, r.nome);
  });
  $("#b-pgn").onclick = () => mostraPgn($("#pgn").value);
  arrivoPgn();
}

/* PGN aperto o condiviso con l'app (vedi core/pgnarrivo.js). Se è solo il link di una partita Lichess
   (il tasto Condividi dell'app Lichess manda il link), il PGN si chiede a Lichess. */
async function arrivoPgn() {
  let t = prendiPgn(); if (!t || !$("#importa")) return;
  const li = !/\d\.\s*\S/.test(t) && /lichess\.org\/([A-Za-z0-9]{8})/.exec(t);
  if (li) {
    $("#err").textContent = "";
    try {
      const r = await fetch(`https://lichess.org/game/export/${li[1]}?clocks=true&evals=false&opening=false`, { headers: { Accept: "application/x-chess-pgn" } });
      if (!r.ok) throw new Error(r.status); t = await r.text();
    } catch { $("#err").textContent = "Non riesco a scaricare la partita da Lichess: riprova con Internet."; return; }
  }
  $("#pgn").value = t.length > 20000 ? "" : t;
  mostraPgn(t);
}
window.addEventListener("pgn-arrivato", arrivoPgn);

/* PGN incollato o da file: una partita si apre subito, più partite si elencano e si possono salvare tutte. */
function mostraPgn(testo) {
  const err = $("#err"), out = $("#trovate"); err.textContent = ""; out.innerHTML = "";
  let L = [], scartate = 0;
  try { ({ partite: L, scartate } = leggiPgnMulti(testo)); } catch (e) { console.error(e); }
  if (!L.length) { err.textContent = "Non riesco a leggere questo PGN. Controlla di aver incollato tutta la partita."; return; }
  const ora = Date.now();
  imp = L.map((p, i) => ({ ...p, id: `pgn-${ora}-${i}`, origine: "PGN" }));
  if (imp.length === 1) return apriRevisione(imp[0]);
  const MAXP = 40;
  out.innerHTML = `<p class="nota">${imp.length} partite nel PGN${scartate ? `, ${scartate} non leggibili` : ""}.${imp.length > MAXP ? ` Ne mostro e salvo le prime ${MAXP}.` : ""}</p>
    <div class="actions"><button class="btn pri" id="salva-imp">Salva tutte nelle tue partite</button></div>`
    + imp.slice(0, MAXP).map((p, i) => `<div class="voce"><div><b>${esc(p.bianco)} – ${esc(p.nero)}</b><small>${p.data && dataIt(p.data) ? esc(dataIt(p.data)) + " · " : ""}${esc(p.risultato)} · ${Math.ceil(p.mosse.length / 2)} mosse</small></div><button class="btn" data-i="${i}">Analizza</button></div>`).join("");
  out.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => apriRevisione(imp[+b.dataset.i]));
  $("#salva-imp").onclick = (e) => {
    const gia = new Set(partite().map((p) => p.bianco + "|" + p.nero + "|" + p.mosse.join("")));
    const nuove = imp.slice(0, MAXP).filter((p) => !gia.has(p.bianco + "|" + p.nero + "|" + p.mosse.join(""))).map((p) => ({ ...p, mio: indovinaColore(p) || undefined }));
    store.set("gioca.partite", tieni([...nuove, ...partite()]));
    e.currentTarget.disabled = true;
    e.currentTarget.textContent = nuove.length ? `Salvate ${nuove.length === 1 ? "una partita" : nuove.length + " partite"}` : "Erano già tutte salvate";
    if (nuove.length && partite().length >= MAXP) out.insertAdjacentHTML("afterbegin", `<p class="nota">Si tengono le ultime ${MAXP} partite: le più vecchie sono uscite dall'elenco.</p>`);
  };
}

/* Posizione da studiare: si torna alla revisione da cui si è arrivati, oppure al menu. */
function studia(s, partita = null) {
  const t = ++token;
  aperte.set("s:" + s.id, s); if (partita) aperte.set("sp:" + s.id, partita);
  passo("#revisione/studio/" + encodeURIComponent(s.id));
  apriStudio(s, {
    el, layout: (tit) => layoutPartita(tit), motore: getMotore, vivo: () => vivi(t),
    maia: (fen) => rete(livelloUtente()).then((n) => probabilita(n, new Chess(fen), null)),
    indietro: () => indietroPasso(partita ? () => apriRevisione(partita) : tornaMenu),
    giocaDa: (fen, colore) => nuovaPartita({ colore, opp: store.get("gioca.avversario", "deb-800"), partenza: "fen", fen, titolo: "Posizione da studiare", tempo: "inf" }),
  });
}

function corsoHtml() {
  const c = store.get("gioca.corso", null);
  const o = c && c.sc && AVVERSARI.find((a) => a.id === c.sc.opp);
  if (!o || !Array.isArray(c.mosse) || !c.mosse.length) return "";
  return `<div class="panel" id="corso"><h2>Partita in corso</h2><p class="nota">Contro ${esc(o.nome)}, ${Math.ceil(c.mosse.length / 2) === 1 ? "una mossa giocata" : Math.ceil(c.mosse.length / 2) + " mosse giocate"}. Puoi riprenderla da dove eri.</p>
    <div class="actions"><button class="btn pri" id="riprendi">Riprendi la partita</button><button class="btn" id="scarta">Scarta</button></div></div>`;
}
/* «Le tue partite»: le ultime otto, il tasto «Sincronizza» per scaricare subito le partite dai siti e lo stato. */
function tuePartiteHtml() {
  const salvate = partite();
  const nomiOk = haNomi();
  const testa = `<div class="g-tuetesta"><h2>Le tue partite</h2>${nomiOk ? `<button class="btn" id="sincOra"${infoSinc().inCorso ? " disabled" : ""}>Sincronizza</button>` : ""}</div>
    ${nomiOk ? "" : `<p class="nota g-sinc">Scrivi il tuo nome su Lichess o Chess.com in <a class="lnk" href="#impostazioni/partite">Impostazioni › Partite</a>: le tue partite arriveranno da sole e le analizzo io.</p>`}
    <p class="nota g-sinc" id="tueStato" aria-live="polite"${statoTesto() ? "" : " hidden"}>${esc(statoTesto())}</p>`;
  // tutte le partite: su PC l'elenco scorre dentro il riquadro, sul telefono se ne vedono 8 finché non si preme «Mostra tutte»
  return testa + (salvate.length ? `<div class="lista" id="tue">${salvate.map((p) => voce(p)).join("")}</div>
    <div class="actions">${salvate.length > 8 ? `<button class="btn" id="tutte">Mostra tutte</button>` : ""}<button class="btn" id="pgn-tutte">Scarica in PGN</button></div>` : '');
}
/* La partita che Stockfish sta analizzando in sottofondo: al posto delle mosse, «analisi 40%» finché non è pronta
   (così sul telefono la riga resta della stessa altezza) */
function segnaInAnalisi() {
  const i = infoSinc();
  document.querySelectorAll("#tue .g-anz").forEach((e) => { if (e.dataset.id !== i.inAnalisi) { const nm = e.parentNode.querySelector(".g-nm"); if (nm) nm.hidden = false; e.remove(); } });
  if (!i.inAnalisi) return;
  const b = [...document.querySelectorAll("#tue [data-riv]")].find((x) => x.dataset.riv === i.inAnalisi);
  const sm = b?.closest(".voce")?.querySelector("small"); if (!sm) return;
  let e = sm.querySelector(".g-anz");
  if (!e) { e = document.createElement("span"); e.className = "g-anz"; e.dataset.id = i.inAnalisi; sm.append(e); const nm = sm.querySelector(".g-nm"); if (nm) nm.hidden = true; }
  e.textContent = ` · analisi ${Math.round((i.passo || 0) * 100)}%`;
}
function legaTuePartite() {
  const box = $("#tuePanel"); if (!box) return;
  segnaInAnalisi();
  box.dataset.firma = partite().map((p) => p.id).join() + Object.keys(revisioni()).length;
  // «Mostra tutte» e «Mostra meno» con lo stesso tasto
  $("#tutte")?.addEventListener("click", (e) => {
    const b = e.currentTarget, tutte = !$("#tue").dataset.tutte;
    if (tutte) $("#tue").dataset.tutte = "1"; else delete $("#tue").dataset.tutte;
    b.textContent = tutte ? "Mostra meno" : "Mostra tutte";
    if (!tutte) $("#tuePanel").scrollIntoView({ block: "nearest" });
  });
  $("#pgn-tutte")?.addEventListener("click", () => {
    const rv = revisioni();
    scaricaFile(`chess-o-partite-${new Date().toISOString().slice(0, 10)}.pgn`, partite().map((p) => esportaPgn(p, p.risultato, rv[p.id] || null)).join("\n"));
  });
  $("#sincOra")?.addEventListener("click", (e) => {
    e.currentTarget.disabled = true;
    sincronizzaOra().then(({ nuove, errore }) => { if (!errore && !nuove) avviso("Nessuna partita nuova.", null, null, 4000); });
  });
}
function voce(p) {
  const mio = p.mio || indovinaColore(p), cl = esitoClasse({ ...p, mio });
  // riga verde, rossa o grigia secondo il risultato per te (o per l'account cercato): allora il punteggio non serve
  return `<div class="voce g-pt${cl ? " ga-" + cl : ""}"><div><b>${logoOrigine(p.origine)}${chiGioca(p, mio)}</b><small><span class="g-orig">${esc(p.origine || "")}</span>${p.altro && p.utente ? ` · ${esc(p.utente)} ·` : ""} ${esc(dataIt(p.data))}${cl ? "" : " · " + esc(p.risultato)}<span class="g-nm"> · ${Math.ceil(p.mosse.length / 2)} mosse</span></small></div><span class="g-vaz"><button class="btn g-riv" data-riv="${esc(p.id)}" aria-label="Rivedi ${esc(p.bianco)} – ${esc(p.nero)}" title="Rivedi">${OCCHIO}<span>Rivedi</span></button><button class="btn g-cest" data-elimina="${esc(p.id)}" aria-label="Elimina ${esc(p.bianco)} – ${esc(p.nero)}" title="Elimina">${CESTINO}</button></span></div>`;
}
/* Nelle liste prima il giocatore di riferimento (tu o l'account cercato); ognuno ha il pallino del suo colore;
   dentro la partita resta Bianco – Nero. */
function chiGioca(p, mio) {
  if (mio !== "w" && mio !== "b") return `${esc(p.bianco)} – ${esc(p.nero)}`;
  const [a, b] = mio === "w" ? [p.bianco, p.nero] : [p.nero, p.bianco], lui = mio === "w" ? "b" : "w";
  const pal = (c) => `<i class="pal pal-${c} g-pal" title="${c === "w" ? "Bianco" : "Nero"}" aria-label="${c === "w" ? "col Bianco" : "col Nero"}" role="img"></i>`;
  // pallino e nome restano insieme: se la riga va a capo, va a capo tutto il nome dell'avversario
  return `<span class="g-gioc">${pal(mio)}${esc(a)} –</span> <span class="g-gioc">${pal(lui)}${esc(b)}</span>`;
}
/* Occhio (Lucide «eye», ISC): sul telefono sostituisce la scritta «Rivedi», così i nomi stanno in una riga */
const OCCHIO = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/></svg>`;
const CESTINO = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>`;
/* Elimina una partita da Le tue partite, con la sua revisione e gli esercizi nati dai suoi errori.
   L'id resta in «gioca.esclusi»: Sincronizza non la riscarica. «Annulla» per qualche secondo rimette tutto com'era. */
function eliminaPartita(id) {
  const L = partite(), i = L.findIndex((p) => p.id === id); if (i < 0) return;
  const p = L[i], rv = revisioni(), rev = rv[id];
  const carte = store.get("allenamento.carte", {}) || {}, pre = "e:" + id + ":";
  const mieCarte = Object.fromEntries(Object.entries(carte).filter(([k]) => k.startsWith(pre)));
  store.set("gioca.partite", L.filter((x) => x.id !== id));
  if (rev) { const r = { ...rv }; delete r[id]; store.set("gioca.revisioni", r); }
  if (Object.keys(mieCarte).length) store.set("allenamento.carte", Object.fromEntries(Object.entries(carte).filter(([k]) => !k.startsWith(pre))));
  store.set("gioca.esclusi", [id, ...(store.get("gioca.esclusi", []) || []).filter((x) => x !== id)].slice(0, 300));
  const ridisegna = () => { if (vivo && area === "revisione" && $("#tuePanel")) { const tutte = $("#tue")?.dataset.tutte; $("#tuePanel").innerHTML = tuePartiteHtml(); legaTuePartite(); if (tutte) $("#tutte")?.click(); } };
  ridisegna();
  avviso("Partita eliminata.", "Annulla", () => {
    const ora = partite(); if (ora.some((x) => x.id === id)) return;
    store.set("gioca.partite", [...ora.slice(0, i), p, ...ora.slice(i)]);
    if (rev) store.set("gioca.revisioni", { ...revisioni(), [id]: rev });
    if (Object.keys(mieCarte).length) store.set("allenamento.carte", { ...(store.get("allenamento.carte", {}) || {}), ...mieCarte });
    store.set("gioca.esclusi", (store.get("gioca.esclusi", []) || []).filter((x) => x !== id));
    ridisegna();
  }, 5000);
}
function rigaTema({ tema, n }, quando = "nelle ultime partite") {
  const l = lezionePerTema(tema);
  const link = l ? [l.href && `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>`, l.puzzle && `<a class="lnk" href="${l.puzzle}">Esercizi</a>`].filter(Boolean).join(" · ") : "";
  return `<div class="voce"><div><b>${esc(ETICHETTE_TEMI[tema] || tema)}</b><small>${n} ${n === 1 ? "volta" : "volte"}${quando ? " " + quando : ""}</small></div><span>${link}</span></div>`;
}

// Errori ricorrenti nelle partite già riviste in cui si conosce il colore dell'utente
function puntiDeboli() {
  const altri = new Set(partite().filter((p) => p.altro).map((p) => p.id));
  const rv = Object.entries(revisioni()).filter(([id, r]) => r.mio && !altri.has(id)).map(([, r]) => r);
  const m = new Map();
  for (const r of rv) for (const p of r.plies) {
    if (p.col !== r.mio || !p.tema || !["errore", "grave"].includes(p.classe)) continue;
    m.set(p.tema, (m.get(p.tema) || 0) + 1);
  }
  return [...m].filter(([t]) => t !== "generico" && t !== "posizionale").sort((a, b) => b[1] - a[1]).slice(0, 5).map(([tema, n]) => ({ tema, n }));
}

/* Partite di un account qualsiasi (anche non tuo): finestra con le ultime partite, si scelgono e si importano
   tra «Le tue partite». I nomi delle Impostazioni non cambiano: «Sincronizza» usa solo quelli. */
let finestraAcc = null;
function chiudiAccount() { const d = finestraAcc; finestraAcc = null; if (!d) return; try { d.close(); } catch { /* già chiusa */ } d.remove(); }
const giaSalvate = () => { const L = partite(); return { id: new Set(L.map((p) => p.id)), m: new Set(L.map((p) => p.bianco + "|" + p.nero + "|" + p.mosse.join(""))) }; };
const giaDentro = (p, g) => g.id.has(p.id) || g.m.has(p.bianco + "|" + p.nero + "|" + p.mosse.join(""));
function quandoBreve(p) {
  const d = new Date(p.quando || Date.parse(p.data) || 0); if (!+d) return p.data || "";
  return d.toLocaleDateString("it-IT", { day: "numeric", month: "short", ...(d.getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
}
function esitoPer(p) {
  if (p.risultato === "1/2-1/2") return "Patta";
  if (!p.mio || !["1-0", "0-1"].includes(p.risultato)) return p.risultato;
  return p.risultato === (p.mio === "w" ? "1-0" : "0-1") ? "Vinta" : "Persa";
}
/* Account cercati di recente (non sono i nomi delle Impostazioni): al massimo 6, dal più recente, senza doppioni */
const recenti = () => (store.get("gioca.accountRecenti", []) || []).filter((r) => r && r.nome && SITI_ACC[r.sito]);
const SITI_ACC = { lichess: "Lichess", chesscom: "Chess.com" };
function ricordaAccount(sito, nome) {
  const k = (r) => r.sito + "|" + r.nome.toLowerCase();
  const n = { sito, nome };
  store.set("gioca.accountRecenti", [n, ...recenti().filter((r) => k(r) !== k(n))].slice(0, 6));
  if (vivo && $("#recenti")) disegnaRecenti();
}
function disegnaRecenti() {
  const L = recenti(), box = $("#recenti"); if (!box) return;
  box.innerHTML = L.length ? `<div class="etich">Cercati di recente</div><div class="g-rec">${L.map((r, i) => `<span class="g-recv"><button type="button" class="g-recb" data-rec="${i}"><small>${SITI_ACC[r.sito]}</small> ${esc(r.nome)}</button><button type="button" class="g-recx" data-togli="${i}" aria-label="Togli ${esc(r.nome)}">✕</button></span>`).join("")}</div>` : "";
}
function esitoClasse(p) {
  if (p.risultato === "1/2-1/2") return "patta";
  if (!p.mio || !["1-0", "0-1"].includes(p.risultato)) return "";
  return p.risultato === (p.mio === "w" ? "1-0" : "0-1") ? "vinta" : "persa";
}
/* La finestra si apre subito, centrata sopra la pagina: prima «Cerco…», poi le partite (verdi vinte, rosse perse,
   grigie patte, dal punto di vista dell'account cercato), ognuna con il suo «Importa». */
function cercaAccount(sito, nome) {
  const err = $("#err-acc"); err.textContent = "";
  nome = String(nome || "").trim().replace(/^@/, "");
  if (!nome) { err.textContent = "Scrivi un nome utente."; $("#u-nome").focus(); return; }
  const t = token, L = lettoreAccount(sito, nome);
  chiudiAccount();
  const sitoN = sito === "lichess" ? "Lichess" : "Chess.com";
  const tutte = [];
  const d = document.createElement("dialog");
  d.className = "gf ga";
  d.setAttribute("aria-labelledby", "gaT");
  d.innerHTML = `<div class="ga-testa"><h2 id="gaT">${esc(nome)}</h2><span>${sitoN}</span><button class="gf-x" type="button" aria-label="Chiudi">✕</button></div>
    <div class="ga-lista" id="gaL" aria-live="polite"><p class="nota ga-cerco">Cerco le partite…</p></div>
    <p class="errore-msg ga-err" id="gaE" role="alert"></p>
    <div class="ga-az" hidden><button type="button" class="btn" id="gaAltre">Altre</button></div>`;
  const lista = d.querySelector("#gaL"), altre = d.querySelector("#gaAltre"), errE = d.querySelector("#gaE");
  const aperta = () => finestraAcc === d && vivi(t);
  const aggiungi = (nuove) => {
    lista.querySelector(".ga-cerco")?.remove();
    const g = giaSalvate();
    lista.insertAdjacentHTML("beforeend", nuove.map((p) => {
      const i = tutte.push(p) - 1, gia = giaDentro(p, g), cl = esitoClasse(p);
      const info = [quandoBreve(p), p.modo].filter(Boolean).join(" · ");
      return `<div class="ga-v${cl ? " ga-" + cl : ""}"><span><b>${chiGioca(p, p.mio)}</b><small>${cl ? esc(info) : [esitoPer(p), info].filter(Boolean).map(esc).join(" · ")}</small></span>
        <button type="button" class="btn" data-i="${i}"${gia ? " disabled" : ""}>${gia ? "Importata" : "Importa"}</button></div>`;
    }).join(""));
    d.querySelector(".ga-az").hidden = L.finito;
  };
  const carica = async (prima) => {
    errE.textContent = ""; altre.disabled = true; altre.textContent = "Carico…";
    try {
      const n = await L.prossime(); if (!aperta()) return;
      if (prima && n.length) { d.querySelector("#gaT").textContent = n[0].utente || nome; ricordaAccount(sito, n[0].utente || nome); }
      if (prima && !n.length) { lista.innerHTML = `<p class="nota">Nessuna partita.</p>`; return; }
      aggiungi(n); if (!n.length) d.querySelector(".ga-az").hidden = true;
    } catch (e) { if (!aperta()) return; if (prima) lista.innerHTML = ""; errE.textContent = erroreAccount(e); }
    altre.disabled = false; altre.textContent = "Altre";
  };
  lista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]"); if (!b || b.disabled) return;
    const p = tutte[+b.dataset.i];
    b.disabled = true; b.textContent = "Importata";
    if (giaDentro(p, giaSalvate())) return;
    // se l'account è quello delle Impostazioni, la partita conta come tua (errori ricorrenti, esercizi)
    const mio = String(store.get(sito === "lichess" ? "gioca.utente.lichess" : "gioca.utente.chesscom", "") || "").trim().toLowerCase();
    store.set("gioca.partite", tieni([mio && p.utente.toLowerCase() === mio ? { ...p, altro: undefined } : p, ...partite()]));
    if (vivi(t) && $("#tuePanel") && !$("#tue")?.dataset.tutte) { $("#tuePanel").innerHTML = tuePartiteHtml(); legaTuePartite(); }
  });
  altre.onclick = () => carica(false);
  d.querySelector(".gf-x").onclick = chiudiAccount;
  d.addEventListener("click", (e) => { if (e.target === d) chiudiAccount(); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); chiudiAccount(); });
  document.body.append(d);
  finestraAcc = d;
  try { d.showModal(); } catch { d.setAttribute("open", ""); }
  const via = () => { chiudiAccount(); removeEventListener("hashchange", via); };
  addEventListener("hashchange", via);
  carica(true);
}

/* ---------- partita ---------- */
function layoutPartita(titolo, orologi = false, cls = "") {
  // partita giocata (computer o amico): sul telefono scacchiera a tutto schermo, senza la barra in basso
  document.body.classList.toggle("focus", /\bgtel\b/.test(cls));
  el.innerHTML = `<div class="gioca gpartita${cls ? " " + cls : ""}">
    <div class="lhead"><button class="back" id="indietro">← Indietro</button><h1>${titolo}</h1></div>
    <div class="lesson">
      <div>
        ${orologi ? `<div class="clk" id="ck-opp"><i class="cav" aria-hidden="true"></i><span class="cn"></span><b class="ct"><svg class="cic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/></svg><span class="cv"></span></b></div>` : ""}
        <div class="gwrap"><div class="evalbar" id="eb" hidden><i style="height:50%"></i><b class="ev-n" aria-hidden="true"></b></div><div class="boardbox" id="board"></div></div>
        ${orologi ? `<div class="clk" id="ck-me"><i class="cav" aria-hidden="true"></i><span class="cn">Tu</span><b class="ct"><svg class="cic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/></svg><span class="cv"></span></b></div>` : ""}
        <div class="underboard"><span class="turn" id="turn"></span><span id="bmeta"></span></div>
        <div id="sotto"></div>
      </div>
      <div class="panel" id="pannello"></div>
    </div>
  </div>`;
}

/* Partita contro il computer in corso: si salva a ogni mossa e si può riprendere uscendo e tornando (anche dopo
   che il telefono ha chiuso la pagina). Chiave gioca.corso, quindi finisce anche nel salvataggio e nella sincronizzazione. */
function salvaCorso(G) {
  if (G.finita || G.mosse.length < 1) return;
  store.set("gioca.corso", { sc: { ...G.sc, colore: G.colore }, mosse: G.mosse.slice(), tempi: G.tempi.slice(), tempo: G.tempo ? { w: Math.round(G.tempo.w), b: Math.round(G.tempo.b) } : null, quando: Date.now() });
}
async function nuovaPartita(sc, ripresa = null) {
  const t = ++token;
  const colore = sc.colore === "r" ? (Math.random() < 0.5 ? "w" : "b") : sc.colore;
  const base = AVVERSARI.find((a) => a.id === sc.opp);
  const opp = { ...base };
  const liv = opp.id.startsWith("maia-") ? +opp.id.slice(5) : null;
  store.set("gioca.avversario", opp.id);
  if (liv) store.set("gioca.livello", liv);
  const inizio = sc.partenza === "inizio" ? START : sc.fen || START;
  const tm = TEMPI.find((x) => x.v === sc.tempo) || TEMPI[0];
  store.set("gioca.tempo", tm.v);
  layoutPartita("", true, "gtel");   // il nome dell'avversario è già nel suo riquadro
  passo("#gioca/partita");
  const G = { sc, colore, opp, liv, fens: [inizio], mosse: [], tempi: [], tUltimo: Date.now(), cadenza: tm.v, finita: false, pensa: false, valuta: store.get("gioca.mostraValutazione", false), inizio, live: store.get("gioca.analisiLive", false), qual: {}, qhtml: "", cache: new Map(), titolo: inizio === START ? null : sc.titolo || null, tbOn: tablebaseAccesa(), tbhtml: "", tm, tempo: tm.min ? { w: tm.min * 60000, b: tm.min * 60000, inc: tm.inc * 1000, ts: null } : null };
  const board = new Board($("#board"), { fen: inizio, orient: colore, onRender: (b) => { const tt = b.game.turn(); const tx = $("#turn"); if (tx) tx.innerHTML = `<i class="pal pal-${tt === "w" ? "w" : "b"}"></i>Muove il ${tt === "w" ? "Bianco" : "Nero"}`; } });
  G.board = board;
  if (ripresa) {
    const g = new Chess(inizio); const fens = [inizio]; const ok = [];
    for (const u of ripresa.mosse) { if (!giocaUci(g, u)) break; ok.push(u); fens.push(g.fen()); }
    G.mosse = ok; G.fens = fens; G.tempi = (ripresa.tempi || []).slice(0, ok.length);
    if (G.tempo && ripresa.tempo) { G.tempo.w = ripresa.tempo.w; G.tempo.b = ripresa.tempo.b; }
    board.setFen(g.fen());
  }
  board.premoveColor = store.get("gioca.premove", true) ? colore : null;
  $("#ck-opp .cn").textContent = opp.nome;
  mettiAvatar($("#ck-opp"), { tipo: "bot", nome: opp.nome, bot: opp.id });
  mettiAvatar($("#ck-me"), { tipo: "tu", nome: "Tu" });
  avviaOrologio(G, t);
  $("#indietro").onclick = () => { if (!G.finita) salvaCorso(G); indietroPasso(menu); };   // la partita resta salvata: dal menu si riprende
  board.onMove = (f, to, mv) => muoviUtente(G, f, to, t, mv);
  if (liv) rete(liv).catch(() => {});   // scarica i pesi mentre si guarda la scacchiera
  getMotore().avvia().catch(() => {});
  pannelloPartita(G, t);
  if (board.game.turn() !== colore) muoveAvversario(G, t); else { board.interactive = true; prepara(G, t); }
  if (G.valuta) aggiornaBarra(G, t);
  aggiornaTb(G, t);
}

/* Interruttore nel menu «Aiuti»: il menu resta aperto mentre si accendono e spengono gli aiuti */
const aiuto = (id, nome, on) => `<div class="mnu-sw"><span id="${id}L">${nome}</span><button type="button" class="pf-sw" id="${id}" role="switch" aria-labelledby="${id}L" aria-checked="${!!on}"><i></i></button></div>`;

function pannelloPartita(G, t) {
  const p = $("#pannello"); if (!p) return;
  const aperto = !!p.querySelector(".mnu.aiuti.open");
  const g = G.board.game;
  const stato = G.finita ? G.esito : G.pensa ? "Pensa…" : g.turn() === G.colore ? "Tocca a te" : "";
  const pochi = contaPezzi(g.fen()) <= 7;
  p.innerHTML = `<span class="kind">${esc(G.opp.nome)}${G.tm.min ? ` · ${esc(G.tm.nome)}` : ""}${G.titolo ? ` · ${esc(G.titolo)}` : ""}</span>
    <p class="stato" id="stato" aria-live="polite">${!G.finita && stato ? `<i class="pal pal-${g.turn()}" aria-hidden="true"></i>` : ""}${esc(stato)}</p>
    ${pochi && G.tbOn && !G.finita ? G.tbhtml || `<div class="tbcard vuota">Finale con pochi pezzi: chiedo il risultato esatto alla tablebase…</div>` : ""}
    ${G.live ? (G.qhtml || "") : ""}
    <div class="moves" id="mv">${listaMosse(G)}</div>
    <div class="comment" id="com" aria-live="polite">${G.nota || ""}</div>
    <div class="actions">
      ${G.finita ? `<button class="btn pri" id="riv">Analizza la partita</button>${tastoDoc("qdoc")}${tendina(PUNTINI, `<button type="button" id="rivi">Rivincita</button><button type="button" id="nuovap">Nuova partita</button>${vociPgn()}`, "dx ico", "Altro")}` : `
      ${tastoDoc("qdoc")}
      ${tendina(LAMPADINA, aiuto("live", "Analisi delle mie mosse", G.live) + aiuto("val", "Barra di valutazione", G.valuta) + aiuto("tbon", "Tablebase nei finali", G.tbOn), "dx aiuti ico", "Aiuti")}
      ${tendina(PUNTINI, `<button type="button" id="annulla" ${G.pensa || G.mosse.length < 2 ? "disabled" : ""}>Annulla la mossa</button><button type="button" id="resa">Abbandona la partita</button>${G.mosse.length ? vociPgn() : ""}`, "dx ico", "Altro")}`}
    </div>`;
  const sw = (id, fn) => $("#" + id)?.addEventListener("click", (e) => { const on = e.currentTarget.getAttribute("aria-checked") !== "true"; e.currentTarget.setAttribute("aria-checked", on); fn(on); });
  sw("tbon", (on) => { G.tbOn = on; accendiTablebase(on); setTimeout(() => pannelloPartita(G, t), 0); aggiornaTb(G, t); });
  sw("val", (on) => { G.valuta = on; store.set("gioca.mostraValutazione", on); $("#eb").hidden = !on; if (on) aggiornaBarra(G, t); });
  sw("live", (on) => { G.live = on; store.set("gioca.analisiLive", on); setTimeout(() => pannelloPartita(G, t), 0); if (on) prepara(G, t); });
  $("#eb").hidden = !G.valuta;
  $("#qdoc")?.addEventListener("click", () => apriAnalisi(G, t));
  legaPgn(p, () => G.salvata || partitaInCorso(G));
  if (G.finita) {
    $("#riv").onclick = () => apriRevisione(G.salvata, true);
    $("#rivi").onclick = () => rivincita(G);
    $("#nuovap").onclick = () => indietroPasso(menu);
  } else {
    $("#annulla").onclick = () => annulla(G, t);
    $("#resa").onclick = () => { if (confirm("Vuoi abbandonare la partita?")) finePartita(G, G.colore === "w" ? "0-1" : "1-0", "Hai abbandonato.", t); };
  }
  const mv = $("#mv"); if (mv) { mv.scrollTop = mv.scrollHeight; mv.scrollLeft = mv.scrollWidth; }
  if (aperto) p.querySelector(".mnu.aiuti .mnu-b")?.click();   // ridisegnato il pannello, il menu «Aiuti» resta aperto
}

function listaMosse(G) {
  const g = new Chess(G.inizio); let h = ""; let n = parseInt(G.inizio.split(" ")[5] || "1", 10);
  if (G.inizio.split(" ")[1] === "b" && G.mosse.length) h += `<span class="n">${n}…</span>`;
  G.mosse.forEach((u, i) => {
    const turnoB = g.turn() === "w"; const m = giocaUci(g, u); if (!m) return;
    if (turnoB) h += `<span class="n">${n}.</span>`; else n++;
    const q = G.qual[i]; const c = q && CLASSI[q];
    h += `<button disabled${q ? ` class="c-${q}" title="${esc(nomeClasse(q))}"` : ""}>${esc(it(m.san))}${c && c.simbolo && ["imprecisione", "errore", "grave"].includes(q) ? esc(c.simbolo) : ""}</button>`;
  });
  return h || `<span class="nota">Nessuna mossa ancora.</span>`;
}
const nomeClasse = (q) => CLASSI[q]?.nome || q;

/* ---------- orologio ---------- */
const fmt = (ms) => {
  const s = Math.max(0, ms) / 1000;
  if (s < 20) return `${Math.floor(s)}.${Math.floor((s % 1) * 10)}`;
  const m = Math.floor(s / 60); return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
function disegnaOrologi(G) {
  const mio = G.colore, altro = mio === "w" ? "b" : "w";
  const turno = G.board.game.turn();
  for (const [id, c] of [["#ck-me", mio], ["#ck-opp", altro]]) {
    const e = $(id); if (!e) continue;
    const ms = G.tempo ? G.tempo[c] : null;
    e.dataset.col = c; e.querySelector(".cv").textContent = G.tempo ? fmt(ms) : ""; e.classList.toggle("senza", !G.tempo);
    e.classList.toggle("on", !G.finita && turno === c);
    e.classList.toggle("low", !!G.tempo && ms < 20000);
  }
}
function tick(G, t) {
  if (G.tempo && !G.finita && G.mosse.length >= 2 && G.tempo.ts) {
    const ora = Date.now(); const turno = G.board.game.turn();
    G.tempo[turno] -= ora - G.tempo.ts; G.tempo.ts = ora;
    if (G.tempo[turno] <= 0) {
      G.tempo[turno] = 0; disegnaOrologi(G);
      const perso = turno === G.colore;
      return finePartita(G, turno === "w" ? "0-1" : "1-0", perso ? "Hai finito il tempo." : "L'avversario ha finito il tempo: hai vinto!", t);
    }
  }
  disegnaOrologi(G);
}
function avviaOrologio(G, t) {
  if (G.tempo) G.tempo.ts = Date.now();
  disegnaOrologi(G);
  if (!G.tempo) return;
  G.timer = setInterval(() => { if (!vivi(t) || G.finita) { clearInterval(G.timer); return; } tick(G, t); }, 100);
}
// dopo ogni mossa: incremento a chi ha mosso (dalla seconda mossa di ciascuno) e ripartenza dell'orologio
function dopoMossa(G, col) {
  setTimeout(() => salvaCorso(G), 0);   // dopo che chi chiama ha aggiornato mosse e posizioni
  { const ora = Date.now(); G.tempi.push(ora - (G.tUltimo || ora)); G.tUltimo = ora; }
  if (G.tempo) { if (G.mosse.length > 2) G.tempo[col] += G.tempo.inc; G.tempo.ts = Date.now(); }
  disegnaOrologi(G);
}

/* ---------- qualità delle mie mosse (analisi live con Stockfish) ---------- */
// Un secondo Stockfish solo per il giudizio: così l'analisi profonda non fa aspettare la mossa dell'avversario.
let analista = null;
function getAnalista() { if (!analista) analista = new Motore(); return analista; }
// posizione prima della mia mossa: 3 linee a profondità 14 (stesse regole della Revisione)
function analisiPos(G, fen) {
  if (!G.cache.has(fen)) {
    const g = new Chess(fen);
    G.cache.set(fen, g.game_over() ? Promise.resolve({ terminale: g.in_checkmate() ? "matto" : "patta" }) : analisiGiudizio(getAnalista(), fen).then((linee) => ({ linee })));
  }
  return G.cache.get(fen);
}
// posizione dopo la mia mossa: serve solo se la mossa non è fra le 3 linee
function analisiDopo(G, fen) {
  const k = "d:" + fen;
  if (!G.cache.has(k)) {
    const g = new Chess(fen);
    G.cache.set(k, g.game_over() ? Promise.resolve({ terminale: g.in_checkmate() ? "matto" : "patta" }) : getAnalista().analizza(fen, { depth: 14, multipv: 1, nuova: false }).then((r) => r.linee[0]));
  }
  return G.cache.get(k);
}
// tocca a me: si analizza già la posizione di partenza, così la valutazione della mia mossa è immediata
function prepara(G, t) { if (G.live && !G.finita) analisiPos(G, G.board.game.fen()).catch(() => {}); }

const FRASE_TEMA = {
  matto: "permette un matto", forchetta: "permette una forchetta", inchiodatura: "permette un'inchiodatura", scoperta: "permette uno scacco di scoperta",
  "pezzo-in-presa": "lascia un pezzo in presa", "scambio-sfavorevole": "porta a uno scambio sfavorevole", finale: "sciupa il finale", posizionale: "peggiora la posizione",
};
/* Giudizio della mia ultima mossa: sotto la scacchiera solo una riga (simbolo, giudizio, mossa, la migliore se era un errore);
   il testo completo e il «Perché?» stanno nella finestra che si apre col tasto a forma di documento accanto ad «Aiuti». */
function impostaGiudizio(G, { classe, c, san, riga, perche, meglio }) {
  G.qinfo = { classe, nome: c.nome, simbolo: c.simbolo || "✓", san, riga, perche };
  G.qhtml = `<div class="qcard qbreve q-${classe}"><span class="qb">${esc(c.simbolo || "✓")}</span><b>${esc(c.nome)}</b><span class="qm">${esc(san)}${meglio ? ` · meglio <b>${esc(meglio)}</b>` : ""}</span></div>`;
}
function apriAnalisi(G, t) {
  const q = G.qinfo, an = G.live && q;
  apriDocumento(`${an ? `<div class="gq-testa q-${q.classe}"><span class="qb">${esc(q.simbolo)}</span><h2>${esc(q.nome)}</h2><span class="qm">${esc(q.san)}</span></div>
    <div class="gq-corpo"><p>${esc(q.riga)}</p>${q.perche ? `<button class="btn" id="qperche">Perché?</button><div class="spiega" id="qsp"></div>` : ""}</div>` : ""}
    <div class="gq-testa"><h2>Mosse</h2></div><div class="gq-corpo"><div class="moves gq-mosse">${listaMosse(G)}</div></div>`,
  (d) => d.querySelector("#qperche")?.addEventListener("click", (e) => { e.currentTarget.hidden = true; qPerche(G, t); }));
}

async function valutaUtente(G, t, fenPrima, uci, fenDopo, indice) {
  if (!G.live) return;
  // finché il motore non ha finito niente giudizio: una riga «Analisi in corso…» al suo posto
  G.qhtml = `<div class="qcard qbreve q-attesa"><span class="qb">…</span><span class="qm">Analisi in corso</span></div>`;
  if (contaPezzi(fenPrima) <= 7 && await valutaConTb(G, t, fenPrima, uci, fenDopo, indice)) return;
  try {
    const a = await analisiPos(G, fenPrima);
    let gd = giudica(a.linee, uci);
    let b = null;
    if (!gd) { b = await analisiDopo(G, fenDopo); gd = giudica(a.linee, uci, b); }
    if (!vivi(t) || G.mosse[indice] !== uci) return;
    const { classe, migliore } = gd;
    G.qual[indice] = classe;
    const c = CLASSI[classe]; const san = it(sanDa(fenPrima, uci));
    const dopo = parolaValutazione(gd.cpDopo ?? 0, gd.mattoDopo);
    let riga;
    if (classe === "migliore") riga = `La prima scelta del motore. ${dopo.replace(/^./, (x) => x.toUpperCase())}.`;
    else if (classe === "ottima" || classe === "buona") riga = `${dopo.replace(/^./, (x) => x.toUpperCase())}. Il motore preferiva ${it(sanDa(fenPrima, migliore))}.`;
    else {
      if (!b && !new Chess(fenDopo).game_over()) b = await analisiDopo(G, fenDopo);   // la replica serve per il tema dell'errore
      if (!vivi(t) || G.mosse[indice] !== uci) return;
      const tema = b?.mosse ? temaErrore(fenPrima, uci, b.mosse[0], b.mosse) : null;
      const frase = FRASE_TEMA[tema];
      riga = `Era meglio ${it(sanDa(fenPrima, migliore))}: la valutazione passa da ${parolaValutazione(gd.cpPrima ?? 0, gd.mattoPrima)} a ${dopo}.${frase ? ` La tua mossa ${frase}.` : ""}`;
      G.q = { fenPrima, uci, migliore };
    }
    const perche = !["migliore", "ottima", "buona"].includes(classe);
    impostaGiudizio(G, { classe, c, san, riga, perche, meglio: perche ? it(sanDa(fenPrima, migliore)) : "" });
    pannelloPartita(G, t);
  } catch (e) { console.error(e); G.qhtml = ""; }
}
async function qPerche(G, t) {
  const box = document.getElementById("qsp"); if (!box || !G.q) return;
  box.innerHTML = `<p class="nota carica">Sto confrontando le due mosse…</p>`;
  try {
    const sp = await spiega(getMotore(), G.q.fenPrima, G.q.migliore, G.q.uci, { maia: (f) => rete(G.liv || 1500).then((n) => probabilita(n, new Chess(f), null)), livelloMaia: G.liv || 1500 });
    if (!vivi(t)) return;
    const l = sp.lezione;
    const qsp = document.getElementById("qsp"); if (!qsp) return;
    qsp.innerHTML = sp.paragrafi.map((x) => `<p>${esc(x)}</p>`).join("") + (l ? `<p class="callout">${l.href ? `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}</p>` : "");
  } catch (e) { console.error(e); if (document.getElementById("qsp")) document.getElementById("qsp").innerHTML = `<p class="errore-msg">Non sono riuscito a completare il confronto.</p>`; }
}

/* ---------- finali con pochi pezzi: tablebase ---------- */
// ordine dei risultati per chi muove; le parole sono dal punto di vista di chi gioca
const ORD_TB = { loss: 0, "maybe-loss": 0, "blessed-loss": 1, draw: 2, "cursed-win": 2, "maybe-win": 3, win: 4 };
const PAROLA_MIA = { win: "vinta per te", "maybe-win": "vinta per te", "cursed-win": "patta (vincerla richiederebbe più di 50 mosse)", draw: "patta", "blessed-loss": "patta (ti salva la regola delle 50 mosse)", "maybe-loss": "persa per te", loss: "persa per te" };
const COLORE_TB = (c) => (ORD_TB[c] >= 3 ? "ok" : ORD_TB[c] <= 0 ? "bad" : "pari");

// Mossa dell'avversario nei finali con 7 pezzi o meno. Maia e Stockfish giocano sempre la tablebase;
// gli avversari deboli solo se la partita è partita da una posizione scelta (allenamento sui finali).
async function mossaFinale(G, fen) {
  if (contaPezzi(fen) > 7) return null;
  if (G.opp.debole && G.inizio === START) return null;
  const tb = await interrogaTb(fen);
  if (tb?.mosse?.length) return tb.mosse[0].uci;
  // senza rete: Stockfish a piena forza, che nei finali semplici gioca bene
  if (!G.opp.id.startsWith("sf-2")) return getMotore().mossaAvversario(fen, { elo: null, movetime: 700 });
  return null;
}

// Riquadro con il risultato esatto (o la stima del motore senza rete), aggiornato dopo ogni mossa.
async function aggiornaTb(G, t) {
  const fen = G.board.game.fen();
  const meta = (h) => { const m = $("#bmeta"); if (m) m.innerHTML = h; };
  if (!G.tbOn || G.finita || contaPezzi(fen) > 7) { meta(""); if (G.tbhtml) { G.tbhtml = ""; pannelloPartita(G, t); } return; }
  const tb = await interrogaTb(fen);
  if (!vivi(t) || G.board.game.fen() !== fen) return;
  const mioTurno = G.board.game.turn() === G.colore;
  let html;
  if (tb?.cat) {
    const cat = mioTurno ? tb.cat : invertiTb(tb.cat);
    const n = tb.dtm != null ? Math.ceil(Math.abs(tb.dtm) / 2) : null;
    const extra = n && ORD_TB[cat] >= 3 ? ` Matto in ${n} ${n === 1 ? "mossa" : "mosse"} con il gioco perfetto.` : n && ORD_TB[cat] <= 0 ? ` L'avversario dà matto in ${n} con il gioco perfetto.` : "";
    meta(`<span class="tbmini ${COLORE_TB(cat)}">Tablebase: ${esc(PAROLA_MIA[cat].split(" (")[0])}</span>`);
    html = `<div class="tbcard ${COLORE_TB(cat)}"><span class="tbt">Tablebase</span><b>${esc(PAROLA_MIA[cat] || cat)}</b><small>Risultato esatto: con ${contaPezzi(fen)} pezzi ogni posizione è già stata calcolata.${extra}</small></div>`;
  } else {
    let a; try { a = await analisiPos(G, fen); } catch { return; }
    if (!vivi(t) || G.board.game.fen() !== fen || a.terminale) return;
    a = a.linee[0];
    const cp = a.cp ?? 0, cat0 = a.matto != null ? (a.matto > 0 ? "win" : "loss") : cp >= 250 ? "win" : cp <= -250 ? "loss" : "draw";
    const cat = mioTurno ? cat0 : invertiTb(cat0);
    meta(`<span class="tbmini ${COLORE_TB(cat)}">Stima: ${esc(PAROLA_MIA[cat])}</span>`);
    html = `<div class="tbcard ${COLORE_TB(cat)}"><span class="tbt">Stima</span><b>${esc(PAROLA_MIA[cat])}</b><small>Senza connessione la tablebase non risponde: questa è la stima di Stockfish, che nei finali può sbagliare.</small></div>`;
  }
  if (html !== G.tbhtml) { G.tbhtml = html; pannelloPartita(G, t); }
}

// Qualità della mia mossa giudicata dalla tablebase: conta solo se il risultato cambia. Restituisce false se non risponde.
async function valutaConTb(G, t, fenPrima, uci, fenDopo, indice) {
  const [a, b] = await Promise.all([interrogaTb(fenPrima), new Chess(fenDopo).game_over() ? Promise.resolve(null) : interrogaTb(fenDopo)]);
  if (!a?.cat || !a.mosse?.length) return false;
  const gDopo = new Chess(fenDopo);
  const catDopo = gDopo.in_checkmate() ? "win" : gDopo.game_over() ? "draw" : b?.cat ? invertiTb(b.cat) : null;
  if (!catDopo) return false;
  if (!vivi(t) || G.mosse[indice] !== uci) return true;
  const migliore = a.mosse[0];
  const calo = ORD_TB[a.cat] - ORD_TB[catDopo];
  const san = it(sanDa(fenPrima, uci) || uci);
  const classe = classeTb(a, uci, catDopo); let riga;
  if (calo <= 0) {
    const lento = classe === "ottima";
    riga = `La tablebase conferma: la posizione resta ${PAROLA_MIA[catDopo]}.${lento ? ` Si vinceva più in fretta con ${it(migliore.san)}.` : ""}`;
  } else {
    riga = `Era ${PAROLA_MIA[a.cat]}, ora è ${PAROLA_MIA[catDopo]}. La mossa giusta era ${it(migliore.san)}.`;
    G.q = { fenPrima, uci, migliore: migliore.uci };
  }
  G.qual[indice] = classe;
  const c = CLASSI[classe];
  const perche = calo > 0;
  impostaGiudizio(G, { classe, c, san, riga, perche, meglio: perche ? it(migliore.san) : "" });
  pannelloPartita(G, t);
  return true;
}

function muoviUtente(G, da, a, t, scelta) {
  if (!vivi(t) || G.finita || G.pensa) return;
  const g = G.board.game;
  const mv = g.moves({ square: da, verbose: true }).find((m) => m.to === a && (!scelta?.promotion || m.promotion === scelta.promotion));
  if (!mv) return;
  eseguiMossa(G, da + a + (mv.promotion || ""), t);
}

function eseguiMossa(G, uci, t) {
  const b = G.board;
  tick(G, t); if (G.finita) return;
  const fenPrima = b.game.fen();
  const m = b.play(uci); if (!m) return;
  G.mosse.push(uci); G.fens.push(b.game.fen()); G.nota = ""; G.qhtml = ""; G.qinfo = null;
  dopoMossa(G, m.color);
  valutaUtente(G, t, fenPrima, uci, b.game.fen(), G.mosse.length - 1);
  b.interactive = false; b.sel = null; b.render();
  const g = b.game;
  if (g.in_checkmate()) return finePartita(G, g.turn() === "w" ? "0-1" : "1-0", `Scacco matto! Vince il ${g.turn() === "w" ? "Nero" : "Bianco"}.`, t);
  if (g.in_stalemate()) return finePartita(G, "1/2-1/2", "Patta per stallo.", t);
  if (g.insufficient_material()) return finePartita(G, "1/2-1/2", "Patta per materiale insufficiente.", t);
  if (g.in_threefold_repetition()) return finePartita(G, "1/2-1/2", "Patta per triplice ripetizione.", t);
  if (g.in_draw()) return finePartita(G, "1/2-1/2", "Patta per la regola delle 50 mosse.", t);
  aggiornaTb(G, t);
  if (g.turn() !== G.colore) muoveAvversario(G, t);
  else { b.interactive = true; b.render(); pannelloPartita(G, t); if (G.valuta) aggiornaBarra(G, t); }
  pannelloPartita(G, t);
}

async function muoveAvversario(G, t) {
  G.pensa = true; pannelloPartita(G, t);
  const fen = G.board.game.fen(); const inizio = Date.now();
  let uci = null;
  try {
    uci = await mossaFinale(G, fen);
    if (uci) { /* finale con pochi pezzi: gioca la tablebase (o Stockfish a piena forza senza rete) */ }
    else if (G.liv) {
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
    G.nota = navigator.onLine ? "Il motore non si è avviato: l'avversario ha giocato una mossa a caso." : "Senza Internet questo avversario non è ancora sul dispositivo: ha giocato una mossa a caso. Scegli un avversario Stockfish, oppure scarica tutto da Impostazioni › App e Internet quando torni in linea.";
  }
  const resto = 650 - (Date.now() - inizio); if (resto > 0) await new Promise((r) => setTimeout(r, resto));
  if (!vivi(t)) return;
  G.pensa = false;
  const b = G.board;
  tick(G, t); if (G.finita) return;
  const m = b.play(uci); if (!m) { G.nota = "Mossa non valida dell'avversario."; return; }
  G.mosse.push(uci); G.fens.push(b.game.fen());
  dopoMossa(G, m.color);
  const g = b.game;
  if (g.in_checkmate()) return finePartita(G, g.turn() === "w" ? "0-1" : "1-0", `Scacco matto! Vince il ${g.turn() === "w" ? "Nero" : "Bianco"}.`, t);
  if (g.in_stalemate()) return finePartita(G, "1/2-1/2", "Patta per stallo.", t);
  if (g.insufficient_material()) return finePartita(G, "1/2-1/2", "Patta per materiale insufficiente.", t);
  if (g.in_threefold_repetition()) return finePartita(G, "1/2-1/2", "Patta per triplice ripetizione.", t);
  if (g.in_draw()) return finePartita(G, "1/2-1/2", "Patta per la regola delle 50 mosse.", t);
  const anticipata = b.takePre();
  b.interactive = true; b.render(); pannelloPartita(G, t);
  prepara(G, t);
  if (G.valuta) aggiornaBarra(G, t);
  aggiornaTb(G, t);
  if (anticipata) setTimeout(() => { if (vivi(t) && !G.finita && !G.pensa && b.game.turn() === G.colore) eseguiMossa(G, anticipata, t); }, 120);
}

// Estrae una mossa dalla distribuzione Maia, scartando le mosse quasi impossibili per una persona.
function scegli(pr, plyCorrente) {
  const ok = pr.filter((x) => x.p >= 0.02); const l = ok.length ? ok : pr.slice(0, 1);
  const z = l.reduce((s, x) => s + x.p, 0); let r = Math.random() * z;
  for (const x of l) { r -= x.p; if (r <= 0) return x.uci; }
  return l[0].uci;
}

function annulla(G, t) {
  if (G.pensa || G.mosse.length < 2) return;
  const n = G.board.game.turn() === G.colore ? 2 : 1;
  G.mosse.splice(-n); G.fens.splice(-n); G.tempi.splice(-n); G.tUltimo = Date.now(); G.qhtml = ""; G.qinfo = null;
  for (const k of Object.keys(G.qual)) if (+k >= G.mosse.length) delete G.qual[k];
  G.board.setFen(G.fens[G.fens.length - 1]); G.board.arrows = []; G.board.interactive = true; G.board.render();
  G.nota = "Mossa annullata."; G.tbhtml = ""; salvaCorso(G); pannelloPartita(G, t);
  if (G.valuta) aggiornaBarra(G, t);
  aggiornaTb(G, t);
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

/* la partita col bot com'è adesso, per copiarne il PGN prima della fine */
function partitaInCorso(G) {
  return { bianco: G.colore === "w" ? "Tu" : G.opp.nome, nero: G.colore === "w" ? G.opp.nome : "Tu", mosse: G.mosse.slice(), fenIniziale: G.inizio === START ? undefined : G.inizio,
    risultato: "*", data: new Date().toISOString().slice(0, 10), origine: "Partita", tempi: G.tempi.map((ms) => Math.round(ms / 1000)), cadenza: G.cadenza };
}

function finePartita(G, risultato, testo, t) {
  G.finita = true; G.pensa = false; G.esito = testo; store.set("gioca.corso", null); { const m = $("#bmeta"); if (m) m.innerHTML = ""; } clearInterval(G.timer); disegnaOrologi(G);
  G.board.interactive = false; G.board.premoveColor = null; G.board.pre = null; G.board.arrows = []; G.board.render();
  const bianco = G.colore === "w" ? "Tu" : G.opp.nome, nero = G.colore === "w" ? G.opp.nome : "Tu";
  const p = { id: "p-" + Date.now(), bianco, nero, mosse: G.mosse.slice(), fenIniziale: G.inizio === START ? undefined : G.inizio, risultato, data: new Date().toISOString().slice(0, 10), origine: "Partita", mio: G.colore, tempi: G.tempi.map((ms) => Math.round(ms / 1000)), cadenza: G.cadenza, perTempo: /tempo/i.test(testo) && risultato !== "1/2-1/2" };
  G.salvata = p;
  store.set("gioca.partite", tieni([p, ...partite()]));
  analizzaInAttesa();   // se non apri la revisione, la partita si analizza da sola appena esci da Gioca
  pannelloPartita(G, t);
  mostraFine({ risultato, mio: G.colore, motivo: motivoDaTesto(testo), bianco, nero, nota: G.titolo ? `Partenza: ${G.titolo}` : "",
    azioni: [
      { t: "Analizza la partita", pri: true, fn: () => apriRevisione(p, true) },
      { t: "Rivincita", fn: () => rivincita(G) },
      { t: "Nuova partita", fn: () => indietroPasso(menu) },
    ] });
}

// Stesse condizioni; dalla posizione iniziale i colori si scambiano (se non erano a caso), da una posizione scelta no.
function rivincita(G) {
  const sc = { ...G.sc };
  if (G.inizio === START && sc.colore !== "r") sc.colore = G.colore === "w" ? "b" : "w";
  nuovaPartita(sc);
}

/* ---------- revisione ---------- */
async function apriRevisione(partita, sostituisci = false) {
  const t = ++token;
  aperte.set("p:" + partita.id, partita);
  passo("#revisione/partita/" + encodeURIComponent(partita.id), sostituisci);
  const salvata = revisioni()[partita.id]?.v === VERSIONE_REV ? revisioni()[partita.id] : null;
  const mio = partita.mio || indovinaColore(partita);
  const oroRev = orologiDi(partita);
  layoutPartita(`${esc(partita.bianco)} – ${esc(partita.nero)}`, true, "grev");
  $("#indietro").onclick = () => { if (R.annulla) R.annulla.v = true; if (R.annulla2) R.annulla2.v = true; indietroPasso(); };
  const orient = mio === "b" ? "b" : "w";
  const R = { partita, mio, idx: -1, annulla: { v: false }, rev: null, vista: "dopo", prova: false, liv: livelloUtente() };
  const board = new Board($("#board"), { fen: partita.fenIniziale || START, orient, });
  R.board = board; R.orologi = oroRev?.some(Number.isFinite) ? oroRev : null;
  { const su = $("#ck-opp .cn"), giu = $("#ck-me .cn"); if (su) su.textContent = orient === "w" ? partita.nero : partita.bianco; if (giu) giu.textContent = orient === "w" ? partita.bianco : partita.nero;
    mettiAvatar($("#ck-opp"), chiE(partita, orient === "w" ? "b" : "w", AVVERSARI)); mettiAvatar($("#ck-me"), chiE(partita, orient, AVVERSARI)); }
  $("#eb").hidden = false;
  board.onMove = (f, to, mv) => provaMossa(R, f, to, t, mv);
  getMotore().avvia().catch(() => {});
  if (salvata) { R.rev = espandi(salvata, partita); mostraRevisione(R, t); approfondisci(R, t); return; }
  /* attesa viva: la scacchiera rigioca la partita al ritmo del motore e a ogni mossa compare il giudizio,
     la lista delle mosse si colora, i contatori salgono, il grafico e la barra di valutazione si muovono */
  const gR = new Chess(partita.fenIniziale || START); const fensR = [gR.fen()]; const mosseR = [];
  for (const u of partita.mosse) { const m = giocaUci(gR, u); if (!m) break; fensR.push(gR.fen()); mosseR.push(m); }
  const numR = (k) => `${Math.floor(k / 2) + 1}${mosseR[k].color === "w" ? "." : "…"}`;
  const conta = Object.fromEntries(Object.keys(CLASSI).map((k) => [k, 0])); const valR = [];
  $("#pannello").innerHTML = `<div class="rv-attesa"><h2>Analisi della partita</h2>
    <div id="rvq"><div class="qcard qbreve"><span class="qb">…</span><span class="qm">Posizione iniziale</span></div></div>
    <div class="barra"><i id="prog"></i></div>
    <div class="rv-conta">${Object.entries(CLASSI).map(([k, c]) => `<span class="q-${k}" id="rvn-${k}"><span class="qb">${esc(c.simbolo || "✓")}</span>${esc(c.nome)}<b>0</b></span>`).join("")}</div>
    <div class="moves rv-vive" id="rvmv"></div></div>`;
  /* i comandi hanno già il loro posto (spenti); il grafico cresce da sinistra mentre l'analisi lavora */
  $("#turn").innerHTML = navRv().replace(/<button /g, "<button disabled ");
  const graficoVivo = (n) => {
    const W = 600, H = 84; const pts = valR.map((v, i) => `${((i / Math.max(1, n)) * W).toFixed(1)},${((1 - v) * H).toFixed(1)}`);
    const fine = ((Math.max(0, valR.length - 1) / Math.max(1, n)) * W).toFixed(1);
    $("#sotto").innerHTML = `<div class="rv-scrub" aria-hidden="true"><svg class="grafico" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><rect width="${W}" height="${H}" fill="var(--eval-nero)" opacity=".85"/>${pts.length ? `<polygon points="0,${H} ${pts.join(" ")} ${fine},${H}" fill="var(--eval-bianco)" opacity=".92"/>` : ""}</svg></div>`;
  };
  graficoVivo(mosseR.length);
  const rev = await rivedi(getMotore(), partita, {
    depth: PROF_REV, annulla: R.annulla, memo: memoAnalisi(partita.id), onMemo: () => salvaMemo(),
    onProgress: (i, n) => { if (!vivi(t)) return; const p = $("#prog"); if (p) p.style.width = pc((i + 1) / (n + 1)) + "%"; },
    onPosizione: (i, n, vb, cl) => {
      if (!vivi(t) || !$("#rvq")) return;
      valR[i] = vb; graficoVivo(n);
      const eb = $("#eb i"); if (eb) eb.style.height = pc(orient === "w" ? vb : 1 - vb) + "%";
      const m = mosseR[i - 1]; if (!m || !cl) return;
      // la mossa appena giudicata scivola sulla scacchiera, col suo giudizio accanto
      board.game = new Chess(fensR[i]); board.last = [m.from, m.to]; board.render();
      const c = CLASSI[cl]; const san = it(m.san);
      $("#rvq").innerHTML = `<div class="qcard qbreve q-${cl} rv-pop"><span class="qb">${esc(c.simbolo || "✓")}</span><b>${esc(c.nome)}</b><span class="qm">${numR(i - 1)} ${esc(san)}</span></div>`;
      const e = $(`#rvn-${cl} b`); if (e) { e.textContent = ++conta[cl]; e.parentNode.classList.remove("su"); void e.offsetWidth; e.parentNode.classList.add("su"); }
      const mv = $("#rvmv"); if (mv) {
        mv.insertAdjacentHTML("beforeend", `${m.color === "w" || i === 1 ? `<span class="n">${numR(i - 1)}</span>` : ""}<button disabled class="c-${cl} rv-pop">${esc(san)}${["imprecisione", "errore", "grave"].includes(cl) ? esc(c.simbolo) : ""}</button>`);
        mv.scrollTop = mv.scrollHeight;
      }
    },
  }).catch((e) => { console.error(e); return null; });
  if (!vivi(t)) {   // uscendo a metà, quello che è fatto resta: si riprende dopo (anche in sottofondo); se era finita si salva
    if (rev) { chiudiMemo(partita.id); rev.mio = mio; store.set("gioca.revisioni", { ...Object.fromEntries(Object.entries(revisioni()).filter(([k]) => k !== partita.id).slice(-(MAX_REVISIONI - 1))), [partita.id]: comprimi(rev) }); }
    else salvaMemo(true);
    return;
  }
  board.setFen(partita.fenIniziale || START);
  if (rev) chiudiMemo(partita.id);
  if (!rev) { $("#pannello").innerHTML = `<h2>Analisi non riuscita</h2><p>Ricarica la pagina e riprova.</p>`; return; }
  rev.mio = mio;
  R.rev = rev;
  store.set("gioca.revisioni", { ...Object.fromEntries(Object.entries(revisioni()).slice(-(MAX_REVISIONI - 1))), [partita.id]: comprimi(rev) });
  if (!partite().some((p) => p.id === partita.id)) store.set("gioca.partite", tieni([{ ...partita, mio }, ...partite()]));
  mostraRevisione(R, t);
  approfondisci(R, t);
}

/* Le partite nuove si analizzano subito a profondità 18. Le revisioni salvate prima, meno profonde, si aprono
   subito e si ripassano a profondità 18 in sottofondo con il secondo Stockfish: alla fine i giudizi si aggiornano e si salvano. */
const PROF_REV = 18;
async function approfondisci(R, t) {
  if ((R.rev.prof || 0) >= PROF_REV) return;
  const ann = { v: false }; R.annulla2 = ann;
  const nota = (x) => { const e = $("#rvprof"); if (e) e.textContent = x; };
  const rev = await rivedi(getAnalista(), R.partita, {
    depth: PROF_REV, annulla: ann,
    onProgress: (i, n) => { if (!vivi(t)) { ann.v = true; return; } nota(`Analisi approfondita in corso: ${i + 1} / ${n + 1}`); },
  }).catch((e) => { console.error(e); return null; });
  if (!vivi(t) || ann.v) return;
  if (!rev) { nota(""); return; }
  rev.mio = R.mio; R.rev = rev;
  store.set("gioca.revisioni", { ...Object.fromEntries(Object.entries(revisioni()).filter(([k]) => k !== R.partita.id).slice(-(MAX_REVISIONI - 1))), [R.partita.id]: comprimi(rev) });
  mostraRevisione(R, t, { idx: R.idx });
}

function indovinaColore(p) {
  if (p.utente) { const u = p.utente.toLowerCase(); if (String(p.bianco).toLowerCase() === u) return "w"; if (String(p.nero).toLowerCase() === u) return "b"; }
  const u = [store.get("gioca.utente.lichess", ""), store.get("gioca.utente.chesscom", "")].map((x) => x.toLowerCase()).filter(Boolean);
  if (u.includes(String(p.bianco).toLowerCase())) return "w";
  if (u.includes(String(p.nero).toLowerCase())) return "b";
  return p.bianco === "Tu" ? "w" : p.nero === "Tu" ? "b" : null;
}

function espandi(c, partita) {
  const g = new Chess(c.fenIniziale); const out = { ...c, plies: [] };
  for (const p of c.plies) { const fenPrima = g.fen(); giocaUci(g, p.uci); out.plies.push({ ...p, fenPrima, fenDopo: g.fen() }); }
  return out;
}

/* Pannello della revisione: in vista solo il riepilogo in una riga, la mossa scelta con il suo giudizio e l'elenco
   delle mosse; parere del maestro, tempo, errori ricorrenti e livello di confronto sono pannelli a comparsa chiusi,
   PGN nel menu «Altro». Su PC il pannello scorre tutto insieme accanto alla scacchiera. */
function mostraRevisione(R, t, { idx = -1 } = {}) {
  const { rev } = R; const p = $("#pannello"); if (!p) return;
  const nome = (c) => (c === "w" ? R.partita.bianco : R.partita.nero);
  const cnt = (c) => rev[c === "w" ? "bianco" : "nero"];
  const ric = temiRicorrenti([rev], R.mio).filter((x) => x.tema !== "generico");
  const nErr = rev.plies.filter((x) => ["errore", "grave"].includes(x.classe) && (!R.mio || x.col === R.mio)).length;
  const pz = (c) => `<span><b>${cnt(c).precisione ?? "–"}%</b>${esc(nome(c))}</span>`;
  p.innerHTML = `<div class="rv-testa">
      <p class="rv-sum" aria-label="Precisione">${pz("w")}${pz("b")}<span class="${nErr ? "rv-err" : "rv-zero"}"><b>${nErr}</b>${nErr === 1 ? "errore" : "errori"}</span></p>
      ${tendina("Altro", vociPgn(), "dx")}</div>
    ${(rev.prof || 0) < PROF_REV ? `<p class="nota rv-prof" id="rvprof">Analisi approfondita in corso…</p>` : ""}
    <div id="dett"></div>
    <div class="moves" id="mv"></div>
    <div class="rv-pieghe">
      ${parereHtml(parere(rev, R.mio, R.partita.risultato), esc, disponibile).replace('<details class="ms" open>', '<details class="ms rv-p">')}
      ${tempoHtml(R)}
      ${ric.length ? `<details class="ms rv-p"><summary>Errori ricorrenti</summary><div class="lista">${ric.map((x) => rigaTema(x, "")).join("")}</div></details>` : ""}
      <details class="ms rv-p"><summary>Il tuo livello</summary>
        <label class="rv-liv">Confronta con un giocatore da
        <select id="liv">${LIVELLI.map((l) => `<option value="${l}"${l === R.liv ? " selected" : ""}>${l}</option>`).join("")}</select></label></details>
    </div>`;
  $("#liv").onchange = (e) => { R.liv = +e.target.value; store.set("gioca.livello", R.liv); };
  p.querySelectorAll("[data-vai]").forEach((b) => b.onclick = () => { vai(R, +b.dataset.vai, t); vediDettaglio(); });
  legaPgn(p.querySelector(".rv-testa"), () => R.partita, () => rev);
  // barra sotto la scacchiera: andamento della partita da trascinare
  $("#sotto").innerHTML = grafico(rev);
  $("#turn").innerHTML = navRv();
  $("#rv-ind").onclick = () => vai(R, Math.max(-1, R.idx - 1), t);
  $("#rv-av").onclick = () => vai(R, Math.min(rev.plies.length - 1, R.idx + 1), t);
  scorrimento(R, t);
  togliTasti?.();
  const tasti = (e) => {
    if (!vivi(t) || !$("#scrub")) { togliTasti?.(); togliTasti = null; return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.("input,select,textarea,[contenteditable]")) return;
    const n = rev.plies.length;
    const k = { ArrowLeft: R.idx - 1, ArrowRight: R.idx + 1, Home: -1, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); vai(R, Math.max(-1, Math.min(n - 1, k)), t);
  };
  document.addEventListener("keydown", tasti);
  togliTasti = () => document.removeEventListener("keydown", tasti);
  // si parte dalla posizione iniziale (mossa 0); dopo l'analisi approfondita si resta sulla mossa che si guardava
  vai(R, Math.min(idx, rev.plies.length - 1), t);
  disegnaMosse(R, t);
}

/* il giudizio della mossa scelta resta in vista nel pannello (che su PC scorre da solo) */
function vediDettaglio() {
  const d = $("#dett"), pan = $("#pannello"); if (!d || !pan) return;
  const a = d.getBoundingClientRect(), b = pan.getBoundingClientRect();
  if (pan.scrollHeight > pan.clientHeight + 4 && (a.top < b.top || a.top > b.bottom - 80)) pan.scrollBy({ top: a.top - b.top - 12, behavior: "smooth" });
  else if (pan.scrollHeight <= pan.clientHeight + 4 && (a.top < 0 || a.top > innerHeight - 120)) d.scrollIntoView({ block: "start", behavior: "smooth" });
}

/* Trascinamento continuo sulla barra: il cursore segue il dito o il mouse senza scatti, la scacchiera passa alla
   mossa più vicina mentre si trascina e, lasciando, il cursore si appoggia sulla mossa con una breve transizione. */
function scorrimento(R, t) {
  const box = $("#scrub"); if (!box) return;
  const n = R.rev.plies.length; if (!n) return;
  const cur = box.querySelector(".rv-cur"), tip = box.querySelector(".rv-tip");
  let tira = false, timer = 0;
  const fraz = (e) => { const r = box.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
  const etich = (k) => { const p = R.rev.plies[k - 1]; return p ? `${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"} ${it(p.san)}` : "Inizio"; };
  const mostraTip = (f) => { tip.textContent = etich(Math.round(f * n)); tip.style.left = `${f * 100}%`; tip.hidden = false; };
  box.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    tira = true; box.setPointerCapture(e.pointerId); box.classList.add("tira");
    muovi(e);
  });
  const muovi = (e) => {
    const f = fraz(e);
    if (!tira) { if (e.pointerType === "mouse") mostraTip(f); return; }
    cur.style.left = `${f * 100}%`; mostraTip(f);
    const i = Math.round(f * n) - 1;
    if (i !== R.idx) {
      vai(R, i, t, { veloce: true });
      clearTimeout(timer); timer = setTimeout(() => { if (vivi(t) && R.idx === i) dettaglio(R, t); }, 140);
    }
  };
  box.addEventListener("pointermove", muovi);
  /* Safari su iPhone: un tocco che parte a ridosso del bordo dello schermo diventa il gesto «indietro»/«avanti»
     e la pagina cambia. Fermarlo sul nascere (solo vicino ai bordi) lascia la barra al trascinamento. */
  box.addEventListener("touchstart", (e) => { const x = e.touches[0]?.clientX ?? 99; if (x < 28 || x > innerWidth - 28) e.preventDefault(); }, { passive: false });
  const fine = (e) => {
    if (!tira) return; tira = false; clearTimeout(timer);
    box.classList.remove("tira"); if (e.pointerType !== "mouse") tip.hidden = true;
    vai(R, Math.round(fraz(e) * n) - 1, t);
  };
  box.addEventListener("pointerup", fine);
  box.addEventListener("pointercancel", (e) => { tira = false; box.classList.remove("tira"); tip.hidden = true; vai(R, R.idx, t); });
  box.addEventListener("pointerleave", () => { if (!tira) tip.hidden = true; });
}

/* «Il tuo tempo»: dove si è speso troppo o troppo poco, agganciato alle mosse della revisione. Solo per le partite giocate qui. */
function tempoHtml(R) {
  const a = analisiTempo(R.rev, R.partita.tempi, R.mio, R.partita.cadenza, R.partita.perTempo);
  if (!a) return "";
  const san = (p) => `<button type="button" class="tm-v" data-vai="${p.i}">${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"}${esc(it(p.san))}</button>`;
  const max = Math.max(...a.mie.map((p) => p.sec), 1), cap = Math.max(20, a.medio * 4);
  const barre = a.mie.map((p) => `<button type="button" class="tm-b ${["errore", "grave"].includes(p.classe) ? "bad" : p.classe === "imprecisione" ? "warn" : "ok"}" data-vai="${p.i}" style="height:${Math.max(6, Math.round(Math.min(p.sec, cap) / Math.min(max, cap) * 100))}%" title="${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"}${esc(it(p.san))}: ${durata(p.sec)}" aria-label="Mossa ${Math.floor(p.i / 2) + 1}: ${durata(p.sec)}"></button>`).join("");
  const info = [], righe = [];
  if (a.perTempo) info.push("Finita per il tempo.");
  if (a.lenteSbagliate.length) righe.push(`<b>Tanto tempo, mossa sbagliata:</b> ${a.lenteSbagliate.slice(0, 3).map((p) => `${san(p)} (${durata(p.sec)})`).join(", ")}`);
  if (a.fretta.length) righe.push(`<b>Troppa fretta:</b> ${a.fretta.slice(0, 3).map((p) => `${san(p)} (${durata(p.sec)})`).join(", ")}`);
  if (a.aperturaPerc >= 40 && a.prime >= 6 && a.mie.length >= a.prime + 4) righe.push(`<b>Apertura lenta:</b> ${a.aperturaPerc}% del tempo nelle prime ${a.prime} mosse`);
  if (!righe.length) righe.push("Tempo ben gestito.");
  return `<details class="tm"><summary>Il tuo tempo</summary>
    <div class="summary"><div><b>${durata(a.tot)}</b><span>usato</span></div><div><b>${durata(a.medio)}</b><span>a mossa</span></div><div><b>${durata(a.piuLunga.sec)}</b><span>la più lunga</span></div></div>
    <div class="tm-barre" role="group" aria-label="Tempo speso per ogni tua mossa: tocca una barra per vedere la mossa">${barre}</div>
    ${[...info, ...righe].map((r) => `<p class="tm-r">${r}</p>`).join("")}</details>`;
}

function primoErrore(R) {
  const e = R.rev.plies.find((p) => ["errore", "grave"].includes(p.classe) && (!R.mio || p.col === R.mio));
  return e ? e.i : -1;
}

const navRv = () => frecce({ tasti: ["ind", "av"], attr: { ind: 'id="rv-ind"', av: 'id="rv-av"' }, mezzo: '<span id="rv-pos" class="frc-pos" aria-live="polite"></span>' });
function grafico(rev) {
  const n = rev.valori.length, W = 600, H = 84;
  const x = (i) => (n > 1 ? (i / (n - 1)) * W : 0), y = (v) => (1 - v) * H;
  const pts = rev.valori.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `0,${H} ${pts} ${W},${H}`;
  const dots = rev.plies.filter((p) => ["errore", "grave"].includes(p.classe)).map((p) => `<circle cx="${x(p.i + 1).toFixed(1)}" cy="${y(p.valBianco).toFixed(1)}" r="4" fill="var(--bad)" vector-effect="non-scaling-stroke"/>`).join("");
  return `<div class="rv-scrub" id="scrub" role="group" aria-label="Andamento della valutazione: sopra il Bianco è meglio, sotto il Nero. Trascina per scorrere la partita.">
    <svg class="grafico" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><rect width="${W}" height="${H}" fill="var(--eval-nero)" opacity=".85"/><polygon points="${area}" fill="var(--eval-bianco)" opacity=".92"/><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="var(--muted)" stroke-dasharray="4 4" stroke-width="1"/>${dots}</svg>
    <i class="rv-cur" aria-hidden="true"></i><span class="rv-tip" hidden></span></div>`;
}

function disegnaMosse(R, t) {
  const mv = $("#mv"); if (!mv) return; let h = "";
  const i0 = R.rev.plies[0];
  if (i0 && i0.col === "b") h += `<span class="mp"><span class="n">1…</span>`;
  R.rev.plies.forEach((p, i) => {
    if (p.col === "w") h += `${i ? "</span>" : ""}<span class="mp"><span class="n">${Math.floor(i / 2 + 1)}.</span>`;
    const c = CLASSI[p.classe];
    const haNota = R.partita.note?.[i] || R.partita.varianti?.[i];
    h += `<button data-i="${i}" class="c-${p.classe}${R.idx === i ? " on" : ""}${haNota ? " ha-n" : ""}" title="${c.nome}${R.partita.tempi && Number.isFinite(R.partita.tempi[p.i]) ? " · " + durata(R.partita.tempi[p.i]) : ""}">${esc(it(p.san))}${c.simbolo && ["imprecisione", "errore", "grave"].includes(p.classe) ? esc(c.simbolo) : ""}</button>`;
  });
  mv.innerHTML = h + (R.rev.plies.length ? "</span>" : "");
  mv.querySelectorAll("button").forEach((b) => b.onclick = () => { vai(R, +b.dataset.i, t); vediDettaglio(); });
}

/* Suono della mossa mostrata (legno, pietra, calcio… e interruttore/volume come in Impostazioni › Suoni).
   Un passo o un salto: un solo suono all'arrivo. Trascinando la barra: al massimo un suono ogni 110 ms,
   così passando sopra molte mosse non parte una raffica. Nessun suono se la posizione non cambia. */
let ultimoSuono = 0;
function suonoMossa(R, prima, i, veloce) {
  if (i === prima) return;
  const ora = performance.now();
  if (veloce && ora - ultimoSuono < 110) return;
  ultimoSuono = ora;
  const p = R.rev.plies[i >= 0 ? i : prima];
  Sound.play(i > prima && p && /x/.test(p.san) ? "capture" : "move");
}

function vai(R, i, t, { veloce = false } = {}) {
  const prima = R.idx;
  R.idx = i; R.vista = "dopo"; R.prova = false;
  const b = R.board; const p = R.rev.plies[i];
  b.interactive = false; b.arrows = [];
  if (p) {
    b.game = new Chess(p.fenDopo); b.sel = null; b.pre = null; b.last = [p.uci.slice(0, 2), p.uci.slice(2, 4)];
    // un passo in avanti: il pezzo scivola sulla casa invece di comparire
    if (i === prima + 1) { const g = new Chess(p.fenPrima), m = giocaUci(g, p.uci); if (m) b.anim = [m.from, m.to, m.captured && !m.flags.includes("e") ? (m.color === "w" ? "b" : "w") + m.captured : null]; }
  } else { b.game = new Chess(R.rev.fenIniziale); b.last = null; b.sel = null; b.pre = null; }
  b.render();
  suonoMossa(R, prima, i, veloce);
  const n = R.rev.plies.length;
  const box = document.getElementById("scrub");
  if (box && !box.classList.contains("tira")) box.querySelector(".rv-cur").style.left = `${((i + 1) / Math.max(1, n)) * 100}%`;
  const pos = document.getElementById("rv-pos"); if (pos) pos.textContent = p ? `Mossa ${Math.floor(p.i / 2) + 1}` : "Inizio";
  const ind = document.getElementById("rv-ind"), av = document.getElementById("rv-av");
  if (ind) ind.disabled = i < 0; if (av) av.disabled = i >= n - 1;
  aggiornaMosse(R);
  barraRevisione(R);
  orologiRevisione(R);
  if (!veloce) dettaglio(R, t);
}

/* Barra di valutazione accanto alla scacchiera: la parte chiara è il Bianco e sta dal lato del Bianco sulla scacchiera
   (sotto se la scacchiera è dritta, sopra se è capovolta). Numero piccolo dal lato di chi sta meglio. */
function barraRevisione(R) {
  const eb = document.getElementById("eb"); if (!eb || !R.rev) return;
  const k = R.idx + 1, pl = R.rev.plies, v = R.rev.valori[k] ?? 0.5;
  const giu = R.board.orient !== "b"; // il Bianco in basso
  eb.classList.toggle("ev-su", !giu);
  eb.querySelector("i").style.height = pc(v) + "%";
  // valore dal punto di vista del Bianco: cp/matto della posizione k (dalla mossa successiva), oppure fine partita
  let cp = null, matto = null, testo;
  const fen = k < pl.length ? pl[k].fenPrima : pl.length ? pl[pl.length - 1].fenDopo : R.rev.fenIniziale;
  const g = new Chess(fen), segno = g.turn() === "w" ? 1 : -1;
  if (g.in_checkmate()) testo = g.turn() === "w" ? "0-1" : "1-0";
  else if (g.game_over()) testo = "½";
  else if (k < pl.length && (pl[k].cpPrima != null || pl[k].mattoPrima != null)) { cp = pl[k].cpPrima != null ? pl[k].cpPrima * segno : null; matto = pl[k].mattoPrima != null ? pl[k].mattoPrima * segno : null; }
  else { const q = Math.min(0.999, Math.max(0.001, v)); cp = -Math.log(2 / (2 * q) - 1) / 0.00368208; } // inverso di winProb
  if (!testo) {
    if (matto != null) testo = "M" + Math.abs(matto);
    else { const a = Math.abs(cp) / 100; testo = a >= 9.95 ? String(Math.round(a)) : a.toFixed(1); }
  }
  const biancoMeglio = matto != null ? matto > 0 : testo === "1-0" ? true : testo === "0-1" ? false : (cp ?? 0) >= 0;
  const n = eb.querySelector(".ev-n");
  n.textContent = testo;
  // il numero sta sul pezzo di barra di chi è avanti, quindi dal suo lato
  n.classList.toggle("ev-b", biancoMeglio);
  n.classList.toggle("ev-alto", biancoMeglio !== giu);
  const segnoT = testo === "½" || /-/.test(testo) ? "" : biancoMeglio ? "+" : "−";
  eb.title = testo === "½" ? "Patta" : /-/.test(testo) ? `Finita ${testo}` : `${biancoMeglio ? "Bianco" : "Nero"} ${matto != null ? "matta in " + Math.abs(matto) : segnoT + testo}`;
}

/* evidenzia la mossa corrente senza ridisegnare l'elenco */
function aggiornaMosse(R) {
  const mv = $("#mv"); if (!mv) return;
  mv.querySelector("button.on")?.classList.remove("on");
  mv.querySelector(`button[data-i="${R.idx}"]`)?.classList.add("on");
}

function dettaglio(R, t) {
  const d = $("#dett"); if (!d) return; const p = R.rev.plies[R.idx];
  if (!p) {
    const e = primoErrore(R);
    d.innerHTML = notePgnHtml(R, -1) + (e >= 0 ? `<div class="actions"><button type="button" class="btn" id="primo">Vai al primo errore</button></div>` : "");
    const b = $("#primo"); if (b) b.onclick = () => { vai(R, e, t); vediDettaglio(); };
    return;
  }
  const c = CLASSI[p.classe]; const num = `${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"}`;
  const miglioreSan = p.migliore ? sanDa(p.fenPrima, p.migliore) : null;
  const tbTesto = p.tb && p.tb.prima !== p.tb.dopo ? `Tablebase: da ${paroleTb(p.tb.prima)} a ${paroleTb(p.tb.dopo)}.` : "";
  const eq = p.migliore === p.uci;
  d.innerHTML = `<div class="callout" style="margin-top:14px">
      <span class="tag ${c.colore === "bad" ? "bad" : c.colore === "warn" ? "warn" : "ok"}">${c.nome}</span>
      <b>${num} ${esc(it(p.san))}${esc(R.partita.segni?.[R.idx] || "")}</b>
      ${eq ? (p.classe === "migliore" ? "" : "<p>La mossa del motore.</p>") : miglioreSan ? `<p>Meglio <b>${esc(it(miglioreSan))}</b> · prima: ${esc(parolaValutazione(p.cpPrima, p.mattoPrima))}</p>` : ""}${tbTesto ? `<p>${esc(tbTesto)}</p>` : ""}
    </div>${notePgnHtml(R, R.idx, p.fenPrima)}
    <div class="actions">
      ${!eq && miglioreSan ? `<button class="btn pri" id="perche">Perché ${esc(it(miglioreSan))}?</button>` : `<button class="btn" id="perche">Perché funziona?</button>`}
      ${tendina("Altro", `${!eq && miglioreSan ? `<button type="button" id="mostra">Mostra la migliore</button>` : ""}<button type="button" id="prova">Prova un'altra mossa</button><button type="button" id="studia">Salva da studiare</button><button type="button" id="daqui">Gioca da qui</button>`, "dx")}
    </div>
    <div class="spiega" id="spiega" aria-live="polite"></div>`;
  legaVarianti(R, d);
  $("#perche").onclick = () => chiediPerche(R, p, t);
  $("#mostra")?.addEventListener("click", () => { R.vista = "prima"; R.board.setFen(p.fenPrima); R.board.last = null; R.board.arrows = [[p.migliore.slice(0, 2), p.migliore.slice(2, 4)]]; R.board.render(); });
  $("#studia").onclick = () => {
    const origine = { id: R.partita.id, titolo: `${R.partita.bianco} – ${R.partita.nero}`, mossa: `${num}${it(p.san)}` };
    moduloSalva($("#spiega"), { fen: p.fenPrima, origine, tema: ["errore", "grave", "imprecisione"].includes(p.classe) && p.tema && p.tema !== "generico" ? p.tema : null, apri: (s) => { if (R.annulla) R.annulla.v = true; studia(s, R.partita); } });
    $("#spiega").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  $("#daqui").onclick = () => { if (R.annulla) R.annulla.v = true; nuovaPartita({ colore: p.col, opp: store.get("gioca.avversario", "deb-800"), partenza: "fen", fen: p.fenPrima, titolo: "Dalla tua partita", tempo: "inf" }); };
  $("#prova").onclick = () => { R.prova = true; R.board.setFen(p.fenPrima); R.board.last = null; R.board.arrows = []; R.board.interactive = true; R.board.render(); $("#spiega").innerHTML = `<p class="nota">Tocca a te: gioca la tua mossa.</p>`; };
}

/* Commenti e varianti di un PGN importato: la nota dopo la mossa k e le altre mosse possibili al posto della mossa k.
   Ogni mossa di una variante è un tasto: la scacchiera mostra la posizione, le frecce riportano alla partita. */
function notePgnHtml(R, k, fenPrima) {
  const P = R.partita, nota = P.note?.[k], vv = k >= 0 ? P.varianti?.[k] || [] : [];
  if (!nota && !vv.length) return "";
  return `<div class="rv-pgn">${nota ? `<p class="rv-nota">${esc(nota)}</p>` : ""}${vv.map((v) => `<p class="rv-var">${lineaHtml(fenPrima, v)}</p>`).join("")}</div>`;
}
function lineaHtml(fen, L) {
  const g = new Chess(fen); let h = "", num = true;
  L.mosse.forEach((u, k) => {
    const prima = g.fen(), m = giocaUci(g, u); if (!m) return;
    const n = Math.floor(prima.split(" ")[5] || 1);
    h += `<button type="button" class="rv-vm" data-fen="${esc(g.fen())}" data-u="${m.from}${m.to}">${m.color === "w" ? n + "." : num ? n + "…" : ""}${esc(it(m.san))}${esc(L.segni?.[k] || "")}</button> `;
    num = false;
    if (L.note?.[k]) { h += `<span class="rv-vn">${esc(L.note[k])}</span> `; num = true; }
    for (const v of L.varianti?.[k] || []) { h += `<span class="rv-vs">(${lineaHtml(prima, v)})</span> `; num = true; }
  });
  return h.trim();
}
function legaVarianti(R, box) {
  box.querySelectorAll(".rv-vm").forEach((b) => b.onclick = () => {
    R.vista = "variante"; R.prova = false;
    const u = b.dataset.u;
    R.board.game = new Chess(b.dataset.fen); R.board.sel = null; R.board.pre = null; R.board.arrows = [];
    R.board.interactive = false; R.board.last = [u.slice(0, 2), u.slice(2, 4)]; R.board.render();
    Sound.play(/x/.test(b.textContent) ? "capture" : "move");
    box.querySelector(".rv-vm.on")?.classList.remove("on"); b.classList.add("on");
  });
}
/* Orologi sopra e sotto la scacchiera in revisione: il tempo che ciascuno aveva alla mossa mostrata
   (l'ultimo valore del suo orologio fino a lì; all'inizio la cadenza). Acceso quello di chi deve muovere. */
function orologiRevisione(R) {
  const O = R.orologi; if (!$("#ck-me")) return;
  const ini = /^(\d+)\+/.exec(R.partita.cadenza || "");
  const resta = (c) => { if (!O) return null; for (let k = R.idx; k >= 0; k--) if (R.rev.plies[k]?.col === c && Number.isFinite(O[k])) return O[k]; return ini && +ini[1] ? +ini[1] * 60 : null; };
  const turno = R.rev.plies[R.idx + 1]?.col ?? (R.rev.plies[R.idx]?.col === "w" ? "b" : "w");
  const giu = R.board.orient === "b" ? "b" : "w";
  for (const [id, c] of [["#ck-me", giu], ["#ck-opp", giu === "w" ? "b" : "w"]]) {
    const e = $(id), s = resta(c);
    e.dataset.col = c; e.classList.toggle("senza", !O);
    e.querySelector(".cv").textContent = !O ? "" : s == null ? "–" : fmt(s * 1000);
    e.classList.toggle("on", !!O && turno === c);
    e.classList.toggle("low", s != null && s < 20);
  }
}

const paroleTb = (c) => ({ win: "vinta", "cursed-win": "vinta ma patta per la regola delle 50 mosse", draw: "patta", "blessed-loss": "persa ma patta per la regola delle 50 mosse", loss: "persa" }[c] || c);
function sanDa(fen, uci) { const g = new Chess(fen); const m = giocaUci(g, uci); return m ? m.san : null; }

function maiaPer(R) { return (fen) => rete(R.liv).then((n) => probabilita(n, new Chess(fen), null)); }

async function chiediPerche(R, p, t) {
  const box = $("#spiega"); box.innerHTML = `<p class="nota carica">Confronto…</p>`;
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
  } catch (e) { console.error(e); if (vivi(t)) box.innerHTML = `<p class="errore-msg">Confronto non riuscito. Riprova.</p>`; }
}

function mostraSpiegazione(box, sp, aggiungi = false) {
  const html = sp.paragrafi.map((x) => `<p>${esc(x)}</p>`).join("");
  const l = sp.lezione;
  const link = l ? `<p class="callout">${l.href ? `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}${l.puzzle ? ` · <a class="lnk" href="${l.puzzle}">Esercizi su questo tema</a>` : ""}</p>` : "";
  box.innerHTML = (aggiungi ? box.innerHTML : "") + html + link;
}

async function provaMossa(R, da, a, t, scelta) {
  if (!vivi(t) || !R.prova) return;
  const p = R.rev.plies[R.idx]; if (!p) return;
  const g = R.board.game; const mv = g.moves({ square: da, verbose: true }).find((m) => m.to === a && (!scelta?.promotion || m.promotion === scelta.promotion)); if (!mv) return;
  const uci = da + a + (mv.promotion || "");
  R.board.interactive = false;
  const box = $("#spiega"); box.innerHTML = `<p class="nota carica">Confronto…</p>`;
  R.board.play(uci); R.board.arrows = [];
  const ref = p.migliore || p.uci;
  if (uci === ref) { box.innerHTML = `<p><b>Esatto:</b> è la mossa migliore.</p>`; R.board.interactive = false; return; }
  try {
    const sp = await spiega(getMotore(), p.fenPrima, ref, uci, { maia: maiaPer(R), livelloMaia: R.liv });
    if (!vivi(t)) return;
    mostraSpiegazione(box, sp);
    box.insertAdjacentHTML("beforeend", `<div class="actions"><button class="btn" id="ancora">Prova un'altra mossa</button></div>`);
    $("#ancora").onclick = () => { R.board.setFen(p.fenPrima); R.board.last = null; R.board.interactive = true; R.board.render(); box.innerHTML = ""; };
  } catch (e) { console.error(e); box.innerHTML = `<p class="errore-msg">Confronto non riuscito. Riprova.</p>`; }
}

/* Chiamata all'avvio, quando l'app è ferma: prepara l'elenco delle aperture da cui partire, così Gioca compare già completa */
export function preparaMenu() { return apertureDaGiocare().catch(() => {}); }
