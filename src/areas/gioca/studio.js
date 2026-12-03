/* «Posizioni da studiare»: dalla revisione di una partita si salva una posizione con una domanda scritta.
   Poi, nella posizione: la Biblioteca risponde (risposta breve dalle domande e risposte + i passaggi più vicini),
   il giocatore sceglie la sua mossa sulla scacchiera e scrive il suo ragionamento, e solo alla fine lo confronta
   con Stockfish. Si salva in gioca.studi (quindi anche nel salvataggio e nella sincronizzazione). */
import { Chess } from "chess.js";
import { Board } from "../../core/board.js";
import { store } from "../../core/store.js";
import { it } from "../../core/notation.js";
import { menu as tendina } from "../../core/menu.js";
import { trovaDubbio, SICURA } from "../../core/dubbi.js";
import { trovaPassaggi } from "../../core/passaggi.js";
import { spiega, parolaValutazione, lineaTesto } from "./spiega.js";
import { giocaUci, ETICHETTE_TEMI } from "./motivi.js";
import { miniScacchiera } from "./posizioni.js";
import { rigaChiMuove, scriviChiMuove } from "../../core/chimuove.js";

const CHIAVE = "gioca.studi", MAX = 60, VICINA = .58;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const studi = () => store.get(CHIAVE, []);
const salvaTutti = (l) => store.set(CHIAVE, l.slice(0, MAX));
function aggiorna(id, cambi) { const l = studi(); const i = l.findIndex((x) => x.id === id); if (i < 0) return null; l[i] = { ...l[i], ...cambi }; salvaTutti(l); return l[i]; }

/** Nuova posizione da studiare. origine: { id partita, titolo «Tu – Maia 1500», mossa «12…Cf6» }. */
export function salvaStudio({ fen, domanda = "", origine = null, tema = null }) {
  const l = studi();
  const gia = l.find((x) => x.fen === fen && x.origine?.id === origine?.id);
  if (gia) { if (domanda.trim() && domanda.trim() !== gia.domanda) return aggiorna(gia.id, { domanda: domanda.trim() }); return gia; }
  const s = { id: "s-" + Date.now(), fen, domanda: domanda.trim(), mossa: null, analisi: "", quando: new Date().toISOString().slice(0, 10), origine, tema, confronto: null };
  salvaTutti([s, ...l]);
  return s;
}
export function eliminaStudio(id) { salvaTutti(studi().filter((x) => x.id !== id)); }

/* Riga per l'elenco nel menu di Gioca */
export function rigaStudio(s) {
  const col = s.fen.split(" ")[1] === "b" ? "b" : "w";
  const stato = s.confronto ? "confrontata con Stockfish" : s.mossa || s.analisi ? "analisi iniziata" : "da analizzare";
  return `<div class="voce st-voce">${miniScacchiera(s.fen, col)}<div><b>${esc(s.domanda || "Posizione senza domanda")}</b><small>${esc([s.origine?.titolo, s.origine?.mossa && "prima di " + s.origine.mossa].filter(Boolean).join(", "))}${s.origine ? " · " : ""}${stato}</small></div><button class="btn" data-studio="${esc(s.id)}">Apri</button></div>`;
}

/* Riquadro dentro la revisione: si scrive la domanda e si salva. */
export function moduloSalva(box, { fen, origine, tema, apri }) {
  const gia = studi().find((x) => x.fen === fen && x.origine?.id === origine?.id);
  box.innerHTML = `<div class="st-salva"><label class="etich" for="st-q">La tua domanda su questa posizione</label>
    <textarea id="st-q" rows="2" placeholder="Che cosa non ti è chiaro? Per esempio: perché qui non potevo prendere il pedone?">${esc(gia?.domanda || "")}</textarea>
    <p class="nota">Si salva la posizione prima di ${esc(origine?.mossa || "questa mossa")}. Poi cerchi la risposta nella Biblioteca, scrivi la tua analisi e la confronti con Stockfish.</p>
    <div class="actions"><button class="btn pri" id="st-ok">${gia ? "Aggiorna e studia" : "Salva e studia"}</button><button class="btn" id="st-dopo">Salva per dopo</button></div></div>`;
  const q = box.querySelector("#st-q"); q.focus();
  const salva = () => salvaStudio({ fen, domanda: q.value, origine, tema });
  box.querySelector("#st-ok").onclick = () => apri(salva());
  box.querySelector("#st-dopo").onclick = () => { salva(); box.innerHTML = `<p class="nota">Posizione salvata. La trovi in Gioca, sotto «Posizioni da studiare».</p>`; };
}

