/* Partite da Lichess e Chess.com scaricate da sole.
   L'utente scrive i suoi nomi una volta (Impostazioni › Partite). All'apertura dell'app (al massimo ogni 20 minuti)
   e con il tasto «Sincronizza» si chiedono alle API pubbliche dei due siti solo le partite nuove: niente chiavi,
   niente server nostro, tutto dal browser. Un sito statico non può lavorare quando l'app è chiusa: si aggiorna all'apertura.

   Le partite finiscono in «gioca.partite» (quindi nell'elenco di Revisione, nei salvataggi e nella sincronizzazione)
   e Stockfish, quando l'app è ferma, le analizza una alla volta: gli errori diventano esercizi
   (Allenamento › I tuoi errori), i temi ricorrenti entrano nel piano di Oggi.

   Stato in «gioca.sincPartite»: { lichess: { utente, ultimo }, chesscom: { utente, ultimo }, quando, nuove, errore }
   «ultimo» = ora (ms) dell'ultima partita già presa: la volta dopo si chiede solo da lì in avanti. */
import { store } from '../../core/store.js';
import { avviso } from '../../core/avviso.js';
import { leggiPgn, tempoDi } from './importa.js';
import { Motore } from './engine.js';
import { rivedi, comprimi } from './review.js';

const K = 'gioca.sincPartite';
const K_AUTO = 'gioca.sincAuto';
const OGNI = 20 * 60_000;          // all'apertura: non più spesso di così
const PRIMA_VOLTA = 20;            // la prima volta si prendono le ultime 20 partite per sito
const PER_VOLTA = 30;              // poi al massimo 30 nuove per sito a ogni aggiornamento
export const MAX_MIE = 40;         // partite giocate qui, PGN, importate a mano
export const MAX_SCARICATE = 30;   // partite scaricate da sole
export const MAX_REVISIONI = 30;
const PER_SESSIONE = 6;            // analisi automatiche per ogni apertura dell'app
const MIN_MOSSE = 10;              // semimosse: le partite più corte non si analizzano

const SITI = {
  lichess: { nome: 'Lichess', chiave: 'gioca.utente.lichess', pre: 'li-' },
  chesscom: { nome: 'Chess.com', chiave: 'gioca.utente.chesscom', pre: 'cc-' },
};
const leggi = () => store.get(K, {}) || {};
export const statoSinc = leggi;
export const autoAccesa = () => store.get(K_AUTO, true) !== false;
export const accendiAuto = (on) => store.set(K_AUTO, !!on);
export const nomi = () => Object.fromEntries(Object.entries(SITI).map(([s, x]) => [s, String(store.get(x.chiave, '') || '').trim()]));
export const haNomi = () => Object.values(nomi()).some(Boolean);
export const scaricata = (p) => !!p && p.auto === true;

/* Quante partite tenere: le scaricate da sole non devono spingere fuori quelle giocate qui. L'ordine resta quello dato. */
export function tieni(lista) {
  let a = 0, m = 0;
  return lista.filter((p) => (scaricata(p) ? a++ < MAX_SCARICATE : m++ < MAX_MIE));
}

/* ---------- ascolto: le pagine aperte (Revisione, Impostazioni) si aggiornano ---------- */
const ascolti = new Set();
export function ascolta(fn) { ascolti.add(fn); return () => ascolti.delete(fn); }
const avvisa = () => [...ascolti].forEach((f) => { try { f(info()); } catch (e) { /* ignora */ } });

let inCorso = null;
const coda = { attiva: false, partita: null, passo: 0, fatte: 0, annulla: null };
/** Stato da mostrare: { inCorso, quando, nuove, errore, daAnalizzare, analizzando, inAnalisi (id), passo (0…1) } */
export function info() {
  const s = leggi();
  return { inCorso: !!inCorso, quando: s.quando || 0, nuove: s.nuove || 0, errore: s.errore || '', daAnalizzare: daAnalizzare().length, analizzando: !!coda.partita, inAnalisi: coda.partita?.id || null, passo: coda.passo };
}

