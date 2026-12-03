// «Perché questa mossa è meglio di quella?» — la risposta è composta da:
//  1) analisi Stockfish delle due mosse, 2) regole sui motivi tattici (motivi.js),
//  3) probabilità Maia (che mosse sceglie una persona del tuo livello), 4) rimando alla lezione.
import { Chess } from 'chess.js';
import { winProb } from './engine.js';
import { caratteristiche, descriviMossa, riassumiLinea, temaErrore, giocaUci, elenco } from './motivi.js';
import { NOME, NOME_ART, foto, inPresa, attaccanti } from './scacchi.js';
import { it } from '../../core/notation.js';
import { lezionePerTema } from './temi.js';

export function parolaValutazione(cp, matto) {
  if (matto === 0) return 'scacco matto';
  if (matto != null) return matto > 0 ? `matto in ${Math.abs(matto)}` : `subisce matto in ${Math.abs(matto)}`;
  const a = Math.abs(cp), v = (cp / 100).toFixed(1).replace('.', ',').replace(/^(-?)/, (m) => (cp > 0 ? '+' : m));
  const g = a < 30 ? 'posizione pari' : a < 100 ? 'leggero vantaggio' : a < 250 ? 'vantaggio' : a < 500 ? 'netto vantaggio' : 'vantaggio decisivo';
  return a < 30 ? `${g} (${v})` : `${g} ${cp > 0 ? 'per te' : "per l'avversario"} (${v})`;
}

// «12. Cxe5 Cxe5 13. d4» a partire da una FEN
export function lineaTesto(fen, pv, n = 6) {
  const g = new Chess(fen); const num0 = parseInt(fen.split(' ')[5] || '1', 10);
  let n_ = num0, turno = g.turn(); const out = [];
  for (const u of pv.slice(0, n)) {
    const m = giocaUci(g, u); if (!m) break;
    const pre = m.color === 'w' ? `${n_}. ` : (out.length === 0 ? `${n_}… ` : '');
    out.push(pre + it(m.san));
    if (m.color === 'b') n_++;
  }
  return out.join(' ');
}

const pc = (x) => Math.round(x * 100) + '%';

async function valuta(motore, fenDopo, depth) {
  const g = new Chess(fenDopo);
  if (g.in_checkmate()) return { cp: null, matto: 0, vittoria: 1, pv: [], terminale: 'matto' };
  if (g.in_stalemate() || g.in_draw()) return { cp: 0, matto: null, vittoria: 0.5, pv: [], terminale: 'patta' };
  const r = await motore.analizza(fenDopo, { depth, multipv: 1 });
  const l = r.linee[0];
  // il punteggio è dal punto di vista di chi muove in fenDopo (l'avversario): lo giriamo
  return {
    cp: l.cp == null ? null : -l.cp, matto: l.matto == null ? null : -l.matto,
    vittoria: 1 - winProb(l.cp ?? 0, l.matto), pv: l.mosse,
  };
}

/**
 * Confronta due mosse della stessa posizione.
 * @param {Motore} motore
 * @param {string} fen posizione prima delle mosse
 * @param {string} a mossa «migliore» (UCI)   @param {string} b mossa «alternativa» (UCI)
 * @param {{maia?: Function, depth?: number}} opz  maia(fen) -> Promise<[{uci,p}]>
 */
