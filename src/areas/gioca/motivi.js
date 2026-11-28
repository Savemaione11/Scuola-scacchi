// Riconoscimento dei motivi tattici con regole semplici su chess.js: nessuna AI generativa, nessun costo.
import { Chess } from 'chess.js';
import { VAL, NOME, NOME_ART, foto, attacca, attaccanti, inPresa, inchiodati, trovaRe, materiale } from './scacchi.js';
import { it } from '../../core/notation.js';

const altro = (c) => (c === 'w' ? 'b' : 'w');
export const nomeCol = (c) => (c === 'w' ? 'il Bianco' : 'il Nero');

export function giocaUci(g, uci) {
  return g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
}

// Che cosa fa una mossa, in sé. fen = posizione prima della mossa.
export function caratteristiche(fen, uci) {
  const g = new Chess(fen);
  const prima = foto(g);
  const col = g.turn();
  const m = giocaUci(g, uci);
  if (!m) return null;
  const dopo = foto(g);
  const out = { san: m.san, uci, col, pezzo: m.piece, da: m.from, a: m.to, motivi: [] };
  if (m.captured) {
    out.cattura = m.captured;
    const dif = attaccanti(prima, m.to, altro(col));   // difensori del pezzo catturato
    out.catturaIndifesa = dif.length === 0;
  }
  if (m.promotion) out.promozione = m.promotion;
  if (m.flags.includes('k') || m.flags.includes('q')) out.arrocco = true;
  out.scacco = g.in_check();
  out.matto = g.in_checkmate();
  out.stallo = g.in_stalemate();

  // forchetta: il pezzo mosso attacca due o più bersagli "buoni"
  const bers = attacca(dopo, m.to).filter((s) => {
    const p = dopo.get(s); if (!p || p.color === col) return false;
    if (p.type === 'k') return true;
    const dif = attaccanti(dopo, s, p.color).length;
    return VAL[p.type] > VAL[m.piece] || dif === 0;
  });
  if (bers.length >= 2 && m.piece !== 'k') {
    out.motivi.push({ t: 'forchetta', bersagli: bers.map((s) => ({ casa: s, tipo: dopo.get(s).type })) });
  }
  // inchiodatura nuova
  const prima_inch = new Set(inchiodati(prima, altro(col)).map((x) => x.casa));
  for (const x of inchiodati(dopo, altro(col))) {
    if (!prima_inch.has(x.casa) && x.tipo !== 'p') out.motivi.push({ t: 'inchiodatura', casa: x.casa, tipo: x.tipo, da: x.da });
  }
  // scacco di scoperta / attacco di scoperta: un altro pezzo (slider) ora attacca il Re avversario
  const reAvv = trovaRe(dopo, altro(col));
  if (out.scacco && reAvv) {
    const chk = attaccanti(dopo, reAvv, col);
    if (chk.length && !chk.includes(m.to)) out.motivi.push({ t: 'scoperta', da: chk[0] });
    if (chk.length >= 2) out.motivi.push({ t: 'doppio-scacco' });
  }
  // pezzi che restano in presa dopo la mossa
  out.miInPresa = inPresa(dopo, col).filter((x) => x.casa !== undefined);
  out.loInPresa = inPresa(dopo, altro(col));
  return out;
}

