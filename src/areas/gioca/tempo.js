/* Gestione del tempo in una partita giocata nell'app: dove si è speso troppo e dove troppo poco.
   I tempi (secondi spesi per ogni mossa, uno per semimossa) li registra Gioca; qui si incrociano con la revisione di Stockfish.
   Niente giudizi inventati: solo fatti (secondi e classe della mossa) e la mossa che Stockfish preferiva. */
const ERRORI = ["errore", "grave"];
export const durata = (s) => { s = Math.round(s); const m = Math.floor(s / 60); return m ? `${m}:${String(s % 60).padStart(2, "0")}` : `${s} s`; };
const numero = (p) => `${Math.floor(p.i / 2) + 1}${p.col === "w" ? "." : "…"}`;
export const etichettaMossa = (p) => `${numero(p)}`;

/** { tot, medio, piuLunga, barre, aperturaPerc, lenteSbagliate, fretta, budget, usoPerc } oppure null se mancano i dati. */
export function analisiTempo(rev, tempi, mio, cadenza, perTempo) {
  if (!rev || !Array.isArray(tempi) || !mio) return null;
  const mie = rev.plies.filter((p) => p.col === mio && Number.isFinite(tempi[p.i])).map((p) => ({ ...p, sec: tempi[p.i] }));
  if (mie.length < 4) return null;
  const secs = mie.map((p) => p.sec).sort((a, b) => a - b);
  const tot = secs.reduce((a, b) => a + b, 0);
  const med = Math.max(1, secs[Math.floor(secs.length / 2)]);
  const lungo = Math.max(15, 3 * med), corto = Math.min(3, Math.max(1, med / 3));
  const piuLunga = mie.reduce((a, b) => (b.sec > a.sec ? b : a));
  const prime = mie.filter((p) => p.i < 20);
  const m = /^(\d+)\+(\d+)$/.exec(cadenza || "");
  const budget = m && +m[1] > 0 ? +m[1] * 60 + +m[2] * (mie.length - 1) : null;
  return {
    tot, medio: tot / mie.length, piuLunga, mie,
    aperturaPerc: tot ? Math.round(prime.reduce((a, p) => a + p.sec, 0) / tot * 100) : 0, prime: prime.length,
    lenteSbagliate: mie.filter((p) => p.sec >= lungo && ERRORI.includes(p.classe)),
    fretta: mie.filter((p) => p.sec <= corto && ERRORI.includes(p.classe)),
    budget, usoPerc: budget ? Math.round(tot / budget * 100) : null, perTempo: !!perTempo,
  };
}
