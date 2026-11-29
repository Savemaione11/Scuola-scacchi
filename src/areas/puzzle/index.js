/* Area «Puzzle»: voce propria del menu principale. Il codice e i progressi restano quelli dell'Allenamento
   (stesse chiavi allenamento.*, stesso ripasso): qui c'è solo l'ingresso. Vedi mountPuzzle in ../allenamento/index.js. */
import { mountPuzzle, unmount as smonta } from '../allenamento/index.js';
export const mount = (el, ctx) => mountPuzzle(el, ctx);
export const unmount = () => smonta();
