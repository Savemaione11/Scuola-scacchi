/* Stockfish da riga di comando (serve «stockfish» nel PATH o in SF=percorso): una piccola coda di motori in parallelo.
   analizza(fen, {depth, multipv}) → [{uci, cp, mate, pv}] dal punto di vista di chi muove, ordinate dalla migliore. */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const BIN = process.env.SF || (existsSync('/usr/games/stockfish') ? '/usr/games/stockfish' : 'stockfish');

class Motore {
  constructor() {
    this.p = spawn(BIN, [], { stdio: ['pipe', 'pipe', 'ignore'] });
    this.buf = ''; this.attesa = null;
    this.p.stdout.on('data', d => {
      this.buf += d;
      let i;
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const riga = this.buf.slice(0, i); this.buf = this.buf.slice(i + 1);
        if (this.attesa) this.attesa(riga);
      }
    });
    this.manda('uci\nsetoption name Threads value 1\nsetoption name Hash value 64\nisready');
  }
  manda(s) { this.p.stdin.write(s + '\n'); }
  analizza(fen, { depth = 12, multipv = 1, searchmoves = null } = {}) {
    return new Promise(ok => {
      const linee = {};
      this.attesa = riga => {
        const m = /^info .*?\bdepth (\d+) .*?\bmultipv (\d+) score (cp|mate) (-?\d+).*? pv (.+)$/.exec(riga);
        if (m) linee[m[2]] = { cp: m[3] === 'cp' ? +m[4] : null, mate: m[3] === 'mate' ? +m[4] : null, pv: m[5].trim().split(' ') };
        else if (riga.startsWith('bestmove')) {
          this.attesa = null;
          ok(Object.keys(linee).sort((a, b) => a - b).map(k => ({ ...linee[k], uci: linee[k].pv[0], v: valore(linee[k]) })));
        }
      };
      this.manda(`setoption name MultiPV value ${multipv}\nucinewgame\nposition fen ${fen}\ngo depth ${depth}${searchmoves ? ' searchmoves ' + searchmoves.join(' ') : ''}`);
    });
  }
  chiudi() { this.manda('quit'); }
}

/* un numero unico: i matti valgono ±(100000 - distanza) */
export const valore = l => (l.mate != null ? (l.mate > 0 ? 100000 - l.mate * 100 : -100000 - l.mate * 100) : l.cp);

/* cache su disco (CACHE_SF=file.json): rifare la generazione non ricalcola le stesse posizioni */
const FILE = process.env.CACHE_SF; let memo = {};
if (FILE && existsSync(FILE)) try { memo = JSON.parse(readFileSync(FILE, 'utf8')); } catch (e) { memo = {}; }
let nuovi = 0;
const salva = () => { if (FILE) writeFileSync(FILE, JSON.stringify(memo)); };

export function pool(n = 4) {
  const liberi = Array.from({ length: n }, () => new Motore()), coda = [];
  const prendi = () => new Promise(ok => { const m = liberi.pop(); if (m) ok(m); else coda.push(ok); });
  const rilascia = m => { const c = coda.shift(); if (c) c(m); else liberi.push(m); };
  const tutti = [...liberi];
  return {
    async analizza(fen, opz = {}) {
      const k = `${fen}|${opz.depth}|${opz.multipv || 1}|${(opz.searchmoves || []).join(',')}`;
      if (memo[k]) return memo[k];
      const m = await prendi();
      try { const r = await m.analizza(fen, opz); memo[k] = r; if (++nuovi % 500 === 0) salva(); return r; } finally { rilascia(m); }
    },
    chiudi() { salva(); tutti.forEach(m => m.chiudi()); },
  };
}
