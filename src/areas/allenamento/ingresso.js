/* Test d'ingresso: scala adattiva. Si parte da 1000, ogni risposta sposta il livello di un passo
   che si dimezza (400, 200, 100, 50...). In 12 puzzle si trova il livello con ~±100 di margine.
   Poi il punteggio generale viene scritto nel profilo; i temi partono dallo stesso valore. */

export const DOMANDE = 12;
export const TEMI_TEST = ['mateIn1', 'mateIn2', 'fork', 'pin', 'skewer', 'hangingPiece', 'discoveredAttack',
  'backRankMate', 'deflection', 'sacrifice', 'endgame', 'advancedPawn'];

export function nuovoTest() { return { r: 1000, passo: 400, fatte: 0, esiti: [] }; }

export function rispondi(t, { esito, rating, tema }) {
  const su = esito >= 1;
  t.r = Math.max(400, Math.min(2800, t.r + (su ? t.passo : -t.passo)));
  t.passo = Math.max(50, Math.round(t.passo / 2));
  t.fatte++;
  t.esiti.push({ esito, rating, tema });
  return t;
}

export const finito = t => t.fatte >= DOMANDE;

/* Il tema del prossimo quesito ruota sull'elenco; il livello richiesto è quello stimato. */
export const prossimoTema = t => TEMI_TEST[t.fatte % TEMI_TEST.length];

/* Livello (0-6) del percorso, sulla stessa scala dell'app. */
export function livelloPercorso(r) {
  const soglie = [800, 1000, 1200, 1500, 1800, 2100]; // Livello 1..6
  let n = 0; for (const s of soglie) if (r >= s) n++;
  return n;
}
