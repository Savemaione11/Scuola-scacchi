/* Contrasto pezzo/casa: lo usano l'app (core/aspetto.js) e il controllo automatico (strumenti/contrasti.cjs).
   Un pezzo «si vede» su una casa se almeno il 45% dei suoi pixel ha contrasto ≥ 2:1 con la casa
   (la sagoma si stacca) oppure almeno il 10% ha contrasto ≥ 4,5:1 (un contorno netto, come nei set disegnati).
   Se su una delle due case non si vede, riceve un contorno (circa il 12% dei pixel) nero o bianco:
   quello che si vede meglio su entrambe. La luminosità dei pezzi è misurata in core/pezzi-luce.json. */
export const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
export const cr=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
const centro=i=>((i+.5)/16)**2;
const quota=(h,Ls,k)=>h.reduce((a,v,i)=>a+(cr(centro(i),Ls)>=k?v:0),0);
const ANELLO=.12;
export function siVede(h,Ls,anello){
  const extra=anello==null?0:(cr(anello,Ls)>=4.5?ANELLO:0);
  return quota(h,Ls,2)>=.45||quota(h,Ls,4.5)+extra>=.1;
}
/* null = non serve; altrimenti "scuro" o "chiaro". Ll, Ld = luminosità delle case chiare e scure */
export function contorno(h,Ll,Ld){
  if(!h||(siVede(h,Ll)&&siVede(h,Ld)))return null;
  const voto=a=>(siVede(h,Ll,a)?1:0)+(siVede(h,Ld,a)?1:0)+Math.min(cr(a,Ll),cr(a,Ld))/100;
  return voto(0)>=voto(1)?"scuro":"chiaro";
}