/* ---------- richieste ai due siti ---------- */
class ErroreSito extends Error {}
async function chiedi(url, sito, opz) {
  let r;
  try { r = await fetch(url, opz); } catch (e) { throw new ErroreSito(navigator.onLine === false ? 'Sei senza Internet: riprovo alla prossima apertura.' : `${sito} non risponde: riprova tra poco.`); }
  if (r.status === 404) throw new ErroreSito(`Su ${sito} non esiste questo nome utente: controllalo in Impostazioni › Partite.`);
  if (r.status === 429) throw new ErroreSito(`${sito} chiede di aspettare un minuto prima di scaricare ancora.`);
  if (!r.ok) throw new ErroreSito(`${sito} non risponde: riprova tra poco.`);
  return r;
}

const momento = (p) => p.quando || +((/^[a-z]+-(\d{12,})/.exec(p.id || '') || [])[1] || 0) || Date.parse(p.data || '') || 0;
const vale = (p) => p && p.mosse.length >= 2;
const ridotta = (p, extra) => ({
  id: extra.id, origine: extra.origine, auto: true, bianco: p.bianco, nero: p.nero, risultato: p.risultato, data: p.data,
  mosse: p.mosse, fenIniziale: p.fenIniziale, mio: extra.mio, quando: extra.quando, cadenza: extra.cadenza, ...tempoDi(p),
  intestazioni: { Event: p.intestazioni.Event || '', Site: p.intestazioni.Site || '' },
});
const colore = (p, u) => (String(p.bianco).toLowerCase() === u.toLowerCase() ? 'w' : String(p.nero).toLowerCase() === u.toLowerCase() ? 'b' : undefined);
/* «600+5» (secondi) -> «10+5» (minuti), come le partite giocate qui */
const cadenzaDa = (tc) => { const m = /^(\d+)(?:\+(\d+))?$/.exec(tc || ''); return m && +m[1] % 60 === 0 ? `${+m[1] / 60}+${+m[2] || 0}` : undefined; };

async function daLichess(u, ultimo) {
  const q = new URLSearchParams({ max: String(ultimo ? PER_VOLTA : PRIMA_VOLTA), pgnInJson: 'true', opening: 'false', clocks: 'true', evals: 'false', finished: 'true' });
  if (ultimo) q.set('since', String(ultimo + 1));
  const r = await chiedi(`https://lichess.org/api/games/user/${encodeURIComponent(u)}?${q}`, 'Lichess', { headers: { Accept: 'application/x-ndjson' } });
  const out = [];
  for (const riga of (await r.text()).split('\n')) {
    if (!riga.trim()) continue;
    let j; try { j = JSON.parse(riga); } catch { continue; }
    if (!['standard', 'fromPosition'].includes(j.variant) || ['aborted', 'noStart', 'created', 'started'].includes(j.status)) continue;
    const p = leggiPgn(j.pgn); if (!vale(p)) continue;
    const quando = j.createdAt || Date.parse(p.data) || 0;
    out.push(ridotta(p, { id: 'li-' + j.id, origine: 'Lichess', mio: colore(p, u), quando, cadenza: j.clock ? cadenzaDa(`${j.clock.initial}+${j.clock.increment}`) : undefined }));
  }
  return out;
}

async function daChessCom(u, ultimo) {
  const utente = u.toLowerCase();
  const ra = await chiedi(`https://api.chess.com/pub/player/${encodeURIComponent(utente)}/games/archives`, 'Chess.com');
  const archivi = ((await ra.json()).archives || []).slice().reverse();
  const max = ultimo ? PER_VOLTA : PRIMA_VOLTA;
  const out = [];
  // dal mese più recente all'indietro, finché si trovano partite già prese (al massimo tre mesi la prima volta)
  for (const url of archivi.slice(0, ultimo ? 12 : 3)) {
    const r = await chiedi(url, 'Chess.com');
    const mese = ((await r.json()).games || []).slice().sort((a, b) => (b.end_time || 0) - (a.end_time || 0));
    let vecchie = false;
    for (const gm of mese) {
      const quando = (gm.end_time || 0) * 1000;
      if (ultimo && quando <= ultimo) { vecchie = true; break; }
      if (!gm.pgn || gm.rules !== 'chess') continue;
      const p = leggiPgn(gm.pgn); if (!vale(p)) continue;
      out.push(ridotta(p, { id: 'cc-' + (gm.uuid || gm.url), origine: 'Chess.com', mio: colore(p, utente), quando, cadenza: cadenzaDa(gm.time_control) }));
      if (out.length >= max) return out;
    }
    if (vecchie) break;
  }
  return out;
}

