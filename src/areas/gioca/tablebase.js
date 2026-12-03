// Tablebase dei finali (fino a 7 pezzi) tramite l'API pubblica gratuita di Lichess, con cache locale.
// Se la rete non risponde, l'analisi continua senza tablebase.
import { store } from '../../core/store.js';

const CHIAVE = 'gioca.tablebase';
const URL_TB = 'https://tablebase.lichess.ovh/standard';
let cache = null, ultima = 0, pausa = 0;

function carica() { if (!cache) { cache = store.get(CHIAVE, {}); if (!cache || typeof cache !== 'object') cache = {}; } return cache; }
/* Interruttore «Risultato della tablebase» (Profilo › Impostazioni › Partite e casella in partita). Prima stava nella
   stessa chiave della cache (gioca.tablebase = false da spento): si legge ancora quel valore se la chiave nuova manca. */
export const tablebaseAccesa = () => store.get('gioca.tablebaseOn', false) === true;   // spenta finché non la accendi
export function accendiTablebase(on) { store.set('gioca.tablebaseOn', !!on); }
function salva() {
  const c = carica(); const k = Object.keys(c);
  if (k.length > 400) k.slice(0, k.length - 400).forEach((x) => delete c[x]);   // cache limitata
  store.set(CHIAVE, c);
}

/* Categorie dell'API (per chi muove). «syzygy-win/loss» sono vittorie/sconfitte senza distanza esatta dal matto:
   prima restavano sconosciute e il giudizio veniva sbagliato (calcoli con valori mancanti). */
const CAT = { win: 'win', 'syzygy-win': 'win', 'maybe-win': 'maybe-win', 'cursed-win': 'cursed-win', draw: 'draw',
  'blessed-loss': 'blessed-loss', 'maybe-loss': 'maybe-loss', 'syzygy-loss': 'loss', loss: 'loss' };

export const pochiPezzi = (fen) => fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length <= 7;

// Restituisce { cat, dtm, dtz, mosse:[{uci,cat}] } oppure null. cat: win|cursed-win|draw|blessed-loss|loss (per chi muove).
export async function interroga(fen) {
  if (!pochiPezzi(fen)) return null;
  const chiave = fen.split(' ').slice(0, 4).join(' ');
  const c = carica();
  if (c[chiave] !== undefined) {   // risposte salvate prima del 03/12/2026 possono avere categorie grezze
    const v = c[chiave]; if (!v || !CAT[v.cat]) return null;
    return { ...v, cat: CAT[v.cat], mosse: (v.mosse || []).filter((m) => CAT[m.cat]).map((m) => ({ ...m, cat: CAT[m.cat] })) };
  }
  if (Date.now() < pausa) return null;   // dopo un errore di rete si riprova solo fra un po'
  try {
    const attesa = 150 - (Date.now() - ultima); if (attesa > 0) await new Promise((r) => setTimeout(r, attesa));
    ultima = Date.now();
    const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tm = ac && setTimeout(() => ac.abort(), 5000);
    const r = await fetch(`${URL_TB}?fen=${encodeURIComponent(fen)}`, ac ? { signal: ac.signal } : undefined).finally(() => tm && clearTimeout(tm));
    if (!r.ok) { if (r.status >= 500 || r.status === 403 || r.status === 429) pausa = Date.now() + 30000; return null; }
    const j = await r.json();
    if (!CAT[j.category]) return null;   // «unknown» (o una categoria nuova): meglio Stockfish che un giudizio a caso
    const out = {
      cat: CAT[j.category], dtm: j.dtm ?? null, dtz: j.dtz ?? null,
      mosse: (j.moves || []).filter((m) => CAT[m.category]).map((m) => ({ uci: m.uci, san: m.san, cat: CAT[m.category] })),
    };
    c[chiave] = out; salva();
    return out;
  } catch { pausa = Date.now() + 30000; return null; }
}

// Categoria vista da chi muove -> probabilità di vittoria equivalente
export const PROB_TB = { win: 1, 'maybe-win': 0.9, 'cursed-win': 0.6, draw: 0.5, 'blessed-loss': 0.4, 'maybe-loss': 0.1, loss: 0 };
export const PAROLA_TB = {
  win: 'vinta', 'maybe-win': 'vinta', 'cursed-win': 'vinta, ma la regola delle 50 mosse la rende patta', draw: 'patta',
  'blessed-loss': 'persa, ma la regola delle 50 mosse la rende patta', 'maybe-loss': 'persa', loss: 'persa',
};
export const inverti = (cat) => ({ win: 'loss', loss: 'win', 'maybe-win': 'maybe-loss', 'maybe-loss': 'maybe-win', 'cursed-win': 'blessed-loss', 'blessed-loss': 'cursed-win', draw: 'draw' }[cat] || cat);
