/* Puzzle Lichess (database CC0), divisi per tema in file statici `dati/allenamento/puzzle/<tema>.json`.
   Ogni file è un elenco ordinato per difficoltà di [id, fen, mosse, rating, temi].
   Il FEN è la posizione PRIMA della prima mossa, che è dell'avversario; poi si alternano. */

const cache = new Map();

export function leggiRiga([id, fen, mosse, r, temi]) {
  return { id, fen, mosse: mosse.split(' '), r, temi: temi ? temi.split(' ') : [] };
}

export async function caricaTema(tema, base = (import.meta.env?.BASE_URL || '/') + 'dati/allenamento/puzzle/') {
  if (!cache.has(tema)) {
    cache.set(tema, fetch(`${base}${tema}.json`).then(r => { if (!r.ok) throw new Error(tema); return r.json(); })
      .then(a => a.map(leggiRiga)).catch(() => []));
  }
  return cache.get(tema);
}

/* Indice dei temi effettivamente presenti: { tema: quantità } */
export async function caricaIndice(base = (import.meta.env?.BASE_URL || '/') + 'dati/allenamento/puzzle/') {
  try { const r = await fetch(base + 'indice.json'); return r.ok ? await r.json() : {}; } catch (e) { return {}; }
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
