/* Che cosa proporre adesso. Ordine: 1) ripassi scaduti, 2) puzzle sui temi deboli (70%),
   3) un tema mai provato o poco provato (30%), sempre a difficoltà tale da riuscire circa 3 volte su 4. */
import { debolezze, TEMI } from './profilo.js';
import { caricaTema, piuVicino } from './puzzle.js';

const SFIDA = -90; // si propone un puzzle un po' sotto il punteggio del tema: successo atteso ~ 75%

export function ripassiScaduti(carte, adesso = Date.now()) {
  return Object.entries(carte).filter(([k, c]) => k.startsWith('p:') && c.scad <= adesso)
    .sort((a, b) => a[1].scad - b[1].scad).map(([k]) => k.slice(2));
}

export function scegliTema(profilo, disponibili, rnd = Math.random) {
  const lista = debolezze(profilo, disponibili.filter(t => TEMI[t]));
  if (!lista.length) return null;
  const poco = lista.filter(x => x.n < 4);
  if (poco.length && rnd() < 0.3) return poco[Math.floor(rnd() * poco.length)].tema;
  const top = lista.slice(0, Math.min(5, lista.length));
  // pesi decrescenti: il più debole esce più spesso, ma non sempre
  const pesi = top.map((_, i) => 1 / (i + 1));
  let x = rnd() * pesi.reduce((a, b) => a + b, 0);
  for (let i = 0; i < top.length; i++) { x -= pesi[i]; if (x <= 0) return top[i].tema; }
  return top[0].tema;
}

/* Prossimo puzzle per un tema. Restituisce un puzzle o null. */
export async function prossimoPuzzle(profilo, tema, visti, carica = caricaTema, scarto = 0) {
  const v = profilo.temi[tema];
  const r = (v ? v.r : profilo.gen.r) + SFIDA + scarto;
  const elenco = await carica(tema, r);
  return piuVicino(elenco, r, new Set(visti));
}
