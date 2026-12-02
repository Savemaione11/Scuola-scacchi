/* Piccole descrizioni in italiano di una mossa: che cosa attacca, se è un doppio attacco, un'inchiodatura, uno scacco di scoperta.
   Lavora sul FEN, senza motore. Usato da puzzle-aperture.mjs per spiegare gli errori d'apertura. */
import { Chess } from 'chess.js';

export const VALORE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NOME = { k: 'il Re', q: 'la Donna', r: 'la Torre', b: 'l’Alfiere', n: 'il Cavallo', p: 'il pedone' };
const UN = { q: 'la Donna', r: 'una Torre', b: 'un Alfiere', n: 'un Cavallo', p: 'un pedone' };
const IT = { K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' };
export const it = san => san.replace(/[KQRBN]/g, m => IT[m]);
export const nome = (t, sq) => `${NOME[t]}${sq ? ' in ' + sq : ''}`;
export const unPezzo = t => UN[t];

const F = 'abcdefgh';
const sq = (f, r) => F[f] + (r + 1);
const fr = s => [F.indexOf(s[0]), +s[1] - 1];

export function scacchiera(fen) {
  const b = {}; const righe = fen.split(' ')[0].split('/');
  righe.forEach((riga, i) => { let f = 0; for (const c of riga) { if (/\d/.test(c)) f += +c; else { b[sq(f, 7 - i)] = { t: c.toLowerCase(), c: c === c.toUpperCase() ? 'w' : 'b' }; f++; } } });
  return b;
}

/* case attaccate dal pezzo in s (raggi fermati dal primo pezzo) */
export function attacca(b, s) {
  const p = b[s]; if (!p) return [];
  const [f, r] = fr(s), out = [];
  const add = (df, dr, lungo) => { let x = f + df, y = r + dr; while (x >= 0 && x < 8 && y >= 0 && y < 8) { const q = sq(x, y); out.push(q); if (b[q] || !lungo) break; x += df; y += dr; } };
  if (p.t === 'p') { const d = p.c === 'w' ? 1 : -1; add(-1, d, false); add(1, d, false); }
  if (p.t === 'n') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([a, c]) => add(a, c, false));
  if (p.t === 'k') [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, c]) => add(a, c, false));
  if (p.t === 'b' || p.t === 'q') [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, c]) => add(a, c, true));
  if (p.t === 'r' || p.t === 'q') [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, c]) => add(a, c, true));
  return out;
}
export const attaccanti = (b, bersaglio, colore) => Object.keys(b).filter(s => b[s].c === colore && attacca(b, s).includes(bersaglio));

export function materiale(fen) {
  const b = scacchiera(fen); const m = { w: 0, b: 0 };
  for (const p of Object.values(b)) if (p.t !== 'k') m[p.c] += VALORE[p.t];
  return m;
}

