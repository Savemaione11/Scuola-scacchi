// Import delle partite da PGN e da un account Lichess o Chess.com qualsiasi (API pubbliche, senza chiavi).
import { Chess } from 'chess.js';

/* ---------- lettura del PGN ----------
   Si tengono anche commenti {…}, varianti (…), segni dell'autore (!, ?, $1…) e i tempi [%clk] di Lichess e Chess.com.
   Una linea (la partita o una variante) è { mosse: [uci], note: {k: testo}, segni: {k: '!?'}, varianti: {k: [linea]} }:
   la nota k segue la mossa k (k = -1: prima della prima mossa), le varianti k sono alternative alla mossa k. */
const NAG = { 1: '!', 2: '?', 3: '!!', 4: '??', 5: '!?', 6: '?!' };
const RIS_RE = /^(1-0|0-1|1\/2-1\/2|½-½|\*)$/;

function tokenizza(t) {
  const out = []; let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '{') { const j = t.indexOf('}', i + 1); const fine = j < 0 ? t.length : j; out.push({ t: 'c', v: t.slice(i + 1, fine) }); i = fine + 1; continue; }
    if (c === ';') { const j = t.indexOf('\n', i); const fine = j < 0 ? t.length : j; out.push({ t: 'c', v: t.slice(i + 1, fine) }); i = fine; continue; }
    if (c === '(' || c === ')') { out.push({ t: c }); i++; continue; }
    if (c === '$') { const m = /^\$(\d+)/.exec(t.slice(i)); if (m) { out.push({ t: 'n', v: NAG[m[1]] || '' }); i += m[0].length; continue; } i++; continue; }
    const m = /^[^\s{}();$]+/.exec(t.slice(i));
    if (!m) { i++; continue; }                          // carattere fuori posto (per esempio una «}» di troppo): si salta
    i += m[0].length;
    let w = m[0];
    if (RIS_RE.test(w)) { out.push({ t: 'r', v: w }); continue; }
    w = w.replace(/^\d+\.+/, '');                       // «12.», «12...», «1.e4»
    if (!w || /^\.+$/.test(w)) continue;
    const g = /([!?]+)$/.exec(w); if (g) w = w.slice(0, -g[1].length);
    if (w) out.push({ t: 'm', v: w.replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O') });
    if (g) out.push({ t: 'n', v: g[1] });
  }
  return out;
}