// Simula una variante e riassume: materiale, catture, esito.
export function riassumiLinea(fen, pv, max = 8) {
  const g = new Chess(fen);
  const chi = g.turn();
  const m0 = materiale(foto(g));
  const san = []; const catture = []; let ultimaCattura = -1; let k = 0;
  for (const u of pv.slice(0, max)) {
    const m = giocaUci(g, u); if (!m) break;
    san.push(m.san); k++;
    if (m.captured) { catture.push({ ply: k - 1, colore: m.color, pezzo: m.piece, preso: m.captured, a: m.to }); ultimaCattura = k; }
  }
  // taglia la linea all'ultima cattura se la linea finisce a metà scambio
  let sanTaglio = san, fenFin = g.fen();
  if (ultimaCattura > 0 && ultimaCattura < san.length && san.length - ultimaCattura <= 1 && !g.in_checkmate()) {
    const g2 = new Chess(fen); pv.slice(0, ultimaCattura).forEach((u) => giocaUci(g2, u));
    sanTaglio = san.slice(0, ultimaCattura); fenFin = g2.fen();
  }
  const m1 = materiale(foto(new Chess(fenFin)));
  const delta = (m1[chi] - m1[altro(chi)]) - (m0[chi] - m0[altro(chi)]);
  return { chi, san: sanTaglio, catture, delta, matto: g.in_checkmate() && sanTaglio.length === san.length, fenFin };
}

// Frase breve sul motivo per cui una mossa è "in sé" buona.
export function descriviMossa(c) {
  const f = [];
  if (c.matto) return 'dà scacco matto';
  if (c.promozione) f.push('promuove il pedone');
  if (c.cattura) f.push(`cattura ${NOME_ART[c.cattura]}${c.catturaIndifesa ? ' che era senza difesa' : ''}`);
  for (const m of c.motivi) {
    if (m.t === 'forchetta') f.push('attacca contemporaneamente ' + elenco(m.bersagli.map((b) => `${NOME_ART[b.tipo]} in ${b.casa}`)) + ' (forchetta)');
    if (m.t === 'inchiodatura') f.push(`inchioda ${NOME_ART[m.tipo]} in ${m.casa}`);
    if (m.t === 'scoperta') f.push('dà scacco scoprendo un altro pezzo');
    if (m.t === 'doppio-scacco') f.push('è un doppio scacco');
  }
  if (c.scacco && !f.length) f.push('dà scacco');
  if (c.arrocco) f.push('porta il Re al sicuro con l\'arrocco');
  return f.length ? f.join(' e ') : null;
}

export function elenco(a) {
  if (a.length <= 1) return a.join('');
  return a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
}

// Etichetta tematica di un errore (serve per raggruppare gli errori ricorrenti e rimandare alle lezioni).
// fenPrima: posizione prima della mossa sbagliata; giocata/migliore: UCI; replica: miglior risposta avversaria dopo la giocata.
export function temaErrore(fenPrima, giocata, replica, pvDopo) {
  const g = new Chess(fenPrima); const col = g.turn();
  const mia = giocaUci(g, giocata); if (!mia) return 'generico';
  const fenDopo = g.fen();
  if (!replica) return 'generico';
  const r = caratteristiche(fenDopo, replica);
  if (!r) return 'generico';
  const riass = riassumiLinea(fenDopo, pvDopo && pvDopo.length ? pvDopo : [replica], 6);
  if (riass.matto || r.matto) return 'matto';
  if (r.motivi.some((m) => m.t === 'forchetta')) return 'forchetta';
  if (r.motivi.some((m) => m.t === 'inchiodatura')) return 'inchiodatura';
  if (r.motivi.some((m) => m.t === 'scoperta' || m.t === 'doppio-scacco')) return 'scoperta';
  if (riass.delta >= 2) {
    const prima = foto(new Chess(fenDopo));
    const presa = inPresa(prima, col);
    if (presa.length) return 'pezzo-in-presa';
    return 'scambio-sfavorevole';
  }
  const fenRep = new Chess(fenDopo); giocaUci(fenRep, replica);
  const F = foto(fenRep);
  if (F.size <= 7) return 'finale';
  return 'posizionale';
}

export const ETICHETTE_TEMI = {
  matto: 'Matti subiti',
  forchetta: 'Forchette subite',
  inchiodatura: 'Inchiodature',
  scoperta: 'Attacchi di scoperta',
  'pezzo-in-presa': 'Pezzi lasciati in presa',
  'scambio-sfavorevole': 'Scambi sfavorevoli',
  finale: 'Errori nei finali',
  posizionale: 'Errori di posizione',
  generico: 'Altri errori',
};
