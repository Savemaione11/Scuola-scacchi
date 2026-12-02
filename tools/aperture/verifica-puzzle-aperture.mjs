/* Controlla i puzzle sulle aperture (public/dati/allenamento/puzzle/teoria*.json, riconosciApertura, erroreApertura): id unici, mosse legali, risposta giusta presente, link alle voci esistenti.
   node tools/aperture/verifica-puzzle-aperture.mjs   (esce con 1 se trova errori) */
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';

const R = new URL('../../', import.meta.url).pathname;
const P = ['teoriaMossa', 'teoriaLinea', 'riconosciApertura', 'erroreApertura'].flatMap(t => JSON.parse(readFileSync(R + `public/dati/allenamento/puzzle/${t}.json`, 'utf8')));
const voci = new Set(JSON.parse(readFileSync(R + 'public/dati/biblioteca/argomenti.json', 'utf8')).map(a => a.id));
const errori = []; const ids = new Set(); const conta = {};
for (const p of P) {
  conta[p.tema] = (conta[p.tema] || 0) + 1;
  if (ids.has(p.id)) errori.push('id doppio ' + p.id); ids.add(p.id);
  const g = new Chess(p.fen);
  if (g.fen() !== p.fen && g.fen().split(' ').slice(0, 4).join(' ') !== p.fen.split(' ').slice(0, 4).join(' ')) errori.push('FEN ' + p.id);
  if (p.scelte) {
    if (!(p.giusta >= 0 && p.giusta < p.scelte.length) || new Set(p.scelte).size !== p.scelte.length) errori.push('scelte ' + p.id);
  } else {
    if (!p.mosse.length) errori.push('senza mosse ' + p.id);
    for (const u of p.mosse) if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) { errori.push(`mossa illegale ${u} in ${p.id}`); break; }
    /* l'ultima mossa è sempre di chi risolve */
    const primo = new Chess(p.fen).turn(); const risolve = p.subito ? primo : (primo === 'w' ? 'b' : 'w');
    const ultimo = (p.mosse.length - 1) % 2 === 0 ? primo : (primo === 'w' ? 'b' : 'w');
    if (ultimo !== risolve) errori.push('finisce con la mossa avversaria ' + p.id);
  }
  for (const m of (p.spiegazione || '').matchAll(/#biblioteca\/a\/([\w-]+)/g)) if (!voci.has(m[1])) errori.push(`voce inesistente ${m[1]} in ${p.id}`);
}
console.log(P.length, 'puzzle', conta);
if (errori.length) { console.log(errori.slice(0, 40).join('\n')); process.exit(1); }
console.log('tutto a posto');
