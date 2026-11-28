/* Area «Gioca e analizza». Segnaposto: il thread che costruisce quest'area sostituisce questo file. */
import {renderPlaceholder} from "../../core/placeholder.js";

const INFO={
  "t": "Gioca e analizza",
  "d": "Avversari che giocano come persone del tuo livello, e analisi che rimanda alle lezioni.",
  "f": [
    [
      "Avversario Maia",
      "Maia-2 imita il gioco umano a ogni livello, invece di giocare perfetto."
    ],
    [
      "Analisi Stockfish",
      "Il motore gira nel tuo browser: nessun costo di server."
    ],
    [
      "Importa le tue partite",
      "Da Lichess e Chess.com, con riconoscimento degli errori ricorrenti."
    ],
    [
      "Dall'errore alla lezione",
      "Ogni errore tipico apre la lezione che lo spiega e gli esercizi relativi."
    ]
  ],
  "s": [
    [
      "Maia-2 (CSSLab)",
      "https://github.com/CSSLab/maia2"
    ],
    [
      "Articolo Maia-2",
      "https://arxiv.org/abs/2409.20553"
    ]
  ]
};

/** Chiamata dal router quando l'utente entra nell'area. ctx={sub: parte dopo «#gioca/»} */
export function mount(el,ctx){renderPlaceholder(el,INFO)}
/** Chiamata quando l'utente esce dall'area (pulire timer, motori, listener). */
export function unmount(){}
