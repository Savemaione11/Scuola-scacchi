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
  // il pezzo che si sacrifica non fa una forchetta (Db8+ Cxb8 non «attacca il Re e a7»): conta solo se resta al sicuro;
  // e Re + soli pedoni non è una forchetta che valga la pena di nominare
  const mossoInPresa = inPresa(dopo, col).some((x) => x.casa === m.to);
  const soloReEPedoni = bers.every((s) => ['k', 'p'].includes(dopo.get(s).type));
  if (bers.length >= 2 && m.piece !== 'k' && !mossoInPresa && !soloReEPedoni) {
    out.motivi.push({ t: 'forchetta', bersagli: bers.map((s) => ({ casa: s, tipo: dopo.get(s).type })) });
  }
  // sacrificio: il pezzo mosso (almeno un Cavallo) resta dove l'avversario può prenderlo guadagnando materiale
  if (mossoInPresa && VAL[m.piece] >= 3 && !g.in_checkmate() && VAL[m.piece] > (m.captured ? VAL[m.captured] : 0)) out.sacrificio = m.piece;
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

  // idee semplici di posizione, per spiegare anche le mosse tranquille
  const primaMie = inPresa(prima, col);
  out.difende = primaMie.filter((x) => x.casa !== m.from && !out.miInPresa.some((y) => y.casa === x.casa)).map((x) => ({ casa: x.casa, tipo: x.tipo }));
  const giaAttaccati = new Set(inPresa(prima, altro(col)).map((x) => x.casa));
  out.minaccia = out.loInPresa.filter((x) => !giaAttaccati.has(x.casa) && attacca(dopo, m.to).includes(x.casa)).map((x) => ({ casa: x.casa, tipo: x.tipo }));
  const traversa0 = col === 'w' ? '1' : '8';
  if ((m.piece === 'n' || m.piece === 'b') && m.from[1] === traversa0 && !m.captured) out.sviluppo = m.piece;
  if (m.piece === 'p' && ['d4', 'e4', 'd5', 'e5'].includes(m.to)) out.centro = true;
  // finale: il Re che si avvicina al centro diventa un pezzo che attacca
  if (m.piece === 'k' && !out.arrocco && [...dopo.values()].filter((p) => p.type !== 'k' && p.type !== 'p').length <= 2) {
    const centro = (sq) => Math.max(Math.abs('abcdefgh'.indexOf(sq[0]) - 3.5), Math.abs(+sq[1] - 4.5));
    if (centro(m.to) < centro(m.from)) out.reAttivo = true;
  }
  if (m.piece === 'r' && m.from[0] !== m.to[0]) {
    const pedoni = [...dopo].filter(([s, p]) => p.type === 'p' && s[0] === m.to[0]);
    if (!pedoni.length) out.colonnaAperta = true;
  }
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
  if (c.arrocco) f.push('mette il Re al sicuro con l\'arrocco');
  // mosse tranquille: che cosa prepara o difende
  if (!f.length && c.minaccia?.length) f.push('attacca ' + elenco(c.minaccia.slice(0, 2).map((x) => `${NOME_ART[x.tipo]} in ${x.casa}`)));
  if (f.length < 2 && c.difende?.length) f.push('difende ' + elenco(c.difende.slice(0, 2).map((x) => `${NOME_ART[x.tipo]} in ${x.casa}`)));
  if (f.length < 2 && c.sviluppo) f.push(`fa uscire ${NOME_ART[c.sviluppo]} dalla casa di partenza`);
  if (f.length < 2 && c.centro) f.push('occupa il centro con un pedone');
  if (f.length < 2 && c.reAttivo) f.push('porta il Re verso il centro, dove nel finale è più forte');
  if (f.length < 2 && c.colonnaAperta) f.push('porta la Torre su una colonna senza pedoni');
  return f.length ? f.slice(0, 2).join(' e ') : null;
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