/**
 * Scarica le partite nuove dai siti con un nome utente. forza = true (tasto «Sincronizza») ignora l'attesa di 20 minuti.
 * Restituisce { nuove, errore }.
 */
export function sincronizza({ forza = false } = {}) {
  if (inCorso) return inCorso;
  const s = leggi();
  const n = nomi();
  if (!Object.values(n).some(Boolean)) return Promise.resolve({ nuove: 0, errore: '' });
  if (!forza && s.quando && Date.now() - s.quando < OGNI) return Promise.resolve({ nuove: 0, errore: '' });
  if (!forza && navigator.onLine === false) return Promise.resolve({ nuove: 0, errore: '' });
  inCorso = (async () => {
    const stato = { ...leggi() };
    const prese = []; const errori = [];
    for (const [sito, u] of Object.entries(n)) {
      if (!u) continue;
      const prima = stato[sito] && stato[sito].utente && stato[sito].utente.toLowerCase() === u.toLowerCase() ? stato[sito] : { utente: u, ultimo: 0 };
      try {
        const L = await (sito === 'lichess' ? daLichess(u, prima.ultimo) : daChessCom(u, prima.ultimo));
        prese.push(...L);
        stato[sito] = { utente: u, ultimo: Math.max(prima.ultimo || 0, ...L.map((p) => p.quando || 0)) };
      } catch (e) {
        errori.push(e instanceof ErroreSito ? e.message : `${SITI[sito].nome} non risponde: riprova tra poco.`);
      }
    }
    // le partite eliminate a mano (gioca.esclusi) non tornano
    const gia = new Set([...store.get('gioca.partite', []).map((p) => p.id), ...(store.get('gioca.esclusi', []) || [])]);
    const nuove = prese.filter((p) => !gia.has(p.id)).sort((a, b) => (b.quando || 0) - (a.quando || 0));
    if (nuove.length) {
      // tutto in ordine di tempo, dalla più recente: le partite giocate qui hanno l'ora nell'id («p-<ms>»)
      const ord = [...nuove, ...store.get('gioca.partite', [])].map((p, i) => ({ p, i, t: momento(p) })).sort((a, b) => b.t - a.t || a.i - b.i).map((x) => x.p);
      store.set('gioca.partite', tieni(ord));
    }
    stato.quando = Date.now(); stato.nuove = nuove.length; stato.errore = errori.join(' ');
    store.set(K, stato);
    return { nuove: nuove.length, errore: stato.errore };
  })().finally(() => { inCorso = null; avvisa(); });
  avvisa();
  return inCorso;
}

/** Il nome è cambiato: la volta dopo si riparte da capo per quel sito. */
export function nomeCambiato() {
  const s = leggi(); const n = nomi();
  const via = new Set();
  for (const sito of Object.keys(SITI)) if (s[sito] && (s[sito].utente || '').toLowerCase() !== n[sito].toLowerCase()) { delete s[sito]; via.add(sito); }
  /* Le partite scaricate da sole con il nome vecchio (per esempio un nome scritto per sbaglio, o finito qui da una
     ricerca delle versioni precedenti) se ne vanno: restano solo quelle in cui gioca il nome nuovo. */
  if (via.size) {
    const pre = [...via].map((x) => SITI[x].pre);
    const tutte = store.get('gioca.partite', []);
    const fuori = tutte.filter((p) => {
      if (!scaricata(p)) return false;
      const k = pre.findIndex((x) => String(p.id).startsWith(x)); if (k < 0) return false;
      const u = n[[...via][k]].toLowerCase();
      return !u || ![p.bianco, p.nero].some((g) => String(g).toLowerCase() === u);
    }).map((p) => p.id);
    if (fuori.length) {
      const F = new Set(fuori);
      store.set('gioca.partite', tutte.filter((p) => !F.has(p.id)));
      const rv = store.get('gioca.revisioni', {});
      store.set('gioca.revisioni', Object.fromEntries(Object.entries(rv).filter(([id]) => !F.has(id))));
    }
  }
  s.quando = 0; s.errore = '';
  store.set(K, s); avvisa();
}