/* che cosa fa la mossa `uci` nella posizione `fen`, dal punto di vista di chi la gioca */
export function tattica(fen, uci) {
  const g = new Chess(fen); const io = g.turn(), lui = io === 'w' ? 'b' : 'w';
  const prima = scacchiera(fen);
  const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  if (!m) return null;
  const dopo = scacchiera(g.fen()), a = uci.slice(2, 4);
  const res = { san: m.san, scacco: g.in_check(), matto: g.in_checkmate(), presa: m.captured || null, presaSq: m.captured ? (m.flags.includes('e') ? a[0] + (io === 'w' ? '5' : '4') : a) : null };
  res.presaIndifesa = !!(m.captured && !attaccanti(prima, a, lui).length);
  /* bersagli: Re, pezzi che valgono più di chi li attacca, pezzi indifesi */
  const val = VALORE[dopo[a].t];
  const bersagli = attacca(dopo, a).filter(s => dopo[s] && dopo[s].c === lui && dopo[s].t !== 'p'
    && (dopo[s].t === 'k' || VALORE[dopo[s].t] > val || !attaccanti(dopo, s, lui).length)).map(s => ({ s, t: dopo[s].t }));
  res.bersagli = bersagli;
  res.doppio = bersagli.length >= 2;
  /* inchiodatura: dietro al pezzo attaccato, sulla stessa linea, c'è il Re o la Donna */
  if ('bqr'.includes(dopo[a].t)) {
    const [f, r] = fr(a);
    const dirs = [];
    if (dopo[a].t !== 'r') dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
    if (dopo[a].t !== 'b') dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
    for (const [df, dr] of dirs) {
      let x = f + df, y = r + dr, primo = null;
      while (x >= 0 && x < 8 && y >= 0 && y < 8) {
        const q = sq(x, y), p = dopo[q];
        if (p) {
          if (!primo) { if (p.c !== lui || p.t === 'p') break; primo = { s: q, t: p.t }; }
          else { if (p.c === lui && (p.t === 'k' || (p.t === 'q' && primo.t !== 'q')) && VALORE[p.t] > VALORE[primo.t]) res.inchioda = { pezzo: primo, dietro: { s: q, t: p.t } }; break; }
        }
        x += df; y += dr;
      }
      if (res.inchioda) break;
    }
  }
  /* scoperta: un altro pezzo mio ora attacca Re o Donna avversari */
  for (const s of Object.keys(dopo)) {
    if (s === a || dopo[s].c !== io) continue;
    const nuovi = attacca(dopo, s).filter(q => dopo[q] && dopo[q].c === lui && (dopo[q].t === 'k' || dopo[q].t === 'q') && !attacca(prima, s).includes(q));
    if (nuovi.length) { res.scoperta = { da: { s, t: dopo[s].t }, su: { s: nuovi[0], t: dopo[nuovi[0]].t } }; break; }
  }
  return res;
}

/* frase sul primo colpo */
export function fraseColpo(t) {
  if (!t) return '';
  if (t.matto) return 'dà matto';
  if (t.scoperta && t.scacco && t.scoperta.su.t === 'k' && t.bersagli.some(x => x.t !== 'k')) {
    const x = t.bersagli.find(y => y.t !== 'k'); return `scopre lo scacco e attacca ${nome(x.t, x.s)}`;
  }
  if (t.scacco && t.bersagli.some(x => x.t !== 'k')) { const x = t.bersagli.find(y => y.t !== 'k'); return `dà scacco e attacca anche ${nome(x.t, x.s)}`; }
  if (t.doppio) return `attacca insieme ${nome(t.bersagli[0].t, t.bersagli[0].s)} e ${nome(t.bersagli[1].t, t.bersagli[1].s)}`;
  if (t.presa && t.presaIndifesa) return `prende ${nome(t.presa, t.presaSq)}, ${'qr'.includes(t.presa) ? 'rimasta' : 'rimasto'} senza difesa`;
  if (t.presa && VALORE[t.presa] >= 3) return `prende ${nome(t.presa, t.presaSq)}`;
  if (t.inchioda) return `inchioda ${nome(t.inchioda.pezzo.t, t.inchioda.pezzo.s)} ${t.inchioda.dietro.t === 'k' ? 'al Re' : 'alla Donna'}`;
  if (t.scoperta) return `scopre l’attacco ${t.scoperta.da.t === 'q' ? 'della Donna' : t.scoperta.da.t === 'r' ? 'della Torre' : 'dell’Alfiere'} contro ${nome(t.scoperta.su.t, t.scoperta.su.s)}`;
  if (t.presa && t.presaIndifesa) return `prende ${nome(t.presa, t.presaSq)}, ${'qr'.includes(t.presa) ? 'rimasta' : 'rimasto'} senza difesa`;
  if (t.presa) return `prende ${nome(t.presa, t.presaSq)}`;
  if (t.scacco) return 'dà scacco';
  if (t.bersagli.length) return `attacca ${nome(t.bersagli[0].t, t.bersagli[0].s)}`;
  return '';
}

/* quanto si guadagna, in parole, da una differenza di materiale */
export function fraseGuadagno(d) {
  if (d >= 8) return 'vince la Donna';
  if (d >= 5.5) return 'vince una Torre';
  if (d >= 4.5) return 'vince più di un pezzo';
  if (d >= 2.5) return 'vince un pezzo';
  if (d >= 1.5) return 'vince la qualità o due pedoni';
  if (d >= 0.5) return 'vince un pedone, con una posizione molto migliore';
  return 'ottiene un attacco decisivo';
}

