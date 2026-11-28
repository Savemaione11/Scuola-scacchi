/* Punto d'ingresso per le altre aree. La Scuola chiama registraUnita a fine unità. */
import { registra, TEMI } from './profilo.js';
import { ripassa } from './fsrs.js';
import { leggiProfilo, salvaProfilo, leggiCarte, salvaCarte } from './archivio.js';

/* esito: 0..1 = quota di risposte giuste al primo tentativo nella verifica finale dell'unità.
   `livello` = punteggio tipico dell'unità (di default 1000). Restituisce la data (ms) del prossimo ripasso. */
export function registraUnita(idUnita, temi, esito, livello = 1000) {
  const p = leggiProfilo();
  registra(p, { temi: temi.filter(t => TEMI[t]), rating: livello, esito: esito >= 0.8 ? 1 : esito >= 0.5 ? 0.5 : 0 });
  salvaProfilo(p);
  const carte = leggiCarte();
  const voto = esito >= 0.95 ? 4 : esito >= 0.8 ? 3 : esito >= 0.5 ? 2 : 1;
  carte['u:' + idUnita] = ripassa(carte['u:' + idUnita] || null, voto);
  salvaCarte(carte);
  return carte['u:' + idUnita].scad;
}

/* Ripasso dilazionato per le altre aree (per esempio il repertorio delle aperture).
   Una carta nuova è null. `esito(carta, ok, ora)` restituisce la carta aggiornata {s, d, ultima, scad, rip, err}
   con la scadenza `scad` in millisecondi. Voto opzionale 1..4 al posto di ok (1 errore, 2 difficile, 3 bene, 4 facile). */
import { inScadenza } from './fsrs.js';
export const nuova = () => null;
export const esito = (carta, ok, ora = Date.now(), voto) => ripassa(carta || null, voto || (ok ? 3 : 1), ora);
export const scaduta = (carta, ora = Date.now()) => !carta || inScadenza(carta, ora);
