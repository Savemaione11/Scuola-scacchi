/* Salvataggio locale (solo nel browser dell'utente, nessun server).
   Chiavi `allenamento.*`. Se il browser nega il salvataggio, l'app funziona lo stesso per la sessione. */
import { vuoto } from './profilo.js';

const memoria = {};
export const archivio = {
  get(k, def) {
    try { const v = localStorage.getItem('allenamento.' + k); return v ? JSON.parse(v) : (k in memoria ? memoria[k] : def); }
    catch (e) { return k in memoria ? memoria[k] : def; }
  },
  set(k, v) {
    memoria[k] = v;
    try { localStorage.setItem('allenamento.' + k, JSON.stringify(v)); } catch (e) { /* ignora */ }
  },
};

export const leggiProfilo = () => archivio.get('profilo', null) || vuoto();
export const salvaProfilo = p => archivio.set('profilo', p);
/* carte: { "p:<idPuzzle>": carta, "u:<idUnita>": carta } */
export const leggiCarte = () => archivio.get('carte', {});
export const salvaCarte = c => archivio.set('carte', c);
/* puzzle già visti (per non ripeterli), con tetto per non riempire la memoria */
export const leggiVisti = () => archivio.get('visti', []);
export const salvaVisti = v => archivio.set('visti', v.slice(-3000));
