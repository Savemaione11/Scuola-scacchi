/* Area «Profilo». Segnaposto: il thread che costruisce quest'area sostituisce questo file. */
import {renderPlaceholder} from "../../core/placeholder.js";

const INFO={
  "t": "Profilo",
  "d": "Il tuo livello tema per tema e la mappa delle cose da rinforzare.",
  "f": [
    [
      "Livello per tema",
      "Una valutazione separata per tattica, finali, strategia, aperture e calcolo."
    ],
    [
      "Mappa delle debolezze",
      "Calcolata da esercizi, verifiche e partite giocate."
    ],
    [
      "Test d'ingresso",
      "Una prova iniziale colloca il giocatore nel livello giusto."
    ],
    [
      "Storico",
      "Progressi nel tempo e ripassi programmati."
    ]
  ],
  "s": []
};

/** Chiamata dal router quando l'utente entra nell'area. ctx={sub: parte dopo «#profilo/»} */
export function mount(el,ctx){renderPlaceholder(el,INFO)}
/** Chiamata quando l'utente esce dall'area (pulire timer, motori, listener). */
export function unmount(){}
