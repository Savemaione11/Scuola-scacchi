/* Contrasto pezzo/casa: lo usano l'app (core/aspetto.js) e il controllo automatico (strumenti/contrasti.cjs).
   Un pezzo «si vede» su una casa se almeno metà dei suoi pixel ha contrasto ≥ 3:1 con la casa
   (la sagoma si stacca) oppure almeno il 16% ha contrasto ≥ 4,5:1 (un contorno netto, come nei set disegnati).
   Dove non si vede riceve un contorno (circa il 20% dei pixel) nero o bianco, solo su quel tipo di casa. La luminosità dei pezzi è misurata in core/pezzi-luce.json. */
export const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
export const cr=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
const centro=i=>((i+.5)/16)**2;
const quota=(h,Ls,k)=>h.reduce((a,v,i)=>a+(cr(centro(i),Ls)>=k?v:0),0);
const ANELLO=.2;
export function siVede(h,Ls,anello){
  const extra=anello==null?0:(cr(anello,Ls)>=4.5?ANELLO:0);
  return quota(h,Ls,3)>=.5||quota(h,Ls,4.5)+extra>=.16;
}
/* Contorno per UN tipo di casa (luminosità Ls): null = non serve; altrimenti "scuro" o "chiaro",
   quello che si stacca di più da quella casa. Si decide casa per casa, così il contorno compare solo
   dove il pezzo ha lo stesso colore della casa (bianchi su chiare, neri su scure) e non altrove. */
export function contorno(h,Ls){
  if(!h||siVede(h,Ls))return null;
  return cr(0,Ls)>=cr(1,Ls)?"scuro":"chiaro";
}
