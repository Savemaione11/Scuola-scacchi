/* Utilità per scrivere le unità: node tools/lezioni/fen.mjs "e4 e5 Nf3" [FEN-iniziale] → FEN dopo le mosse e elenco UCI. */
import {Chess} from 'chess.js';
const g=new Chess(process.argv[3]);const uci=[];
for(const m of process.argv[2].split(/\s+/).filter(Boolean)){const r=g.move(m);if(!r){console.log('ILLEGALE',m);process.exit(1)}uci.push(r.from+r.to+(r.promotion||''))}
console.log(g.fen());console.log(uci.join(' '));
