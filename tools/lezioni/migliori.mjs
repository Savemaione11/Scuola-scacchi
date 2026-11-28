/* Utilità: SF=<sf.cjs> node tools/lezioni/migliori.mjs "<FEN>" [mosse-uci-iniziali...] → le 3 mosse migliori del motore con valutazione (cp dal lato che muove) e variante. */
import {spawn} from 'node:child_process';
import {Chess} from 'chess.js';
const [fen,...pre]=process.argv.slice(2);const g=new Chess(fen);
for(const u of pre){if(!g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})){console.log('ILLEGALE',u);process.exit(1)}}
const p=spawn('node',[process.env.SF]);let buf='';
p.stdout.on('data',d=>{buf+=d;if(/bestmove/.test(buf)){const best={};for(const l of buf.split('\n')){const m=/depth (\d+) .*multipv (\d+) score (cp|mate) (-?\d+).* pv (.*)/.exec(l);if(m)best[m[2]]=m}
 console.log(g.fen());for(const k of Object.keys(best)){const m=best[k];const h=new Chess(g.fen());const san=[];for(const u of m[5].trim().split(' ').slice(0,6)){const r=h.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(!r)break;san.push(r.san)}console.log(` ${k}. ${m[3]==='mate'?'#'+m[4]:m[4]+'cp'}  ${san.join(' ')}`)}p.kill();process.exit()}});
p.stdin.write(`uci\nsetoption name MultiPV value 3\nposition fen ${g.fen()}\ngo depth ${process.env.D||16}\n`);
