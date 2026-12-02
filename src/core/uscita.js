/* Uscita da una pagina che non va lasciata a cuor leggero (oggi: la partita online in corso).
   La pagina registra una funzione che risponde «posso uscire?» (e può chiedere conferma);
   il router la interroga prima di cambiare pagina, qualunque sia la strada: menu, ricerca, Indietro del browser. */
let custode = null;
export const custodisci = (fn) => { custode = fn; };
export const libera = (fn) => { if (!fn || custode === fn) custode = null; };
export const puoUscire = () => !custode || custode() !== false;