/* ---------- analisi con Stockfish, una partita alla volta, quando l'app è ferma ---------- */
// da analizzare in sottofondo: le partite scaricate e quelle giocate qui (contro il computer o online), le più recenti prima
const giocataQui = (p) => ['Partita', 'Online'].includes(p.origine);
function daAnalizzare() {
  const rv = store.get('gioca.revisioni', {});
  // solo le partite la cui revisione resta salvata (le più recenti): analizzarne di più vecchie butterebbe fuori
  // la revisione di una più recente, che poi andrebbe rifatta all'apertura (e così via, senza fine)
  return store.get('gioca.partite', []).slice(0, MAX_REVISIONI).filter((p) => (scaricata(p) || giocataQui(p)) && p.mio && !rv[p.id] && (p.mosse || []).length >= MIN_MOSSE);
}

/** Salva la revisione di una partita. Si tengono le revisioni delle MAX_REVISIONI partite più recenti dell'elenco
 *  (più quella appena fatta): prima si buttava la revisione salvata da più tempo, anche di una partita recente,
 *  e aprendola si ricominciava l'analisi. */
export function salvaRevisione(id, c) {
  const L = store.get('gioca.partite', []);
  const pos = new Map(L.map((p, i) => [p.id, i]));
  const tutte = { ...store.get('gioca.revisioni', {}) }; delete tutte[id];
  const tenute = Object.entries(tutte).sort((a, b) => (pos.get(a[0]) ?? 1e9) - (pos.get(b[0]) ?? 1e9)).slice(0, MAX_REVISIONI - 1);
  store.set('gioca.revisioni', { ...Object.fromEntries(tenute), [id]: c });
}
/* Il motore serve altrove solo mentre si gioca una partita o se ne guarda una: lì si aspetta.
   L'elenco di Revisione, il menu di Gioca e le altre pagine lasciano lavorare l'analisi (prima si fermava in tutta
   Gioca e in tutta Revisione, cioè proprio dove si guardano le partite: non partiva mai). */
const MOTORE_OCCUPATO = /^#(gioca\/(partita|online)|revisione\/(partita|studio))(\/|$)/;
const libero = () => document.visibilityState === 'visible' && !MOTORE_OCCUPATO.test(location.hash);
let motore = null, fatteOra = 0, nuoviErrori = 0;

/* Analisi a metà: se si esce (telefono in tasca, app chiusa, partita aperta in Revisione) le posizioni già fatte
   restano qui e si riprende da lì, anche dalla revisione aperta a mano. Al massimo tre partite. */
const K_PARZ = 'gioca.analisiParziale';
const PROF = 18;
let parz = null;   // { id: { prof, a: [analisi per posizione] } }
const parziali = () => (parz ??= (() => { const s = store.get(K_PARZ, null); return s && typeof s === 'object' && !s.id ? s : {}; })());
export function memoAnalisi(id) {
  const P = parziali();
  if (!P[id] || P[id].prof !== PROF) {
    P[id] = { prof: PROF, a: [] };
    const ids = Object.keys(P); while (ids.length > 3) delete P[ids.shift()];
  }
  return P[id].a;
}
let salvaT = 0;
export function salvaMemo(subito = false) {
  if (!parz) return;
  const fai = () => { clearTimeout(salvaT); salvaT = 0; store.set(K_PARZ, parz); };
  if (subito) fai(); else if (!salvaT) salvaT = setTimeout(fai, 3000);
}
export function chiudiMemo(id) { const P = parziali(); if (P[id]) { delete P[id]; salvaMemo(true); } }