/**
 * Apre una posizione da studiare. dep: { el, layout(titolo), motore(), indietro(), giocaDa(fen, colore), vivo() }
 */
export function apriStudio(s0, dep) {
  let s = s0;
  const $ = (q) => dep.el.querySelector(q);
  dep.layout("Posizione da studiare");
  $("#indietro").onclick = () => dep.indietro();
  const g0 = new Chess(s.fen), col = g0.turn();
  const board = new Board($("#board"), { fen: s.fen, orient: col, onRender: (b) => scriviChiMuove($("#st-chi"), b.game.turn()) });
  board.interactive = true; board.render();
  const da = s.origine ? `${esc(s.origine.titolo || "")}${s.origine.mossa ? `, prima di ${esc(s.origine.mossa)}` : ""}` : "";
  $("#pannello").insertAdjacentHTML("beforebegin", rigaChiMuove('id="st-chi"'));
  $("#pannello").innerHTML = `${da ? `<p class="nota st-da">Dalla partita ${da}${s.tema && ETICHETTE_TEMI[s.tema] ? ` · tema: ${esc(ETICHETTE_TEMI[s.tema])}` : ""}</p>` : ""}
    <label class="etich" for="st-dom">La tua domanda</label>
    <textarea id="st-dom" rows="2" placeholder="Che cosa non ti è chiaro in questa posizione?">${esc(s.domanda)}</textarea>
    <section class="st-sez"><h2>Che cosa dice la Biblioteca</h2><div id="st-bib" aria-live="polite"></div></section>
    <section class="st-sez"><h2>La tua analisi</h2>
      <div class="etich">La tua mossa</div><div id="st-mossa" class="st-mossa"></div>
      <label class="etich" for="st-an">Il tuo ragionamento</label>
      <textarea id="st-an" placeholder="Minacce, piani, varianti che hai calcolato. Scrivi prima di guardare Stockfish.">${esc(s.analisi)}</textarea>
      <p class="nota" id="st-salvato" aria-live="polite"></p>
      <div class="actions"><button class="btn pri" id="st-conf">Confronta con Stockfish</button>
        ${tendina("Altro", `<button type="button" id="st-gioca">Gioca da qui contro il computer</button><button type="button" id="st-fen">Copia la FEN</button><button type="button" id="st-del">Elimina la posizione</button>`, "dx")}</div>
    </section>
    <section class="st-sez" id="st-sf"${s.confronto ? "" : " hidden"}><h2>Il confronto con Stockfish</h2><div id="st-sfc" aria-live="polite"></div></section>`;

  /* ---- la tua mossa: si gioca sulla scacchiera ---- */
  const mossaSan = (u) => { const m = u && giocaUci(new Chess(s.fen), u); return m ? m.san : null; };
  const disegnaMossa = () => {
    const san = mossaSan(s.mossa);
    $("#st-mossa").innerHTML = san ? `<b>${esc(it(san))}</b><button type="button" class="btn" id="st-cambia">Cambia mossa</button>` : `<span class="nota">Gioca sulla scacchiera la mossa che sceglieresti.</span>`;
    $("#st-cambia")?.addEventListener("click", () => { s = aggiorna(s.id, { mossa: null }) || s; board.setFen(s.fen); board.last = null; board.interactive = true; board.render(); disegnaMossa(); });
  };
  const mostraMia = () => { const g = new Chess(s.fen); if (s.mossa && giocaUci(g, s.mossa)) { board.setFen(g.fen()); board.last = [s.mossa.slice(0, 2), s.mossa.slice(2, 4)]; board.interactive = false; } else { board.setFen(s.fen); board.last = null; board.interactive = true; } board.render(); };
  mostraMia();
  board.onMove = (f, to, scelta) => {
    const g = new Chess(s.fen); const mv = g.moves({ square: f, verbose: true }).find((m) => m.to === to && (!scelta?.promotion || m.promotion === scelta.promotion)); if (!mv) return;
    const u = f + to + (mv.promotion || "");
    board.interactive = false; board.play(u);
    s = aggiorna(s.id, { mossa: u }) || s; disegnaMossa(); segnaSalvato();
  };
  disegnaMossa();

  /* ---- salvataggio automatico dei testi ---- */
  let tSalva = null, tCerca = null;
  const segnaSalvato = () => { const n = $("#st-salvato"); if (n) n.textContent = "Salvato."; };
  $("#st-an").addEventListener("input", (e) => { clearTimeout(tSalva); tSalva = setTimeout(() => { s = aggiorna(s.id, { analisi: e.target.value }) || s; segnaSalvato(); }, 500); });
  $("#st-dom").addEventListener("input", (e) => {
    clearTimeout(tSalva); clearTimeout(tCerca);
    tSalva = setTimeout(() => { s = aggiorna(s.id, { domanda: e.target.value.trim() }) || s; }, 500);
    tCerca = setTimeout(() => biblioteca(e.target.value), 900);
  });

  /* ---- Biblioteca: risposta breve + passaggi ---- */
  let giro = 0;
  async function biblioteca(testo) {
    const box = $("#st-bib"); if (!box) return;
    const n = ++giro;
    const t = String(testo || "").trim() || (s.tema && ETICHETTE_TEMI[s.tema]) || "";
    if (!t) { box.innerHTML = `<p class="nota">Scrivi una domanda: cerco la risposta e i passaggi della Biblioteca che ne parlano.</p>`; return; }
    box.innerHTML = `<p class="nota">Cerco nella Biblioteca…</p>`;
    let dub = null, pas = [];
    try { [dub, pas] = await Promise.all([trovaDubbio(t).catch(() => null), trovaPassaggi(t, 3)]); } catch { if (n === giro && dep.vivo()) box.innerHTML = `<p class="nota">Non riesco a caricare la Biblioteca. Controlla la connessione e riprova.</p>`; return; }
    if (n !== giro || !dep.vivo() || !$("#st-bib")) return;
    const r = dub?.migliore && dub.punti >= VICINA ? dub.migliore : null;
    box.innerHTML = (r ? `<div class="st-risp"><p class="st-k">${dub.punti >= SICURA ? "Risposta breve" : `Risposta alla domanda più vicina: «${esc(r.d[0])}»`}</p><p>${esc(r.r)}</p></div>` : "")
      + (pas.length ? `<div class="st-pass">${pas.map((p) => `<a class="st-p" href="${esc(p.href)}"><b>${esc(p.voce)}${p.sezione ? ` · ${esc(p.sezione)}` : ""}</b><span>${esc(p.testo)}</span></a>`).join("")}</div>`
        : r ? "" : `<p class="nota">Nella Biblioteca non trovo un passaggio vicino a questa domanda. Prova con parole più semplici, per esempio il nome del pezzo o del tema.</p>`);
  }
  biblioteca(s.domanda);

  /* ---- confronto con Stockfish ---- */
  $("#st-conf").onclick = () => confronta();
  async function confronta() {
    const sez = $("#st-sf"), c = $("#st-sfc"); sez.hidden = false;
    const an = $("#st-an").value; s = aggiorna(s.id, { analisi: an }) || s;
    if (!s.mossa && !an.trim()) { c.innerHTML = `<p class="nota">Prima scegli la tua mossa sulla scacchiera o scrivi il tuo ragionamento: il confronto serve se hai già pensato tu.</p>`; return; }
    c.innerHTML = `<p class="nota carica">Stockfish analizza la posizione…</p>`;
    sez.scrollIntoView({ block: "nearest", behavior: "smooth" });
    try {
      const mot = dep.motore();
      const r = await mot.analizza(s.fen, { depth: 16, multipv: 3 });
      if (!dep.vivo()) return;
      const linee = r.linee.filter((l) => l.mosse?.length).map((l) => ({ uci: l.mosse[0], cp: l.cp, matto: l.matto, pv: l.mosse.slice(0, 8), san: mossaSan(l.mosse[0]) }));
      if (!linee.length) { c.innerHTML = `<p class="nota">In questa posizione la partita è finita: non c'è niente da confrontare.</p>`; return; }
      let mia = null, par = [];
      if (s.mossa) {
        const k = linee.findIndex((l) => l.uci === s.mossa);
        if (k === 0) mia = { rank: 1 };
        else {
          const sp = await spiega(mot, s.fen, linee[0].uci, s.mossa, { depth: 14 });
          if (!dep.vivo()) return;
          par = sp.paragrafi || [];
          mia = { rank: k >= 0 ? k + 1 : null, lezione: sp.lezione || null };
        }
      }
      s = aggiorna(s.id, { confronto: { linee, mia, par, mossa: s.mossa, quando: Date.now() } }) || s;
      mostraConfronto();
    } catch (e) { console.error(e); if (dep.vivo() && $("#st-sfc")) c.innerHTML = `<p class="errore-msg">Non sono riuscito ad avviare Stockfish. Ricarica la pagina e riprova.</p>`; }
  }
  function mostraConfronto() {
    const c = $("#st-sfc"), C = s.confronto; if (!c || !C) return;
    const best = C.linee[0];
    const val = (l) => parolaValutazione(l.cp, l.matto);
    const tua = C.mossa ? mossaSan(C.mossa) : null;
    const testa = !C.mossa ? `<p>Non hai scelto una mossa: ecco che cosa giocherebbe Stockfish. Confronta le sue idee con il tuo ragionamento.</p>`
      : C.mia?.rank === 1 ? `<p class="st-ok"><b>${esc(it(tua))}</b> è proprio la mossa che sceglie Stockfish.</p>`
      : C.mia?.rank ? `<p><b>${esc(it(tua))}</b> è la ${C.mia.rank === 2 ? "seconda" : "terza"} scelta di Stockfish, che preferisce <b>${esc(it(best.san))}</b>.</p>`
      : `<p>Stockfish preferisce <b>${esc(it(best.san))}</b> alla tua <b>${esc(it(tua))}</b>.</p>`;
    const l = C.mia?.lezione;
    c.innerHTML = testa
      + `<p class="nota">Valutazione della posizione: ${esc(val(best))}.</p>`
      + `<ol class="st-linee">${C.linee.map((x) => `<li><b>${esc(it(x.san))}</b> <small>${esc(val(x))}</small><span>${esc(lineaTesto(s.fen, x.pv, 6))}</span></li>`).join("")}</ol>`
      + (C.par?.length ? `<div class="spiega">${C.par.map((p) => `<p>${esc(p)}</p>`).join("")}</div>` : "")
      + (l ? `<p class="callout">${l.href ? `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}${l.puzzle ? ` · <a class="lnk" href="${l.puzzle}">Esercizi su questo tema</a>` : ""}</p>` : "")
      + (s.analisi?.trim() ? `<details class="st-tua"><summary>Il tuo ragionamento</summary><p>${esc(s.analisi)}</p></details>` : "")
      + `<div class="actions"><button type="button" class="btn" id="st-frecce">Mostra le mosse di Stockfish</button></div>`;
    $("#st-frecce").onclick = () => { board.setFen(s.fen); board.last = null; board.arrows = C.linee.map((x) => [x.uci.slice(0, 2), x.uci.slice(2, 4)]); board.render(); setTimeout(() => { if (!dep.vivo()) return; board.arrows = []; mostraMia(); }, 6000); };
  }
  if (s.confronto) mostraConfronto();

  /* ---- menu Altro ---- */
  $("#st-gioca").onclick = () => dep.giocaDa(s.fen, col);
  $("#st-fen").onclick = async (e) => { try { await navigator.clipboard.writeText(s.fen); e.currentTarget.textContent = "FEN copiata"; } catch { e.currentTarget.textContent = s.fen; } };
  $("#st-del").onclick = () => { eliminaStudio(s.id); dep.indietro(); };
  return board;
}
