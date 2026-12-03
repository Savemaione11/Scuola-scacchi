// Storico delle partite rivedute, senza motore: lo leggono Oggi, Allenamento e Profilo (tramite api.js).
// Le revisioni sono salvate in forma compatta in «gioca.revisioni» (vedi comprimi() in index.js).
import { Chess } from 'chess.js';
import { store } from '../../core/store.js';
import { giocaUci, ETICHETTE_TEMI } from './motivi.js';
import { TEMI as TEMI_LEZIONI } from './temi.js';
import { dataIt } from './importa.js';

const partite = () => store.get('gioca.partite', []);
const revisioni = () => store.get('gioca.revisioni', {});
/* quante partite sono state giocate (per il «primo passo» della pagina Oggi) */
export const partiteGiocate = () => partite().length;
const GRAVI = ['errore', 'grave'];
const ESCLUSI = ['generico', 'posizionale'];

/** Partite giocate o importate, con la revisione compatta se c'è e il colore dell'utente. */
export function partiteRivedute() {
  const rv = revisioni();
  // le partite importate da account di altri si rivedono, ma non contano nei tuoi errori e nei tuoi progressi
  return partite().filter((p) => !p.altro).map((p) => ({ partita: p, rev: rv[p.id] || null, mio: (rv[p.id] && rv[p.id].mio) || p.mio || null }));
}

/** Ultima partita giocata nell'app (non importata) ancora da rivedere, o null. */
export function partitaDaRivedere() {
  const rv = revisioni();
  const p = partite().find((x) => x.origine === 'Partita' && x.mosse && x.mosse.length >= 10);
  return p && !rv[p.id] ? p : null;
}

/** Precisione dell'utente nelle ultime partite rivedute (dalla più vecchia alla più recente). */
export function andamento(max = 12) {
  return partiteRivedute().filter((x) => x.rev && x.mio).slice(0, max).reverse().map((x) => ({
    id: x.partita.id, data: x.partita.data, risultato: x.partita.risultato, mio: x.mio,
    avversario: x.mio === 'w' ? x.partita.nero : x.partita.bianco,
    precisione: x.rev[x.mio === 'w' ? 'bianco' : 'nero']?.precisione ?? null,
    errori: x.rev.plies.filter((p) => p.col === x.mio && GRAVI.includes(p.classe)).length,
  }));
}

/** Temi degli errori dell'utente nelle partite rivedute, dal più frequente.
 *  Ogni voce: { tema, nome, n, puzzle (tema dei puzzle), lezione (id unità) }. */
export function temiDeboli(max = 5) {
  const m = new Map();
  for (const { rev, mio } of partiteRivedute()) {
    if (!rev || !mio) continue;
    for (const p of rev.plies) if (p.col === mio && p.tema && !ESCLUSI.includes(p.tema) && GRAVI.includes(p.classe)) m.set(p.tema, (m.get(p.tema) || 0) + 1);
  }
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, max).map(([tema, n]) => ({
    tema, n, nome: ETICHETTE_TEMI[tema] || tema, puzzle: TEMI_LEZIONI[tema]?.puzzle || null, lezione: TEMI_LEZIONI[tema]?.lezione || null,
  }));
}

/** Le posizioni in cui l'utente ha sbagliato, pronte per diventare esercizi.
 *  Si tengono gli errori veri (perdita ≥ 10%) in posizioni non già perse, con la mossa migliore nota.
 *  Ogni voce: { id, fen, migliore, giocata, sanGiocata, tema, perdita, partita: {id, avversario, data}, mossa: "12." }. */
export function erroriDaRipassare() {
  const out = [];
  for (const { partita, rev, mio } of partiteRivedute()) {
    if (!rev || !mio) continue;
    let g;
    try { g = new Chess(rev.fenIniziale); } catch { continue; }
    for (const p of rev.plies) {
      const fen = g.fen();
      if (!giocaUci(g, p.uci)) break;
      if (p.col !== mio || !GRAVI.includes(p.classe) || !p.migliore || p.migliore === p.uci) continue;
      if (p.perdita < 0.1 || p.pPrima < 0.3) continue;
      out.push({
        id: partita.id + ':' + p.i, fen, migliore: p.migliore, giocata: p.uci, sanGiocata: p.san, tema: p.tema, perdita: p.perdita,
        linea: p.lineaMigliore || [], mossa: `${Math.floor(p.i / 2) + 1}${p.col === 'w' ? '.' : '…'}`,
        partita: { id: partita.id, avversario: mio === 'w' ? partita.nero : partita.bianco, data: partita.data || '' },
      });
    }
  }
  return out;
}

/** Le tue partite per la ricerca unica: si trovano per nome dei giocatori, sito, data e risultato. */
export function perRicerca() {
  const rv = revisioni();
  return partite().map((p) => {
    const chi = `${p.bianco || 'Bianco'} – ${p.nero || 'Nero'}`;
    const s = [p.origine, dataIt(p.data), p.risultato, rv[p.id] ? 'rivista' : ''].filter(Boolean).join(' · ');
    return { t: chi, s, href: '#revisione/partita/' + encodeURIComponent(p.id), testo: [chi, p.origine, p.data, dataIt(p.data), p.risultato, 'partita'].filter(Boolean).join(' ') };
  });
}