export async function spiega(motore, fen, a, b, opz = {}) {
  const depth = opz.depth ?? 14;
  const g = new Chess(fen); const col = g.turn();
  const ga = new Chess(fen), gb = new Chess(fen);
  const ma = giocaUci(ga, a), mb = giocaUci(gb, b);
  if (!ma || !mb) return { paragrafi: ['Una delle due mosse non è legale in questa posizione.'] };
  if (a === b) return { paragrafi: ['Sono la stessa mossa.'] };
  const [va, vb] = await Promise.all([valuta(motore, ga.fen(), depth), valuta(motore, gb.fen(), depth)]);
  const sa = it(ma.san), sb = it(mb.san);
  const par = [];
  const ca = caratteristiche(fen, a), cb = caratteristiche(fen, b);
  const dif = va.vittoria - vb.vittoria;

  // 1) i numeri
  par.push(`Dopo ${sa} la valutazione è: ${parolaValutazione(va.cp, va.matto)}. Dopo ${sb}: ${parolaValutazione(vb.cp, vb.matto)}. ` +
    `Le probabilità di vittoria passano da ${pc(va.vittoria)} a ${pc(vb.vittoria)}.`);

  const peggio = dif >= 0 ? { m: b, s: sb, v: vb, c: cb, fen: gb.fen() } : { m: a, s: sa, v: va, c: ca, fen: ga.fen() };
  const meglio = dif >= 0 ? { m: a, s: sa, v: va, c: ca, fen: ga.fen() } : { m: b, s: sb, v: vb, c: cb, fen: gb.fen() };
  let tema = null;

  if (Math.abs(dif) < 0.03) {
    par.push(`In pratica le due mosse si equivalgono: il motore non vede una differenza che conti. Scegli quella che ti è più chiara e che si accorda col tuo piano.`);
  } else {
    // 2) perché la peggiore peggiora
    const replica = peggio.v.pv[0];
    const motivi = [];
    if (replica) {
      const r = caratteristiche(peggio.fen, replica);
      const rs = riassumiLinea(peggio.fen, peggio.v.pv, 6);
      const Fdopo = foto(new Chess(peggio.fen));
      const mioInPresa = inPresa(Fdopo, col);
      tema = temaErrore(fen, peggio.m, replica, peggio.v.pv);
      const rsan = it(new Chess(peggio.fen).move({ from: replica.slice(0, 2), to: replica.slice(2, 4), promotion: replica[4] || 'q' }).san);
      if (rs.matto || (peggio.v.matto != null && peggio.v.matto < 0)) {
        motivi.push(`Dopo ${peggio.s} l'avversario gioca ${rsan} e la partita finisce con un matto${peggio.v.matto != null ? ` in ${Math.abs(peggio.v.matto)}` : ''}: ${lineaTesto(peggio.fen, peggio.v.pv, 8)}.`);
      } else if (r && r.motivi.some((m) => m.t === 'forchetta')) {
        const f = r.motivi.find((m) => m.t === 'forchetta');
        motivi.push(`Dopo ${peggio.s} c'è ${rsan}: è una forchetta, attacca ${elenco(f.bersagli.map((x) => `${NOME_ART[x.tipo]} in ${x.casa}`))} e non puoi difenderli tutti.`);
      } else if (r && r.cattura && mioInPresa.some((x) => x.casa === r.a && (x.motivo === 'indifeso' || rs.delta <= -2))) {
        const x = mioInPresa.find((y) => y.casa === r.a);
        motivi.push(`${peggio.s} lascia ${NOME_ART[x.tipo]} in ${x.casa} ${x.motivo === 'indifeso' ? 'senza difesa' : 'attaccato da un pezzo di minor valore'}: l'avversario lo prende con ${rsan}.`);
      } else if (r && r.motivi.some((m) => m.t === 'inchiodatura')) {
        const x = r.motivi.find((m) => m.t === 'inchiodatura');
        motivi.push(`Dopo ${peggio.s} l'avversario può giocare ${rsan}, che inchioda ${NOME_ART[x.tipo]} in ${x.casa}: quel pezzo non si può più muovere liberamente.`);
      } else if (r && r.motivi.some((m) => m.t === 'scoperta')) {
        motivi.push(`Dopo ${peggio.s} l'avversario ha ${rsan}, uno scacco di scoperta che guadagna tempo e materiale.`);
      } else if (rs.delta <= -2) {
        motivi.push(`Dopo ${peggio.s} l'avversario risponde ${rsan} e nella variante principale (${lineaTesto(peggio.fen, peggio.v.pv, 6)}) perdi ${-rs.delta >= 8 ? 'la Donna' : -rs.delta >= 4 ? 'una Torre o più' : 'un pezzo'} (materiale ${-rs.delta} in meno).`);
      } else if (r && r.cattura) {
        motivi.push(`Dopo ${peggio.s} l'avversario ha ${rsan}, che ${descriviMossa(r) || 'migliora la sua posizione'}.`);
      } else {
        motivi.push(`Con ${peggio.s} non perdi materiale subito, ma l'avversario ottiene una posizione migliore con ${rsan}${descriviMossa(r || {}) ? ': ' + descriviMossa(r) : ''}. Linea probabile: ${lineaTesto(peggio.fen, peggio.v.pv, 6)}.`);
      }
    }
    par.push(...motivi);

    // 3) perché la migliore funziona
    const dm = meglio.c && descriviMossa(meglio.c);
    if (meglio.v.matto != null && meglio.v.matto > 0) par.push(`${meglio.s} invece porta al matto in ${meglio.v.matto}: ${lineaTesto(meglio.fen, meglio.v.pv, 2 * meglio.v.matto)}.`);
    else if (dm) par.push(`${meglio.s} ${dm}.${meglio.v.pv.length ? ` Linea probabile: ${lineaTesto(meglio.fen, meglio.v.pv, 5)}.` : ''}`);
    else if (meglio.v.pv.length) par.push(`${meglio.s} tiene la posizione sotto controllo. Linea probabile: ${lineaTesto(meglio.fen, meglio.v.pv, 5)}.`);
  }

  // 4) Maia: quanto è «naturale» ciascuna mossa per una persona
  let umana = null;
  if (opz.maia) {
    try {
      const pr = await opz.maia(fen);
      const pa = pr.find((x) => x.uci === a)?.p ?? 0, pb = pr.find((x) => x.uci === b)?.p ?? 0;
      umana = { a: pa, b: pb, livello: opz.livelloMaia };
      const liv = { 1100: 'un giocatore di circolo', 1300: 'un giocatore di circolo', 1500: 'un giocatore intermedio', 1700: 'un giocatore intermedio', 1900: 'un giocatore avanzato' }[opz.livelloMaia] || 'un giocatore del tuo livello';
      if (pb > 0.25 && dif > 0.1 && peggio.m === b) par.push(`Attenzione: è una mossa molto naturale. ${liv[0].toUpperCase() + liv.slice(1)} sceglie ${sb} nel ${pc(pb)} dei casi e ${sa} solo nel ${pc(pa)}. È una trappola in cui si cade spesso.`);
      else if (pa < 0.08 && dif > 0.1 && meglio.m === a) par.push(`${sa} non è facile da trovare: ${liv} la gioca solo nel ${pc(pa)} dei casi. Vale la pena ricordare perché funziona.`);
      else par.push(`Per confronto, ${liv} gioca ${sa} nel ${pc(pa)} dei casi e ${sb} nel ${pc(pb)}.`);
    } catch { /* senza Maia la spiegazione resta valida */ }
  }

  const lezione = tema ? lezionePerTema(tema) : null;
  return { paragrafi: par, tema, lezione, a: { san: sa, ...va }, b: { san: sb, ...vb }, differenza: dif, umana };
}
