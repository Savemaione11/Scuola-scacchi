/* «Gioca da qui» dentro la Revisione (Saverio 03/12/2026): dalla posizione prima della mossa scelta si continua a giocare
   sulla stessa scacchiera, senza cambiare pagina. L'avversario è Stockfish a piena forza e ogni mossa, tua e sua,
   ha subito il suo commento: per le tue il giudizio con le regole uniche (Migliore … Svista, come in Gioca e in Revisione)
   e, per gli errori, la spiegazione di spiega(); per quelle di Stockfish che cosa fanno e che cosa minacciano.
   Barra di valutazione, grafico sotto la scacchiera e frecce ‹ › seguono la nuova linea.
   «Torna alla partita», il tasto «← Indietro» e il gesto «indietro» del telefono riportano alla revisione dov'era. */
import { Chess } from "chess.js";
import { Sound } from "../../core/sound.js";
import { it } from "../../core/notation.js";
import { frecce } from "../../core/frecce.js";
import { menu as tendina } from "../../core/menu.js";
import { chiudiConIndietro } from "../allenamento/giorno.js";
import { analisiGiudizio, giudica, CLASSI, prob } from "./review.js";
import { spiega, parolaValutazione } from "./spiega.js";
import { caratteristiche, descriviMossa, giocaUci, temaErrore } from "./motivi.js";
import { rigaChiMuove, scriviChiMuove } from "../../core/chimuove.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MS_SF = 800;           // ricerca della risposta di Stockfish (piena forza): la mossa non aspetta il giudizio
const ATTESA_MIN = 650;      // la risposta non arriva mai di colpo: si vede che «pensa»
const SBAGLIATE = ["imprecisione", "errore", "grave"];
const FRASE_TEMA = {
  matto: "permette un matto", forchetta: "permette una forchetta", inchiodatura: "permette un'inchiodatura", scoperta: "permette uno scacco di scoperta",
  "pezzo-in-presa": "lascia un pezzo in presa", "scambio-sfavorevole": "porta a uno scambio sfavorevole", posizionale: "peggiora la posizione",
};
const maiusc = (s) => s.replace(/^./, (x) => x.toUpperCase());
const num = (fen, col) => `${parseInt(fen.split(" ")[5] || "1", 10)}${col === "w" ? "." : "…"}`;
const terminale = (g) => (g.in_checkmate() ? "matto" : g.game_over() ? "patta" : null);
function esitoTesto(g) {
  if (g.in_checkmate()) return `Scacco matto: vince il ${g.turn() === "w" ? "Nero" : "Bianco"}.`;
  if (g.in_stalemate()) return "Patta per stallo.";
  if (g.insufficient_material()) return "Patta: materiale insufficiente.";
  if (g.in_threefold_repetition()) return "Patta per triplice ripetizione.";
  return "Patta per la regola delle 50 mosse.";
}
/* probabilità del Bianco da una linea valutata per chi muove in fen */
const vBianco = (fen, l) => (fen.split(" ")[1] === "w" ? prob(l) : 1 - prob(l));

/**
 * @param R   stato della revisione (board, partita, rev, idx)
 * @param fen posizione da cui si gioca (prima della mossa scelta)
 * @param dip { $, vivi, t, motore: () => Motore, orig: { san, classe } mossa giocata in partita, torna: () => void }
 */
