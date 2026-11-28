/* Area «Aperture». Segnaposto: il thread che costruisce quest'area sostituisce questo file. */
import {renderPlaceholder} from "../../core/placeholder.js";

const INFO={
  "t": "Aperture",
  "d": "Costruisci il tuo repertorio e ripassalo finché non lo giochi a memoria.",
  "f": [
    [
      "Explorer",
      "Statistiche dalle partite dei maestri e dai milioni di partite Lichess."
    ],
    [
      "Repertorio personale",
      "Scegli le linee, aggiungi note, importa PGN."
    ],
    [
      "Ripasso delle linee",
      "Allenamento mossa per mossa, sul modello di Listudy (open source)."
    ],
    [
      "Idee, non solo mosse",
      "Ogni apertura è collegata ai piani tipici e alle strutture pedonali che genera."
    ]
  ],
  "s": [
    [
      "Listudy su GitHub",
      "https://github.com/ArneVogel/listudy"
    ]
  ]
};

/** Chiamata dal router quando l'utente entra nell'area. ctx={sub: parte dopo «#aperture/»} */
export function mount(el,ctx){renderPlaceholder(el,INFO)}
/** Chiamata quando l'utente esce dall'area (pulire timer, motori, listener). */
export function unmount(){}
