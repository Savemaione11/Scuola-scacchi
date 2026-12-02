/* Set di pezzi. «Classico» (Colin M.L. Burnett, GPL v2+, src/assets/pezzi/LICENSE-cburnett.txt) è dentro l'app
   e funziona subito anche senza Internet; gli altri set (tutti liberi, vedi public/pezzi/LICENZE.txt)
   stanno in public/pezzi/<set>/ e si scaricano solo quando si scelgono. */
import wK from "../assets/pezzi/wK.svg";import wQ from "../assets/pezzi/wQ.svg";import wR from "../assets/pezzi/wR.svg";
import wB from "../assets/pezzi/wB.svg";import wN from "../assets/pezzi/wN.svg";import wP from "../assets/pezzi/wP.svg";
import bK from "../assets/pezzi/bK.svg";import bQ from "../assets/pezzi/bQ.svg";import bR from "../assets/pezzi/bR.svg";
import bB from "../assets/pezzi/bB.svg";import bN from "../assets/pezzi/bN.svg";import bP from "../assets/pezzi/bP.svg";
const CLASSICO={wK,wQ,wR,wB,wN,wP,bK,bQ,bR,bB,bN,bP};

/* [id, nome nell'app, autore, licenza] */
export const SET_PEZZI=[
  ["cburnett","Classico","Colin M.L. Burnett","GPL v2+"],
  ["merida","Merida","Armando Hernandez Marroquin","GPL v2+"],
  ["mpchess","Moderno","Maxime Chupin","GPL v3+"],
  ["chessnut","Nitido","Alexis Luengas","Apache 2.0"],
  ["celtic","Celtico","Maurizio Monge","MIT"],
  ["fantasy","Fantasia","Maurizio Monge","MIT"],
  ["spatial","Cristallo","Maurizio Monge","MIT"],
  ["pirouetti","Slanciato","pirouetti","AGPL v3+"],
  ["rhosgfx","Rame","RhosGFX","CC0"],
  ["firi","Oriente","James Faure","CC BY 4.0"],
  ["pixel","Pixel","therealqtpi","AGPL v3+"],
  ["letter","Lettere","usolando","AGPL v3+"],
];
const ESISTE=new Set(SET_PEZZI.map(s=>s[0]));
const CHIAVE="profilo.pezzi";
let corrente=null;
function leggi(){try{const v=JSON.parse(localStorage.getItem(CHIAVE));return ESISTE.has(v)?v:"cburnett"}catch(e){return "cburnett"}}
export function setPezzi(){if(corrente===null)corrente=leggi();return corrente}
/* da chiamare quando la scelta cambia (anche se arriva da un altro dispositivo) */
export function rileggiPezzi(){corrente=null;return setPezzi()}

/** Indirizzo dell'immagine del pezzo: colore 'w'|'b', tipo 'k'|'q'|'r'|'b'|'n'|'p' (come in chess.js).
    Senza «set» usa quello scelto in Profilo › Aspetto. */
export const pezzoUrl=(colore,tipo,set=setPezzi())=>{
  const k=colore+tipo.toUpperCase();
  return set==="cburnett"||!ESISTE.has(set)?CLASSICO[k]:`pezzi/${set}/${k}.svg`;
};