/* «vince un Cavallo in cambio di un pedone»: dalle catture delle due parti, togliendo quelle uguali */
const PLUR = { p: ['un pedone', 'due pedoni', 'tre pedoni'], n: ['un Cavallo', 'due Cavalli'], b: ['un Alfiere', 'due Alfieri'], r: ['una Torre', 'due Torri'], q: ['la Donna', 'le due Donne'] };
const elenco = a => {
  const c = {}; for (const t of a) c[t] = (c[t] || 0) + 1;
  const parti = ['q', 'r', 'b', 'n', 'p'].filter(t => c[t]).map(t => PLUR[t][Math.min(c[t], PLUR[t].length) - 1]);
  return parti.length > 1 ? parti.slice(0, -1).join(', ') + ' e ' + parti[parti.length - 1] : parti[0] || '';
};
export function fraseBilancio(presi, persi, netto) {
  const a = [...presi], b = [...persi];
  for (let i = a.length - 1; i >= 0; i--) { const j = b.indexOf(a[i]); if (j >= 0) { a.splice(i, 1); b.splice(j, 1); } }
  const va = a.reduce((x, t) => x + VALORE[t], 0), vb = b.reduce((x, t) => x + VALORE[t], 0);
  if (!a.length || va - vb < 1.5) return fraseGuadagno(netto);
  /* Alfiere contro Cavallo: si compensano */
  return `vince ${elenco(a)}${b.length ? ` in cambio di ${elenco(b)}` : ''}`;
}

/* una frase su che cosa fa una mossa d'apertura: sviluppo, fianchetto, arrocco, spinta, cattura, scacco e nuovi attacchi */
export function descriviMossa(fen, uci) {
  const g = new Chess(fen); const io = g.turn(), lui = io === 'w' ? 'b' : 'w';
  const prima = scacchiera(fen);
  const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  if (!m) return '';
  const chi = io === 'w' ? 'Il Bianco' : 'Il Nero';
  const dopo = scacchiera(g.fen()), a = m.to;
  let s;
  if (m.flags.includes('k')) s = `${chi} arrocca corto e mette al sicuro il Re`;
  else if (m.flags.includes('q')) s = `${chi} arrocca lungo: il Re va sul lato di Donna e la Torre arriva in d`;
  else if (m.captured) s = `${chi} prende ${nome(m.captured, a)}${m.piece === 'p' ? ' con il pedone' : ` con ${NOME[m.piece].replace(/^il |^la |^l’/, x => x === 'il ' ? 'il ' : x)}`}`;
  else if (m.piece === 'b' && ['g2', 'b2', 'g7', 'b7'].includes(a)) s = `${chi} fianchetta l’Alfiere in ${a}, sulla grande diagonale`;
  else if ('nb'.includes(m.piece) && m.from[1] === (io === 'w' ? '1' : '8')) s = `${chi} sviluppa ${nome(m.piece, a)}`;
  else if (m.piece === 'p') s = `${chi} spinge il pedone in ${a}${'cdef'.includes(a[0]) ? ' e lotta per il centro' : ''}`;
  else if (m.piece === 'q') s = `${chi} porta la Donna in ${a}`;
  else s = `${chi} sposta ${nome(m.piece, '')} in ${a}`;
  if (g.in_check()) s += ', con scacco';
  /* bersagli nuovi: pezzi avversari o pedoni centrali che prima non erano attaccati da questo pezzo */
  const nuovi = attacca(dopo, a).filter(q => dopo[q] && dopo[q].c === lui && dopo[q].t !== 'k' && (dopo[q].t !== 'p' || 'de'.includes(q[0])) && !(prima[m.from] && m.from !== a && attacca(prima, m.from).includes(q)));
  if (nuovi.length && !m.flags.includes('k') && !m.flags.includes('q')) s += `, e attacca ${nome(dopo[nuovi[0]].t, nuovi[0])}`;
  return s + '.';
}
