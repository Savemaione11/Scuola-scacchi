// Revisione di una partita: Stockfish valuta ogni posizione, si classificano le mosse,
// si riconosce il tema di ogni errore e si raggruppano gli errori ricorrenti.
import { Chess } from 'chess.js';
import { winProb } from './engine.js';
import { temaErrore, giocaUci } from './motivi.js';
import { interroga, pochiPezzi, PROB_TB, PAROLA_TB, inverti } from './tablebase.js';

export const CLASSI = {
  migliore: { nome: 'Migliore', simbolo: '★', colore: 'ok' },
  ottima: { nome: 'Ottima', simbolo: '', colore: 'ok' },
  buona: { nome: 'Buona', simbolo: '', colore: 'muted' },
  imprecisione: { nome: 'Imprecisione', simbolo: '?!', colore: 'warn' },
  errore: { nome: 'Errore', simbolo: '?', colore: 'bad' },
  grave: { nome: 'Svista', simbolo: '??', colore: 'bad' },
};

export function classifica(perdita, uguale) {
  if (uguale || perdita < 0.005) return 'migliore';
  if (perdita < 0.02) return 'ottima';
  if (perdita < 0.05) return 'buona';
  if (perdita < 0.10) return 'imprecisione';
  if (perdita < 0.20) return 'errore';
  return 'grave';
}

// Precisione di una mossa (formula pubblica di Lichess), perdita in 0..1 di probabilità di vittoria
export const precisioneMossa = (perdita) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * perdita * 100) - 3.1669));

const prob = (l) => (l ? winProb(l.cp ?? 0, l.matto) : 0.5);

/**
 * @param {Motore} motore
 * @param {{fenIniziale?:string, mosse:string[]}} partita  mosse in UCI
 * @param {{depth?:number, onProgress?:(i:number,n:number)=>void, annulla?:{v:boolean}}} opz
 */
