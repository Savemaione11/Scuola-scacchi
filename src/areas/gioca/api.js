// Interfaccia di «Gioca e analizza» per le altre aree.
// Le richieste passano da sessionStorage: l'area si apre e le legge all'ingresso.
const CHIAVE = 'gioca.richiesta';

/** Gioca una posizione contro un avversario. opz: { livello: 1100..1900 (Maia) o 'stockfish', colore: 'w'|'b' } */
export function giocaPosizione(fen, opz = {}) {
  try { sessionStorage.setItem(CHIAVE, JSON.stringify({ tipo: 'gioca', fen, ...opz })); } catch { /* ignora */ }
  location.hash = '#gioca';
}

/** Apre la revisione di una partita data in PGN (per esempio una partita magistrale della Biblioteca). */
export function analizzaPartita(pgn) {
  try { sessionStorage.setItem(CHIAVE, JSON.stringify({ tipo: 'rivedi', pgn })); } catch { /* ignora */ }
  location.hash = '#gioca';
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
