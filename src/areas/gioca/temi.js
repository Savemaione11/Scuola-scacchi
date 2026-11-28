// Dall'errore alla lezione: ogni tema d'errore rimanda a una lezione della Scuola e agli esercizi dell'Allenamento.
// «lezione»: id dell'unità della Scuola (solo quelle già pubblicate); «puzzle»: tema dei puzzle Lichess.
import { ETICHETTE_TEMI } from './motivi.js';

export const TEMI = {
  inchiodatura: { lezione: 'inchiodatura', puzzle: 'pin', titolo: "L'inchiodatura" },
  forchetta: { lezione: 'doppio-attacco', puzzle: 'fork', titolo: 'Il doppio attacco' },
  matto: { lezione: 'scacco-matto', puzzle: 'mateIn2', titolo: 'Scacco matto' },
  scoperta: { lezione: 'scoperta', puzzle: 'discoveredAttack', titolo: 'Scacco di scoperta' },
  'pezzo-in-presa': { lezione: 'valore-pezzi', puzzle: 'hangingPiece', titolo: 'Pezzi in presa' },
  'scambio-sfavorevole': { lezione: 'valore-pezzi', puzzle: 'advantage', titolo: 'Il valore dei pezzi' },
  finale: { lezione: null, puzzle: 'endgame', titolo: 'I finali' },
  posizionale: { lezione: null, puzzle: null, titolo: null },
  generico: { lezione: null, puzzle: null, titolo: null },
};

export function lezionePerTema(tema) {
  const t = TEMI[tema]; if (!t || !t.titolo) return null;
  return {
    titolo: t.titolo, etichetta: ETICHETTE_TEMI[tema],
    href: t.lezione ? `#scuola/${t.lezione}` : null,
    puzzle: t.puzzle ? `#allenamento/tema/${t.puzzle}` : null,
  };
}
