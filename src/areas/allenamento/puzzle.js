/* Puzzle Lichess (database CC0), divisi per tema in file statici `dati/allenamento/puzzle/<tema>.json`.
   Ogni file è un elenco ordinato per difficoltà di [id, fen, mosse, rating, temi].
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

/* Puzzle sulle aperture, ricavati dalla teoria della Biblioteca (tools/aperture/puzzle-aperture.mjs):
   mossa di teoria, gioca la linea, che apertura è (a scelta multipla), punisci l'errore. */
export const TEMI_APERTURE = ['teoriaMossa', 'teoriaLinea', 'riconosciApertura', 'erroreApertura'];
let aperture = null;
async function caricaAperture() {
  if (!aperture) {
    aperture = fetch((import.meta.env?.BASE_URL || '/') + 'dati/allenamento/aperture.json').then(r => r.ok ? r.json() : [])
      .then(a => {
        const per = {};
        for (const x of a) (per[x.tema] ||= []).push({ ...x, temi: [x.tema], teoria: x.tema !== 'erroreApertura' });
        return per;
      }).catch(() => ({}));
  }
  return aperture;
}
async function caricaExtra() {
  const [a, b] = await Promise.all([caricaPosizioni(), caricaAperture()]);
  const per = { ...a };
  for (const [t, v] of Object.entries(b)) per[t] = (per[t] || []).concat(v);
  return per;
}

export function leggiRiga([id, fen, mosse, r, temi]) {
  return { id, fen, mosse: mosse.split(' '), r, temi: temi ? temi.split(' ') : [] };
}

export async function caricaTema(tema, base = (import.meta.env?.BASE_URL || '/') + 'dati/allenamento/puzzle/') {
  if (!cache.has(tema)) {
    cache.set(tema, Promise.all([
      (TEMI_APERTURE.includes(tema) ? Promise.resolve([]) : fetch(`${base}${tema}.json`).then(r => { if (!r.ok) throw new Error(tema); return r.json(); }).then(a => a.map(leggiRiga)).catch(() => [])),
      caricaExtra().then(p => p[tema] || []),
    ]).then(([a, b]) => b.length ? a.concat(b).sort((x, y) => x.r - y.r) : a));
  }
  return cache.get(tema);
}

/* Indice dei temi effettivamente presenti: { tema: quantità } */
export async function caricaIndice(base = (import.meta.env?.BASE_URL || '/') + 'dati/allenamento/puzzle/') {
  let idx = {};
  try { const r = await fetch(base + 'indice.json'); idx = r.ok ? await r.json() : {}; } catch (e) { idx = {}; }
  try { const p = await caricaExtra(); for (const [t, a] of Object.entries(p)) idx[t] = (idx[t] || 0) + a.length; } catch (e) { /* solo i puzzle */ }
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
