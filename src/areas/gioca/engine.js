// Stockfish 19 (versione lite, un solo thread) in un Web Worker.
// Single-thread: non servono intestazioni COOP/COEP, quindi funziona su GitHub Pages.
const BASE = (import.meta.env?.BASE_URL ?? '/') + 'dati/gioca/stockfish/';
const FILE = 'stockfish-19-lite-single.js';

export class Motore {
  constructor() {
    this.w = null;
    this.listeners = new Set();
    this.pronto = null;
    this.coda = Promise.resolve();     // le richieste al motore si eseguono una alla volta
  }

  #serie(fn) {
    const r = this.coda.then(fn, fn);
    this.coda = r.then(() => {}, () => {});
    return r;
  }

  avvia() {
    if (this.pronto) return this.pronto;
    this.w = new Worker(BASE + FILE);
    this.w.onmessage = (e) => {
      const riga = typeof e.data === 'string' ? e.data : '';
      for (const l of [...this.listeners]) l(riga);
    };
    this.pronto = new Promise((ok) => {
      const l = (r) => { if (r === 'uciok') { this.listeners.delete(l); ok(); } };
      this.listeners.add(l);
      this.w.postMessage('uci');
    }).then(() => this.#isready());
    return this.pronto;
  }

  #isready() {
    return new Promise((ok) => {
      const l = (r) => { if (r === 'readyok') { this.listeners.delete(l); ok(); } };
      this.listeners.add(l);
      this.w.postMessage('isready');
    });
  }

  #invia(c) { this.w.postMessage(c); }

  // Opzioni UCI: { Elo: 1500 } oppure { Elo: null } per forza piena.
  async imposta({ elo = null, multipv = 1 } = {}) {
    await this.avvia();
    this.#invia(`setoption name MultiPV value ${multipv}`);
    if (elo) {
      this.#invia('setoption name UCI_LimitStrength value true');
      this.#invia(`setoption name UCI_Elo value ${Math.max(1320, Math.min(3190, elo))}`);
    } else {
      this.#invia('setoption name UCI_LimitStrength value false');
    }
    await this.#isready();
  }

  stop() { if (this.w) this.#invia('stop'); }

  // Analisi di una posizione. Restituisce le linee per multipv (cp dal punto di vista di chi muove).
  // limite: { depth } oppure { movetime } (ms)
  // nuova:false tiene la memoria della ricerca precedente (per approfondire la stessa posizione).
  analizza(fen, { depth = 14, movetime = null, multipv = 1, mosse = null, onInfo = null, nuova = true } = {}) {
    return this.#serie(async () => {
      await this.imposta({ elo: null, multipv });
      return this.#cerca(fen, { depth, movetime, mosse, onInfo, nuova });
    });
  }

  // Mossa dell'avversario con forza limitata (UCI_Elo), restituisce la mossa in UCI.
  mossaAvversario(fen, { elo = 1500, movetime = 400 } = {}) {
    return this.#serie(async () => {
      await this.imposta({ elo, multipv: 1 });
      const r = await this.#cerca(fen, { movetime });
      return r.migliore;
    });
  }

  // Avversario debole: Stockfish a bassa profondità valuta molte mosse, poi se ne sceglie una a caso
  // con più probabilità per le migliori (temperatura T, in centipawn) e ogni tanto una svista vera.
  mossaDebole(fen, { profondita = 1, rosa = 10, T = 300, svista = 0.1, legali = null } = {}) {
    return this.#serie(async () => {
      if (legali && legali.length > 1 && Math.random() < svista) return legali[Math.floor(Math.random() * legali.length)];
      const n = Math.max(1, Math.min(rosa, legali ? legali.length : rosa));
      await this.imposta({ elo: null, multipv: n });
      const r = await this.#cerca(fen, { depth: profondita });
      const v = r.linee.filter((l) => l.mosse?.length).map((l) => ({ uci: l.mosse[0], cp: l.matto != null ? (l.matto > 0 ? 10000 - l.matto : -10000 - l.matto) : l.cp }));
      if (!v.length) return r.migliore;
      const best = Math.max(...v.map((x) => x.cp));
      const pesi = v.map((x) => Math.exp((x.cp - best) / T));
      let q = Math.random() * pesi.reduce((a, b) => a + b, 0);
      for (let i = 0; i < v.length; i++) { q -= pesi[i]; if (q <= 0) return v[i].uci; }
      return v[0].uci;
    });
  }

  #cerca(fen, { depth, movetime, mosse, onInfo, nuova = true }) {
    return new Promise((ok) => {
      const linee = new Map();
      const storia = [];   // prima mossa della linea principale a ogni profondità (per sapere se è stabile)
      const l = (r) => {
        // le righe «lowerbound/upperbound» sono stime parziali a metà iterazione: non sono valutazioni vere
        if (r.startsWith('info') && r.includes(' pv ') && !/ (lower|upper)bound /.test(r)) {
          const m = (re) => (r.match(re) || [])[1];
          const pv = parseInt(m(/multipv (\d+)/) || '1', 10);
          const mate = m(/score mate (-?\d+)/);
          const cp = m(/score cp (-?\d+)/);
          const d = parseInt(m(/ depth (\d+)/), 10);
          const linea = {
            pv, depth: d,
            cp: mate != null ? null : parseInt(cp, 10),
            matto: mate != null ? parseInt(mate, 10) : null,
            mosse: r.split(' pv ')[1].trim().split(' '),
          };
          linee.set(pv, linea);
          if (pv === 1) storia.push({ depth: d, mossa: linea.mosse[0] });
          if (onInfo) onInfo(linea);
        } else if (r.startsWith('bestmove')) {
          this.listeners.delete(l);
          const ord = [...linee.values()].sort((a, b) => a.pv - b.pv);
          ok({ migliore: r.split(' ')[1], linee: ord, storia });
        }
      };
      this.listeners.add(l);
      if (nuova) this.#invia('ucinewgame');
      this.#invia(`position fen ${fen}` + (mosse ? ` moves ${mosse.join(' ')}` : ''));
      this.#invia(movetime ? `go movetime ${movetime}` : `go depth ${depth}`);
    });
  }

  chiudi() { this.w?.terminate(); this.w = null; this.pronto = null; this.listeners.clear(); this.coda = Promise.resolve(); }
}

// Probabilità di vittoria (0-1) per chi muove, da centipawn (formula di Lichess).
export function winProb(cp, matto) {
  if (matto != null) return matto > 0 ? 1 : 0;
  return 0.5 + 0.5 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}
