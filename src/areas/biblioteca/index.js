/* Area «Biblioteca». Segnaposto: il thread che costruisce quest'area sostituisce questo file. */
import {renderPlaceholder} from "../../core/placeholder.js";

const INFO={
  "t": "Biblioteca",
  "d": "Libri classici, partite storiche e video, ordinati per argomento e livello.",
  "f": [
    [
      "Classici di pubblico dominio",
      "Capablanca, Edward Lasker e altri, adattati in italiano con scacchiere interattive."
    ],
    [
      "Partite commentate",
      "Le partite storiche più istruttive, collegate ai temi del percorso."
    ],
    [
      "Video selezionati",
      "Lezioni YouTube scelte e indicizzate per tema, con link diretto."
    ],
    [
      "Glossario",
      "Tutti i termini tecnici con esempio sulla scacchiera."
    ]
  ],
  "s": [
    [
      "Chess Fundamentals (Gutenberg)",
      "https://www.gutenberg.org/ebooks/33870"
    ],
    [
      "Chess Strategy (Gutenberg)",
      "https://gutenberg.org/ebooks/5614"
    ],
    [
      "Libri di scacchi su Gutenberg",
      "https://www.gutenberg.org/ebooks/subject/1677"
    ]
  ]
};

/** Chiamata dal router quando l'utente entra nell'area. ctx={sub: parte dopo «#biblioteca/»} */
export function mount(el,ctx){renderPlaceholder(el,INFO)}
/** Chiamata quando l'utente esce dall'area (pulire timer, motori, listener). */
export function unmount(){}
