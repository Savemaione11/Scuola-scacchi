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

export const pochiPezzi = (fen) => fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length <= 7;

// Restituisce { cat, dtm, dtz, mosse:[{uci,cat}] } oppure null. cat: win|cursed-win|draw|blessed-loss|loss (per chi muove).
export async function interroga(fen) {
  if (!pochiPezzi(fen)) return null;
  const chiave = fen.split(' ').slice(0, 4).join(' ');
  const c = carica();
  if (c[chiave] !== undefined) return c[chiave];
  if (Date.now() < pausa) return null;   // dopo un errore di rete si riprova solo fra un po'
  try {
    const attesa = 150 - (Date.now() - ultima); if (attesa > 0) await new Promise((r) => setTimeout(r, attesa));
    ultima = Date.now();
    const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tm = ac && setTimeout(() => ac.abort(), 5000);
    const r = await fetch(`${URL_TB}?fen=${encodeURIComponent(fen)}`, ac ? { signal: ac.signal } : undefined).finally(() => tm && clearTimeout(tm));
    if (!r.ok) { if (r.status >= 500 || r.status === 403 || r.status === 429) pausa = Date.now() + 30000; return null; }
    const j = await r.json();
    const out = {
      cat: j.category, dtm: j.dtm ?? null, dtz: j.dtz ?? null,
      mosse: (j.moves || []).map((m) => ({ uci: m.uci, san: m.san, cat: m.category })),
    };
    c[chiave] = out; salva();
    return out;
  } catch { pausa = Date.now() + 30000; return null; }
}

// Categoria vista da chi muove -> probabilità di vittoria equivalente
export const PROB_TB = { win: 1, 'maybe-win': 0.9, 'cursed-win': 0.6, draw: 0.5, 'blessed-loss': 0.4, 'maybe-loss': 0.1, loss: 0 };
export const PAROLA_TB = {
  win: 'vinta', 'cursed-win': 'vinta, ma la regola delle 50 mosse la rende patta', draw: 'patta',
  'blessed-loss': 'persa, ma la regola delle 50 mosse la rende patta', loss: 'persa',
};
export const inverti = (cat) => ({ win: 'loss', loss: 'win', 'cursed-win': 'blessed-loss', 'blessed-loss': 'cursed-win', draw: 'draw' }[cat] || cat);