export function giocaDaQui(R, fen, dip) {
  const { $, vivi, t, motore, torna } = dip;
  const b = R.board;
  const col = new Chess(fen).turn();
  const G = { fen0: fen, col, mosse: [], vis: -1, pensa: false, fine: null, k: 0, v0: null, cache: new Map(), semi: new Set(), via: false };
  R.gp = G;
  const ok = () => vivi(t) && !G.via && R.gp === G;

  /* nomi e immagini restano quelli della partita (Saverio 03/12: l'avversario è quello di allora, anche se a muovere è
     Stockfish). Se giochi il colore che stava in alto la scacchiera si gira e i due nomi si scambiano. */
  const salva = { orient: b.orient, opp: $("#ck-opp")?.innerHTML, me: $("#ck-me")?.innerHTML };
  if (b.orient !== col) { b.orient = col; const su = $("#ck-opp"), giu = $("#ck-me"); if (su && giu) { su.innerHTML = salva.me; giu.innerHTML = salva.opp; } }
  const avv = (col === "w" ? R.partita.nero : R.partita.bianco) || "L'avversario";
  for (const id of ["#ck-opp", "#ck-me"]) { const e = $(id); if (e) { e.classList.add("senza"); e.classList.remove("on", "low"); const v = e.querySelector(".cv"); if (v) v.textContent = ""; } }

  /* Stesse analisi della Revisione: profondità 18, una linea (rivedi in review.js). Le posizioni della partita originale
     riusano l'analisi già fatta, così la stessa posizione ha sempre lo stesso giudizio e la stessa mossa migliore. */
  const prof = dip.prof || 18;
  for (const q of R.rev?.plies || []) {
    const mosse = q.lineaMigliore?.length ? q.lineaMigliore : q.migliore ? [q.migliore] : null;
    if (mosse && (q.cpPrima != null || q.mattoPrima != null)) G.semi.add(q.fenPrima), G.cache.set(q.fenPrima, Promise.resolve([{ pv: 1, depth: prof, cp: q.cpPrima, matto: q.mattoPrima, mosse }]));
  }
  /* le analisi per il giudizio girano sul secondo motore: il primo resta libero per le risposte di Stockfish */
  const analista = dip.analista || motore;
  const analisi = (f) => {
    if (!G.cache.has(f)) G.cache.set(f, analisiGiudizio(analista(), f, { depth: prof, linee: 1 }));
    return G.cache.get(f);
  };
  const ultima = () => G.mosse.length - 1;
  const fenVista = () => (G.vis >= 0 ? G.mosse[G.vis].fenDopo : G.fen0);
  /* si può giocare da ogni posizione della linea in cui tocca a te: una mossa nuova sostituisce il seguito */
  const tocca = () => { const g = new Chess(fenVista()); return g.turn() === col && !g.game_over() && !(G.vis === ultima() && G.pensa); };

  /* ---------- disegno ---------- */
  // soloTesto: arriva un giudizio o un commento, la scacchiera non si tocca (magari stai già scegliendo la mossa)
  function mostra(anima = false, soloTesto = false) {
    if (!ok()) return;
    if (soloTesto) { stato(); dettaglio(); mosse(); barra(); grafico(); return; }
    const e = G.mosse[G.vis];
    b.game = new Chess(fenVista()); b.sel = null; b.pre = null; b.arrows = [];
    b.last = e ? [e.uci.slice(0, 2), e.uci.slice(2, 4)] : null;
    if (anima && e) { const g = new Chess(e.fenPrima), m = giocaUci(g, e.uci); if (m) b.anim = [m.from, m.to, m.captured && !m.flags.includes("e") ? (m.color === "w" ? "b" : "w") + m.captured : null]; }
    b.interactive = tocca();
    b.render();
    stato(); dettaglio(); mosse(); barra(); grafico();
  }
  function stato() {
    const pos = $("#rv-pos"); if (!pos) return;
    /* fra le frecce solo il punto della linea; chi muove sta nel componente unico accanto alla scacchiera */
    pos.textContent = G.vis < 0 ? "Inizio" : `Mossa ${parseInt(G.mosse[G.vis].fenPrima.split(" ")[5] || "1", 10)}`;
    const turno = new Chess(fenVista()).turn();
    if (G.vis < ultima()) scriviChiMuove($("#gq-chi"), turno);
    else if (G.fine) scriviChiMuove($("#gq-chi"), null, "Fine");
    else scriviChiMuove($("#gq-chi"), turno, G.pensa ? "Pensa…" : turno === col ? "Tocca a te" : undefined);
    const ind = $("#rv-ind"), av = $("#rv-av");
    if (ind) ind.disabled = G.vis < 0; if (av) av.disabled = G.vis >= ultima();
  }
  function dettaglio() {
    const d = $("#dett"); if (!d) return;
    const e = G.mosse[G.vis];
    if (!e) {
      const o = dip.orig, c = o && CLASSI[o.classe];
      d.innerHTML = `<div class="callout gp-c"><p><b>Gioca la tua mossa.</b> La giudico subito, poi risponde Stockfish al massimo e ti spiego anche la sua mossa.</p>${o ? `<p class="gp-orig">In partita qui era stata giocata <b>${esc(it(o.san))}</b>${c ? ` (${esc(c.nome.toLowerCase())})` : ""}.</p>` : ""}</div>`;
      return;
    }
    const c = e.classe ? CLASSI[e.classe] : null;
    const tag = !e.mia ? `<span class="tag">${esc(avv)}</span>` : c ? `<span class="tag ${c.colore === "bad" ? "bad" : c.colore === "warn" ? "warn" : "ok"}">${esc(c.nome)}</span>` : `<span class="tag">…</span>`;
    const testo = e.testo ? e.testo.map((x) => `<p>${x}</p>`).join("") : `<p class="nota carica">${e.mia ? "Analisi in corso…" : "Guardo che cosa minaccia…"}</p>`;
    const l = e.sp?.lezione;
    const sp = e.sp === "carica" ? `<p class="nota carica">Ti spiego perché…</p>`
      : e.sp?.paragrafi ? `<div class="gp-perche"><p class="gp-pt">Perché</p>${e.sp.paragrafi.map((x) => `<p>${esc(x)}</p>`).join("")}${l ? `<p>${l.href ? `<a class="lnk" href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}${l.puzzle ? ` · <a class="lnk" href="${l.puzzle}">Esercizi su questo tema</a>` : ""}</p>` : ""}</div>` : "";
    d.innerHTML = `<div class="callout gp-c">${tag} <b>${esc(num(e.fenPrima, e.col))} ${esc(it(e.san))}</b>${testo}${sp}</div>${G.fine && G.vis === ultima() ? `<p class="gp-fine">${esc(G.fine)}</p>` : ""}`;
  }
  function mosse() {
    const mv = $("#mv"); if (!mv) return;
    let h = "";
    G.mosse.forEach((e, i) => {
      if (e.col === "w" || i === 0) h += `${i ? "</span>" : ""}<span class="mp"><span class="n">${esc(num(e.fenPrima, e.col))}</span>`;
      const cl = e.mia ? e.classe || "attesa" : "sf";
      h += `<button data-i="${i}" class="c-${cl}${G.vis === i ? " on" : ""}">${esc(it(e.san))}${e.mia && SBAGLIATE.includes(e.classe) ? esc(CLASSI[e.classe].simbolo) : ""}</button>`;
    });
    mv.innerHTML = h ? h + "</span>" : `<span class="nota">Le mosse di questa partita compaiono qui.</span>`;
    mv.querySelectorAll("button").forEach((x) => (x.onclick = () => vai(+x.dataset.i)));
  }
  // valore (Bianco) e cifra della posizione mostrata
  function barra() {
    const eb = $("#eb"); if (!eb) return;
    const e = G.mosse[G.vis]; const v = e ? e.val : G.v0;
    const giu = b.orient !== "b"; eb.classList.toggle("ev-su", !giu);
    const n = eb.querySelector(".ev-n");
    const g = new Chess(fenVista());
    if (g.in_checkmate()) { eb.querySelector("i").style.height = (g.turn() === "w" ? 0 : 100) + "%"; n.textContent = g.turn() === "w" ? "0-1" : "1-0"; n.classList.toggle("ev-b", g.turn() !== "w"); n.classList.toggle("ev-alto", (g.turn() !== "w") !== giu); return; }
    if (v == null) return;   // in attesa del motore: la barra resta dov'era
    eb.querySelector("i").style.height = Math.round(v.p * 100) + "%";
    const cp = v.matto != null ? null : v.cp ?? 0;
    const biancoMeglio = v.matto != null ? v.matto > 0 : cp >= 0;
    const a = Math.abs(cp ?? 0) / 100;
    n.textContent = g.game_over() ? "½" : v.matto != null ? "M" + Math.abs(v.matto) : a >= 9.95 ? String(Math.round(a)) : a.toFixed(1);
    n.classList.toggle("ev-b", biancoMeglio); n.classList.toggle("ev-alto", biancoMeglio !== giu);
    eb.title = v.matto != null ? `${biancoMeglio ? "Bianco" : "Nero"} matta in ${Math.abs(v.matto)}` : `${biancoMeglio ? "Bianco" : "Nero"} ${biancoMeglio ? "+" : "−"}${a.toFixed(1)}`;
  }
  // andamento della nuova partita: cresce da sinistra mossa dopo mossa
  function grafico() {
    const s = $("#sotto"); if (!s) return;
    const W = 600, H = 84;
    const val = [G.v0, ...G.mosse.map((e) => e.val)].map((v) => v?.p);
    const n = Math.max(12, val.length - 1);
    const x = (i) => (i / n) * W, y = (v) => (1 - v) * H;
    let ult = 0.5; const pts = val.map((v, i) => { if (v != null) ult = v; return `${x(i).toFixed(1)},${y(ult).toFixed(1)}`; });
    const fine = x(val.length - 1).toFixed(1);
    const dots = G.mosse.map((e, i) => (e.mia && ["errore", "grave"].includes(e.classe) && e.val ? `<circle cx="${x(i + 1).toFixed(1)}" cy="${y(e.val.p).toFixed(1)}" r="4" fill="var(--bad)"/>` : "")).join("");
    s.innerHTML = `<div class="rv-scrub gp-graf" aria-hidden="true"><svg class="grafico" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><rect width="${W}" height="${H}" fill="var(--eval-nero)" opacity=".85"/><polygon points="0,${H} ${pts.join(" ")} ${fine},${H}" fill="var(--eval-bianco)" opacity=".92"/><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="var(--muted)" stroke-dasharray="4 4" stroke-width="1"/>${dots}</svg><i class="rv-cur" aria-hidden="true" style="left:${((G.vis + 1) / n) * 100}%"></i></div>`;
  }
  function vai(i, anima = false) {
    if (!ok()) return;
    const prima = G.vis;
    G.vis = Math.max(-1, Math.min(ultima(), i));
    if (G.vis !== prima && !anima) { const e = G.mosse[Math.max(G.vis, prima)]; Sound.play(e && /x/.test(e.san) ? "capture" : "move"); }
    mostra(anima || G.vis === prima + 1);
  }

  /* ---------- pannello ---------- */
  const p = $("#pannello");
  if (!$("#gq-chi")) p.insertAdjacentHTML("beforebegin", rigaChiMuove('id="gq-chi"'));
  p.innerHTML = `<div class="rv-testa gp-testa"><button type="button" class="btn" id="gp-torna">Torna alla partita</button>
      ${tendina("Altro", `<button type="button" id="gp-annulla">Annulla la mia ultima mossa</button><button type="button" id="gp-ricomincia">Ricomincia da qui</button>`, "dx")}</div>
    <p class="gp-chi">Tu con il ${col === "w" ? "Bianco" : "Nero"}; per ${esc(avv)} muove Stockfish al massimo.</p>
    <div id="dett"></div>
    <div class="moves" id="mv"></div>`;
  $("#turn").innerHTML = frecce({ tasti: ["ind", "av"], attr: { ind: 'id="rv-ind"', av: 'id="rv-av"' }, mezzo: '<span id="rv-pos" class="frc-pos" aria-live="polite"></span>' });
  $("#rv-ind").onclick = () => vai(G.vis - 1);
  $("#rv-av").onclick = () => vai(G.vis + 1);
  $("#gp-torna").onclick = () => esci();
  $("#gp-annulla").onclick = () => annulla();
  $("#gp-ricomincia").onclick = () => { G.k++; G.mosse = []; G.fine = null; G.pensa = false; G.vis = -1; motore().stop(); mostra(); };

  const tasti = (ev) => {
    if (!ok()) { removeEventListener("keydown", tasti); return; }
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.target.closest?.("input,select,textarea,[contenteditable]")) return;
    const k = { ArrowLeft: G.vis - 1, ArrowRight: G.vis + 1, Home: -1, End: ultima() }[ev.key];
    if (k === undefined) return;
    ev.preventDefault(); vai(k);
  };
  addEventListener("keydown", tasti);

  // il gesto «indietro» del telefono (e il tasto del browser) riporta alla revisione, non fuori dalla pagina
  const storia = chiudiConIndietro(() => esci(true));
  function esci(daStoria = false) {
    if (G.via) return; G.via = true; G.k++;
    removeEventListener("keydown", tasti);
    if (!daStoria) storia();
    motore().stop();
    if (R.gp === G) R.gp = null;
    if (!vivi(t)) return;
    b.orient = salva.orient;
    if (salva.opp != null && $("#ck-opp")) $("#ck-opp").innerHTML = salva.opp;
    if (salva.me != null && $("#ck-me")) $("#ck-me").innerHTML = salva.me;
    $("#gq-chi")?.remove();
    torna();
  }
  G.esci = esci;

  function annulla() {
    if (!ok() || !G.mosse.some((e) => e.mia)) return;
    G.k++; G.pensa = false; G.fine = null; motore().stop();
    while (G.mosse.length) { const e = G.mosse.pop(); if (e.mia) break; }
    G.vis = ultima(); mostra();
  }

  /* ---------- le mosse ---------- */
  b.onMove = (da, a, scelta) => {
    if (!ok() || !tocca()) return;
    const g = new Chess(fenVista());
    const mv = g.moves({ square: da, verbose: true }).find((m) => m.to === a && (!scelta?.promotion || m.promotion === scelta.promotion));
    if (mv) mossaMia(da + a + (mv.promotion || ""));
  };

  async function mossaMia(uci) {
    if (G.vis < ultima()) { G.mosse.length = G.vis + 1; G.k++; G.pensa = false; G.fine = null; motore().stop(); }   // nuova strada: il seguito si toglie
    const k = G.k;
    const fenA = fenVista();
    const g = new Chess(fenA); const m = giocaUci(g, uci); if (!m) return;
    const e = { uci, san: m.san, col, fenPrima: fenA, fenDopo: g.fen(), mia: true, classe: null, testo: null, val: null };
    G.mosse.push(e); G.vis = ultima();
    const fineB = terminale(g);
    if (fineB) G.fine = esitoTesto(g); else G.pensa = true;
    Sound.play(m.captured ? "capture" : "move");
    mostra(true);
    const inizio = Date.now();
    /* Saverio 03/12: Stockfish non aspetta il giudizio. Il giudizio della tua mossa (profondità 18, come in Revisione)
       gira sul secondo motore e compare appena è pronto; intanto il primo motore sceglie la risposta. */
    giudizio(e, k, fineB);
    if (fineB) return;
    try {
      let uci, base;
      if (G.semi.has(e.fenDopo)) { const l = (await G.cache.get(e.fenDopo))[0]; uci = l.mosse[0]; base = l; }   // posizione della partita: la mossa già calcolata
      else { const r = await motore().analizza(e.fenDopo, { movetime: MS_SF, multipv: 1, nuova: false }); uci = r.migliore; base = r.linee[0]; }
      if (!ok() || k !== G.k) return;
      const resto = ATTESA_MIN - (Date.now() - inizio); if (resto > 0) await new Promise((r) => setTimeout(r, resto));
      if (!ok() || k !== G.k) return;
      await rispostaSf(uci, k, base);
    } catch (err) {
      console.error(err);
      if (!ok() || k !== G.k) return;
      G.pensa = false; e.testo = e.testo || ["Il motore non ha risposto. Annulla la mossa e riprova."]; mostra();
    }
  }

  async function giudizio(e, k, fineB) {
    try {
      const la = await analisi(e.fenPrima);
      const lB = fineB ? null : (await analisi(e.fenDopo))[0];
      if (!ok() || k !== G.k) return;
      const gd = giudica(la, e.uci) || giudica(la, e.uci, fineB ? { terminale: fineB } : lB);
      e.classe = gd.classe;
      e.val = fineB ? { p: fineB === "matto" ? (col === "w" ? 1 : 0) : 0.5, cp: 0, matto: null } : valDa(e.fenDopo, lB);
      e.testo = commentoMio(e, gd, lB);
      if (SBAGLIATE.includes(gd.classe)) e.spDa = { fen: e.fenPrima, migliore: gd.migliore };
      mostra(false, true);
      perche(e, k);
    } catch (err) {
      console.error(err);
      if (ok() && k === G.k) { e.testo = e.testo || ["Giudizio non riuscito."]; mostra(false, true); }
    }
  }

  // Stockfish gioca la sua prima scelta; poi si guarda che cosa minaccia e si prepara l'analisi della posizione per la tua mossa
  async function rispostaSf(uci, k, base) {
    const fenB = fenVista();
    const g = new Chess(fenB); const m = giocaUci(g, uci);
    if (!m) { G.pensa = false; mostra(); return; }
    const e = { uci, san: m.san, col: m.color, fenPrima: fenB, fenDopo: g.fen(), mia: false, classe: "migliore", testo: null, val: null };
    G.mosse.push(e); const segue = G.vis === ultima() - 1;
    G.pensa = false;
    const fine = terminale(g); if (fine) G.fine = esitoTesto(g);
    if (segue) { G.vis = ultima(); Sound.play(m.captured ? "capture" : "move"); }
    if (fine) e.val = { p: fine === "matto" ? (m.color === "w" ? 1 : 0) : 0.5, cp: 0, matto: null };
    mostra(segue);
    if (fine) { e.testo = [esc(G.fine)]; mostra(); return; }
    // prima la minaccia (ricerca breve) e il commento, poi l'analisi della nuova posizione (servirà per giudicare la tua mossa)
    const min = await minaccia(e.fenDopo, base).catch(() => null);
    if (!ok() || k !== G.k) return;
    e.testo = commentoSf(e, null, min); mostra(false, true);
    const la = await analisi(e.fenDopo).catch(() => null);
    if (!ok() || k !== G.k) return;
    if (la?.[0]) { e.val = valDa(e.fenDopo, la[0]); e.testo = commentoSf(e, la[0], min); mostra(false, true); }
  }

  // valutazione di una posizione: probabilità del Bianco e cifra dal lato del Bianco
  function valDa(f, l) {
    if (!l) return null;
    const s = f.split(" ")[1] === "w" ? 1 : -1;
    return { p: vBianco(f, l), cp: l.cp != null ? l.cp * s : null, matto: l.matto != null ? l.matto * s : null };
  }
  // dal tuo punto di vista (per le parole «per te» / «per l'avversario»)
  const tuo = (v) => (v ? { cp: v.cp != null ? (col === "w" ? v.cp : -v.cp) : null, matto: v.matto != null ? (col === "w" ? v.matto : -v.matto) : null } : null);
  const parolaTua = (v) => { const x = tuo(v); return x ? parolaValutazione(x.cp ?? 0, x.matto) : ""; };

  function commentoMio(e, gd, lB) {
    const san = esc(it(e.san));
    const car = caratteristiche(e.fenPrima, e.uci);
    const fa = car ? descriviMossa(car) : null;
    const megl = gd.migliore && gd.migliore !== e.uci ? esc(it(sanDa(e.fenPrima, gd.migliore))) : "";
    const ora = e.val && !new Chess(e.fenDopo).game_over() ? `Adesso: ${esc(parolaTua(e.val))}.` : "";
    if (gd.classe === "migliore") return [`La mossa migliore${fa ? `: ${esc(fa)}` : ""}.`, ora].filter(Boolean);
    if (gd.classe === "ottima" || gd.classe === "buona") return [`${fa ? `${esc(maiusc(fa))}. ` : ""}Va bene, Stockfish preferiva ${megl}.`, ora].filter(Boolean);
    const tema = lB?.mosse ? temaErrore(e.fenPrima, e.uci, lB.mosse[0], lB.mosse) : null;
    const prima = parolaValutazione(gd.cpPrima ?? 0, gd.mattoPrima);
    const dopo = parolaValutazione(gd.cpDopo ?? 0, gd.mattoDopo);
    return [`Era meglio <b>${megl}</b>. ${maiusc(prima)} prima, ${dopo} dopo la tua mossa.${FRASE_TEMA[tema] ? ` ${san} ${FRASE_TEMA[tema]}.` : ""}`];
  }

  function commentoSf(e, l, min) {
    const car = caratteristiche(e.fenPrima, e.uci);
    const fa = car ? descriviMossa(car) : null;
    const out = [];
    if (fa) out.push(`${esc(maiusc(fa))}.`);
    if (min) out.push(`Minaccia <b>${esc(it(min.san))}</b>${min.fa ? `: ${esc(min.fa)}` : ""}.`);
    if (!fa && !min) out.push("Una mossa tranquilla: non minaccia niente di immediato.");
    if (l) out.push(`Adesso: ${esc(parolaTua(e.val))}.`);
    return out;
  }

  /* Che cosa minaccia Stockfish: se potesse muovere ancora, quale mossa farebbe e quanto guadagnerebbe.
     Si segnala solo una minaccia vera (matto o guadagno netto rispetto alla posizione di adesso). */
  async function minaccia(f, base) {
    const g = new Chess(f); if (g.in_check()) return null;
    const parti = f.split(" "); parti[1] = parti[1] === "w" ? "b" : "w"; parti[3] = "-";
    const fn = parti.join(" "); let gn; try { gn = new Chess(fn); if (!gn.moves().length) return null; } catch { return null; }
    const r = await motore().analizza(fn, { depth: 10, multipv: 1, nuova: false });
    const l = r.linee[0]; if (!l?.mosse?.length) return null;
    // base: valutazione per chi ha appena mosso (la ricerca da cui è uscita la sua mossa)
    const cpOra = base ? (base.matto != null ? (base.matto > 0 ? 10000 : -10000) : base.cp ?? 0) : 0;
    const cpMin = l.matto != null ? (l.matto > 0 ? 10000 : -10000) : l.cp;
    if (!(l.matto != null && l.matto > 0) && cpMin - cpOra < 150) return null;
    const c = caratteristiche(fn, l.mosse[0]); if (!c) return null;
    return { san: c.san, fa: l.matto != null && l.matto > 0 && l.matto <= 3 ? (l.matto === 1 ? "dà scacco matto" : `porta al matto in ${l.matto}`) : descriviMossa(c) };
  }

  // per le tue mosse sbagliate, la spiegazione completa (stesso generatore del «Perché?» della Revisione)
  async function perche(e, k) {
    if (!e.spDa) return;
    e.sp = "carica"; if (G.mosse[G.vis] === e) dettaglio();
    try {
      const sp = await spiega(analista(), e.spDa.fen, e.spDa.migliore, e.uci, { sbagliata: true });
      if (!ok() || k !== G.k) return;
      e.sp = sp;
    } catch (err) { console.error(err); e.sp = null; }
    if (ok() && G.mosse[G.vis] === e) dettaglio();
  }

  /* ---------- via ---------- */
  mostra();
  // sul telefono il tasto era sotto la scacchiera: si torna su, così si vede la posizione da cui si gioca
  if (innerWidth <= 900) document.querySelector(".gpartita .lhead")?.scrollIntoView({ block: "start" });
  analisi(fen).then((la) => { if (!ok() || !la?.[0]) return; G.v0 = valDa(fen, la[0]); barra(); grafico(); }).catch(() => {});
  return G;
}

function sanDa(fen, uci) { const g = new Chess(fen); const m = giocaUci(g, uci); return m ? m.san : uci; }
