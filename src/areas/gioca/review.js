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

/* Regole uniche del giudizio, uguali in partita (analisi live) e in Revisione.
   Misurate su 803 mosse contro Stockfish a profondità 20: profondità 14, «Migliore» solo per la prima scelta.
   In partita 3 linee a profondità 14 (c'è il tempo mentre pensi); in Revisione 1 linea a profondità 18 (index.js, PROF_REV). */
export const PROFONDITA = 14;
export const LINEE = 3;
// revisioni salvate con regole vecchie (prima del 02/12/2026) si rifanno quando si riaprono
export const VERSIONE = 2;

// perdita: quanto cala la probabilità di vittoria (0..1). «Migliore» solo se è la prima scelta del motore:
// una mossa diversa, anche quasi pari, è al massimo «Ottima».
export function classifica(perdita, primaScelta) {
  if (primaScelta) return 'migliore';
  if (perdita < 0.02) return 'ottima';
  if (perdita < 0.05) return 'buona';
  if (perdita < 0.10) return 'imprecisione';
  if (perdita < 0.20) return 'errore';
  return 'grave';
}

// Analisi della posizione prima della mossa a profondità 14; se la prima scelta è cambiata
// nelle ultime due profondità si scava ancora di 2 (la mossa «migliore» non era ancora sicura).
export async function analisiGiudizio(motore, fen, { depth = PROFONDITA, linee = LINEE } = {}) {
  /* memoria del motore svuotata prima di ogni posizione: il risultato dipende solo da posizione, profondità e linee,
     non da che cosa il motore ha calcolato prima. Senza, la stessa partita dava «Migliore» o «Ottima» a seconda che
     l'analisi partisse su un motore nuovo, su uno già usato o ripartisse a metà (misurato 03/12: 6 mosse su 40). */
  let r = await motore.analizza(fen, { depth, multipv: linee, nuova: true });
  const top = r.linee[0]?.mosse?.[0];
  const stabile = (r.storia || []).filter((s) => s.depth >= depth - 2).every((s) => s.mossa === top);
  if (!stabile) r = await motore.analizza(fen, { depth: depth + 2, multipv: linee, nuova: false });
  return r.linee.filter((l) => l.mosse?.length);
}

/* Giudizio di una mossa. prima: linee della posizione prima (punteggi per chi muove).
   Se la mossa è fra le linee, il confronto è dentro la stessa ricerca (niente rumore fra due ricerche diverse);
   altrimenti serve dopo = valutazione della posizione dopo (per l'avversario, oppure {terminale:'matto'|'patta'}),
   e la mossa non può valere più dell'ultima linea calcolata. Restituisce anche la valutazione dopo, per chi ha mosso. */
export function giudica(prima, uci, dopo = null) {
  const L = prima; const pPrima = prob(L[0]);
  const k = L.findIndex((l) => l.mosse[0] === uci);
  let pDopo, cpDopo = null, mattoDopo = null;
  if (k >= 0) { pDopo = prob(L[k]); cpDopo = L[k].cp; mattoDopo = L[k].matto; }
  else if (!dopo) return null;   // serve la posizione dopo
  else if (dopo.terminale === 'matto') { pDopo = 1; mattoDopo = 1; }
  else if (dopo.terminale === 'patta') { pDopo = 0.5; cpDopo = 0; }
  else {
    pDopo = 1 - prob(dopo); cpDopo = dopo.cp == null ? null : -dopo.cp; mattoDopo = dopo.matto == null ? null : -dopo.matto;
    pDopo = Math.min(pDopo, prob(L[L.length - 1]));   // fuori dalle linee: non vale più dell'ultima
  }
  const perdita = Math.max(0, pPrima - pDopo);
  return { pPrima, pDopo, perdita, classe: classifica(perdita, k === 0), migliore: L[0].mosse[0], cpPrima: L[0].cp, mattoPrima: L[0].matto, cpDopo, mattoDopo };
}

