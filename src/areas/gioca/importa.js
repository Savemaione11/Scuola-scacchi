// Import delle partite da Lichess e Chess.com (API pubbliche, senza chiavi) e da PGN incollato.
import { Chess } from 'chess.js';

// Estrae mosse UCI e intestazioni da un PGN. Restituisce null se non valido.
export function leggiPgn(pgn) {
  const g = new Chess();
  const pulito = pgn.replace(/\{[^}]*\}/g, ' ').replace(/\$\d+/g, ' ').replace(/\([^)]*\)/g, ' ');   // commenti, NAG, varianti
  if (!g.load_pgn(pulito, { sloppy: true })) return null;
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

export function esportaPgn(partita, risultato = '*') {
  const g = new Chess(partita.fenIniziale);
  for (const u of partita.mosse) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  g.header('Event', 'Partita su Scuola di Scacchi', 'White', partita.bianco || 'Bianco', 'Black', partita.nero || 'Nero', 'Result', risultato);
  return g.pgn();
}
