/* Piccole animazioni delle icone al passaggio del mouse (solo PC, solo una volta per passaggio).
   Ogni emoji o figurina ha un movimento legato a cosa rappresenta; i movimenti sono in styles/moto-icone.css. */
const PER_EMOJI={
  "🏠":"salta","🔖":"cade","⭐":"stella","🌱":"cresce","📖":"sfoglia","⚔️":"incrocia","👑":"solleva","🧠":"pulsa",
  "♟️":"avanza","🎯":"mira","🐴":"elle","🏛️":"assesta","🗺️":"apre","🔥":"fiamma","🏁":"sventola","✒️":"scrive",
  "🏺":"dondola","🧘":"respira","📜":"srotola","🎭":"dondola","⚡":"scossa","🛰️":"orbita","🗂️":"sfoglia","←":"indietro"
};
/* figurine delle sezioni (biblioteca/icone.js) */
export const MOTO_SEZIONE={fondamenti:"cresce",aperture:"sfoglia",tattica:"incrocia",matti:"solleva",calcolo:"pulsa",pedoni:"avanza",
  case:"mira",pezzi:"elle",centro:"assesta",piani:"apre",attacco:"fiamma",finali:"sventola",composizione:"scrive",storia:"dondola",
  mente:"respira",salvati:"cade",errori:"scuote",ripasso:"gira",preferiti:"stella",maestri:"solleva"};
/** Attributo da mettere sull'elemento che contiene l'emoji (vuoto se l'emoji non ha un movimento). */
export const moto=em=>PER_EMOJI[em]?` data-mv="${PER_EMOJI[em]}"`:"";
