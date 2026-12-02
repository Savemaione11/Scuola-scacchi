import assert from 'node:assert/strict';
import { ripassa, intervallo, ritenibilita, votoPuzzle } from '../fsrs.js';
import { vuoto, registra, debolezze } from '../profilo.js';
import * as ing from '../ingresso.js';
import { scegliTema, ripassiScaduti } from '../selezione.js';
import { piuVicino, leggiRiga } from '../puzzle.js';

const G = 86400000, t0 = 1e12;
// FSRS: valori di riferimento noti (parametri predefiniti v5): stabilità iniziale = w[voto-1]
let c = ripassa(null, 3, t0);
assert.ok(Math.abs(c.s - 3.173) < 1e-9);
assert.equal(intervallo(c.s), 3);            // ritenzione 90% -> intervallo = stabilità
assert.ok(Math.abs(ritenibilita(c.s, c.s) - 0.9) < 1e-9);
// ricordare al momento giusto allunga l'intervallo; l'errore lo accorcia e conta
const c2 = ripassa(c, 3, t0 + 3 * G);
assert.ok(c2.s > c.s * 2, 'la stabilità cresce');
const c3 = ripassa(c2, 1, t0 + 3 * G + c2.s * G);
assert.ok(c3.s < c2.s && c3.err === 1 && c3.scad - c3.ultima === G, 'errore: torna domani');
assert.ok(ripassa(null, 4, t0).s > ripassa(null, 2, t0).s);
assert.equal(votoPuzzle({ giusto: false }), 1);
assert.equal(votoPuzzle({ giusto: true, aiuti: 1 }), 2);
assert.equal(votoPuzzle({ giusto: true, secondi: 5 }), 4);

// Profilo: chi sbaglia sempre le inchiodature le vede tra le debolezze
const p = vuoto();
for (let i = 0; i < 15; i++) { registra(p, { temi: ['fork'], rating: 1000, esito: 1 }); registra(p, { temi: ['pin'], rating: 1000, esito: 0 }); }
const d = debolezze(p);
assert.equal(d[0].tema, 'pin');
assert.ok(p.temi.pin.r < p.temi.fork.r);
assert.equal(scegliTema(p, ['fork', 'pin'], () => 0.5), 'pin');

// Test d'ingresso: un giocatore da ~1500 viene stimato entro ±200
function simula(vero) {
  const t = ing.nuovoTest();
  while (!ing.finito(t)) { ing.rispondi(t, { esito: Math.random() < (1 / (1 + 10 ** ((t.chiedi - vero) / 400))) ? 1 : 0, rating: t.chiedi }); }
  return t.r;
}
for (const vero of [700, 1200, 1500, 1900]) {
  const m = Array.from({ length: 200 }, () => simula(vero)).reduce((a, b) => a + b) / 200;
  assert.ok(Math.abs(m - vero) < 250, `stima ${m} per ${vero}`);
  console.log('vero', vero, 'stimato', Math.round(m));
}
assert.equal(ing.livelloPercorso(1550), 4);
// partenza dal benvenuto, temi mescolati, un errore iniziale non blocca chi è forte
assert.equal(ing.nuovoTest('gioco').r, 1300);
assert.deepEqual([...ing.nuovoTest('regole').ordine].sort(), [...ing.TEMI_TEST].sort());
{ const t = ing.nuovoTest('regole'); ing.rispondi(t, { esito: 0, rating: t.chiedi });
  for (let i = 1; i < ing.DOMANDE; i++) ing.rispondi(t, { esito: 1, rating: t.chiedi });
  assert.ok(t.r >= 1700, `dopo un errore e 11 giuste: ${t.r}`); }
{ const t = ing.nuovoTest('nuovo'); ing.rispondi(t, { esito: 0, rating: t.chiedi }); assert.ok(ing.TEMI_FACILI.includes(ing.prossimoTema(t))); }

// Selezione e ripassi
const el = [900, 1000, 1100, 1300].map((r, i) => leggiRiga(['id' + i, 'fen', 'e2e4 e7e5', r, 'fork pin']));
assert.equal(piuVicino(el, 1090, new Set()).id, 'id2');
assert.equal(piuVicino(el, 1090, new Set(['id2'])).id, 'id1');
assert.equal(piuVicino(el, 5000, new Set(['id3'])).id, 'id2');
assert.deepEqual(ripassiScaduti({ 'p:a': { scad: 5 }, 'p:b': { scad: 1e15 }, 'u:x': { scad: 1 } }, 10), ['a']);
console.log('ok');
