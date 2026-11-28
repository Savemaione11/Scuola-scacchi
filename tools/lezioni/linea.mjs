/* Utilità: node tools/lezioni/linea.mjs "<FEN>" [mosse-uci-iniziali...] → con SF=<sf.cjs> stampa la variante migliore del motore (dopo le mosse indicate), con eventuale matto. */
import {spawn} from 'node:child_process';
import {Chess} from 'chess.js';
const [fen,...pre]=process.argv.slice(2);const g=new Chess(fen);
for(const u of pre){if(!g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})){console.log('ILLEGALE',u);process.exit(1)}}
const p=spawn('node',[process.env.SF]);let buf='';
p.stdout.on('data',d=>{buf+=d;if(/bestmove/.test(buf)){const l=[...buf.matchAll(/score (cp|mate) (-?\d+).* pv (.*)/g)].pop();console.log(g.fen());console.log(l?l[1]+' '+l[2]+'\n'+l[3]:'?');p.kill();process.exit()}});
p.stdin.write(`position fen ${g.fen()}\ngo depth ${process.env.D||22}\n`);