export async function rivedi(motore, partita, opz = {}) {
  const depth = opz.depth ?? 12;
  const start = partita.fenIniziale || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const g = new Chess(start);
  const fens = [start]; const sanl = [];
  for (const u of partita.mosse) { const m = giocaUci(g, u); if (!m) break; sanl.push(m.san); fens.push(g.fen()); }
  const n = sanl.length;
  const analisi = new Array(n + 1);
  for (let i = 0; i <= n; i++) {
    if (opz.annulla?.v) return null;
    const gi = new Chess(fens[i]);
    if (gi.in_checkmate()) analisi[i] = { terminale: 'matto', cp: null, matto: 0, mosse: [] };
    else if (gi.in_stalemate() || gi.in_draw()) analisi[i] = { terminale: 'patta', cp: 0, matto: null, mosse: [] };
    else analisi[i] = (await motore.analizza(fens[i], { depth, multipv: 1 })).linee[0];
    opz.onProgress?.(i, n);
  }
  const turno = (i) => fens[i].split(' ')[1];
  // probabilità di vittoria del Bianco nella posizione i (per il grafico)
  const valBianco = (i) => {
    const a = analisi[i];
    if (a.terminale === 'matto') return turno(i) === 'w' ? 0 : 1;
    if (a.terminale === 'patta') return 0.5;
    const p = prob(a); return turno(i) === 'w' ? p : 1 - p;
  };
  const plies = [];
  for (let i = 0; i < n; i++) {
    const a = analisi[i], b = analisi[i + 1];
    const pPrima = a.terminale ? 0.5 : prob(a);
    const pDopo = b.terminale === 'matto' ? 1 : b.terminale === 'patta' ? 0.5 : 1 - prob(b);
    plies.push({
      i, col: turno(i), uci: partita.mosse[i], san: sanl[i], fenPrima: fens[i], fenDopo: fens[i + 1],
      migliore: a.mosse?.[0] || null, lineaMigliore: a.mosse || [], cpPrima: a.cp ?? null, mattoPrima: a.matto ?? null,
      pPrima, pDopo, perdita: Math.max(0, pPrima - pDopo),
      replica: b.mosse?.[0] || null, lineaDopo: b.mosse || [],
      valBianco: valBianco(i + 1), tb: null,
    });
  }
  // tablebase per i finali con pochi pezzi (se la rete non risponde si resta con Stockfish)
  for (const p of plies) {
    if (opz.annulla?.v) return null;
    if (!pochiPezzi(p.fenPrima) || !pochiPezzi(p.fenDopo)) continue;
    const t0 = await interroga(p.fenPrima), t1 = await interroga(p.fenDopo);
    if (!t0 || !t1) continue;
    const catDopo = inverti(t1.cat);
    const pa = PROB_TB[t0.cat] ?? 0.5, pb = PROB_TB[catDopo] ?? 0.5;
    p.tb = { prima: t0.cat, dopo: catDopo, dtm: t0.dtm };
    p.perdita = Math.max(0, pa - pb); p.pPrima = pa; p.pDopo = pb;
    const ottime = t0.mosse.filter((m) => inverti(m.cat) === t0.cat);
    if (p.perdita > 0 && ottime.length) p.migliore = ottime[0].uci;
    if (ottime.some((m) => m.uci === p.uci)) { p.perdita = 0; p.migliore = p.uci; }
  }
  for (const p of plies) {
    p.classe = classifica(p.perdita, p.uci === p.migliore);
    p.tema = ['imprecisione', 'errore', 'grave'].includes(p.classe) ? temaErrore(p.fenPrima, p.uci, p.replica, p.lineaDopo) : null;
    if (p.tb && p.tb.prima !== p.tb.dopo && p.perdita >= 0.1) p.tema = 'finale';
    p.precisione = precisioneMossa(p.perdita);
  }
  const per = (c) => {
    const l = plies.filter((p) => p.col === c);
    return {
      precisione: l.length ? Math.round(l.reduce((s, p) => s + p.precisione, 0) / l.length) : null,
      conteggio: Object.fromEntries(Object.keys(CLASSI).map((k) => [k, l.filter((p) => p.classe === k).length])),
    };
  };
  return { fenIniziale: start, plies, bianco: per('w'), nero: per('b'), valori: [valBianco(0), ...plies.map((p) => p.valBianco)] };
}

// Errori ricorrenti per tema (errori e errori gravi), per un colore o per tutti
export function temiRicorrenti(revisioni, colore) {
  const m = new Map();
  for (const r of revisioni) for (const p of r.plies) {
    if ((colore && p.col !== colore) || !p.tema || !['errore', 'grave'].includes(p.classe)) continue;
    m.set(p.tema, (m.get(p.tema) || 0) + 1);
  }
  return [...m].sort((a, b) => b[1] - a[1]).map(([tema, n]) => ({ tema, n }));
}

// Salvataggio compatto: le FEN si ricostruiscono rigiocando la partita
export function comprimi(rev) {
  return {
    mio: rev.mio, fenIniziale: rev.fenIniziale, valori: rev.valori.map((v) => +v.toFixed(3)), bianco: rev.bianco, nero: rev.nero,
    plies: rev.plies.map((p) => ({ i: p.i, col: p.col, uci: p.uci, san: p.san, migliore: p.migliore, lineaMigliore: p.lineaMigliore.slice(0, 6), cpPrima: p.cpPrima, mattoPrima: p.mattoPrima, pPrima: +p.pPrima.toFixed(3), pDopo: +p.pDopo.toFixed(3), perdita: +p.perdita.toFixed(3), replica: p.replica, lineaDopo: p.lineaDopo.slice(0, 6), valBianco: +p.valBianco.toFixed(3), tb: p.tb, classe: p.classe, tema: p.tema, precisione: +p.precisione.toFixed(1) })),
  };
}

export { PAROLA_TB };