const OROLOGIO = /\[%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)\]/;
/* commento ripulito dai comandi [%…] (orologio, valutazioni, frecce colorate) */
const pulisciNota = (v) => v.replace(/\[%[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();

function leggiLinea(tok, st, fen, radice) {
  const g = new Chess(fen); const L = { mosse: [], note: {}, segni: {}, varianti: {} };
  let fenPrima = fen;
  const salta = () => { let p = 0; while (st.i < tok.length) { const x = tok[st.i]; if (x.t === '(') p++; else if (x.t === ')') { if (!p) return; p--; } st.i++; } };
  while (st.i < tok.length) {
    const x = tok[st.i];
    if (x.t === ')') { if (radice) { st.i++; continue; } return L; }
    st.i++;
    const k = L.mosse.length - 1;
    if (x.t === 'c') {
      if (radice && k >= 0) { const o = OROLOGIO.exec(x.v); if (o) (L.orologi ||= [])[k] = +o[1] * 3600 + +o[2] * 60 + +o[3]; }
      const v = pulisciNota(x.v); if (v) L.note[k] = L.note[k] ? `${L.note[k]} ${v}` : v;
    } else if (x.t === 'n') { if (k >= 0 && x.v) L.segni[k] = x.v; }
    else if (x.t === 'r') { if (radice) { st.ris = x.v; break; } }
    else if (x.t === '(') {
      if (k < 0) { salta(); st.i++; continue; }
      const sub = leggiLinea(tok, st, fenPrima, false);
      if (tok[st.i]?.t === ')') st.i++;
      if (sub.mosse.length) (L.varianti[k] ||= []).push(sub);
    } else if (x.t === 'm') {
      // mossa nulla («--», usata nelle analisi): la linea si ferma lì, il resto della partita si tiene
      if (x.v === '--' || x.v === 'Z0' || x.v === '0000') { if (radice) break; salta(); return L; }
      if (!SEMBRA_MOSSA.test(x.v)) continue;
      const prima = g.fen();
      const w = x.v.replace(/^[nqrk](?=[a-h1-8x])/, (c) => c.toUpperCase());   // «nf3» scritto in minuscolo
      const m = g.move(st.it ? italiana(w) : w, { sloppy: true });
      if (!m) { if (radice) { st.rotta = true; break; } salta(); return L; }
      fenPrima = prima;
      L.mosse.push(m.from + m.to + (m.promotion || ''));
    }
  }
  return L;
}

/* linea compatta da salvare: niente campi vuoti */
function compatta(L) {
  const o = { mosse: L.mosse };
  if (Object.keys(L.note).length) o.note = L.note;
  if (Object.keys(L.segni).length) o.segni = L.segni;
  const v = Object.entries(L.varianti);
  if (v.length) o.varianti = Object.fromEntries(v.map(([k, a]) => [k, a.map(compatta)]));
  return o;
}

/* Secondi spesi per mossa a partire dall'orologio dopo ogni mossa (serve la cadenza «180+2» del PGN). */
function tempiDaOrologi(orologi, n, tc) {
  const m = /^(\d+)(?:\+(\d+))?$/.exec(tc || ''); if (!m) return null;
  const ini = +m[1], inc = +m[2] || 0, prec = { 0: null, 1: null };
  const out = [];
  for (let k = 0; k < n; k++) {
    const c = orologi[k], col = k % 2;
    if (!Number.isFinite(c)) { out.push(null); prec[col] = null; continue; }
    const p = prec[col];
    // prima mossa di ciascuno: Lichess non fa correre l'orologio, Chess.com aggiunge già l'incremento
    const s = p == null ? (c >= ini ? 0 : ini - c + inc) : p - c + inc;
    out.push(Math.max(0, Math.round(s))); prec[col] = c;
  }
  return out.some((x) => x != null) ? out : null;
}

/* Notazione italiana (R Re, D Donna, T Torre, A Alfiere, C Cavallo): si riconosce da C, A, T o D in testa a una mossa,
   lettere che in inglese non esistono; allora R vuol dire Re e non Torre. */
const IT = { R: 'K', D: 'Q', T: 'R', A: 'B', C: 'N' };
const italiana = (w) => w.replace(/^[RDTAC]/, (c) => IT[c]).replace(/=([DTAC])/, (_, c) => '=' + IT[c]);
const inItaliano = (tok) => tok.some((x) => x.t === 'm' && (/^[CATD][a-h1-8x]/.test(x.v) || /=[CATD]/.test(x.v)));
/* parola che sembra una mossa (inglese o italiana); le altre (testo sfuggito ai commenti) si saltano */
const SEMBRA_MOSSA = /^([KQRBNDTAC]?[a-h]?[1-8]?[x:-]?[a-h][1-8](=?[QRBNDTAC])?|O-O(-O)?|[a-h]x[a-h][1-8]?(e\.?p\.?)?)[+#]?$/i;

// Estrae mosse UCI, intestazioni, commenti, varianti e tempi da un PGN. Restituisce null se non valido.
export function leggiPgn(pgn) {
  const testo = String(pgn || '').replace(/\r/g, '').replace(/^\uFEFF/, '');
  const h = {};
  const corpo = testo.replace(/^\s*\[(\w+)\s+"((?:[^"\\]|\\.)*)"\]\s*$/gm, (_, k, v) => { h[k] = v.replace(/\\(["\\])/g, '$1'); return ''; });
  let fen = h.FEN && h.SetUp !== '0' ? h.FEN : undefined;
  if (fen && !new Chess().validate_fen(fen).valid) return null;
  const tok = tokenizza(corpo); const st = { i: 0, it: inItaliano(tok) };
  const L = leggiLinea(tok, st, fen || new Chess().fen(), true);
  if (st.rotta || !L.mosse.length) return null;
  const n = L.mosse.length;
  const p = {
    intestazioni: h, mosse: L.mosse, fenIniziale: fen, bianco: h.White || 'Bianco', nero: h.Black || 'Nero',
    risultato: (h.Result || st.ris || '*').replace('½-½', '1/2-1/2'), data: (h.UTCDate || h.Date || '').replace(/\./g, '-'),
    ...compatta(L),
  };
  if (L.orologi) {
    p.orologi = Array.from({ length: n }, (_, k) => (Number.isFinite(L.orologi[k]) ? Math.round(L.orologi[k]) : null));
    const tc = (h.TimeControl || '').split(':')[0];
    const t = tempiDaOrologi(L.orologi, n, tc); if (t) p.tempi = t;
    const m = /^(\d+)(?:\+(\d+))?$/.exec(tc); if (m && +m[1] % 60 === 0) p.cadenza = `${+m[1] / 60}+${+m[2] || 0}`;
  }
  if (/time/i.test(h.Termination || '') && p.risultato !== '1/2-1/2') p.perTempo = true;
  return p;
}

