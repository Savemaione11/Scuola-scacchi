// Import delle partite da PGN e da un account Lichess o Chess.com qualsiasi (API pubbliche, senza chiavi).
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

/* ---------- partite di un account qualsiasi (Revisione › Analizza un'altra partita) ----------
   Non tocca i nomi delle Impostazioni: quelli servono solo a «Sincronizza».
   lettoreAccount(sito, nome).prossime() dà le partite a gruppi di 20, dalla più recente; si richiama per «Altre».
   Ogni partita è già nel formato di «gioca.partite», con origine (sito), utente (l'account cercato) e mio (il suo colore). */
const VELOCITA = { ultraBullet: 'Ultrabullet', bullet: 'Bullet', blitz: 'Blitz', rapid: 'Rapid', classical: 'Classica', correspondence: 'Corrispondenza', daily: 'Giornaliera' };
const PASSO = 20;
const minuti = (s, inc) => { const m = s / 60; return `${Number.isInteger(m) ? m : m.toFixed(1).replace('.', ',')}+${inc || 0}`; };
const cadenza = (s, inc) => (s % 60 === 0 ? `${s / 60}+${inc || 0}` : undefined);

class ErroreAccount extends Error {}
async function chiama(url, sito, opz) {
  let r;
  try { r = await fetch(url, opz); } catch { throw new ErroreAccount(navigator.onLine === false ? 'Sei senza Internet.' : `${sito} non risponde: riprova tra poco.`); }
  if (r.status === 404) throw new ErroreAccount(`Su ${sito} non esiste questo nome utente.`);
  if (r.status === 429) throw new ErroreAccount(`${sito} chiede di aspettare un minuto.`);
  if (!r.ok) throw new ErroreAccount(`${sito} non risponde: riprova tra poco.`);
  return r;
}
const coloreDi = (p, u) => (String(p.bianco).toLowerCase() === u.toLowerCase() ? 'w' : String(p.nero).toLowerCase() === u.toLowerCase() ? 'b' : undefined);
const partitaAccount = (p, x) => ({
  id: x.id, origine: x.origine, utente: x.utente, altro: true, bianco: p.bianco, nero: p.nero, risultato: p.risultato, data: p.data,
  mosse: p.mosse, fenIniziale: p.fenIniziale, mio: coloreDi(p, x.utente), quando: x.quando, cadenza: x.cadenza, modo: x.modo,
  intestazioni: { Event: p.intestazioni.Event || '', Site: p.intestazioni.Site || '' },
});

export function lettoreAccount(sito, nome) {
  const u = String(nome || '').trim().replace(/^@/, '');
  const L = { sito, nome: u, finito: false };
  if (sito === 'lichess') {
    let prima = 0;   // createdAt dell'ultima partita data: la volta dopo si chiede da lì all'indietro
    L.prossime = async () => {
      const q = new URLSearchParams({ max: String(PASSO), pgnInJson: 'true', opening: 'false', clocks: 'false', evals: 'false', finished: 'true' });
      if (prima) q.set('until', String(prima - 1));
      const r = await chiama(`https://lichess.org/api/games/user/${encodeURIComponent(u)}?${q}`, 'Lichess', { headers: { Accept: 'application/x-ndjson' } });
      const out = []; let righe = 0;
      for (const riga of (await r.text()).split('\n')) {
        if (!riga.trim()) continue;
        let j; try { j = JSON.parse(riga); } catch { continue; }
        righe++; if (j.createdAt) prima = j.createdAt;
        if (!['standard', 'fromPosition'].includes(j.variant)) continue;
        const p = leggiPgn(j.pgn); if (!p) continue;
        const ck = j.clock;
        const modo = [VELOCITA[j.speed] || '', ck ? minuti(ck.initial, ck.increment) : j.daysPerTurn ? `${j.daysPerTurn} ${j.daysPerTurn === 1 ? 'giorno' : 'giorni'}` : ''].filter(Boolean).join(' ');
        out.push(partitaAccount(p, { id: 'li-' + j.id, origine: 'Lichess', utente: u, quando: j.createdAt || Date.parse(p.data) || 0, cadenza: ck ? cadenza(ck.initial, ck.increment) : undefined, modo }));
      }
      if (righe < PASSO) L.finito = true;
      return out;
    };
  } else {
    let archivi = null, mese = 0, resto = [];   // resto = partite del mese già letto non ancora date
    L.prossime = async () => {
      if (!archivi) archivi = ((await (await chiama(`https://api.chess.com/pub/player/${encodeURIComponent(u.toLowerCase())}/games/archives`, 'Chess.com')).json()).archives || []).slice().reverse();
      const out = [];
      while (out.length < PASSO) {
        if (!resto.length) {
          if (mese >= archivi.length) { L.finito = true; break; }
          const r = await chiama(archivi[mese++], 'Chess.com');
          resto = ((await r.json()).games || []).filter((g) => g.pgn && g.rules === 'chess').sort((a, b) => (b.end_time || 0) - (a.end_time || 0));
          continue;
        }
        const gm = resto.shift();
        const p = leggiPgn(gm.pgn); if (!p) continue;
        const [s, inc] = String(gm.time_control || '').split('+').map(Number);
        const modo = [VELOCITA[gm.time_class] || '', gm.time_class !== 'daily' && s ? minuti(s, inc) : ''].filter(Boolean).join(' ');
        out.push(partitaAccount(p, { id: 'cc-' + (gm.uuid || gm.url), origine: 'Chess.com', utente: gm.white?.username?.toLowerCase() === u.toLowerCase() ? gm.white.username : gm.black?.username || u, quando: (gm.end_time || 0) * 1000, cadenza: gm.time_class !== 'daily' && s ? cadenza(s, inc) : undefined, modo }));
      }
      if (!resto.length && mese >= archivi.length) L.finito = true;
      return out;
    };
  }
  return L;
}
export const erroreAccount = (e) => (e instanceof ErroreAccount ? e.message : 'Qualcosa non ha funzionato: riprova.');
