/* Icone delle sezioni: una scacchiera 3x3 con un piccolo diagramma che dice di che cosa parla la sezione.
   Ogni voce: pezzi «wN12» = Cavallo bianco in colonna 1, riga 2 (0-2, dall'alto), punti «p» e anello «o». */
import {pezzoUrl} from "../../core/pezzi.js";
const DIS={
  fondamenti:{z:["wP12"],p:["11","10"]},              /* il pedone e la sua strada */
  aperture:{z:["wP11","wN22","wB02"]},                /* pedone al centro, pezzi fuori */
  tattica:{z:["wN12","bK00","bR20"]},                 /* la forchetta di Cavallo */
  matti:{z:["bK20","wQ21","wK22"]},                   /* Donna sostenuta dal Re */
  calcolo:{z:["wN02"],p:["21","00"]},                 /* due mosse avanti */
  pedoni:{z:["wP02","wP11","wP20"]},                  /* la catena */
  case:{z:["wN11"],o:"11"},                           /* l'avamposto */
  pezzi:{z:["wB02","wR22","wN10"]},
  centro:{z:["wP01","wP11","bP10"]},                  /* tensione al centro */
  piani:{z:["wR02"],p:["01","00"]},                   /* la Torre sulla colonna */
  attacco:{z:["bK20","wQ11","wB02"]},
  finali:{z:["bK10","wP11","wK12"]},                  /* Re e pedone contro Re */
  composizione:{z:["bK00","wN12","wB22"]},
  storia:{z:["wK02","bK20"]},
  mente:{z:["wK11"],o:"11"},
  salvati:{z:["wB11"],p:["00","22"]}             /* i tuoi segni sulla scacchiera */
};
export function iconaSezione(id){
  const d=DIS[id]||DIS.fondamenti;let h="";
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)h+=`<rect x="${c}" y="${r}" width="1" height="1" fill="var(${(r+c)%2?"--sq-dark":"--sq-light"})"/>`;
  for(const p of d.p||[])h+=`<circle cx="${+p[0]+.5}" cy="${+p[1]+.5}" r=".17" fill="var(--accent)"/>`;
  if(d.o)h+=`<rect x="${+d.o[0]+.07}" y="${+d.o[1]+.07}" width=".86" height=".86" fill="none" stroke="var(--accent)" stroke-width=".14"/>`;
  for(const z of d.z)h+=`<image href="${pezzoUrl(z[0],z[1].toLowerCase())}" x="${z[2]}" y="${z[3]}" width="1" height="1"/>`;
  return `<svg class="ic-sez" viewBox="0 0 3 3" aria-hidden="true">${h}</svg>`;
}
