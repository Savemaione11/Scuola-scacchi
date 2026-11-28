/* Area «Allenamento». Segnaposto: il thread che costruisce quest'area sostituisce questo file. */
import {renderPlaceholder} from "../../core/placeholder.js";

const INFO={
  "t": "Allenamento",
  "d": "Esercizi mirati, collegati a quello che hai studiato e alle tue debolezze.",
  "f": [
    [
      "Puzzle per tema",
      "Circa 5 milioni di puzzle dal database Lichess (licenza CC0), filtrati per tema e difficoltà."
    ],
    [
      "Finali perfetti",
      "Posizioni di finale verificate con le tablebase Syzygy: la risposta è sempre esatta."
    ],
    [
      "Calcolo e visualizzazione",
      "Esercizi alla cieca e varianti lunghe da calcolare senza muovere i pezzi."
    ],
    [
      "Ripasso dilazionato",
      "Gli errori tornano dopo 1, 3, 7… giorni, con l'algoritmo FSRS."
    ]
  ],
  "s": [
    [
      "Database Lichess",
      "https://database.lichess.org/"
    ],
    [
      "Temi dei puzzle Lichess",
      "https://lichess.org/training/themes"
    ]
  ]
};

/** Chiamata dal router quando l'utente entra nell'area. ctx={sub: parte dopo «#allenamento/»} */
export function mount(el,ctx){renderPlaceholder(el,INFO)}
/** Chiamata quando l'utente esce dall'area (pulire timer, motori, listener). */
export function unmount(){}