export async function analizzaInAttesa() {
  if (coda.attiva) return;
  coda.attiva = true;
  try {
    for (;;) {
      // le partite giocate qui si analizzano sempre; di quelle scaricate al massimo PER_SESSIONE per apertura
      const p = daAnalizzare().find((x) => giocataQui(x) || fatteOra < PER_SESSIONE);
      if (!p) break;
      if (!libero()) { await new Promise((ok) => setTimeout(ok, 3000)); continue; }
      coda.partita = p; coda.passo = 0; coda.annulla = { v: false }; avvisa();
      if (!motore) motore = new Motore();
      // appena il motore serve altrove (o l'app va in sottofondo) si chiude subito: prima finiva la posizione a profondità 18,
      // anche 10-20 secondi sul telefono, in parallelo all'analisi che stai guardando. Le posizioni finite restano salvate.
      const ferma = () => { if (!libero() && !coda.annulla.v) { coda.annulla.v = true; motore?.chiudi(); } };
      const t = setInterval(ferma, 1000);
      let rev = null;
      try {
        rev = await rivedi(motore, p, { depth: PROF, annulla: coda.annulla, memo: memoAnalisi(p.id), onMemo: () => salvaMemo(),
          onProgress: (i, n) => { coda.passo = (i + 1) / (n + 1); avvisa(); } });
      } catch (e) { rev = null; }
      clearInterval(t);
      if (coda.annulla.v) { salvaMemo(true); motore?.chiudi(); motore = null; coda.partita = null; avvisa(); continue; }   // interrotta: si riprende dopo, da dove era
      if (!rev) break;
      chiudiMemo(p.id);
      rev.mio = p.mio;
      const c = comprimi(rev);
      const rv = store.get('gioca.revisioni', {});
      if (!rv[p.id]) salvaRevisione(p.id, c);
      nuoviErrori += c.plies.filter((x) => x.col === p.mio && ['errore', 'grave'].includes(x.classe)).length;
      if (!giocataQui(p)) fatteOra++;
      coda.fatte++; coda.partita = null; avvisa();
    }
  } finally {
    coda.attiva = false; coda.partita = null;
    motore?.chiudi(); motore = null;
    if (coda.fatte) {
      const n = coda.fatte, e = nuoviErrori; coda.fatte = 0; nuoviErrori = 0;
      avviso(`${n === 1 ? 'Ho analizzato una tua partita' : `Ho analizzato ${n} tue partite`}${e ? `: ${e === 1 ? 'un errore da rifare' : e + ' errori da rifare'} negli esercizi.` : '.'}`,
        e ? 'Vedi' : null, e ? () => { location.hash = '#allenamento/errori'; } : null, 9000);
    }
    avvisa();
  }
}

/** All'apertura dell'app: scarica (se acceso e se è passato abbastanza tempo), poi analizza. */
export function avviaSincPartite() {
  const via = () => {
    if (!autoAccesa() || !haNomi()) { analizzaInAttesa(); return; }   // le partite giocate qui si analizzano comunque
    sincronizza().then(({ nuove }) => {
      if (nuove) avviso(nuove === 1 ? 'Una partita nuova dai tuoi siti: la analizzo io.' : `${nuove} partite nuove dai tuoi siti: le analizzo io.`, null, null, 6000);
      analizzaInAttesa();
    });
  };
  // dopo l'animazione di apertura e il primo disegno
  setTimeout(via, 4000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') via(); else salvaMemo(true); });
  addEventListener('pagehide', () => salvaMemo(true));
}

/** Tasto «Sincronizza»: scarica subito e poi analizza. */
export async function sincronizzaOra() {
  fatteOra = 0;
  const r = await sincronizza({ forza: true });
  analizzaInAttesa();
  return r;
}

/* Testo breve sullo stato, per Revisione e per le Impostazioni. */
export function statoTesto(i = info()) {
  if (i.inCorso) return 'Cerco partite nuove…';
  const parti = [];
  if (i.errore) parti.push(i.errore);
  else if (i.quando) {
    const d = new Date(i.quando), oggi = new Date().toDateString() === d.toDateString();
    const ora = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    parti.push(`Aggiornate ${oggi ? 'alle ' + ora : 'il ' + d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) + ' alle ' + ora}${i.nuove ? ` · ${i.nuove === 1 ? 'una nuova' : i.nuove + ' nuove'}` : ''}.`);
  }
  if (i.analizzando) parti.push(i.daAnalizzare > 1 ? `Analizzo con Stockfish, ne restano ${i.daAnalizzare}.` : 'Analizzo con Stockfish l\'ultima partita.');
  else if (i.daAnalizzare && !i.errore) parti.push(i.daAnalizzare === 1 ? 'Una da analizzare.' : `${i.daAnalizzare} da analizzare.`);
  return parti.join(' ');
}
