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
