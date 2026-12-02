/* Ricontrolla con Stockfish i «Finali essenziali» (public/dati/allenamento/puzzle/finaliEssenziali/*.json, al massimo 6 pezzi):
   a ogni mossa di chi risolve, la mossa della soluzione deve essere la migliore e la seconda scelta deve essere
   nettamente peggiore (vince una sola mossa, o una sola salva). Toglie dal file i puzzle che non passano.
   Uso: node strumenti/verifica-finali.mjs [profondità=20] [processi=4]   (stockfish da apt: /usr/games/stockfish)
   GIA=file.json salta i puzzle già confermati in un controllo precedente (stesso formato a righe). */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { Chess } from 'chess.js';

const R = new URL('../', import.meta.url).pathname;
const DIR = R + 'public/dati/allenamento/puzzle/finaliEssenziali/';
const FASCE = R + 'public/dati/allenamento/puzzle/fasce.json';
const INDICE = R + 'public/dati/allenamento/puzzle/indice.json';
const PROF = +(process.argv[2] || 20), PROC = +(process.argv[3] || 4);
const SF = process.env.STOCKFISH || '/usr/games/stockfish';

function motore() {
  const p = spawn(SF); let buf = '', attesa = null;
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); attesa && attesa(l); } });
  const manda = s => p.stdin.write(s + '\n');
  manda('setoption name MultiPV value 2'); manda('setoption name Threads value 1'); manda('setoption name Hash value 64');
  return {
    /* le due mosse migliori con il punteggio dal punto di vista di chi muove (matto = ±100000 - distanza) */
    analizza: fen => new Promise(ok => {
      const righe = {};
      attesa = l => {
        const m = l.match(/ multipv (\d) score (cp|mate) (-?\d+).* pv (\S+)/);
        if (m) { const v = +m[3]; righe[m[1]] = { mossa: m[4], v: m[2] === 'cp' ? v : (v > 0 ? 100000 - v : -100000 - v) }; }
        if (l.startsWith('bestmove')) { attesa = null; ok([righe[1], righe[2]].filter(Boolean)); }
      };
      manda('position fen ' + fen); manda('go depth ' + PROF);
    }),
    chiudi: () => manda('quit'),
  };
}

const vince = v => v >= 300, matto = v => v > 90000;
async function controlla(e, [id, fen, mosse]) {
  const g = new Chess(fen), ms = mosse.split(' ');
  for (let i = 0; i < ms.length; i++) {
    if (i % 2 === 1) {
      const [a, b] = await e.analizza(g.fen());
      if (!a) return 'nessuna analisi';
      const ultima = i === ms.length - 1;
      if (a.mossa !== ms[i]) {
        /* un'altra mossa vale quanto la soluzione: va bene solo se è matto anche lei all'ultima mossa */
        if (!(ultima && matto(a.v))) return `meglio ${a.mossa} di ${ms[i]}`;
      } else if (b && !(ultima && matto(a.v))) {
        /* la soluzione deve essere l'unica buona: matto contro niente matto, vittoria contro non vittoria,
           salvezza contro sconfitta (o almeno 5 pedoni di differenza fra due mosse che vincono) */
        const unica = matto(a.v) ? !matto(b.v) : vince(a.v) ? b.v < 200 || a.v - b.v >= 500 : a.v - b.v >= 200;
        if (!unica) return `anche ${b.mossa} (${b.v}) oltre a ${ms[i]} (${a.v})`;
      }
    }
    const u = ms[i];
    if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) return 'mossa illegale ' + u;
  }
  return null;
}

const gia = new Set(process.env.GIA ? JSON.parse(readFileSync(process.env.GIA, 'utf8')).map(r => r[0]) : []);
const file = readdirSync(DIR).filter(f => f.endsWith('.json'));
const perFile = Object.fromEntries(file.map(f => [f, JSON.parse(readFileSync(DIR + f, 'utf8'))]));
const righe = Object.values(perFile).flat().filter(r => !gia.has(r[0]));
const esiti = new Array(righe.length); let fatti = 0, prossimo = 0;
await Promise.all(Array.from({ length: PROC }, async () => {
  const e = motore();
  while (prossimo < righe.length) {
    const k = prossimo++;
    esiti[k] = await controlla(e, righe[k]);
    if (++fatti % 250 === 0) console.error(fatti, '/', righe.length, 'scartati', esiti.filter(Boolean).length);
  }
  e.chiudi();
}));
const tolti = new Set(righe.filter((_, k) => esiti[k]).map(r => r[0]));
const scarti = righe.map((r, k) => esiti[k] && `${r[0]}: ${esiti[k]}`).filter(Boolean);
console.log(`${righe.length - tolti.size} confermati (più ${gia.size ? 'quelli già controllati' : 'nessuno già controllato'}), ${tolti.size} tolti`); console.log(scarti.slice(0, 15).join('\n'));
const fasce = JSON.parse(readFileSync(FASCE, 'utf8')); fasce.finaliEssenziali = {}; let tot = 0;
for (const [f, a] of Object.entries(perFile)) {
  const buone = a.filter(r => !tolti.has(r[0])); tot += buone.length;
  writeFileSync(DIR + f, JSON.stringify(buone)); fasce.finaliEssenziali[f.replace('.json', '')] = buone.length;
}
writeFileSync(FASCE, JSON.stringify(fasce, null, 0));
const idx = JSON.parse(readFileSync(INDICE, 'utf8')); idx.finaliEssenziali = tot;
writeFileSync(INDICE, JSON.stringify(idx, Object.keys(idx).sort()));
console.log('finaliEssenziali:', tot);
