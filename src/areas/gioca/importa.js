// Import delle partite da Lichess e Chess.com (API pubbliche, senza chiavi) e da PGN incollato.
import { Chess } from 'chess.js';

// Estrae mosse UCI e intestazioni da un PGN. Restituisce null se non valido.
export function leggiPgn(pgn) {
  const g = new Chess();
  let pulito = String(pgn || '').replace(/\r/g, '').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ').replace(/\$\d+/g, ' ');   // commenti, NAG
  for (let k = 0; k < 20 && /\([^()]*\)/.test(pulito); k++) pulito = pulito.replace(/\([^()]*\)/g, ' ');                             // varianti, anche annidate
  pulito = pulito.replace(/^\uFEFF/, '').trim();
  if (!pulito || !g.load_pgn(pulito, { sloppy: true })) return null;
  const h = g.header();
  const mosse = g.history({ verbose: true }).map((m) => m.from + m.to + (m.promotion || ''));
  if (!mosse.length) return null;
  const fen = h.FEN && h.SetUp === '1' ? h.FEN : undefined;
  return {
    intestazioni: h, mosse, fenIniziale: fen, bianco: h.White || 'Bianco', nero: h.Black || 'Nero',
    risultato: h.Result || '*', data: (h.UTCDate || h.Date || '').replace(/\./g, '-'),
  };
}

export async function daLichess(utente, max = 20) {
  const u = utente.trim(); if (!u) throw new Error('Scrivi un nome utente.');
  const r = await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(u)}?max=${max}&pgnInJson=true&opening=false&clocks=false&evals=false`, { headers: { Accept: 'application/x-ndjson' } });
  if (r.status === 404) throw new Error('Utente non trovato su Lichess.');
  if (!r.ok) throw new Error('Lichess non risponde, riprova tra poco.');
  const out = [];
  for (const riga of (await r.text()).split('\n')) {
    if (!riga.trim()) continue;
    try { const j = JSON.parse(riga); const p = leggiPgn(j.pgn); if (p) out.push({ ...p, origine: 'Lichess', id: 'li-' + j.id, utente: u }); } catch { /* riga non valida */ }
  }
  return out;
}

export async function daChessCom(utente, max = 20) {
  const u = utente.trim().toLowerCase(); if (!u) throw new Error('Scrivi un nome utente.');
  const ra = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(u)}/games/archives`);
  if (ra.status === 404) throw new Error('Utente non trovato su Chess.com.');
  if (!ra.ok) throw new Error('Chess.com non risponde, riprova tra poco.');
  const archivi = (await ra.json()).archives || [];
  const out = [];
  for (const url of archivi.slice().reverse().slice(0, 3)) {      // gli ultimi tre mesi
    const r = await fetch(url); if (!r.ok) continue;
    const mese = (await r.json()).games || [];
    for (const gm of mese.slice().reverse()) {
      if (!gm.pgn || gm.rules !== 'chess') continue;
      const p = leggiPgn(gm.pgn); if (p) out.push({ ...p, origine: 'Chess.com', id: 'cc-' + (gm.uuid || gm.url), utente: u });
      if (out.length >= max) return out;
    }
  }
  return out;
}

/* Un file PGN può contenere molte partite: si separano dove ricomincia un blocco di intestazioni «[…]».
   Restituisce le partite leggibili e quante non lo erano. */
export function leggiPgnMulti(testo) {
  const righe = String(testo || '').replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n');
  const blocchi = []; let cur = [], mosse = false;
  for (const r of righe) {
    const intest = /^\s*\[\w+\s+".*"\]\s*$/.test(r);
    if (intest && mosse) { blocchi.push(cur.join('\n')); cur = []; mosse = false; }
    if (!intest && r.trim()) mosse = true;
    cur.push(r);
  }
  if (cur.join('').trim()) blocchi.push(cur.join('\n'));
  const partite = []; let scartate = 0;
  for (const b of blocchi) { const p = leggiPgn(b); if (p) partite.push(p); else if (b.trim()) scartate++; }
  return { partite, scartate };
}

const RISULTATI = new Set(['1-0', '0-1', '1/2-1/2', '*']);
const q = (s) => String(s ?? '').replace(/[\\"]/g, (c) => '\\' + c);
/* PGN di una partita salvata. rev (facoltativa) è la revisione di Stockfish: aggiunge ?!, ? e ?? agli errori
   e un commento con la mossa migliore, così il file si apre annotato anche in altri programmi. */
export function esportaPgn(partita, risultato = '*', rev = null) {
  const g = new Chess(partita.fenIniziale || undefined);
  const ris = RISULTATI.has(risultato) ? risultato : '*';
  const data = /^\d{4}-\d{2}-\d{2}$/.test(partita.data || '') ? partita.data.replace(/-/g, '.') : '????.??.??';
  const h = [['Event', partita.evento || (partita.origine === 'Partita' ? 'Partita su Chess.o' : partita.intestazioni?.Event || '?')],
    ['Site', partita.intestazioni?.Site || (partita.origine === 'Partita' ? 'Chess.o' : '?')], ['Date', data], ['Round', partita.intestazioni?.Round || '-'],
    ['White', partita.bianco || 'Bianco'], ['Black', partita.nero || 'Nero'], ['Result', ris]];
  if (partita.fenIniziale) h.push(['SetUp', '1'], ['FEN', partita.fenIniziale]);
  if (partita.cadenza && partita.cadenza !== 'inf') { const [m, inc] = partita.cadenza.split('+'); h.push(['TimeControl', `${(+m || 0) * 60}+${+inc || 0}`]); }
  const per = new Map((rev?.plies || []).map((p) => [p.i, p]));
  const NAG = { imprecisione: '?!', errore: '?', grave: '??' };
  const parti = [];
  partita.mosse.forEach((u, i) => {
    const prima = g.fen();
    const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!m) return;
    const n = Math.floor(prima.split(' ')[5] || 1);
    if (m.color === 'w') parti.push(`${n}.`); else if (!parti.length) parti.push(`${n}...`);
    const p = per.get(i);
    parti.push(m.san + (p && NAG[p.classe] ? NAG[p.classe] : ''));
    if (p && NAG[p.classe] && p.migliore && p.migliore !== u) {
      const alt = new Chess(prima).move({ from: p.migliore.slice(0, 2), to: p.migliore.slice(2, 4), promotion: p.migliore[4] || 'q' });
      if (alt) { parti.push(`{Meglio ${alt.san}}`); if (m.color === 'w') parti.push(`${n}...`); }
    }
  });
  parti.push(ris);
  // righe di al massimo 80 caratteri, come vuole lo standard
  const righe = []; let r = '';
  for (const x of parti) { if (r && (r + ' ' + x).length > 80) { righe.push(r); r = x; } else r = r ? r + ' ' + x : x; }
  if (r) righe.push(r);
  return h.map(([k, v]) => `[${k} "${q(v)}"]`).join('\n') + '\n\n' + righe.join('\n') + '\n';
}

/* Salva un testo come file sul dispositivo (PGN, ecc.). */
export function scaricaFile(nome, testo, tipo = 'application/x-chess-pgn') {
  const url = URL.createObjectURL(new Blob([testo], { type: tipo }));
  const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
