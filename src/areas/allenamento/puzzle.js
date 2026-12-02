/* Puzzle Lichess (database CC0), divisi per tema e per difficoltà in file statici `dati/allenamento/puzzle/<tema>/<k>.json`
   (k = punteggio / 200; quali esistono e quanti puzzle contengono sta in fasce.json): si scaricano solo i pezzi vicini
   al livello richiesto. Ogni file è un elenco ordinato per difficoltà di [id, fen, mosse, rating, temi].
   Il FEN è la posizione PRIMA della prima mossa, che è dell'avversario; poi si alternano. */

const cache = new Map();

/* Posizioni verificate col motore (Biblioteca): in ognuna chi risolve muove per primo.
   Si trattano come puzzle dello stesso tema, con un punteggio ricavato dal livello. */
const PUNTEGGIO_LIVELLO = [600, 900, 1100, 1350, 1650, 1950, 2250];
let posizioni = null;
async function caricaPosizioni() {
  if (!posizioni) {
    posizioni = fetch((import.meta.env?.BASE_URL || '/') + 'dati/biblioteca/posizioni.json').then(r => r.ok ? r.json() : [])
      .then(a => {
        const per = {};
        for (const x of a) {
          if (!x.fen || !x.soluzione || !x.tema) continue;
          (per[x.tema] ||= []).push({
            id: 'pos-' + x.id, fen: x.fen, mosse: x.soluzione.split(' '), r: PUNTEGGIO_LIVELLO[x.livello] ?? 1350, temi: [x.tema],
            subito: true, titolo: x.titolo, spiegazione: x.spiegazione, giuste: x.mosse_giuste, esito: x.esito, gemello: x.gemello ? 'pos-' + x.gemello : undefined,
          });
        }
        return per;
      }).catch(() => ({}));
  }
  return posizioni;
}

/* Puzzle sulle aperture (tools/aperture/puzzle-aperture.mjs): stessi file per tema, ma ogni puzzle è un oggetto
   con domanda, spiegazione, eventuali risposte a scelta (scelte/giusta) e mosse che portano ad altre aperture (alt). */
export const TEMI_APERTURE = ['teoriaMossa', 'teoriaLinea', 'riconosciApertura', 'erroreApertura'];
const leggi = r => (Array.isArray(r) ? leggiRiga(r) : { ...r, temi: [r.tema], teoria: r.tema !== 'erroreApertura' });

export function leggiRiga([id, fen, mosse, r, temi]) {
  return { id, fen, mosse: mosse.split(' '), r, temi: temi ? temi.split(' ') : [] };
}

const BASE = () => (import.meta.env?.BASE_URL || '/') + 'dati/allenamento/puzzle/';
const PEZZO = 200;
let fasce = null;
const caricaFasce = base => (fasce ||= fetch(base + 'fasce.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const scarica = url => fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); }).then(a => a.map(leggi));

/* I puzzle di un tema intorno al punteggio `vicino`: il pezzo di difficoltà che lo contiene e i due più vicini
   (circa 600 punti di ampiezza, un migliaio di puzzle e più). I temi non divisi (aperture) arrivano interi. */
export async function caricaTema(tema, vicino = 1500, base = BASE()) {
  const f = (await caricaFasce(base))[tema];
  const pos = caricaPosizioni().then(p => p[tema] || []);
  let parti;
  if (!f) {
    if (!cache.has(tema)) cache.set(tema, scarica(`${base}${tema}.json`).catch(() => []));
    parti = [cache.get(tema)];
  } else {
    const k0 = Math.floor((Number.isFinite(vicino) ? vicino : 1500) / PEZZO);
    const scelti = Object.keys(f).map(Number).sort((a, b) => Math.abs(a - k0) - Math.abs(b - k0) || a - b).slice(0, 3);
    parti = scelti.map(k => {
      const chiave = `${tema}/${k}`;
      if (!cache.has(chiave)) cache.set(chiave, scarica(`${base}${chiave}.json`).catch(() => { cache.delete(chiave); return []; }));
      return cache.get(chiave);
    });
  }
  const tutti = (await Promise.all([...parti, pos])).flat();
  return tutti.sort((x, y) => x.r - y.r);
}

/* Indice dei temi effettivamente presenti: { tema: quantità } */
/* Si scarica una volta sola per sessione: aprendo di nuovo Allenati la pagina si disegna subito, senza attese. */
const indici = new Map();
export function caricaIndice(base = BASE()) {
  if (!indici.has(base)) indici.set(base, leggiIndice(base).then(i => { if (!Object.keys(i).length) indici.delete(base); return i; }));
  return indici.get(base).then(i => ({ ...i }));
}
async function leggiIndice(base) {
  let idx = {};
  try { const r = await fetch(base + 'indice.json'); idx = r.ok ? await r.json() : {}; } catch (e) { idx = {}; }
  try { const p = await caricaPosizioni(); for (const [t, a] of Object.entries(p)) idx[t] = (idx[t] || 0) + a.length; } catch (e) { /* solo i puzzle */ }
  return idx;
}

/* Puzzle di un elenco ordinato per rating più vicino al punteggio desiderato, non ancora visto. */
export function piuVicino(elenco, desiderato, visti) {
  if (!elenco.length) return null;
  let lo = 0, hi = elenco.length - 1;
  while (lo < hi) { const m = (lo + hi) >> 1; if (elenco[m].r < desiderato) lo = m + 1; else hi = m; }
  // allarga a destra e sinistra finché trovi un puzzle non visto
  for (let d = 0; d < elenco.length; d++) {
    const cand = [elenco[lo + d], elenco[lo - d - 1]].filter(Boolean).filter(p => !visti.has(p.id));
    if (cand.length) return cand.length === 1 ? cand[0] : (Math.abs(cand[0].r - desiderato) <= Math.abs(cand[1].r - desiderato) ? cand[0] : cand[1]);
  }
  return null;
}