/* Finali con 7 pezzi o meno: giudizio esatto della tablebase. t0: risposta per la posizione prima.
   Tiene il risultato: «Migliore» la prima mossa della tablebase (la vittoria più rapida) e, se non si vince,
   ogni mossa che tiene la patta; un'altra mossa vincente è «Ottima». Peggiora il risultato: «Errore», o «Svista»
   se si scende di due gradini o si arriva alla sconfitta. */
export const ORD_TB = { loss: 0, 'maybe-loss': 0, 'blessed-loss': 1, draw: 2, 'cursed-win': 2, 'maybe-win': 3, win: 4 };
export function classeTb(t0, uci, catDopo) {
  const calo = ORD_TB[t0.cat] - ORD_TB[catDopo];
  if (calo > 0) return calo >= 2 || ORD_TB[catDopo] <= 0 ? 'grave' : 'errore';
  if (uci === t0.mosse[0]?.uci || ORD_TB[t0.cat] < 3) return 'migliore';
  return 'ottima';
}

// Precisione di una mossa (formula pubblica di Lichess), perdita in 0..1 di probabilità di vittoria
export const precisioneMossa = (perdita) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * perdita * 100) - 3.1669));

export const prob = (l) => (l ? winProb(l.cp ?? 0, l.matto) : 0.5);

/**
 * @param {Motore} motore
 * @param {{fenIniziale?:string, mosse:string[]}} partita  mosse in UCI
 * @param {{depth?:number, onProgress?:(i:number,n:number)=>void, annulla?:{v:boolean}}} opz
 */
