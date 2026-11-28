/* FSRS (Free Spaced Repetition Scheduler), versione 5, parametri predefiniti.
   Algoritmo open source (licenza MIT) di open-spaced-repetition.
   Voti: 1 = Ancora (errore), 2 = Difficile, 3 = Bene, 4 = Facile.
   Tutto in giorni; nessuna dipendenza, funziona nel browser e in Node. */

export const PESI = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECADIMENTO = -0.5;
const FATTORE = Math.pow(0.9, 1 / DECADIMENTO) - 1; // 19/81
export const RITENZIONE = 0.9;
const GIORNO = 86400000;

const limita = (x, a, b) => Math.min(Math.max(x, a), b);
const w = PESI;

export const ritenibilita = (giorniTrascorsi, stabilita) =>
  Math.pow(1 + (FATTORE * giorniTrascorsi) / stabilita, DECADIMENTO);

export const intervallo = (stabilita, ritenzione = RITENZIONE) =>
  Math.max(1, Math.round((stabilita / FATTORE) * (Math.pow(ritenzione, 1 / DECADIMENTO) - 1)));

const stabilitaIniziale = g => Math.max(w[g - 1], 0.1);
const difficoltaIniziale = g => limita(w[4] - Math.exp(w[5] * (g - 1)) + 1, 1, 10);

function nuovaDifficolta(d, g) {
  const delta = -w[6] * (g - 3);
  const lineare = d + (delta * (10 - d)) / 9;
  return limita(w[7] * difficoltaIniziale(4) + (1 - w[7]) * lineare, 1, 10);
}

function stabilitaDopoRicordo(d, s, r, g) {
  const difficile = g === 2 ? w[15] : 1;
  const facile = g === 4 ? w[16] : 1;
  return s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * difficile * facile);
}

const stabilitaDopoOblio = (d, s, r) =>
  Math.min(s, w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]));

/* Una carta nuova è null. Restituisce la carta aggiornata: {s, d, scad, ultima, rip, err}.
   `adesso` in millisecondi, per poter testare il tempo. */
export function ripassa(carta, voto, adesso = Date.now()) {
  let s, d;
  const rip = (carta ? carta.rip : 0) + 1;
  let err = carta ? carta.err : 0;
  if (!carta) {
    s = stabilitaIniziale(voto);
    d = difficoltaIniziale(voto);
  } else {
    const giorni = Math.max(0, (adesso - carta.ultima) / GIORNO);
    const r = ritenibilita(giorni, carta.s);
    d = nuovaDifficolta(carta.d, voto);
    if (giorni < 1) s = carta.s * Math.exp(w[17] * (voto - 3 + w[18]));
    else s = voto === 1 ? stabilitaDopoOblio(carta.d, carta.s, r) : stabilitaDopoRicordo(carta.d, carta.s, r, voto);
  }
  if (voto === 1) err++;
  s = Math.max(s, 0.1);
  // Dopo un errore la carta torna presto (stessa sessione/domani), poi segue l'intervallo.
  const giorni = voto === 1 ? 1 : voto === 2 ? Math.max(1, Math.min(intervallo(s), 4)) : intervallo(s);
  return { s, d, ultima: adesso, scad: adesso + giorni * GIORNO, rip, err };
}

export const inScadenza = (carta, adesso = Date.now()) => carta.scad <= adesso;

/* Dal risultato di un puzzle al voto: errore = 1; giusto con aiuto o lento = 2;
   giusto = 3; giusto e veloce al primo colpo = 4. */
export function votoPuzzle({ giusto, aiuti = 0, secondi = 0, attesi = 20 }) {
  if (!giusto) return 1;
  if (aiuti > 0) return 2;
  return secondi <= attesi / 2 ? 4 : secondi > attesi * 2 ? 2 : 3;
}