/* Campi del tempo da copiare nelle partite scaricate dai siti. */
export const tempoDi = (p) => Object.fromEntries(['tempi', 'orologi', 'perTempo'].filter((k) => p[k] != null).map((k) => [k, p[k]]));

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
  // partite senza intestazioni una dopo l'altra: si separano dopo il risultato, se sotto ricomincia «1.»
  const tutti = blocchi.flatMap((b) => b.split(/(?<=(?:^|\s)(?:1-0|0-1|1\/2-1\/2|\*))\s*\n\s*\n(?=\s*1\.)/));
  const partite = []; let scartate = 0;
  for (const b of tutti) { const p = leggiPgn(b); if (p) partite.push(p); else if (b.trim()) scartate++; }
  return { partite, scartate };
}

const q = (s) => String(s ?? '').replace(/[\\"]/g, (c) => '\\' + c);
const RISULTATI = new Set(['1-0', '0-1', '1/2-1/2', '*']);
const orologio = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
/* orologio dopo ogni mossa: quello letto dal PGN o, per le partite giocate qui, ricostruito da cadenza e tempi */
export function orologiDi(partita) {
  if (Array.isArray(partita.orologi)) return partita.orologi;
  const m = /^(\d+)\+(\d+)$/.exec(partita.cadenza || '');
  if (!m || !+m[1] || !Array.isArray(partita.tempi)) return null;
  const resta = [+m[1] * 60, +m[1] * 60];
  return partita.mosse.map((_, k) => { const t = partita.tempi[k]; if (!Number.isFinite(t)) return null; resta[k % 2] = resta[k % 2] - t + +m[2]; return resta[k % 2]; });
}

/* Mosse di una linea in testo PGN, con commenti, segni e varianti; extra(k, san, fenPrima) aggiunge segni/commenti. */
function scriviLinea(fen, L, parti, extra = null) {
  const g = new Chess(fen); let serveNumero = true;
  if (L.note?.[-1]) parti.push(`{${L.note[-1].replace(/}/g, ')')}}`);
  L.mosse.forEach((u, k) => {
    const prima = g.fen();
    const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!m) return;
    const n = Math.floor(prima.split(' ')[5] || 1);
    if (m.color === 'w') parti.push(`${n}.`); else if (serveNumero) parti.push(`${n}...`);
    serveNumero = false;
    const x = extra ? extra(k, m, prima) : {};
    const segno = L.segni?.[k] || x.segno || '';
    parti.push(m.san + segno);
    const nota = [L.note?.[k], x.orologio].filter(Boolean).join(' ');
    for (const c of [nota, x.commento]) if (c) { parti.push(`{${c.replace(/}/g, ')')}}`); serveNumero = true; }
    for (const v of L.varianti?.[k] || []) {
      const da = parti.length; scriviLinea(prima, v, parti);
      if (parti.length > da) { parti[da] = '(' + parti[da]; parti[parti.length - 1] += ')'; serveNumero = true; }
    }
  });
}

/* PGN di una partita salvata. rev (facoltativa) è la revisione di Stockfish: aggiunge ?!, ? e ?? agli errori
   e un commento con la mossa migliore, così il file si apre annotato anche in altri programmi.
   Restano anche i commenti, le varianti e gli orologi letti da un PGN importato. */
export function esportaPgn(partita, risultato = '*', rev = null) {
  const ris = RISULTATI.has(risultato) ? risultato : '*';
  const data = /^\d{4}-\d{2}-\d{2}$/.test(partita.data || '') ? partita.data.replace(/-/g, '.') : '????.??.??';
  const h = [['Event', partita.evento || (partita.origine === 'Partita' ? 'Partita su Chess.o' : partita.intestazioni?.Event || '?')],
    ['Site', partita.intestazioni?.Site || (partita.origine === 'Partita' ? 'Chess.o' : '?')], ['Date', data], ['Round', partita.intestazioni?.Round || '-'],
    ['White', partita.bianco || 'Bianco'], ['Black', partita.nero || 'Nero'], ['Result', ris]];
  if (partita.fenIniziale) h.push(['SetUp', '1'], ['FEN', partita.fenIniziale]);
  if (partita.cadenza && partita.cadenza !== 'inf') { const [m, inc] = partita.cadenza.split('+'); h.push(['TimeControl', `${(+m || 0) * 60}+${+inc || 0}`]); }
  const per = new Map((rev?.plies || []).map((p) => [p.i, p]));
  const NAGR = { imprecisione: '?!', errore: '?', grave: '??' };
  const oro = orologiDi(partita);
  const parti = [];
  scriviLinea(partita.fenIniziale || new Chess().fen(), partita, parti, (k, m, prima) => {
    const x = {}; const p = per.get(k);
    if (p && NAGR[p.classe]) {
      x.segno = NAGR[p.classe];
      if (p.migliore && p.migliore !== m.from + m.to + (m.promotion || '')) {
        const alt = new Chess(prima).move({ from: p.migliore.slice(0, 2), to: p.migliore.slice(2, 4), promotion: p.migliore[4] || 'q' });
        if (alt) x.commento = `Meglio ${alt.san}`;
      }
    }
    if (oro && Number.isFinite(oro[k])) x.orologio = `[%clk ${orologio(oro[k])}]`;
    return x;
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

/* ---------- copia, scarica e condividi il PGN (revisione, partita col bot, partita online) ----------
   vociPgn() sono le voci da mettere in un menu «Altro»; legaPgn(box, dammi, rev) le collega:
   dammi() restituisce la partita del momento, rev() (facoltativa) la sua revisione. */
export const vociPgn = () => `<button type="button" data-pgn="copia">Copia il PGN</button><button type="button" data-pgn="scarica">Scarica il PGN</button>${navigator.share ? '<button type="button" data-pgn="condividi">Condividi il PGN</button>' : ''}`;
/** Data da mostrare all'italiana, gg-mm-aaaa: «2026-12-03» o «2026.12.03» (PGN) → «03-12-2026». Parti ignote («??») restano «??». */
export function dataIt(d) {
  const m = /^(\d{4}|\?{4})[-.](\d{2}|\?\?)[-.](\d{2}|\?\?)$/.exec(String(d || '').trim());
  if (!m) return String(d || '');
  if (m[1] === '????') return '';
  return m[3] === '??' ? (m[2] === '??' ? m[1] : `${m[2]}-${m[1]}`) : `${m[3]}-${m[2]}-${m[1]}`;
}
export const nomeFilePgn = (p) => `${[p.bianco, p.nero].join('-').replace(/[^\wÀ-ÿ-]+/g, '_')}${p.data ? '-' + p.data : ''}.pgn`;
export function legaPgn(box, dammi, rev = null) {
  box.querySelectorAll('[data-pgn]').forEach((b) => b.onclick = async () => {
    const p = dammi(); if (!p) return;
    const testo = esportaPgn(p, p.risultato, rev ? rev() : null), nome = nomeFilePgn(p);
    if (b.dataset.pgn === 'scarica') return scaricaFile(nome, testo);
    if (b.dataset.pgn === 'copia') { try { await navigator.clipboard.writeText(testo); b.textContent = 'Copiato'; } catch { b.textContent = 'Non riesco a copiare'; } return; }
    // condividi: come file se il telefono lo accetta (WhatsApp, Lichess, Drive…), altrimenti come testo
    try {
      const f = new File([testo], nome, { type: 'text/plain' });
      if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: nome });
      else await navigator.share({ text: testo, title: nome });
    } catch (e) { if (e?.name !== 'AbortError') scaricaFile(nome, testo); }
  });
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
  mosse: p.mosse, fenIniziale: p.fenIniziale, mio: coloreDi(p, x.utente), quando: x.quando, cadenza: x.cadenza, modo: x.modo, ...tempoDi(p),
  intestazioni: { Event: p.intestazioni.Event || '', Site: p.intestazioni.Site || '' },
});

export function lettoreAccount(sito, nome) {
  const u = String(nome || '').trim().replace(/^@/, '');
  const L = { sito, nome: u, finito: false };
  if (sito === 'lichess') {
    let prima = 0;   // createdAt dell'ultima partita data: la volta dopo si chiede da lì all'indietro
    L.prossime = async () => {
      const q = new URLSearchParams({ max: String(PASSO), pgnInJson: 'true', opening: 'false', clocks: 'true', evals: 'false', finished: 'true' });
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