export async function rivedi(motore, partita, opz = {}) {
  const depth = opz.depth ?? PROFONDITA;
  const start = partita.fenIniziale || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const g = new Chess(start);
  const fens = [start]; const sanl = [];
  for (const u of partita.mosse) { const m = giocaUci(g, u); if (!m) break; sanl.push(m.san); fens.push(g.fen()); }
  const n = sanl.length;
  const analisi = new Array(n + 1);   // per ogni posizione: { terminale } oppure { linee }
  // triplice ripetizione: dalla sola FEN non si vede, si contano le posizioni della partita (pezzi, turno, arrocchi, en passant)
  const viste = new Map();
  const ripetuta = fens.map((f) => { const k = f.split(' ').slice(0, 4).join(' '); viste.set(k, (viste.get(k) || 0) + 1); return viste.get(k) >= 3; });
  for (let i = 0; i <= n; i++) {
    if (opz.annulla?.v) return null;
    const gi = new Chess(fens[i]);
    if (gi.in_checkmate()) analisi[i] = { terminale: 'matto' };
    // patta per regola (50 mosse, materiale, ripetizione) solo a fine partita: se la partita è andata avanti
    // (patta non reclamata) la posizione si analizza, altrimenti la mossa dopo non avrebbe linee e l'analisi si romperebbe
    else if (gi.in_stalemate() || (i === n && (gi.in_draw() || ripetuta[i]))) analisi[i] = { terminale: 'patta' };
    // opz.memo: posizioni già analizzate (stessa partita, stessa profondità) da un'analisi interrotta: si riprende da lì
    else if (opz.memo?.[i]?.linee?.length) analisi[i] = opz.memo[i];
    else { analisi[i] = { linee: await analisiGiudizio(motore, fens[i], { depth, linee: 1 }) }; if (opz.memo) { opz.memo[i] = analisi[i]; opz.onMemo?.(); } }
    opz.onProgress?.(i, n);
    // giudizio provvisorio della mossa appena valutata e valutazione per il Bianco, per chi mostra l'analisi dal vivo
    if (opz.onPosizione) {
      const a = analisi[i]; const tb = fens[i].split(' ')[1] === 'w';
      const vb = a.terminale === 'matto' ? (tb ? 0 : 1) : a.terminale === 'patta' ? 0.5 : (tb ? prob(a.linee[0]) : 1 - prob(a.linee[0]));
      const cl = i > 0 ? giudica(analisi[i - 1].linee, partita.mosse[i - 1], a.terminale ? a : a.linee[0]).classe : null;
      opz.onPosizione(i, n, vb, cl);
    }
  }
  const turno = (i) => fens[i].split(' ')[1];
  // probabilità di vittoria del Bianco nella posizione i (per il grafico)
  const valBianco = (i) => {
    const a = analisi[i];
    if (a.terminale === 'matto') return turno(i) === 'w' ? 0 : 1;
    if (a.terminale === 'patta') return 0.5;
    const p = prob(a.linee[0]); return turno(i) === 'w' ? p : 1 - p;
  };
  const plies = [];
  for (let i = 0; i < n; i++) {
    const a = analisi[i], b = analisi[i + 1];
    const gd = giudica(a.linee, partita.mosse[i], b.terminale ? b : b.linee[0]);
    plies.push({
      i, col: turno(i), uci: partita.mosse[i], san: sanl[i], fenPrima: fens[i], fenDopo: fens[i + 1],
      migliore: gd.migliore, lineaMigliore: a.linee[0].mosse || [], cpPrima: gd.cpPrima ?? null, mattoPrima: gd.mattoPrima ?? null,
      pPrima: gd.pPrima, pDopo: gd.pDopo, perdita: gd.perdita, classe: gd.classe,
      replica: b.linee?.[0]?.mosse?.[0] || null, lineaDopo: b.linee?.[0]?.mosse || [],
      valBianco: valBianco(i + 1), tb: null,
    });
  }
  // tablebase per i finali con pochi pezzi (se la rete non risponde si resta con Stockfish)
  for (const p of plies) {
    if (opz.annulla?.v) return null;
    if (!pochiPezzi(p.fenPrima) || !pochiPezzi(p.fenDopo)) continue;
    const gDopo = new Chess(p.fenDopo);
    const t0 = await interroga(p.fenPrima); if (!t0?.cat || !t0.mosse?.length) continue;
    const t1 = gDopo.game_over() ? null : await interroga(p.fenDopo);
    const catDopo = gDopo.in_checkmate() ? 'win' : gDopo.game_over() ? 'draw' : t1?.cat ? inverti(t1.cat) : null;
    if (!catDopo) continue;
    const pa = PROB_TB[t0.cat] ?? 0.5, pb = PROB_TB[catDopo] ?? 0.5;
    p.tb = { prima: t0.cat, dopo: catDopo, dtm: t0.dtm };
    p.perdita = Math.max(0, pa - pb); p.pPrima = pa; p.pDopo = pb;
    p.classe = classeTb(t0, p.uci, catDopo);
    p.migliore = p.classe === 'migliore' ? p.uci : t0.mosse[0].uci;
  }
  for (const p of plies) {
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
  return { prof: depth, fenIniziale: start, plies, bianco: per('w'), nero: per('b'), valori: [valBianco(0), ...plies.map((p) => p.valBianco)] };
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
    v: VERSIONE, prof: rev.prof, mio: rev.mio, fenIniziale: rev.fenIniziale, valori: rev.valori.map((v) => +v.toFixed(3)), bianco: rev.bianco, nero: rev.nero,
    plies: rev.plies.map((p) => ({ i: p.i, col: p.col, uci: p.uci, san: p.san, migliore: p.migliore, lineaMigliore: p.lineaMigliore.slice(0, 6), cpPrima: p.cpPrima, mattoPrima: p.mattoPrima, pPrima: +p.pPrima.toFixed(3), pDopo: +p.pDopo.toFixed(3), perdita: +p.perdita.toFixed(3), replica: p.replica, lineaDopo: p.lineaDopo.slice(0, 6), valBianco: +p.valBianco.toFixed(3), tb: p.tb, classe: p.classe, tema: p.tema, precisione: +p.precisione.toFixed(1) })),
  };
}

export { PAROLA_TB };
