/* Regola comune ai controlli: in una posizione legale il Re del lato che NON ha il tratto non può essere sotto scacco
   (vorrebbe dire che l'ultima mossa ha lasciato il proprio Re in presa). chess.js accetta queste FEN senza protestare,
   quindi le controlliamo a parte invertendo il tratto. Le scacchiere senza quel Re (esempi di movimento) non contano. */
import ChessMod from "chess.js";
const Chess=ChessMod.Chess||ChessMod;
export function reSenzaTrattoSottoScacco(fen){
  const p=String(fen).trim().split(/\s+/);if(p.length<2)return false;
  const re=p[1]==="w"?"k":"K";if(!p[0].includes(re))return false;
  p[1]=p[1]==="w"?"b":"w";p[3]="-";
  const g=new Chess();if(!g.load(p.join(" ")))return false;
  return g.in_check();
}
