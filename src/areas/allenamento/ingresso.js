/* Test d'ingresso: 12 puzzle senza aiuti, scelti al livello stimato.
   - Il punto di partenza dipende da cosa si è risposto nel benvenuto (prime armi, conosco le regole, gioco spesso).
   - Dopo ogni risposta il livello si ricalcola su TUTTE le risposte date (stima stile Elo con un'ipotesi
     iniziale): così un errore isolato pesa poco e chi è forte può salire fino a 2600.
   - Il prossimo puzzle è un po' sopra la stima dopo una risposta giusta, un po' sotto dopo un errore.
   - I temi escono in ordine diverso a ogni test.
   - Sotto i 700 punti le domande usano solo temi che hanno puzzle davvero facili.
   Poi il punteggio generale viene scritto nel profilo; i temi partono dallo stesso valore. */

export const DOMANDE = 12;
export const TEMI_TEST = ['mateIn1', 'mateIn2', 'fork', 'pin', 'skewer', 'hangingPiece', 'discoveredAttack',
  'backRankMate', 'deflection', 'sacrifice', 'endgame', 'advancedPawn'];
/* temi con puzzle fino a ~400 punti: per chi ha appena imparato le regole */
export const TEMI_FACILI = ['mateIn1', 'hangingPiece', 'backRankMate', 'mateIn2', 'fork', 'endgame'];
export const SOGLIA_FACILE = 700;

/* punto di partenza secondo la risposta del benvenuto (store «profilo.esperienza») */
export const PARTENZA = { nuovo: 700, regole: 1000, gioco: 1300 };
const MIN = 400, MAX = 2600, DUBBIO = 600, SONDA = 150; // DUBBIO = quanto ci si fida poco della partenza

const mescola = (a, caso = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* t.r = livello stimato, t.chiedi = punteggio del prossimo puzzle; temi in ordine casuale a ogni test */
export function nuovoTest(esperienza, caso = Math.random) {
  const r = PARTENZA[esperienza] ?? 1000;
  return { r, chiedi: r, inizio: r, fatte: 0, esiti: [], ordine: mescola(TEMI_TEST, caso), facili: mescola(TEMI_FACILI, caso) };
}

const attesa = (r, rp) => 1 / (1 + Math.pow(10, (rp - r) / 400));

/* Livello più probabile date le risposte: ipotesi iniziale (curva a campana attorno alla partenza)
   per la probabilità di ogni risposta. Si prova ogni valore da 400 a 2600 a passi di 10. */
export function stima(inizio, esiti) {
  let meglio = inizio, best = -Infinity;
  for (let r = MIN; r <= MAX; r += 10) {
    let v = -((r - inizio) ** 2) / (2 * DUBBIO * DUBBIO);
    for (const e of esiti) { const p = attesa(r, e.rating); v += e.esito >= 1 ? Math.log(p) : Math.log(1 - p); }
    if (v > best) { best = v; meglio = r; }
  }
  return meglio;
}

export function rispondi(t, { esito, rating, tema }) {
  t.fatte++;
  t.esiti.push({ esito, rating, tema });
  t.r = stima(t.inizio ?? 1000, t.esiti);
  /* il prossimo puzzle è un po' più difficile dopo una risposta giusta, un po' più facile dopo un errore:
     così chi è forte ma ha sbagliato all'inizio risale in fretta */
  t.chiedi = Math.max(MIN, Math.min(MAX, t.r + (esito >= 1 ? SONDA : -SONDA)));
  return t;
}

export const finito = t => t.fatte >= DOMANDE;

/* Tema della prossima domanda: ruota sull'elenco del test (mescolato a inizio test), o su quello facile se il livello è basso. */
export function prossimoTema(t, disponibili = TEMI_TEST) {
  const facili = (t.facili || TEMI_FACILI).filter(x => disponibili.includes(x));
  const tutti = (t.ordine || TEMI_TEST).filter(x => disponibili.includes(x));
  const elenco = t.r < SOGLIA_FACILE && facili.length ? facili : tutti.length ? tutti : disponibili;
  return elenco[t.fatte % elenco.length];
}

/* Livello (0-6) del percorso, sulla stessa scala dell'app. */
export function livelloPercorso(r) {
  const soglie = [800, 1000, 1200, 1500, 1800, 2100]; // Livello 1..6
  let n = 0; for (const s of soglie) if (r >= s) n++;
  return n;
}
