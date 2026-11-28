/* Pezzi «cburnett» (Colin M.L. Burnett, GPL v2+): vedi src/assets/pezzi/LICENSE-cburnett.txt */
import wK from "../assets/pezzi/wK.svg";import wQ from "../assets/pezzi/wQ.svg";import wR from "../assets/pezzi/wR.svg";
import wB from "../assets/pezzi/wB.svg";import wN from "../assets/pezzi/wN.svg";import wP from "../assets/pezzi/wP.svg";
import bK from "../assets/pezzi/bK.svg";import bQ from "../assets/pezzi/bQ.svg";import bR from "../assets/pezzi/bR.svg";
import bB from "../assets/pezzi/bB.svg";import bN from "../assets/pezzi/bN.svg";import bP from "../assets/pezzi/bP.svg";
const SET={wK,wQ,wR,wB,wN,wP,bK,bQ,bR,bB,bN,bP};
/** Indirizzo dell'immagine del pezzo: colore 'w'|'b', tipo 'k'|'q'|'r'|'b'|'n'|'p' (come in chess.js). */
export const pezzoUrl=(colore,tipo)=>SET[colore+tipo.toUpperCase()];
