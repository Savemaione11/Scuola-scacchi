// Interfaccia di «Gioca e analizza» per le altre aree.
// Le richieste passano da sessionStorage: l'area si apre e le legge all'ingresso.
const CHIAVE = 'gioca.richiesta';

/** Gioca una posizione contro un avversario a scelta. opz: { titolo: 'Nome della posizione', colore: 'w'|'b', opp: id avversario (es. 'maia-1500'), livello: 1100..1900 (Maia) } */
export function giocaPosizione(fen, opz = {}) {
  try { sessionStorage.setItem(CHIAVE, JSON.stringify({ tipo: 'gioca', fen, ...opz })); } catch { /* ignora */ }
  location.hash = '#gioca';
}

/** Apre la revisione di una partita data in PGN (per esempio una partita magistrale della Biblioteca). */
export function analizzaPartita(pgn) {
  try { sessionStorage.setItem(CHIAVE, JSON.stringify({ tipo: 'rivedi', pgn })); } catch { /* ignora */ }
  location.hash = '#revisione';
}

export function leggiRichiesta() {
  try { const r = JSON.parse(sessionStorage.getItem(CHIAVE) || 'null'); sessionStorage.removeItem(CHIAVE); return r; } catch { return null; }
}

/**
 * Pulsante «?» «perché questa mossa»: per l'archivio delle partite storiche e le lezioni.
 *   import { creaSpiegatore } from '../gioca/api.js';
 *   const sp = creaSpiegatore();            // una volta per schermata
 *   sp.collega(bottoneInterrogativo, riquadro, () => ({ fen: posizionePrimaDellaMossa, uci: 'e2e4' }));
 *   // in unmount(): sp.chiudi();
 * Oppure: await sp.perche(fen, uci) -> { paragrafi: [testo…], lezione }.
 */
export { creaSpiegatore } from './perche.js';

/**
 * Tablebase dei finali (API pubblica di Lichess, con cache locale) e motore Stockfish nel browser,
 * per le aree che allenano i finali. interrogaTablebase(fen) -> { cat, dtm, dtz, mosse:[{uci,san,cat}] } oppure null.
 */
export { interroga as interrogaTablebase, inverti as invertiTb, PAROLA_TB } from './tablebase.js';
export { Motore } from './engine.js';

/**
 * Storico delle partite rivedute (senza motore), per Oggi, Allenamento e Profilo.
 *   partitaDaRivedere() -> ultima partita giocata nell'app non ancora rivista, o null (si apre con #revisione/partita/<id>)
 *   andamento(max) -> [{ id, data, risultato, mio, avversario, precisione, errori }] dalla più vecchia
 *   temiDeboli(max) -> [{ tema, nome, n, puzzle, lezione }] errori ricorrenti nelle tue partite
 *   erroriDaRipassare() -> [{ id, fen, migliore, giocata, sanGiocata, tema, perdita, linea, mossa, partita }]
 */
export { partitaDaRivedere, andamento, temiDeboli, erroriDaRipassare, partiteGiocate } from './storico.js';

/** Le tue partite salvate, per la ricerca unica: [{ t, s, href, f }] (si leggono a ogni ricerca, così le nuove ci sono subito). */
export { perRicerca as partitePerRicerca } from './storico.js';
